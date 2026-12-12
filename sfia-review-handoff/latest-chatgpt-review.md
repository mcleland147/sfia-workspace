# Review Pack FULL — correctif mandat unique, restitutions et lecture

- Date : 2026-12-12 20:50 Europe/Paris
- Cycle : 8 — Delivery / implémentation
- Profil : Critical
- Branche : fix/next-governed-realization
- HEAD documentaire de départ : acc0f2e7d753f4b2a934d662e21cd790c6dc84d4
- SHA technique précédent : ea1e7eb96202a1ef7c7b80a20d58d11f7a481a3e
- SHA technique final et HEAD distant : 6cbd4876518c8f067686238ff76ec5fc6bfe38f5
- Arbre web final : 5220933ea4140f5957c1a469dee8d8eed0140a49
- Base main : c2fd6f0551ae396d07a6e1d108a7b906b1702a43
- Commit : fix(next): simplify the execution mandate and separate handoff collection
- Push : acc0f2e7..6cbd4876, fast-forward vérifié
- Version : 0.0.0-dev. NO RELEASE.
- Aucun fichier créé. 25 fichiers modifiés, +381 / −91.

## Git Truth

Fast-forward local ea1e7eb9 vers acc0f2e7 : quatre documents, arbre web inchangé e4c0a85a. Aucun staged étranger. `.tmp-sfia-review/` non versionné.

DEV PID 64071 port 3100, inchangé (`next dev`, pas le build). RECETTE PID 87118 port 3200, SHA d7ee47c5, BUILD ZXv-czGJ0corKYJr7uemN, inchangée.

Build de production local : exit 0, BUILD_ID mDCstRc8rsAI8aU4Ft3p4. Ce build n'est pas le processus servi.

## A — Mandat

Retiré de `gitMandateInconsistencies` : read+commit/push, none+opérations, git non requis+opérations, push sans commit. Conservé : opération à la fois prévue et exclue, branche imposée sans nom.

`gitScopeFromStatedMandate` ne pose plus `businessMutation` depuis gitEffect ou gitNeed. Le champ n'est écrit que si Nora envoie `projectDeliverables`. Sur un contrat `formatVersion=stable`, l'attente de productions est expected, not_planned ou unknown selon ce booléen, jamais selon commit/push. Les contrats historiques sans format stable gardent la lecture par opérations.

Le texte d'instruction ne dit plus qu'une consultation interdit une publication. Les opérations prévues restent affichées, y compris pour un effet read.

## B — Restitution

`parseMinimalGitPieces` lit `role: review-handoff`. Sans cette ligne, la pièce reste une production. Le collecteur range la pièce handoff dans la rubrique Review Handoff et ne la met pas dans `productionRefs`. Une pièce de livrable au même rapport reste une production. Preuve : `ml5-c4` « collects a review handoff fence separately from a project deliverable », 25 tests PASS.

## C — Lecture

`readProjectContract` ajuste l'extrait pour que le JSON complet, identité comprise, tienne dans le budget avant retour. Si ce n'est pas possible, la réponse le dit et ne renvoie pas un extrait amputé de son identité. `read_subject_knowledge` réduit d'abord la synthèse ; si les listes paginées ne tiennent toujours pas, le retour est refusé sans les couper. Une suite D8 au-delà du début exige `expectedSha256`. Une suite de synthèse au-delà du début exige `expectedSummaryRevision` et refuse une révision divergente.

Budgets, D4 documents et Git fichiers nominaux : non modifiés.

## D — 24-R3

La note fixe ajoutée au message, et remplacée par la continuation, est retirée. Le fait `contract recorded`, avec identifiant, version, statut et empreinte, est dans le bloc transmis à `cognitiveContinueFromFacts`. La consigne interdit de contredire ce fait et de redemander le contrat. Nora LIVE : NOT RUN.

## Tests

PASS : text-read-window, git-text-page, contract-read-tools, contract-admission-composition, ml5-restitution-obligations, ml5-nora-contract-bridge (9), governed-realization-remediation, realization-followup, realization-dossier, ml5-integral-transmission, ml5-c4 (25), ml5-c1 (6), contract-continuity-simplification, ml5-cursor-dispatch (28). Base `sfia_next_e2e`.

## Réserves

- S4-OBS-02 : fraîcheur fournisseur non démontrée. Pas de nouveau superviseur.
- Compositeur authentifié : NOT RUN. Le CSS UX-01 du candidat précédent est inchangé.
- Nora LIVE et Cursor LIVE : NOT RUN.
- Sans `projectDeliverables`, une nouvelle version stable laisse l'attente de productions `unknown`. Ce n'est pas une production déduite des opérations.

## Git Review Index

- Base : c2fd6f0551ae396d07a6e1d108a7b906b1702a43
- HEAD avant : acc0f2e7d753f4b2a934d662e21cd790c6dc84d4
- HEAD après et distant : 6cbd4876518c8f067686238ff76ec5fc6bfe38f5
- Arbre web : 5220933ea4140f5957c1a469dee8d8eed0140a49
- Fichiers créés : aucun
- Fichiers modifiés : les 25 du diff ci-dessous, code, tests et documents
- Created files full content : N/A
- Modified sections complete : yes, diff intégral du commit
- Useful diff included : yes
- Synthesis only : no
- Review pack verdict : complete
- Fake/Real : DETERMINISTIC PROVEN sur les suites citées. READY FOR REAL non déclaré.

## Verdict

N05–N06 TARGETED CORRECTIONS IMPLEMENTED — DEV SOURCE PUBLISHED — READY FOR CHATGPT REVIEW WITH RESERVES

N06 RECEPTION NOT GRANTED. N07 DEFERRED. NO RELEASE. NOT ADOPTED.

## Diff intégral acc0f2e7..6cbd4876

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md
index 43cbfa4f..1c070b00 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md
@@ -316,7 +316,7 @@ Un seul cycle de construction Critical sous SFIA v2.6 après mandat Morris. Code

 ## 19. Correctif de finalisation — mandat unique et convergence effective (12/12/2026)

-**Disposition courante :** [décision Morris §5](../../../governance/decisions/2026-12-12-restitutions-obligatoires-et-lecture-progressive.md). Prévaut sur toute séparation de mandats ou règle de compatibilité sémantique du §18. Les trois restitutions, les invariants de protection et la lecture à 64k sont conservés. Pas de nouvelle architecture.
+**Disposition courante, construite dans le candidat de ce lot, non reçue :** [décision Morris §5](../../../governance/decisions/2026-12-12-restitutions-obligatoires-et-lecture-progressive.md). Prévaut sur toute séparation de mandats ou règle de compatibilité sémantique du §18. As-built : plus d'incompatibilité read/mutate/none ; `projectDeliverables` seul décide l'attente de production sur les contrats stables ; fence `role: review-handoff` collectée à part ; payload de contrat et synthèse bornés avant retour ; continuation exige l'empreinte et reçoit le fait de version. Les trois restitutions, les invariants de protection et la lecture à 64k sont conservés. Pas de nouvelle architecture.

 Base technique ea1e7eb96202a1ef7c7b80a20d58d11f7a481a3e ; revue ChatGPT statique, candidat non reçu. Handoff 067c4b2e8250d4b06a8d8c9dcdafa80bba696c44, blob 376781c63d919dd4dc3fcf66acabae1ccb480f96 ; publié, contenu FULL incomplet (diffs de tests et docs manquants).

diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
index 7929c5f1..00b2c8b1 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
@@ -145,7 +145,7 @@ Exit global : tests déterministes et intégrés ciblés, preuves DEV exactes, s

 ## 10. Revue indépendante ea1e7eb9 et arbitrage Morris — 12/12/2026

-Références : décision du 12/12 §5, contrat d'architecture §19, handoff 067c4b2e. Statut candidat : NOT READY FOR RECETTE / corrections ciblées requises. Pas de réouverture des sujets abandonnés.
+Références : décision du 12/12 §5, contrat d'architecture §19, handoff 067c4b2e. Le correctif de ce lot traite LECT-03, LECT-04, S4-ARB-01 et 24-R3 dans le code. Réception non prononcée. S4-OBS-02 reste une réserve de fraîcheur fournisseur. Pas de réouverture des sujets abandonnés.

 | Entrée | Écart résiduel et exit |
 |---|---|
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index c05b6375..7b5468b7 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -857,4 +857,4 @@ As-built du candidat DEV : lecture 64 000, obligations stables, fait applicatif

 HEAD technique ea1e7eb96202a1ef7c7b80a20d58d11f7a481a3e ; arbre web e4c0a85a1931e7bd9fe2b245eb1ee3bb58eab185 rapporté. Code distant vérifié ; handoff 067c4b2e8250d4b06a8d8c9dcdafa80bba696c44, blob 376781c63d919dd4dc3fcf66acabae1ccb480f96 ; contenu FULL incomplet, revue complétée par lecture des sources Git. Build PASS rapporté, DEV next dev port 3100, PID 64071 ; build local TrhClwhsnhDdBkYDwafbK non servi. RECETTE d7ee47c5 inchangée rapportée ; Nora/Cursor LIVE et compositeur authentifié NOT RUN sur candidat. État local NON OBSERVÉ ChatGPT.

-Verdict ChatGPT : DEV CANDIDATE REVIEWED — TARGETED CORRECTIONS REQUIRED BEFORE RECEPTION. Morris valide le mandat unique : Nora définit les travaux, actions Git et productions nécessaires, sans catégories de mandat ni contrôles sémantiques de compatibilité. Rapport SDK et handoff obligatoires, productions selon mission. [Décision §5](../../../governance/decisions/2026-12-12-restitutions-obligatoires-et-lecture-progressive.md), [architecture §19](contrat-architecture-simplification-realisation.md), [registre §10](registre-anomalies-simplification-realisation.md). Ce checkpoint remplace les dispositions de séparation des mandats du §37. Un seul correctif intégré : mandat/restitutions, lecteurs, post-persistance, tests et preuves. GO construction DEV et publication source candidate + handoff engineering ; réception, promotion, PR et merge séparés. R5 IN PROGRESS ; ML5 OPEN ; N06 RECEPTION NOT GRANTED ; N07 DEFERRED ; NO RELEASE ; NOT ADOPTED.
+Verdict ChatGPT : DEV CANDIDATE REVIEWED — TARGETED CORRECTIONS REQUIRED BEFORE RECEPTION. Morris valide le mandat unique : Nora définit les travaux, actions Git et productions nécessaires, sans catégories de mandat ni contrôles sémantiques de compatibilité. Rapport SDK et handoff obligatoires, productions selon mission. [Décision §5](../../../governance/decisions/2026-12-12-restitutions-obligatoires-et-lecture-progressive.md), [architecture §19](contrat-architecture-simplification-realisation.md), [registre §10](registre-anomalies-simplification-realisation.md). Ce checkpoint remplace les dispositions de séparation des mandats du §37. Le correctif qui suit retire les incompatibilités de catégorie et sépare la collecte du handoff. Un seul correctif intégré : mandat/restitutions, lecteurs, post-persistance, tests et preuves. GO construction DEV et publication source candidate + handoff engineering ; réception, promotion, PR et merge séparés. R5 IN PROGRESS ; ML5 OPEN ; N06 RECEPTION NOT GRANTED ; N07 DEFERRED ; NO RELEASE ; NOT ADOPTED.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 4044b648..583ed018 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 12/12/2026 — mandat unique et collecte du handoff
+
+Nora indique les opérations Git utiles et, explicitement, si des livrables projet sont produits. Studio ne déduit plus d'interdiction depuis read, mutate ou none, ni une production métier depuis un commit ou un push. Une référence `role: review-handoff` est collectée dans la rubrique Review Handoff, pas comme livrable. La continuation cognitive reçoit l'empreinte de la version enregistrée. Version `0.0.0-dev`. NO RELEASE. Le SHA de ce candidat est celui du commit de ce lot. RECETTE observée inchangée : `d7ee47c5`, BUILD_ID `ZXv-czGJ0corKYJr7uemN`, port 3200. DEV port 3100. Nora LIVE NOT RUN. STABLE NOT AVAILABLE. NOT ADOPTED.
+
 ## ÉTAT COURANT — 12/12/2026 — finalisation N05–N06 lecture et restitutions

 Lecture textuelle commune à 64 000 caractères, avec demande plus petite et page suivante, pour les lecteurs D8, les contrats et la synthèse de sujet. D4 et Git restent à leur nominal déjà qualifié. Les nouvelles versions portent les trois obligations stables : rapport SDK, Review Handoff, productions Git selon la mutation métier. Le format v1 absent n'impose plus de révision. Après enregistrement, le message conserve un fait applicatif de version. Version `0.0.0-dev`. NO RELEASE. Le SHA de ce candidat est celui du commit de ce lot. RECETTE observée inchangée : `d7ee47c50eaa0afa68ae907fcf4ba34ec06bf31f`, BUILD_ID `ZXv-czGJ0corKYJr7uemN`, port 3200. DEV port 3100. Navigateur authentifié NOT RUN sur le compositeur. STABLE NOT AVAILABLE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index b0b701b8..1357e7e5 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -2,7 +2,7 @@

 ## ÉTAT COURANT CANDIDAT — 12/12/2026 — finalisation N05–N06 après qualification S1–S4

-N05 ACCEPTED WITH RESERVES (historique, PR #701 intégrée) — FINALIZATION IN PROGRESS ; N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED ; N07 DEFERRED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED. Candidat RECETTE rapporté d7ee47c5 / ZXv-czGJ0corKYJr7uemN, port 3200 ; S0 conforme selon Morris, S1–S4 observés avec réserves. S5–S7 ouverts. [Suivi §37](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md). [Décision Morris](decisions/2026-12-12-restitutions-obligatoires-et-lecture-progressive.md) : conserver les trois restitutions, rapport SDK et handoff obligatoires, productions Git selon mission ; lecture textuelle commune 64k progressive ; fusion/250k/campagne transport abandonnées. [Architecture §18](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md) et [registre §9](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md) : candidat DEV construit, non reçu. Publication source DEV et handoff engineering, revue puis gate de réception/promotion distinct. Aucune clôture ni promotion induite. Cette mise à jour est candidate, pas intégrée à main ; le checkpoint main du 09/12 ci-dessous reste historique.
+N05 ACCEPTED WITH RESERVES (historique, PR #701 intégrée) — FINALIZATION IN PROGRESS ; N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED ; N07 DEFERRED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED. Candidat RECETTE rapporté d7ee47c5 / ZXv-czGJ0corKYJr7uemN, port 3200 ; S0 conforme selon Morris, S1–S4 observés avec réserves. S5–S7 ouverts. [Suivi §37](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md). [Décision Morris](decisions/2026-12-12-restitutions-obligatoires-et-lecture-progressive.md) : conserver les trois restitutions, rapport SDK et handoff obligatoires, productions Git selon mission ; lecture textuelle commune 64k progressive ; fusion/250k/campagne transport abandonnées. [Architecture §18](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md) et [registre §9](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md) : correctif de mandat unique construit sur le candidat suivant ea1e7eb9, non reçu. Publication source DEV et handoff engineering, revue puis gate de réception/promotion distinct. Aucune clôture ni promotion induite. Cette mise à jour est candidate, pas intégrée à main ; le checkpoint main du 09/12 ci-dessous reste historique.

 ## ÉTAT COURANT — 09/12/2026 — N05 intégré sur main, CI post-merge verte ; préparation N06 sans GO

diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 07071843..9ea21728 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -10,7 +10,7 @@ import { useCallback, useEffect, useRef, useState } from "react";
 import { contractStatusAdmitsExecution } from "@/domains/execution/contract-execution-admission";
 import { ContractViewer, type ContractViewerModel } from "./ContractViewer";
 import { RealizationFollowup } from "./RealizationFollowup";
-import { gitProductionsExpectation, reviewHandoffExpectation } from "@/domains/execution/git-mandate";
+import { contractRestitutionExpectations as sharedContractRestitutionExpectations } from "@/domains/execution/git-mandate";
 import { mandateRestrictionGroups, mandateRestrictionsFromContract, projectRealizationFollowup, terminalBound, type FollowupAction } from "./realization-followup";
 import type { FollowupProduction } from "./RealizationFollowup";
 import { D6ConfirmLaunch } from "./D6ConfirmLaunch";
@@ -227,10 +227,7 @@ function restitutionAccessEstablished(
 }

 function contractRestitutionExpectations(body: ContractRow["body"] | null | undefined) {
-  return {
-    handoffExpectation: reviewHandoffExpectation(body ?? undefined),
-    productionsExpectation: gitProductionsExpectation(body?.gitScope),
-  };
+  return sharedContractRestitutionExpectations(body ?? undefined);
 }

 function rubricAccessTone(
@@ -400,8 +397,8 @@ function dossierAvailability(attempt: AttemptRow, contract?: ContractRow) {
     status: attempt.status,
     contractId: attempt.plan.contractId,
     contractVersion: attempt.plan.contractVersion,
-    handoffExpectation: contract ? reviewHandoffExpectation(contract.body) : undefined,
-    productionsExpectation: contract ? gitProductionsExpectation(contract.body.gitScope) : undefined,
+    handoffExpectation: contract ? contractRestitutionExpectations(contract.body).handoffExpectation : undefined,
+    productionsExpectation: contract ? contractRestitutionExpectations(contract.body).productionsExpectation : undefined,
     live: attempt.live,
   }).availability;
 }
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
index 188f87e2..65fcb61b 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
@@ -172,16 +172,17 @@ export function gitScopeLabel(scope: {
       ? "Le contrat indique un besoin Git sans nommer de dépôt."
       : "Le contrat n'exige pas Git.";
   }
-  if (scope.gitEffect === "read") {
-    return `Dépôt indiqué : ${name}. Le contrat décrit une consultation.`;
-  }
-  if (scope.gitEffect === "mutate" || scope.businessMutation) {
+  if (scope.gitEffect === "read" || scope.gitEffect === "mutate" || scope.businessMutation != null) {
     const planned = opsKnown
       ? ops.length > 0
         ? ` Opérations prévues : ${ops.join(", ")}.`
         : " Aucune opération de publication n'est prévue."
       : " Les opérations prévues ne sont pas établies.";
-    return `Dépôt indiqué : ${name}. Le contrat décrit une modification.${planned}`;
+    const kind =
+      scope.gitEffect === "mutate" || scope.businessMutation === true
+        ? "Le contrat décrit une modification."
+        : "Le dépôt est indiqué pour le travail.";
+    return `Dépôt indiqué : ${name}. ${kind}${planned}`;
   }
   if (ops.length > 0) {
     return `Dépôt indiqué : ${name}. Opérations indiquées : ${ops.join(", ")}.`;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/contract-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/contract-read-tools.ts
index 7de02725..e919ad22 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/contract-read-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/contract-read-tools.ts
@@ -7,7 +7,7 @@
 import { z } from "zod";
 import { tool } from "@openai/agents";
 import { getTechnicalContract, listTechnicalContracts } from "@/domains/execution/technical-contract";
-import { TEXT_READ_MAX_CHARS, TEXT_READ_NOMINAL_CHARS, pageTextRead } from "./text-read-window";
+import { TEXT_READ_MAX_CHARS, TEXT_READ_NOMINAL_CHARS, fitTextPayload, pageTextRead } from "./text-read-window";

 export const CONTRACT_INDEX_PAGE = 20;
 export const CONTRACT_READ_BUDGET = TEXT_READ_NOMINAL_CHARS;
@@ -255,13 +255,55 @@ export async function readProjectContract(input: {
   const currentVersion = versions.reduce((max, item) => Math.max(max, item.version), row.version);
   const remaining = input.budget?.remainingChars ?? CONTRACT_READ_BUDGET;
   const reading = projectContractReading(row, part, remaining, input.offset ?? 0, input.maxChars);
-  const payload = {
+  const identity = contractIdentity(row, currentVersion);
+  let payload: Record<string, unknown> = {
     found: true,
-    ...contractIdentity(row, currentVersion),
+    ...identity,
     ...reading,
   };
+  if (input.budget && JSON.stringify(payload).length > input.budget.remainingChars && "excerpt" in reading && typeof reading.excerpt === "string") {
+    const fitted = fitTextPayload({
+      remainingChars: input.budget.remainingChars,
+      excerpt: reading.excerpt,
+      compose: (excerpt) => ({
+        ...payload,
+        excerpt,
+        charsReturned: excerpt.length,
+        nextOffset:
+          reading.offset + excerpt.length < reading.chars ? reading.offset + excerpt.length : null,
+        coverage: "PAGE",
+      }),
+    });
+    if (!fitted.ok) {
+      return {
+        found: true,
+        ...identity,
+        coverage: "PAGE" as const,
+        chars: reading.chars,
+        budget: remaining,
+        offset: reading.offset,
+        nextOffset: reading.offset,
+        excerpt: "",
+        note: "Budget de lecture insuffisant. Aucune suite n'est renvoyée.",
+      };
+    }
+    payload = fitted.payload;
+  }
   if (input.budget) {
-    input.budget.remainingChars = Math.max(0, input.budget.remainingChars - JSON.stringify(payload).length);
+    const size = JSON.stringify(payload).length;
+    if (size > input.budget.remainingChars) {
+      return {
+        found: true,
+        ...identity,
+        coverage: "PAGE" as const,
+        chars: "chars" in reading ? reading.chars : 0,
+        offset: "offset" in reading ? reading.offset : 0,
+        nextOffset: null,
+        excerpt: "",
+        note: "Budget de lecture insuffisant. Le contrat n'est pas renvoyé partiellement sans son identité.",
+      };
+    }
+    input.budget.remainingChars -= size;
   }
   return payload;
 }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
index 060e8ea2..61716e31 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
@@ -52,6 +52,12 @@ export const CursorContractProductionArgsSchema = z.object({
   gitNeed: z.enum(["required", "not_required", "unknown"]).optional(),
   /** Structured effect. Studio does not infer it from the mission wording. */
   gitEffect: z.enum(["read", "mutate", "none"]).optional(),
+  /**
+   * Whether the mission creates or changes a project deliverable.
+   * Omit when that is not established. A Review Handoff is not a project deliverable.
+   * Studio does not infer this from gitEffect or from publication operations.
+   */
+  projectDeliverables: z.boolean().optional(),
   repositoryFullName: z.string().min(3).max(200).optional(),
   baseRef: z.string().min(1).max(200).optional(),
   workBranch: z.string().min(1).max(200).optional(),
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
index 5c0d773d..62dd9475 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
@@ -1162,6 +1162,7 @@ export async function readSubjectKnowledge(
     openPointOffset?: number;
     summaryCharOffset?: number;
     summaryMaxChars?: number;
+    expectedSummaryRevision?: number;
     relationOffset?: number;
   },
 ) {
@@ -1247,6 +1248,27 @@ export async function readSubjectKnowledge(
       .limit(1)
   )[0];
   const summaryStart = Math.max(input.summaryCharOffset ?? 0, 0);
+  if (summaryStart > 0 && input.expectedSummaryRevision == null) {
+    return {
+      status: "DENIED" as const,
+      reason: "CONTINUATION_IDENTITY_REQUIRED",
+      coverage: "DENIED" as ToolCoverage,
+      charsCharged: 0,
+    };
+  }
+  if (
+    summary &&
+    input.expectedSummaryRevision != null &&
+    input.expectedSummaryRevision !== summary.revisionNumber
+  ) {
+    return {
+      status: "DENIED" as const,
+      reason: "SUMMARY_REVISION_DIVERGED",
+      revisionNumber: summary.revisionNumber,
+      coverage: "DENIED" as ToolCoverage,
+      charsCharged: 0,
+    };
+  }
   const summaryText = summary?.summaryMarkdown ?? "";
   const summaryPage = pageTextRead({
     content: summaryText,
@@ -1384,6 +1406,29 @@ export async function readSubjectKnowledge(
     note: "Page technique. Les totaux et offsets suivants ne sont pas une limite métier. Les messages sources ne bornent pas l'enquête : search_conversation_history peut retrouver un échange non rattaché. read_conversation_messages lit le texte intégral, par fragment si le message est long.",
     coverage,
   };
+  if (payload.summary && JSON.stringify(payload).length > scope.budget.remainingChars) {
+    let markdown = payload.summary.markdown;
+    while (markdown.length > 0 && JSON.stringify(payload).length > scope.budget.remainingChars) {
+      const overflow = JSON.stringify(payload).length - scope.budget.remainingChars;
+      markdown = markdown.slice(0, Math.max(0, markdown.length - overflow));
+      const end = summaryStart + markdown.length;
+      payload.summary = {
+        ...payload.summary,
+        markdown,
+        nextCharOffset: end >= summaryText.length ? null : end,
+      };
+      payload.coverage = "PARTIAL";
+    }
+  }
+  if (JSON.stringify(payload).length > scope.budget.remainingChars) {
+    return {
+      status: "DENIED" as const,
+      reason: "D4_TOOL_BUDGET_EXHAUSTED",
+      coverage: "DENIED" as ToolCoverage,
+      charsCharged: 0,
+      note: "Le budget restant ne couvre pas cette page. Les listes ne sont pas tronquées.",
+    };
+  }
   const charsCharged = chargeBudget(scope, payload);
   recordToolSource(scope.sourceJournal, {
     kind: "D4",
@@ -1433,6 +1478,7 @@ export async function buildNoraD4Tools(scope: D4ToolScope) {
         openPointOffset: z.number().int().min(0).nullable().optional(),
         summaryCharOffset: z.number().int().min(0).nullable().optional(),
         summaryMaxChars: z.number().int().min(1).max(64_000).nullable().optional(),
+        expectedSummaryRevision: z.number().int().min(1).nullable().optional(),
         relationOffset: z.number().int().min(0).nullable().optional(),
       }),
       execute: async (args) => {
@@ -1442,6 +1488,7 @@ export async function buildNoraD4Tools(scope: D4ToolScope) {
           openPointOffset: args.openPointOffset ?? undefined,
           summaryCharOffset: args.summaryCharOffset ?? undefined,
           summaryMaxChars: args.summaryMaxChars ?? undefined,
+          expectedSummaryRevision: args.expectedSummaryRevision ?? undefined,
           relationOffset: args.relationOffset ?? undefined,
         });
       },
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts b/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
index e1cecd5b..b49e688f 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
@@ -227,6 +227,7 @@ export function applicativeFactsForNora(input: {
     status?: string | null;
     reason?: string | null;
     mandateNote?: string | null;
+    fingerprint?: string | null;
   } | null;
   activityMissed?: number;
 }): string {
@@ -311,6 +312,7 @@ export function applicativeFactsForNora(input: {
         input.contract.contractId ? `contractId=${input.contract.contractId}` : null,
         input.contract.version != null ? `version=${input.contract.version}` : null,
         input.contract.status ? `status=${input.contract.status}` : null,
+        input.contract.fingerprint ? `fingerprint=${input.contract.fingerprint}` : null,
         input.contract.reason ? `reason=${input.contract.reason}` : null,
         input.contract.mandateNote ? `mandateNote=${input.contract.mandateNote}` : null,
       ]
@@ -368,6 +370,7 @@ export async function cognitiveContinueFromFacts(input: {
       `${APPLICATIVE_FACTS_MARKER} (non négociables — ne pas les contredire)\n` +
       `${input.factsBlock}\n\n` +
       `Produis une restitution fidèle à ces faits. N'affirme aucun effet absent de cette liste. ` +
+      `Si contract recorded=true, la version citée est enregistrée : ne demande pas de la retransmettre et n'affirme pas qu'elle est absente. ` +
       `Si des étapes restent dans l'intention, propose la suite sans réexécuter les effets confirmés.`,
     contextSnippets: input.contextSnippets,
     cognitiveWorkId: input.cognitiveWorkId ?? null,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
index 0750d228..a9a3ed65 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
@@ -119,6 +119,7 @@ function gitScopeFromNora(input: {
   excludedPublicationOps?: PublicationOperation[] | null;
   branchChoice?: BranchChoice | null;
   baseSha?: string | null;
+  projectDeliverables?: boolean | null;
 }): TechnicalContractBody["gitScope"] {
   return gitScopeFromStatedMandate(input);
 }
@@ -181,6 +182,7 @@ export function draftBodyFromInvestigation(
     excludedPublicationOps?: PublicationOperation[] | null;
     branchChoice?: BranchChoice | null;
     baseSha?: string | null;
+    projectDeliverables?: boolean | null;
   },
 ): TechnicalContractBody {
   const title = opts?.title?.trim() || "Contrat de réalisation";
@@ -230,15 +232,7 @@ export function draftBodyFromInvestigation(
   const statedGitNeed = opts?.gitNeed ?? "unknown";
   const statedGitEffect = opts?.gitEffect ?? null;
   const gitLimit =
-    statedGitNeed === "not_required"
-      ? "Besoin Git : non requis. Ce fait est distinct d'une exclusion de publication. Une obligation commune de restitution n'accorde pas une publication."
-      : statedGitNeed === "unknown"
-        ? "Besoin Git : non établi. Cette formulation n'autorise aucune publication. Le travail local et la publication distante restent distincts."
-        : statedGitEffect === "read"
-          ? "Besoin Git : requis pour consulter ou travailler à partir du dépôt. Cet effet n'autorise pas une publication distante. Une opération autorisable n'est pas une autorisation effective."
-          : statedGitEffect === "mutate"
-            ? "Besoin Git : requis, avec une modification du dépôt métier déclarée. Les opérations autorisables ne sont pas exécutées d'office et ne sont pas une autorisation effective."
-            : "Besoin Git : requis. L'effet sur le dépôt n'est pas qualifié. Aucune publication n'est autorisée par cette seule formulation.";
+    "Les opérations Git indiquées décrivent le travail utile. Elles ne deviennent effectives qu'avec la confirmation du Pilote sur cette version. Une exclusion explicite reste opposable. Publier le Review Handoff n'est pas, à lui seul, produire un livrable projet.";
   const statedScope = gitScopeFromNora({
     gitNeed: statedGitNeed,
     gitEffect: statedGitEffect,
@@ -249,6 +243,7 @@ export function draftBodyFromInvestigation(
     excludedPublicationOps: opts?.excludedPublicationOps,
     branchChoice: opts?.branchChoice,
     baseSha: opts?.baseSha,
+    projectDeliverables: opts?.projectDeliverables,
   });
   const rejectedSha = Boolean(opts?.baseSha?.trim()) && !statedScope?.baseSha;
   const mandateNote = [
@@ -425,6 +420,7 @@ export type NoraContractBridgeInput = {
   excludedPublicationOps?: PublicationOperation[] | null;
   branchChoice?: BranchChoice | null;
   baseSha?: string | null;
+  projectDeliverables?: boolean | null;
   interventionId?: string | null;
 };

@@ -586,6 +582,7 @@ export async function bridgeNoraTurnToContractPreparation(
     excludedPublicationOps: canonical.excludedPublicationOps ?? input.excludedPublicationOps,
     branchChoice: canonical.branchChoice ?? input.branchChoice,
     baseSha: canonical.baseSha ?? input.baseSha,
+    projectDeliverables: canonical.projectDeliverables ?? input.projectDeliverables,
   });
   const { resolvePreparationContractKey } = await import(
     "@/domains/execution/realization-continuity"
@@ -791,6 +788,7 @@ export async function bridgeNoraTurnToContractPreparation(
         excludedPublicationOps: source.excludedPublicationOps,
         branchChoice: source.branchChoice,
         baseSha: source.baseSha,
+        projectDeliverables: source.projectDeliverables,
       });
     }
   }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 0a43965f..b77ac319 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -943,6 +943,7 @@ export type TurnResult = {
     /** Established mandate kept on a resume. Not an execution permission. */
     mandateNote?: string | null;
     title?: string | null;
+    fingerprint?: string | null;
   } | null;
   /** C17 — cognitive work filiation for continuity / READY. */
   cognitiveWork?: {
@@ -2463,6 +2464,7 @@ export async function postUserMessageAndNora(
             : bridge.blockedReason ?? "La préparation n'a pas abouti.",
           mandateNote: bridge.mandateNote ?? null,
           title: recordedTitle,
+          fingerprint: preparedContract?.fingerprint ?? null,
         };
       } catch (bridgeErr) {
         contractPreparation = {
@@ -4827,13 +4829,6 @@ export async function postUserMessageAndNora(
   let continueFailedAfterEffect = false;
   let restitutionPending = false;
   let assistantBody = reply.content;
-  if (preparedContract?.contractId && contractPreparation?.recorded) {
-    assistantBody = [
-      reply.content.trimEnd(),
-      "",
-      `Fait applicatif : la version ${preparedContract.version} est enregistrée (${preparedContract.contractId}, empreinte ${preparedContract.fingerprint}, statut ${preparedContract.status}). Le texte enregistré est celui de cette version. Cette note n'est pas une nouvelle version et n'autorise rien.`,
-    ].join("\n");
-  }
   if (isolatedDocumentRefusal && documentSave?.status !== "AVAILABLE") {
     const reviseRefused = qualification.intents.some(
       (intent) =>
diff --git a/projects/sfia-studio-next/web/src/domains/execution/git-mandate.ts b/projects/sfia-studio-next/web/src/domains/execution/git-mandate.ts
index 36eaa1c6..e6e033a0 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/git-mandate.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/git-mandate.ts
@@ -20,6 +20,8 @@ export type StatedGitMandate = {
   excludedPublicationOps?: PublicationOperation[] | null;
   branchChoice?: BranchChoice | null;
   baseSha?: string | null;
+  /** Explicit statement that the mission creates or changes a project deliverable. Absent is not inferred. */
+  projectDeliverables?: boolean | null;
 };

 function clean(value: string | null | undefined): string | null {
@@ -52,19 +54,23 @@ export function gitScopeFromStatedMandate(input: StatedGitMandate): TechnicalCon
       ? { excludedPublicationOps: uniqueOps(input.excludedPublicationOps) }
       : {}),
     ...(input.branchChoice ? { branchChoice: input.branchChoice } : {}),
+    ...(input.projectDeliverables === true
+      ? { businessMutation: true as const }
+      : input.projectDeliverables === false
+        ? { businessMutation: false as const }
+        : {}),
   };
   if (input.gitNeed === "unknown") {
     return { required: false, determinantUnknown: true, ...stated };
   }
   if (input.gitNeed === "not_required") {
-    return { required: false, determinantUnknown: false, gitEffect: "none", businessMutation: false, ...stated };
+    return { required: false, determinantUnknown: false, gitEffect: "none", ...stated };
   }
   if (input.gitEffect === "read" || input.gitEffect === "mutate") {
     return {
       required: true,
       determinantUnknown: false,
       gitEffect: input.gitEffect,
-      businessMutation: input.gitEffect === "mutate",
       ...stated,
     };
   }
@@ -85,20 +91,6 @@ export function gitMandateInconsistencies(scope: TechnicalContractBody["gitScope
   if (scope.branchChoice === "imposed" && !scope.workBranch?.trim()) {
     issues.push("Une branche imposée est déclarée sans nom.");
   }
-  if (!scope.determinantUnknown && scope.required === false && scope.gitEffect === "none") {
-    if (ops && ops.length > 0) {
-      issues.push("Git est déclaré non requis alors que des opérations sont prévues.");
-    }
-  }
-  if (scope.gitEffect === "read" && ops?.some((op) => op === "commit" || op === "push")) {
-    issues.push("L'effet déclaré est une consultation, avec une écriture ou une publication prévue.");
-  }
-  if (scope.gitEffect === "none" && ops && ops.length > 0) {
-    issues.push("L'effet déclaré est nul, avec des opérations prévues.");
-  }
-  if (scope.gitEffect === "mutate" && ops && !ops.includes("commit") && ops.includes("push")) {
-    issues.push("Une publication distante est prévue sans commit prévu.");
-  }
   return issues;
 }

@@ -159,14 +151,28 @@ export function reviewHandoffExpectation(

 /** One reading of the exact contract body. Unknown stays unknown. */
 export function contractRestitutionExpectations(
-  body: Parameters<typeof reviewHandoffExpectation>[0],
+  body:
+    | (Parameters<typeof reviewHandoffExpectation>[0] & {
+        acceptance?: { commonObligations?: { formatVersion?: string | null } | null } | null;
+        gitScope?: { businessMutation?: boolean | null } | null;
+      })
+    | null
+    | undefined,
 ): {
   handoffExpectation: RestitutionExpectation;
   productionsExpectation: RestitutionExpectation;
 } {
+  const stable = body?.acceptance?.commonObligations?.formatVersion === "stable";
+  const declared = body?.gitScope?.businessMutation;
   return {
     handoffExpectation: reviewHandoffExpectation(body),
-    productionsExpectation: gitProductionsExpectation(body?.gitScope),
+    productionsExpectation: stable
+      ? declared === true
+        ? "expected"
+        : declared === false
+          ? "not_planned"
+          : "unknown"
+      : gitProductionsExpectation(body?.gitScope),
   };
 }

@@ -342,20 +348,18 @@ export function gitMandatePresentation(
   }
   const base = scope.baseRef?.trim();
   if (base) rows.push({ icon: "base", title: `Base : ${base}`, detail: null });
-  if (scope.gitEffect !== "read" && scope.gitEffect !== "none") {
-    if (scope.publicationOps == null) {
-      rows.push({ icon: "operations", title: "Opérations non établies", detail: null });
-    } else if (scope.publicationOps.length === 0) {
-      rows.push({ icon: "operations", title: "Aucune opération de publication", detail: null });
-    } else {
-      rows.push({
-        icon: "operations",
-        title: scope.publicationOps.map(publicationLabel).join(" · "),
-        detail: scope.excludedPublicationOps && scope.excludedPublicationOps.length > 0
-          ? `Exclues : ${scope.excludedPublicationOps.join(", ")}`
-          : null,
-      });
-    }
+  if (scope.publicationOps == null) {
+    rows.push({ icon: "operations", title: "Opérations non établies", detail: null });
+  } else if (scope.publicationOps.length === 0) {
+    rows.push({ icon: "operations", title: "Aucune opération de publication", detail: null });
+  } else {
+    rows.push({
+      icon: "operations",
+      title: scope.publicationOps.map(publicationLabel).join(" · "),
+      detail: scope.excludedPublicationOps && scope.excludedPublicationOps.length > 0
+        ? `Exclues : ${scope.excludedPublicationOps.join(", ")}`
+        : null,
+    });
   }
   return { rows, alert: reading.alert };
 }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
index 06a1134a..9f5ef5b9 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
@@ -187,9 +187,11 @@ export type MinimalGitPiece = {
   repository: string;
   commit: string;
   path: string;
+  /** Absent or any other value stays a project production. The path is not interpreted. */
+  role: "review-handoff" | "production";
 };

-/** Exact fence. No reading of surrounding prose. */
+/** Exact fence. No reading of surrounding prose or of the path. */
 export function parseMinimalGitPieces(text: string): MinimalGitPiece[] {
   const pieces: MinimalGitPiece[] = [];
   const fence = /```sfia-git-piece\r?\n([\s\S]*?)```/g;
@@ -198,8 +200,9 @@ export function parseMinimalGitPieces(text: string): MinimalGitPiece[] {
     const repository = body.match(/^repository:\s*(\S+)\s*$/m)?.[1] ?? "";
     const commit = body.match(/^commit:\s*([0-9a-f]{40})\s*$/im)?.[1]?.toLowerCase() ?? "";
     const path = body.match(/^path:\s*(\S+)\s*$/m)?.[1] ?? "";
+    const role = body.match(/^role:\s*(\S+)\s*$/m)?.[1] === "review-handoff" ? "review-handoff" : "production";
     if (!repository || !commit || !path || path.includes("..")) continue;
-    pieces.push({ repository, commit, path });
+    pieces.push({ repository, commit, path, role });
   }
   return pieces;
 }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/restitution-obligations.ts b/projects/sfia-studio-next/web/src/domains/execution/restitution-obligations.ts
index 37a4735d..911b5ea4 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/restitution-obligations.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/restitution-obligations.ts
@@ -1,5 +1,4 @@
 import { restitutionFormatMarkdown } from "./restitution-format";
-import { gitArtifactExpectation } from "./git-mandate";
 import type { TechnicalContractBody } from "./types";

 /**
@@ -25,14 +24,7 @@ export function stableGitProductionsText(
   if (scope?.businessMutation === true) {
     return "Productions Git : publier les livrables projet créés ou modifiés, dans le mandat autorisé. Le Review Handoff seul ne satisfait pas cette obligation.";
   }
-  const expectation = gitArtifactExpectation(scope);
-  if (expectation === "not_planned") {
-    return "Productions Git : non prévues. Aucune publication métier artificielle. Le Review Handoff n'est pas un livrable projet.";
-  }
-  if (expectation === "expected") {
-    return "Productions Git : publier les livrables projet créés ou modifiés, dans le mandat autorisé. Le Review Handoff seul ne satisfait pas cette obligation.";
-  }
-  return "Productions Git : seulement si la mission crée ou modifie un livrable projet. Ne pas publier un livrable artificiel. Le Review Handoff seul ne satisfait pas cette obligation.";
+  return "Productions Git : selon les livrables projet que la mission crée ou modifie. Le Review Handoff seul ne satisfait pas cette obligation. Ne pas publier un livrable artificiel.";
 }

 /** Studio writes the three stable obligations once. It does not rewrite a v1 body. */
diff --git a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
index 6441796e..d652d280 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
@@ -748,7 +748,111 @@ export async function collectTripleRestitution(input: {
         (item) => item.availability !== "inaccessible" && item.availability !== "not_observed",
       );
       const nextRefs: NonNullable<TripleRestitution["productionRefs"]> = [...kept];
-      for (const piece of pieces) {
+      const handoffPiece = pieces.find((piece) => piece.role === "review-handoff") ?? null;
+      if (handoffPiece && !handoffMarkdown) {
+        const canonicalPiece = canonicalGitHubRepository(handoffPiece.repository).canonical;
+        const pathReason = unsafePath(handoffPiece.path);
+        if (!mandateRepository || !canonicalPiece || canonicalPiece !== mandateRepository) {
+          handoff = state("rejected", "GIT", {
+            mode: gitMode,
+            repository: canonicalPiece,
+            commitSha: handoffPiece.commit,
+            path: handoffPiece.path,
+            reason: "MANDATE_REPOSITORY_MISMATCH",
+          });
+        } else if (pathReason) {
+          handoff = state("rejected", "GIT", {
+            mode: gitMode,
+            repository: canonicalPiece,
+            path: handoffPiece.path,
+            reason: pathReason,
+          });
+        } else {
+          const source = sources.find((item) => item.fullName === canonicalPiece && item.access === "current");
+          if (!source) {
+            handoff = state("rejected", "GIT", {
+              mode: gitMode,
+              repository: canonicalPiece,
+              commitSha: handoffPiece.commit,
+              path: handoffPiece.path,
+              reason: "REPOSITORY_NOT_AUTHORIZED",
+            });
+          } else {
+            const read = await readExact({
+              pilotId: input.pilotId,
+              projectId: input.projectId,
+              repositoryId: source.repositoryId,
+              commitSha: handoffPiece.commit,
+              path: handoffPiece.path,
+            });
+            if (read.error) {
+              const missing = /NOT_FOUND|COMMIT_NOT_FOUND|introuvable/i.test(read.error);
+              handoff = state(missing ? "not_observed" : "inaccessible", "GIT", {
+                mode: gitMode,
+                repository: canonicalPiece,
+                commitSha: handoffPiece.commit,
+                path: handoffPiece.path,
+                reason: missing ? "PUBLICATION_DECLARED_NOT_OBSERVED" : read.error,
+                observedAt: new Date().toISOString(),
+              });
+            } else {
+              const guarded = restrictIncomingContent(read.content, HANDOFF_MAX_BYTES);
+              if (guarded.restricted || guarded.tooLarge || !guarded.text) {
+                handoff = state("rejected", "GIT", {
+                  mode: gitMode,
+                  repository: canonicalPiece,
+                  commitSha: handoffPiece.commit,
+                  path: handoffPiece.path,
+                  contentFingerprint: guarded.fingerprint,
+                  reason: guarded.reason,
+                });
+              } else {
+                const assessment = assessHandoffIdentity(guarded.text, {
+                  attemptId: row.id,
+                  projectId: row.projectId,
+                  contractId: plan.contractId,
+                  contractVersion: plan.contractVersion,
+                  contractFingerprint: plan.contractFingerprint,
+                  interventionId: contract?.interventionId ?? null,
+                  runId: fresh.runId ?? null,
+                  repository: canonicalPiece,
+                });
+                if (assessment.kind === "contradictory") {
+                  handoff = state("incoherent", "GIT", {
+                    mode: gitMode,
+                    repository: canonicalPiece,
+                    commitSha: handoffPiece.commit,
+                    path: handoffPiece.path,
+                    contentFingerprint: guarded.fingerprint,
+                    reason: assessment.reason,
+                    observedAt: new Date().toISOString(),
+                  });
+                } else {
+                  const gaps = handoffHeadingGaps(guarded.text);
+                  const incomplete = assessment.kind !== "coherent" || gaps.length > 0;
+                  handoffMarkdown = guarded.text;
+                  handoff = state(incomplete ? "format_incomplete" : "accessible", "GIT", {
+                    mode: gitMode,
+                    repository: canonicalPiece,
+                    commitSha: handoffPiece.commit,
+                    blobSha: read.blobSha,
+                    path: handoffPiece.path,
+                    contentFingerprint: guarded.fingerprint,
+                    observedAt: new Date().toISOString(),
+                    reason: assessment.reason ?? (gaps.length ? `MISSING_${gaps[0]}` : null),
+                  });
+                  handoffInsert = {
+                    markdown: guarded.text,
+                    manifest: null,
+                    status: incomplete ? "INCOMPLETE" : "RECEIVED",
+                  };
+                }
+              }
+            }
+          }
+        }
+      }
+      for (const piece of pieces.filter((item) => item.role !== "review-handoff")) {
         const canonicalPiece = canonicalGitHubRepository(piece.repository).canonical;
         const already = kept.find(
           (item) =>
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
index fd93bb52..6076212b 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
@@ -384,7 +384,13 @@ export async function readRealizationHandoffReport(scope: D8EvidenceScope, reque
     .digest("hex");
   if (request?.charOffset && request.charOffset > 0) {
     const expected = request.expectedSha256;
-    if (expected && expected.toLowerCase() !== sha.toLowerCase()) {
+    if (!expected) {
+      const out = { coverage: "DENIED" as const, reason: "CONTINUATION_IDENTITY_REQUIRED", handoffId: handoff.id, contentSha256: sha, content: null };
+      journalD8(scope, { tool: "read_realization_handoff_report", ref: handoff.id, coverage: "DENIED", notes: "continuation without sha" });
+      charge(scope, out);
+      return out;
+    }
+    if (expected.toLowerCase() !== sha.toLowerCase()) {
       const out = { coverage: "DENIED" as const, reason: "VERSION_DIVERGED", handoffId: handoff.id, contentSha256: sha, content: null };
       journalD8(scope, { tool: "read_realization_handoff_report", ref: handoff.id, coverage: "DENIED", notes: "sha diverged" });
       charge(scope, out);
@@ -650,6 +656,12 @@ export async function readAttemptWorkspaceFile(
     return out;
   }
   const sha = createHash("sha256").update(buf).digest("hex");
+  if (request?.charOffset && request.charOffset > 0 && !request.expectedSha256) {
+    const out = { coverage: "DENIED" as const, reason: "CONTINUATION_IDENTITY_REQUIRED", path: rawPath, contentSha256: sha, content: null };
+    journalD8(scope, { tool: "read_attempt_workspace_file", ref: rawPath, coverage: "DENIED", notes: "continuation without sha" });
+    charge(scope, out);
+    return out;
+  }
   if (request?.expectedSha256 && request.charOffset && request.charOffset > 0 && request.expectedSha256.toLowerCase() !== sha.toLowerCase()) {
     const out = { coverage: "DENIED" as const, reason: "VERSION_DIVERGED", path: rawPath, contentSha256: sha, content: null };
     journalD8(scope, { tool: "read_attempt_workspace_file", ref: rawPath, coverage: "DENIED", notes: "sha diverged" });
@@ -875,6 +887,12 @@ export async function readSdkOriginalReport(scope: D8EvidenceScope, request?: Te
     return out;
   }
   const sha = createHash("sha256").update(text, "utf8").digest("hex");
+  if (request?.charOffset && request.charOffset > 0 && !request.expectedSha256) {
+    const out = { coverage: "DENIED" as const, reason: "CONTINUATION_IDENTITY_REQUIRED", contentSha256: sha, content: null };
+    journalD8(scope, { tool: "read_sdk_original_report", ref: scope.attemptId, coverage: "DENIED", notes: "continuation without sha" });
+    charge(scope, out);
+    return out;
+  }
   if (request?.expectedSha256 && request.charOffset && request.charOffset > 0 && request.expectedSha256.toLowerCase() !== sha.toLowerCase()) {
     const out = { coverage: "DENIED" as const, reason: "VERSION_DIVERGED", contentSha256: sha, content: null };
     journalD8(scope, { tool: "read_sdk_original_report", ref: scope.attemptId, coverage: "DENIED", notes: "sha diverged" });
@@ -1170,6 +1188,19 @@ export async function readHeldProduction(scope: D8EvidenceScope, path: string, r
       charge(scope, out);
       return out;
     }
+    const contentSha = createHash("sha256").update(guarded.text, "utf8").digest("hex");
+    if ((request?.charOffset ?? 0) > 0 && !request?.expectedSha256) {
+      const out = { coverage: "DENIED" as const, reason: "CONTINUATION_IDENTITY_REQUIRED", commitSha: commit.sha, contentSha256: contentSha, content: null };
+      journalD8(scope, { tool: "read_held_production", ref: relativePath, coverage: "DENIED", versionOrSha: commit.sha, notes: "continuation without sha" });
+      charge(scope, out);
+      return out;
+    }
+    if (request?.expectedSha256 && request.charOffset && request.charOffset > 0 && request.expectedSha256.toLowerCase() !== contentSha.toLowerCase()) {
+      const out = { coverage: "DENIED" as const, reason: "VERSION_DIVERGED", commitSha: commit.sha, contentSha256: contentSha, content: null };
+      journalD8(scope, { tool: "read_held_production", ref: relativePath, coverage: "DENIED", versionOrSha: commit.sha, notes: "sha diverged" });
+      charge(scope, out);
+      return out;
+    }
     const delivered = deliverPagedText(scope, guarded.text, request, (page) => ({
       coverage: page.coverage,
       commitSha: commit.sha,
@@ -1180,6 +1211,7 @@ export async function readHeldProduction(scope: D8EvidenceScope, path: string, r
       nextCharOffset: page.nextCharOffset,
       charLength: page.charLength,
       byteLength: page.utf8Bytes,
+      contentSha256: contentSha,
       consulted: page.coverage === "CONSULTED",
     }));
     if (!delivered.ok) {
@@ -1288,6 +1320,12 @@ export async function readAuthorizedContract(scope: D8EvidenceScope, request?: T
     `Exclusions: ${row.exclusionsJson}`,
     `Acceptation: ${row.acceptanceJson}`,
   ].join("\n");
+  if ((request?.charOffset ?? 0) > 0 && !request?.expectedSha256) {
+    const out = { coverage: "DENIED" as const, reason: "CONTINUATION_IDENTITY_REQUIRED", contractId: row.id, fingerprint: row.fingerprint, content: null };
+    journalD8(scope, { tool: "read_authorized_contract", ref: row.id, coverage: "DENIED", notes: "continuation without fingerprint" });
+    charge(scope, out);
+    return out;
+  }
   if (request?.expectedSha256 && request.expectedSha256 !== row.fingerprint) {
     const out = { coverage: "DENIED" as const, reason: "VERSION_DIVERGED", contractId: row.id, fingerprint: row.fingerprint, content: null };
     journalD8(scope, { tool: "read_authorized_contract", ref: row.id, coverage: "DENIED", notes: "fingerprint diverged" });
diff --git a/projects/sfia-studio-next/web/tests/integration/contract-documentary-foundation.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/contract-documentary-foundation.pg.test.ts
index 1b8cd2b1..ac73f6ad 100644
--- a/projects/sfia-studio-next/web/tests/integration/contract-documentary-foundation.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/contract-documentary-foundation.pg.test.ts
@@ -371,7 +371,7 @@ describe("recorded document publications (PG / scripted)", () => {
     expect(stored.body.instructionText).toContain("couverture=PARTIAL");
     expect(stored.body.instructionText).toContain("Découvertes non lues");
     expect(stored.body.instructionText).not.toMatch(/Sources consultées par Nora :.*doc:extrait/);
-    expect(stored.body.instructionText).toContain("n'autorise pas une publication distante");
+    expect(stored.body.instructionText).toContain("ne deviennent effectives qu'avec la confirmation du Pilote");
     expect(stored.body.volets.realizationSources).toEqual([
       "docs/regles.md@aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
     ]);
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c1-restitution-destination.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c1-restitution-destination.pg.test.ts
index 3a360503..9b36b709 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c1-restitution-destination.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c1-restitution-destination.pg.test.ts
@@ -161,7 +161,7 @@ describe("C1 nominal restitution destination", () => {
       expect(contract.body.gitScope?.baseSha).toBeUndefined();
       expect(contract.body.gitScope?.restitutionFolderRule).toBeUndefined();
       expect(contract.body.gitScope?.publicationOps).toBeUndefined();
-      expect(contract.body.gitScope?.businessMutation).toBe(git.gitEffect === "mutate");
+      expect(contract.body.gitScope?.businessMutation).toBeUndefined();
       const ready = await qualifyTechnicalContractReadyServerSide({
         pilotId: seeded.pilotId,
         projectId: seeded.projectId,
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts
index ae407802..119cc3de 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts
@@ -542,6 +542,43 @@ describe("C4 triple restitution", () => {
     expect(foreignLive.tripleRestitution?.productions.availability).not.toBe("publication_observed");
   });

+  it("collects a review handoff fence separately from a project deliverable", async () => {
+    const attached = await attachedProject();
+    const ready = await readyContract(attached);
+    const sha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/handoff", {
+      "docs/handoff.md": "Dossier détaillé sans identité figée.",
+      "docs/note.md": "livrable",
+    });
+    const fence = (path: string, role?: string) =>
+      [
+        "```sfia-git-piece",
+        `repository: ${attached.repo.fullName}`,
+        `commit: ${sha}`,
+        `path: ${path}`,
+        role ? `role: ${role}` : null,
+        "```",
+      ]
+        .filter(Boolean)
+        .join("\n");
+    __setScriptedResultFactoryForTests(
+      () => `Rapport.\n\n${fence("docs/handoff.md", "review-handoff")}\n\n${fence("docs/note.md")}`,
+    );
+    await dispatchCursorExecution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: ready.attemptId,
+    });
+    const row = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1)
+    )[0]!;
+    const live = JSON.parse(row.resultJson) as CursorLiveProjection;
+    expect(live.tripleRestitution?.handoff.path).toBe("docs/handoff.md");
+    expect(live.tripleRestitution?.handoffMarkdown).toContain("Dossier détaillé");
+    const refs = live.tripleRestitution?.productionRefs ?? [];
+    expect(refs.some((item) => item.path === "docs/handoff.md")).toBe(false);
+    expect(refs.find((item) => item.path === "docs/note.md")?.availability).toBe("accessible");
+  });
+
   it("does not read Git from a non-JSON or mismatched report", async () => {
     const attached = await attachedProject();
     const ready = await readyContract(attached);
@@ -1333,7 +1370,7 @@ describe("C4 triple restitution", () => {
     });
     expect(contractRestitutionExpectations(ready.contract.body)).toEqual({
       handoffExpectation: "expected",
-      productionsExpectation: "not_planned",
+      productionsExpectation: "unknown",
     });
     const markdown = "# Analyse\n\nRapport seul. Aucune publication Git.\n";
     __setScriptedResultFactoryForTests(() => markdown);
@@ -1429,7 +1466,7 @@ describe("C4 triple restitution", () => {
     });
     expect(contractRestitutionExpectations(ready.contract.body)).toEqual({
       handoffExpectation: "expected",
-      productionsExpectation: "not_planned",
+      productionsExpectation: "unknown",
     });
     __setScriptedResultFactoryForTests(() => "# Lecture\n\nLe dépôt est consulté. Aucune publication.\n");
     await dispatchCursorExecution({
diff --git a/projects/sfia-studio-next/web/tests/unit/contract-admission-composition.test.ts b/projects/sfia-studio-next/web/tests/unit/contract-admission-composition.test.ts
index 23f7d1e5..c842f2ca 100644
--- a/projects/sfia-studio-next/web/tests/unit/contract-admission-composition.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/contract-admission-composition.test.ts
@@ -150,8 +150,18 @@ describe("contract composition and model-facing instructions", () => {
         repository: "mcleland147/chantiers360",
         commit: "346346799f5f70df225c037428d5d5e42f315cff",
         path: "procura/approval-eligibility/INTEGRATION-GUIDE.md",
+        role: "production",
       },
     ]);
+    const handoff = [
+      "```sfia-git-piece",
+      "repository: mcleland147/chantiers360",
+      "commit: 346346799f5f70df225c037428d5d5e42f315cff",
+      "path: docs/handoff.md",
+      "role: review-handoff",
+      "```",
+    ].join("\n");
+    expect(parseMinimalGitPieces(handoff)[0]?.role).toBe("review-handoff");
     expect(parseMinimalGitPieces("commit: abc\npath: ../secret")).toEqual([]);
   });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/contract-read-tools.test.ts b/projects/sfia-studio-next/web/tests/unit/contract-read-tools.test.ts
index 99a8e25f..3dee607b 100644
--- a/projects/sfia-studio-next/web/tests/unit/contract-read-tools.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/contract-read-tools.test.ts
@@ -147,7 +147,7 @@ describe("contract discovery presentation", () => {
         businessMutation: false,
         publicationOps: [],
       }),
-    ).toMatch(/consultation/);
+    ).toMatch(/Aucune opération de publication/);
     expect(
       gitScopeLabel({ required: false, repositoryFullName: null, publicationOps: [] }),
     ).toMatch(/n'exige pas Git/);
diff --git a/projects/sfia-studio-next/web/tests/unit/governed-realization-remediation.test.ts b/projects/sfia-studio-next/web/tests/unit/governed-realization-remediation.test.ts
index 2adf142c..757bb8ee 100644
--- a/projects/sfia-studio-next/web/tests/unit/governed-realization-remediation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/governed-realization-remediation.test.ts
@@ -100,7 +100,7 @@ describe("git mandate", () => {
       workBranch: null,
       publicationOps: ["push"],
     });
-    expect(gitMandateInconsistencies(read).join(" ")).toMatch(/consultation/);
+    expect(gitMandateInconsistencies(read)).toEqual([]);
     const historical = body({ required: true, repositoryFullName: "acme/app", businessMutation: false });
     const same = body({ required: true, repositoryFullName: "acme/app", businessMutation: false });
     expect(technicalContractFingerprint(historical)).toBe(technicalContractFingerprint(same));
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-nora-contract-bridge.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-nora-contract-bridge.test.ts
index dfecef49..defdbb81 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-nora-contract-bridge.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-nora-contract-bridge.test.ts
@@ -14,6 +14,7 @@ import {
   projectCursorTransmission,
   projectIntegralContract,
 } from "@/domains/execution/technical-contract";
+import { contractRestitutionExpectations } from "@/domains/execution/git-mandate";
 import {
   createEmptyInvestigation,
   evaluateContractReadiness,
@@ -114,7 +115,6 @@ describe("ML5 CA-01 Nora contract bridge helpers", () => {
       required: false,
       determinantUnknown: false,
       gitEffect: "none",
-      businessMutation: false,
     });
   });

@@ -162,14 +162,23 @@ describe("ML5 CA-01 Nora contract bridge helpers", () => {
     ]);
     expect(body.gitScope?.required).toBe(true);
     expect(body.gitScope?.gitEffect).toBe("read");
-    expect(body.gitScope?.businessMutation).toBe(false);
+    expect(body.gitScope?.businessMutation).toBeUndefined();
+    const declared = draftBodyFromInvestigation(createEmptyInvestigation("mission"), {
+      instructionFromNora: "Instruction assez longue pour rester le texte de Nora sans être remplacée.",
+      gitNeed: "required",
+      gitEffect: "read",
+      publicationOps: ["commit", "push"],
+      projectDeliverables: false,
+    });
+    expect(declared.gitScope?.businessMutation).toBe(false);
+    expect(contractRestitutionExpectations(declared).productionsExpectation).toBe("not_planned");
     expect(body.instructionText.startsWith("# Instruction technique")).toBe(true);
     expect(body.instructionText.indexOf("## Objectif")).toBeLessThan(
       body.instructionText.indexOf("## Repères Studio"),
     );
     expect(body.instructionText).toContain("réseau absent");
     expect(body.instructionText).toContain("Sources nécessaires à la réalisation");
-    expect(body.instructionText).toContain("n'autorise pas une publication distante");
+    expect(body.instructionText).toContain("ne deviennent effectives qu'avec la confirmation du Pilote");
     expect(body.instructionText).not.toContain("claim fence invalid");
     expect(body.instructionText).not.toContain("mission longue qui ne doit pas devenir le titre");
     expect(body.volets.mission).toBe("Construire la page locale à quatre états");
@@ -190,7 +199,7 @@ describe("ML5 CA-01 Nora contract bridge helpers", () => {
     expect(integral).toContain("## Critères");
     expect(integral).toContain("Quatre états visibles");
     expect(integral).toContain("Pas de publication distante");
-    expect(integral).toContain("n'autorise pas une publication distante");
+    expect(integral).toContain("ne deviennent effectives qu'avec la confirmation du Pilote");
     const sent = projectCursorTransmission({
       contractMarkdown: integral,
       attemptId: "efx_socle",

```
