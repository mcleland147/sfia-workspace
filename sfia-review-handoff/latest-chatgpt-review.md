# Review Pack FULL — alignement de la référence transmise du Review Handoff

- Date : 2026-12-12 21:10 Europe/Paris
- Cycle : 8 — Delivery / implémentation
- Profil : Standard
- Branche : fix/next-governed-realization
- HEAD avant : 6cbd4876518c8f067686238ff76ec5fc6bfe38f5
- SHA technique final et HEAD distant : 33c4cb396523defa52de4ac1e1b2e4cd33638304
- Arbre web final : 3c3ccbbf40ecf408cd6a059416245fe535605639
- Base main : c2fd6f0551ae396d07a6e1d108a7b906b1702a43
- Commit : fix(next): align the transmitted handoff reference with collection
- Push : 6cbd4876..33c4cb39, fast-forward vérifié
- Version : 0.0.0-dev. NO RELEASE.
- Fichiers créés : aucun. 7 fichiers modifiés, +31 / −6.

## Git Truth

HEAD local et distant étaient `6cbd4876`, arbre web `5220933e`. Aucun staged. Seul non suivi : `.tmp-sfia-review/`. Aucun reset.

DEV PID 64071 port 3100, inchangé. RECETTE PID 87118 port 3200, SHA `d7ee47c5`, BUILD `ZXv-czGJ0corKYJr7uemN`, inchangée.

Build local exit 0, BUILD_ID `tl3SMNfjAnJtSX9ew6Kxt`. Ce build n'est pas le processus servi.

## Correction

`projectCursorTransmission` demandait un bloc `sfia-git-piece` limité à repository, commit et path, et disait que ce bloc ne créait aucune obligation sans production Git.

Le collecteur de `6cbd4876` n'affecte le Review Handoff qu'avec `role: review-handoff`.

L'instruction transmise demande maintenant :

- le Review Handoff publié même sans livrable projet, avec repository, commit, path et `role: review-handoff` ;
- un bloc distinct, sans ce rôle, pour chaque livrable projet réellement publié ;
- l'impossibilité et son motif, sans référence inventée.

La confirmation de la version exacte reste dans la même projection. Le parseur et le collecteur ne sont pas modifiés. Pas de nouveau format. Pas de couche pour réexécuter les anciens contrats : Morris a écarté ce chantier. Les transmissions historiques déjà stockées ne sont pas réécrites.

## Preuves

`ml5-integral-transmission` : le texte envoyé contient `role: review-handoff` et la confirmation du Pilote, et ne contient plus l'exemption « n'a pas de production Git ». Un rapport écrit avec ces champs est classé handoff ou production par `parseMinimalGitPieces`. 5 PASS.

`ml5-c4` 25 PASS, dont la collecte d'une fence `role: review-handoff` à part du livrable, et le rapport SDK consultable sans pièce Git.

`ml5-restitution-obligations` 9 PASS.

`ml5-cursor-dispatch` 28 PASS. Une transmission historique stockée ne contient toujours pas `sfia-git-piece`.

Cursor LIVE : NOT RUN. La publication réelle du handoff par le modèle n'est pas exercée.

## Git Review Index

- Base : c2fd6f0551ae396d07a6e1d108a7b906b1702a43
- HEAD avant : 6cbd4876518c8f067686238ff76ec5fc6bfe38f5
- HEAD après et distant : 33c4cb396523defa52de4ac1e1b2e4cd33638304
- Arbre web : 3c3ccbbf40ecf408cd6a059416245fe535605639
- Created files full content : N/A
- Modified sections complete : yes, diff intégral
- Useful diff included : yes
- Synthesis only : no
- Review pack verdict : complete
- Fake/Real : DETERMINISTIC PROVEN sur la chaîne instruction, parseur et collecte scriptée. READY FOR REAL non déclaré.

## Verdict

RESTITUTION INTEGRATION ALIGNED — DEV SOURCE PUBLISHED — READY FOR CHATGPT REVIEW

N06 RECEPTION NOT GRANTED. N07 DEFERRED. NO RELEASE. NOT ADOPTED.

## Diff intégral 6cbd4876..33c4cb39

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md
index 1c070b00..b0b8a314 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md
@@ -316,7 +316,7 @@ Un seul cycle de construction Critical sous SFIA v2.6 après mandat Morris. Code

 ## 19. Correctif de finalisation — mandat unique et convergence effective (12/12/2026)

-**Disposition courante, construite dans le candidat de ce lot, non reçue :** [décision Morris §5](../../../governance/decisions/2026-12-12-restitutions-obligatoires-et-lecture-progressive.md). Prévaut sur toute séparation de mandats ou règle de compatibilité sémantique du §18. As-built : plus d'incompatibilité read/mutate/none ; `projectDeliverables` seul décide l'attente de production sur les contrats stables ; fence `role: review-handoff` collectée à part ; payload de contrat et synthèse bornés avant retour ; continuation exige l'empreinte et reçoit le fait de version. Les trois restitutions, les invariants de protection et la lecture à 64k sont conservés. Pas de nouvelle architecture.
+**Disposition courante, construite dans le candidat de ce lot, non reçue :** [décision Morris §5](../../../governance/decisions/2026-12-12-restitutions-obligatoires-et-lecture-progressive.md). Prévaut sur toute séparation de mandats ou règle de compatibilité sémantique du §18. As-built : plus d'incompatibilité read/mutate/none ; `projectDeliverables` seul décide l'attente de production sur les contrats stables ; fence `role: review-handoff` collectée à part ; l'instruction transmise demande ce rôle pour le handoff, même sans livrable projet. Morris : pas de couche de rétrocompatibilité des anciens contrats. Payload de contrat et synthèse bornés avant retour ; continuation exige l'empreinte et reçoit le fait de version. Les trois restitutions, les invariants de protection et la lecture à 64k sont conservés. Pas de nouvelle architecture.

 Base technique ea1e7eb96202a1ef7c7b80a20d58d11f7a481a3e ; revue ChatGPT statique, candidat non reçu. Handoff 067c4b2e8250d4b06a8d8c9dcdafa80bba696c44, blob 376781c63d919dd4dc3fcf66acabae1ccb480f96 ; publié, contenu FULL incomplet (diffs de tests et docs manquants).

diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
index 00b2c8b1..c075b3a8 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
@@ -145,7 +145,7 @@ Exit global : tests déterministes et intégrés ciblés, preuves DEV exactes, s

 ## 10. Revue indépendante ea1e7eb9 et arbitrage Morris — 12/12/2026

-Références : décision du 12/12 §5, contrat d'architecture §19, handoff 067c4b2e. Le correctif de ce lot traite LECT-03, LECT-04, S4-ARB-01 et 24-R3 dans le code. Réception non prononcée. S4-OBS-02 reste une réserve de fraîcheur fournisseur. Pas de réouverture des sujets abandonnés.
+Références : décision du 12/12 §5, contrat d'architecture §19, handoff 067c4b2e. Le correctif de ce lot traite LECT-03, LECT-04, S4-ARB-01 et 24-R3 dans le code. L'instruction transmise à Cursor est alignée sur `role: review-handoff`. Pas de chantier de rétrocompatibilité des anciens contrats. Réception non prononcée. S4-OBS-02 reste une réserve de fraîcheur fournisseur. Pas de réouverture des sujets abandonnés.

 | Entrée | Écart résiduel et exit |
 |---|---|
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index 7b5468b7..619d7505 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -857,4 +857,4 @@ As-built du candidat DEV : lecture 64 000, obligations stables, fait applicatif

 HEAD technique ea1e7eb96202a1ef7c7b80a20d58d11f7a481a3e ; arbre web e4c0a85a1931e7bd9fe2b245eb1ee3bb58eab185 rapporté. Code distant vérifié ; handoff 067c4b2e8250d4b06a8d8c9dcdafa80bba696c44, blob 376781c63d919dd4dc3fcf66acabae1ccb480f96 ; contenu FULL incomplet, revue complétée par lecture des sources Git. Build PASS rapporté, DEV next dev port 3100, PID 64071 ; build local TrhClwhsnhDdBkYDwafbK non servi. RECETTE d7ee47c5 inchangée rapportée ; Nora/Cursor LIVE et compositeur authentifié NOT RUN sur candidat. État local NON OBSERVÉ ChatGPT.

-Verdict ChatGPT : DEV CANDIDATE REVIEWED — TARGETED CORRECTIONS REQUIRED BEFORE RECEPTION. Morris valide le mandat unique : Nora définit les travaux, actions Git et productions nécessaires, sans catégories de mandat ni contrôles sémantiques de compatibilité. Rapport SDK et handoff obligatoires, productions selon mission. [Décision §5](../../../governance/decisions/2026-12-12-restitutions-obligatoires-et-lecture-progressive.md), [architecture §19](contrat-architecture-simplification-realisation.md), [registre §10](registre-anomalies-simplification-realisation.md). Ce checkpoint remplace les dispositions de séparation des mandats du §37. Le correctif qui suit retire les incompatibilités de catégorie et sépare la collecte du handoff. Un seul correctif intégré : mandat/restitutions, lecteurs, post-persistance, tests et preuves. GO construction DEV et publication source candidate + handoff engineering ; réception, promotion, PR et merge séparés. R5 IN PROGRESS ; ML5 OPEN ; N06 RECEPTION NOT GRANTED ; N07 DEFERRED ; NO RELEASE ; NOT ADOPTED.
+Verdict ChatGPT : DEV CANDIDATE REVIEWED — TARGETED CORRECTIONS REQUIRED BEFORE RECEPTION. Morris valide le mandat unique : Nora définit les travaux, actions Git et productions nécessaires, sans catégories de mandat ni contrôles sémantiques de compatibilité. Rapport SDK et handoff obligatoires, productions selon mission. [Décision §5](../../../governance/decisions/2026-12-12-restitutions-obligatoires-et-lecture-progressive.md), [architecture §19](contrat-architecture-simplification-realisation.md), [registre §10](registre-anomalies-simplification-realisation.md). Ce checkpoint remplace les dispositions de séparation des mandats du §37. Le correctif qui suit retire les incompatibilités de catégorie et sépare la collecte du handoff. L'instruction de lancement demande ensuite `role: review-handoff`. Les anciens contrats ne font pas l'objet d'un adaptateur. Un seul correctif intégré : mandat/restitutions, lecteurs, post-persistance, tests et preuves. GO construction DEV et publication source candidate + handoff engineering ; réception, promotion, PR et merge séparés. R5 IN PROGRESS ; ML5 OPEN ; N06 RECEPTION NOT GRANTED ; N07 DEFERRED ; NO RELEASE ; NOT ADOPTED.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 583ed018..75eadac5 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 12/12/2026 — référence transmise du Review Handoff
+
+L'instruction réellement envoyée à Cursor demande la référence Git du Review Handoff avec `role: review-handoff`, y compris sans livrable projet, et des blocs distincts pour les livrables. Le collecteur existant lit ce rôle. Aucune couche de rétrocompatibilité des anciens contrats. Version `0.0.0-dev`. NO RELEASE. Le SHA de ce candidat est celui du commit de ce lot. RECETTE observée inchangée : `d7ee47c5`, BUILD_ID `ZXv-czGJ0corKYJr7uemN`, port 3200. DEV port 3100. Cursor LIVE NOT RUN. STABLE NOT AVAILABLE. NOT ADOPTED.
+
 ## ÉTAT COURANT — 12/12/2026 — mandat unique et collecte du handoff

 Nora indique les opérations Git utiles et, explicitement, si des livrables projet sont produits. Studio ne déduit plus d'interdiction depuis read, mutate ou none, ni une production métier depuis un commit ou un push. Une référence `role: review-handoff` est collectée dans la rubrique Review Handoff, pas comme livrable. La continuation cognitive reçoit l'empreinte de la version enregistrée. Version `0.0.0-dev`. NO RELEASE. Le SHA de ce candidat est celui du commit de ce lot. RECETTE observée inchangée : `d7ee47c5`, BUILD_ID `ZXv-czGJ0corKYJr7uemN`, port 3200. DEV port 3100. Nora LIVE NOT RUN. STABLE NOT AVAILABLE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 1357e7e5..1b869a47 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -2,7 +2,7 @@

 ## ÉTAT COURANT CANDIDAT — 12/12/2026 — finalisation N05–N06 après qualification S1–S4

-N05 ACCEPTED WITH RESERVES (historique, PR #701 intégrée) — FINALIZATION IN PROGRESS ; N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED ; N07 DEFERRED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED. Candidat RECETTE rapporté d7ee47c5 / ZXv-czGJ0corKYJr7uemN, port 3200 ; S0 conforme selon Morris, S1–S4 observés avec réserves. S5–S7 ouverts. [Suivi §37](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md). [Décision Morris](decisions/2026-12-12-restitutions-obligatoires-et-lecture-progressive.md) : conserver les trois restitutions, rapport SDK et handoff obligatoires, productions Git selon mission ; lecture textuelle commune 64k progressive ; fusion/250k/campagne transport abandonnées. [Architecture §18](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md) et [registre §9](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md) : correctif de mandat unique construit sur le candidat suivant ea1e7eb9, non reçu. Publication source DEV et handoff engineering, revue puis gate de réception/promotion distinct. Aucune clôture ni promotion induite. Cette mise à jour est candidate, pas intégrée à main ; le checkpoint main du 09/12 ci-dessous reste historique.
+N05 ACCEPTED WITH RESERVES (historique, PR #701 intégrée) — FINALIZATION IN PROGRESS ; N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED ; N07 DEFERRED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED. Candidat RECETTE rapporté d7ee47c5 / ZXv-czGJ0corKYJr7uemN, port 3200 ; S0 conforme selon Morris, S1–S4 observés avec réserves. S5–S7 ouverts. [Suivi §37](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md). [Décision Morris](decisions/2026-12-12-restitutions-obligatoires-et-lecture-progressive.md) : conserver les trois restitutions, rapport SDK et handoff obligatoires, productions Git selon mission ; lecture textuelle commune 64k progressive ; fusion/250k/campagne transport abandonnées. [Architecture §18](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md) et [registre §9](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md) : instruction de lancement alignée sur `role: review-handoff`, candidat non reçu. Publication source DEV et handoff engineering, revue puis gate de réception/promotion distinct. Aucune clôture ni promotion induite. Cette mise à jour est candidate, pas intégrée à main ; le checkpoint main du 09/12 ci-dessous reste historique.

 ## ÉTAT COURANT — 09/12/2026 — N05 intégré sur main, CI post-merge verte ; préparation N06 sans GO

diff --git a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
index 999ce617..9aa3a25b 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
@@ -194,7 +194,7 @@ export function projectCursorTransmission(input: {
     "",
     "Ces métadonnées identifient la tentative. Elles ne modifient pas la mission.",
     authority,
-    "Si un fichier a été réellement publié sur Git, indique sa référence dans un bloc ```sfia-git-piece avec exactement repository, commit (40 caractères hexadécimaux) et path. Ne déclare qu'une référence établie. Un fichier seulement local n'est pas une publication. Si aucune publication n'a eu lieu, n'ajoute pas ce bloc et signale l'impossibilité. Ce bloc ne crée aucune obligation lorsque la mission n'a pas de production Git.",
+    "Publie le Review Handoff sur Git dans le mandat autorisé, même si aucun livrable projet n'est produit. Dans le rapport, indique sa référence réelle dans un bloc ```sfia-git-piece avec repository, commit (40 caractères hexadécimaux), path et role: review-handoff. Pour chaque livrable projet réellement publié, ajoute un bloc distinct avec repository, commit et path, sans role: review-handoff. Ne déclare qu'une référence établie. Un fichier seulement local n'est pas une publication. Si une publication est impossible, n'invente pas de bloc : indique l'impossibilité et son motif.",
   ].join("\n");
 }

diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-integral-transmission.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-integral-transmission.test.ts
index 33ee5eb3..382389da 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-integral-transmission.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-integral-transmission.test.ts
@@ -7,7 +7,7 @@ import {
   readScriptedTransmission,
   __resetScriptedCursorRunsForTests,
 } from "@/domains/execution/cursor-sdk-adapter";
-import { restitutionFormatMarkdown } from "@/domains/execution/restitution-format";
+import { parseMinimalGitPieces, restitutionFormatMarkdown } from "@/domains/execution/restitution-format";
 import { transmissionFingerprint } from "@/domains/execution/technical-contract-fingerprint";
 import {
   projectCursorTransmission,
@@ -112,6 +112,9 @@ describe("integral transmission", () => {
     expect(sent.startsWith(markdown)).toBe(true);
     expect(sent).toContain("Ces métadonnées identifient la tentative");
     expect(sent).toContain("sfia-git-piece");
+    expect(sent).toContain("role: review-handoff");
+    expect(sent).toContain("même si aucun livrable projet n'est produit");
+    expect(sent).not.toContain("n'a pas de production Git");
     expect(sent).toContain("Le Pilote a confirmé l'exécution de cette version exacte");
     expect(sent).toContain("n'élargit pas le mandat");
     const unconfirmed = projectCursorTransmission({
@@ -127,6 +130,24 @@ describe("integral transmission", () => {
     expect(unconfirmed).toContain("Aucune confirmation d'exécution n'est établie");
     expect(unconfirmed).not.toContain("Le Pilote a confirmé");
     expect(transmissionFingerprint(sent)).not.toBe(transmissionFingerprint(markdown));
+    const report = [
+      "Rapport.",
+      "```sfia-git-piece",
+      "repository: acme/docs-projet",
+      `commit: ${"a".repeat(40)}`,
+      "path: docs/handoff.md",
+      "role: review-handoff",
+      "```",
+      "```sfia-git-piece",
+      "repository: acme/docs-projet",
+      `commit: ${"b".repeat(40)}`,
+      "path: docs/note.md",
+      "```",
+    ].join("\n");
+    expect(sent).toContain("role: review-handoff");
+    const pieces = parseMinimalGitPieces(report);
+    expect(pieces.find((piece) => piece.path === "docs/handoff.md")?.role).toBe("review-handoff");
+    expect(pieces.find((piece) => piece.path === "docs/note.md")?.role).toBe("production");
   });

   it("accepts only a SCRIPTED plan resolved as SCRIPTED", async () => {

```
