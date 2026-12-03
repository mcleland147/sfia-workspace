# Review Pack FULL — lot C observabilité et FinOps

Date : 2026-12-03 18:19 CET
Cycle : 8 — Delivery / implémentation
Profil : CRITICAL
Typologie : INC
Repository : mcleland147/sfia-workspace
Branche : fix/next-cognitive-investigation-efficiency
Base main : d0544f44d8d9676dbe04682948f6daf90ec3a6a7
HEAD initial : 314b827f4d1e57e15bf7e28f0bc4bc876dda7f40
Construction : c2882324b795df68b967a3325119a8bd01374664
HEAD publié : 65fc7aa43d299193114b953c90d7e5495d76c697
Arbre web de la construction et du commit documentaire : 8a8c10fa0f3736d2ceb32387f7f0a039fb7301ce
Build DEV : zzCzthHdSTnrHbr_edw9j
URL DEV : http://127.0.0.1:3100
PID DEV : 84075
Login DEV : 200
DB : sfia_next_dev, port 5433, schéma 031, aucune migration
Version : 0.0.0-dev
NO RELEASE. NOT ADOPTED.
RECETTE : http://127.0.0.1:3200, PID 96312, non modifiée
Synthesis only : NO

## Verdict

READY WITH RESERVES

Checkpoint B : B REGULARIZATION DETERMINISTICALLY VERIFIED.
Le lot C attribue les exécutions, distingue un segment non attribué, et conserve un coût token connu lorsque les frais web ne sont pas tarifés.

## B-R01 à B-R04

B-R01. La réutilisation n'intervient qu'après l'autorisation et seulement si la session est encore valable. Une session expirée est rouverte. Une restriction courante ne restitue pas l'ancien extrait. Test : B-R01 reopens a page after the session expires. PASS. Limite : transport scripté.
B-R02. L'ouverture journalise la plage de l'extrait transmis. Le PDF journalise les pages retournées. Une lecture interne depuis un offset reste partielle. Les révisions absentes ou périmées sont journalisées sans contenu. PASS dans la suite d'intégration. Limite : le PDF n'est pas rejoué sur un fichier réel.
B-R03. Un chemin listé ne couvre pas un dépôt. Un refus de document passe ses révisions en refus courant et les retire des lectures réutilisables. La lecture historique reste. Test : B-R03. PASS.
B-R04. Rejouer une observation consolidée ne rallonge pas ses notes et ne change pas l'empreinte de progression. Test : B-R04. PASS.

## CT-10 et CT-11

Les recherches, ouvertures et lectures web incrémentent des compteurs d'exécution. Une réutilisation n'est pas une ouverture. Le rattachement du probe cherche aussi les observations dont la limite porte la génération parente. La durée de génération n'est pas recopiée sur chaque requête détaillée. Un segment sans index est libellé « Observation non attribuée à un segment ». Le frais WEB_SEARCH_FEE_NOT_IN_TOKEN_TARIFF fait passer une couverture KNOWN en PARTIAL.

Exemple déterministe, pas une facture : 0,10 USD connu, 0,05 USD partiel, frais inconnus. Résultat agrégé : 0,15 USD, couverture partielle.

## Validations

- consultation-evidence-integration, provenance, projection FinOps, comptabilité E03, tarif, c16 : 72 PASS.
- c14, c19, c15, conducteur web et résiduel A : PASS au checkpoint B.
- `reattaches the same counters` : PASS lorsque l'empreinte de clé attendue correspond à la lane. Sans cette liaison, le garde de lane refuse. Le fichier de frontière d'émission n'est pas modifié.
- Build de production réussi. Login DEV 200. RECETTE inchangée.
- tsc historique : 18 erreurs hors de ce diff, non relancé intégralement dans ce cycle au-delà du typecheck du build Next.
- Fake / Real : preuves déterministes. Aucun montant fournisseur réel. Aucune campagne LIVE.

## Réserves

Deux tests unitaires historiques restent hors de ce diff. Les usages historiques non rattachés ne sont pas réécrits. Les objectifs 120 s et 360 s ne sont pas mesurés. La surface FinOps n'a pas de nouvelle structure visuelle ; le libellé de segment non attribué est produit par le service de lecture existant. Aucune capture d'une nouvelle maquette.

## Décision attendue

Morris statue sur la réception du lot C et sur l'ouverture d'une qualification intégrée. Aucun GO LIVE n'est demandé.

## Diff 314b827f..65fc7aa4

diff --git a/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md b/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
index eba0f893..cba04f49 100644
--- a/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
+++ b/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
@@ -271,4 +271,4 @@ Réserves d'exit : disponibilité compte/efforts et SDK réel NON OBSERVÉS ; co

 **Verdict : TECHNICAL DESIGN DOCUMENTED — CORE OPTIONS VALIDATED — READY FOR BOUNDED DELIVERY CONTRACT PREPARATION — NO RUNTIME EFFECT.**

-As-built 03/12/2026, finalisation du lot B. Les outils web, Git et documentaires écrivent l'empreinte, les plages et le résultat réellement observés. Une page tronquée reste partielle. Une restriction sans version bloque une redécouverte. L'inventaire ne transfère pas la couverture d'un dépôt ou d'une version à un autre. Les plages incluses ne comptent pas comme un progrès. Le bloc de reprise garde d'abord les questions, le travail restant, les conclusions et les restrictions. Une question ciblée peut s'appuyer sur un extrait probant. Le lot C n'est pas commencé.
+As-built 03/12/2026, lot C. Les outils web, Git et documentaires écrivent l'empreinte, les plages et le résultat réellement observés. Une session expirée peut être rouverte. Une restriction de document reste opposable à ses révisions. Les compteurs web comptent les exécutions. Une observation sans segment n'est pas rangée dans le premier segment. Un frais de recherche web non tarifé laisse l'estimation en couverture partielle : le montant token connu est conservé et n'est pas présenté comme un total complet. Aucune seconde comptabilité. Aucun appel Admin API.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md b/projects/sfia-studio-next/conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md
index 1784294f..622a9f7d 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md
@@ -1,6 +1,6 @@
 # SFIA Studio Next — Allocation cognitive adaptative, recherche WEB sécurisée et FinOps

-> **Suivi fonctionnel — 03/12/2026, finalisation du lot B.** Les outils transmettent l'empreinte, les plages et les restrictions réellement observées. Une ouverture tronquée n'est pas une lecture complète. Nora peut répondre à une question ciblée à partir d'un extrait probant et approfondir lorsque cet extrait ne suffit pas. Les objectifs 120 s et 360 s restent indicatifs et non mesurés en LIVE. Ce suivi ne modifie pas le contrat validé.
+> **Suivi fonctionnel — 03/12/2026, lot C.** Le Pilote voit une estimation Studio, sa couverture, et les frais web lorsqu'ils restent non déterminés. Une page déjà observée peut être rouverte si la session n'est plus valable. Les objectifs 120 s et 360 s restent indicatifs et non mesurés en LIVE. Ce suivi ne modifie pas le contrat validé.

 > **Addendum validé en contenu — 03/12/2026 : efficience des investigations.** Le [contrat d'efficience v1.0](../architecture-technique/nora/contrat-efficience-investigations-cognitives.md) et la [décision Morris](../governance/decisions/2026-12-03-efficience-investigations-cognitives.md) précisent ce contrat sans changer l'allocation admise ni la doctrine. Baseline main d0544f44 ; candidat RECETTE 50c4bce3 ; documentation candidate non mergée. Suffisance cognitive relative à l'objectif, progression par valeur utile, continuation autonome et restitution proportionnée s'appliquent aux consultations internes, Git, WEB et mixtes. Couverture, readiness contractuelle et achèvement restent distincts ; aucune source découverte ne devient obligation automatique de lecture. Préserver acquis et provenance ; relectures justifiées possibles. FinOps : attribution par travail, compteurs de frontières distincts, charge cumulée et fenêtre distinguées, coût connu/UNKNOWN. Enveloppes et protections maintenues. Trois lots/cycles distincts séquentiels : A — conduite, progression et terminaison ; B — consultations, réutilisation et provenance ; C — observabilité et FinOps. Revue et gate Morris entre lots ; candidat DEV publié par lot sous GO Git borné + FULL handoff ; qualification commune DEV après C. Objectifs indicatifs validés : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable, jamais des limites d'exécution. Aucun mandat de delivery encore autorisé. Le contrat détaillé prévaut pour ce chantier sur propositions historiques incompatibles. Pas de nouvelle preuve ni implémentation.

diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md b/projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md
index 11823272..912dfff0 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md
@@ -2,7 +2,7 @@

 ## Checkpoint courant — 03/12/2026 : correction d'efficience, trois lots validés

-Lot B a une correction d'intégration des preuves pour revue, après le candidat `ef419bb8` (construction `ffa9999e`, build DEV `Qt-svThAHDedWdoj0eLvG`). Les producteurs transmettent l'empreinte, les plages et les restrictions. L'inventaire ne confond plus deux dépôts. Le lot C n'est pas commencé. La première livraison B partait du candidat `4fbae98e`. Lot A est reçu avec réserves. Le lot C n'est pas commencé. Lot A a une correction résiduelle pour revue (construction `a468e06f`, build DEV `2z6tr3HFzUsY8UE00S-L1`) après le candidat `1f110132`. La finalisation précédente reste (construction `30495bf0`, build `0dKMLHXJ1teiSK_XbWhhN`) : la continuation réutilise la qualification applicable, et un objectif insuffisant n'est plus déclaré achevé. Ce n'est pas une acceptation Morris. Le lot C FinOps n'est pas commencé. La première construction reste `f10b5b41`. Diagnostic accepté avec réserves, [handoff FULL](https://github.com/mcleland147/sfia-workspace/blob/dfd8ce89b93a4cdc418195f17bd8174ed806df99/sfia-review-handoff/latest-chatgpt-review.md). Durées rapportées : N02-06 92 s, N02-07 438 s, MaintiPlan T08 13 min 34 s ; dossier interne v1 68 s. Continuation synthétique démontrée, recherches Terra répétées, charge cumulée distincte d'une fenêtre, usages Terra orphelins et frais hébergés non valorisés. Les 34 requêtes/922798 tokens/0,23 USD couvrent le travail repris, pas la seule relance ; nombre exact de recherches et latence Nora incomplets. Neuf usages non rattachés sur les deux tours, 0,186 USD estimé ; coût complet et rapprochement Analytics 0,84 USD journée restent incomplets. Aucune erreur de facturation fournisseur établie.
+Le lot C est livré pour revue, construction `c2882324`, build DEV `zzCzthHdSTnrHbr_edw9j`, après la régularisation déterministe de B sur la base `314b827f`. Les appels web sont comptés à part des sources, et un frais web non tarifé ne transforme pas le coût token connu en total complet. La première livraison B reste `ffa9999e`, à partir du candidat `4fbae98e`. Lot A est reçu avec réserves. Le lot C n'est pas commencé. Lot A a une correction résiduelle pour revue (construction `a468e06f`, build DEV `2z6tr3HFzUsY8UE00S-L1`) après le candidat `1f110132`. La finalisation précédente reste (construction `30495bf0`, build `0dKMLHXJ1teiSK_XbWhhN`) : la continuation réutilise la qualification applicable, et un objectif insuffisant n'est plus déclaré achevé. Ce n'est pas une acceptation Morris. Le lot C FinOps n'est pas commencé. La première construction reste `f10b5b41`. Diagnostic accepté avec réserves, [handoff FULL](https://github.com/mcleland147/sfia-workspace/blob/dfd8ce89b93a4cdc418195f17bd8174ed806df99/sfia-review-handoff/latest-chatgpt-review.md). Durées rapportées : N02-06 92 s, N02-07 438 s, MaintiPlan T08 13 min 34 s ; dossier interne v1 68 s. Continuation synthétique démontrée, recherches Terra répétées, charge cumulée distincte d'une fenêtre, usages Terra orphelins et frais hébergés non valorisés. Les 34 requêtes/922798 tokens/0,23 USD couvrent le travail repris, pas la seule relance ; nombre exact de recherches et latence Nora incomplets. Neuf usages non rattachés sur les deux tours, 0,186 USD estimé ; coût complet et rapprochement Analytics 0,84 USD journée restent incomplets. Aucune erreur de facturation fournisseur établie.

 Morris valide le [contrat d'efficience v1.0](../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md) et son séquencement. Trois lots/cycles distincts séquentiels : A — conduite, progression et terminaison ; B — consultations, réutilisation et provenance ; C — observabilité et FinOps. Revue et gate Morris entre lots ; candidat DEV publié par lot sous GO Git borné + FULL handoff ; qualification commune DEV après C. Objectifs indicatifs validés : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable, jamais des limites d'exécution. Aucun mandat de delivery encore autorisé. Les anciens travaux allocation/WEB/FinOps conservent leurs décisions et réserves ; le nouveau découpage ne remplace pas les macro-jalons ML5. Lot A à préparer après GO Morris ; B/C planifiés ; N03 ON HOLD, R5 IN PROGRESS, ML5 OPEN, R6 NOT STARTED. Pas de modification runtime.

diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md b/projects/sfia-studio-next/construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md
index eeafde2c..0dbd8b0f 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md
@@ -2,7 +2,7 @@

 ## Checkpoint courant — 03/12/2026 : pause de qualification après N02

-Lot B a une correction d'intégration des preuves pour revue, construction `986101cc`, build DEV `HAQwdkR8lqe1e_k1D-tZa`, après le candidat `ef419bb8`. La première livraison reste `ffa9999e`, à partir du candidat `4fbae98e`. Lot A est reçu avec réserves. Le lot C n'est pas commencé. Lot A (conduite, progression, terminaison) a une correction résiduelle pour revue, construction `a468e06f`, à partir du candidat `1f110132`. La finalisation `30495bf0` reste dans l'historique. Ce n'est pas une acceptation Morris, ni le début des lots B ou C, ni une qualification intégrée. La première construction `f10b5b41` reste dans l'historique. Les deux fichiers d'exécution modifiés dès cette première construction sont désormais explicitement autorisés ; le dépassement de périmètre constaté alors n'est pas effacé. N01 et N02 reçus avec réserves ; diagnostic d'efficience accepté avec réserves. Le [contrat d'efficience v1.0](../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md) et la [décision Morris](../../governance/decisions/2026-12-03-efficience-investigations-cognitives.md) fixent la correction avant N03. Trois lots/cycles distincts séquentiels : A — conduite, progression et terminaison ; B — consultations, réutilisation et provenance ; C — observabilité et FinOps. Revue et gate Morris entre lots ; candidat DEV publié par lot sous GO Git borné + FULL handoff ; qualification commune DEV après C. Objectifs indicatifs validés : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable, jamais des limites d'exécution. Aucun mandat de delivery encore autorisé. Le cadrage métier Intervenio reste actif. Réserves historiques L1/L2, C4-R01/R04, REAL et conditions propres de réception inchangées. Les tableaux du 02/12 ci-dessous sont historiques pour le checkpoint de campagne ; aucun nouveau delivery, aucune clôture ML5 ou réalisation externe autorisée.
+Le lot C est livré pour revue, construction `c2882324`, build DEV `zzCzthHdSTnrHbr_edw9j`. La régularisation B est vérifiée de façon déterministe sur la base `314b827f`. La correction d'intégration précédente reste `986101cc`, après `ef419bb8`. La première livraison reste `ffa9999e`, à partir du candidat `4fbae98e`. Lot A est reçu avec réserves. Le lot C n'est pas commencé. Lot A (conduite, progression, terminaison) a une correction résiduelle pour revue, construction `a468e06f`, à partir du candidat `1f110132`. La finalisation `30495bf0` reste dans l'historique. Ce n'est pas une acceptation Morris, ni le début des lots B ou C, ni une qualification intégrée. La première construction `f10b5b41` reste dans l'historique. Les deux fichiers d'exécution modifiés dès cette première construction sont désormais explicitement autorisés ; le dépassement de périmètre constaté alors n'est pas effacé. N01 et N02 reçus avec réserves ; diagnostic d'efficience accepté avec réserves. Le [contrat d'efficience v1.0](../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md) et la [décision Morris](../../governance/decisions/2026-12-03-efficience-investigations-cognitives.md) fixent la correction avant N03. Trois lots/cycles distincts séquentiels : A — conduite, progression et terminaison ; B — consultations, réutilisation et provenance ; C — observabilité et FinOps. Revue et gate Morris entre lots ; candidat DEV publié par lot sous GO Git borné + FULL handoff ; qualification commune DEV après C. Objectifs indicatifs validés : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable, jamais des limites d'exécution. Aucun mandat de delivery encore autorisé. Le cadrage métier Intervenio reste actif. Réserves historiques L1/L2, C4-R01/R04, REAL et conditions propres de réception inchangées. Les tableaux du 02/12 ci-dessous sont historiques pour le checkpoint de campagne ; aucun nouveau delivery, aucune clôture ML5 ou réalisation externe autorisée.

 | Champ | Valeur |
 |---|---|
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 8abe6d9e..8fc67abe 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,21 @@
+## delivery_id: DELIV-2026-12-03-STUDIO-NEXT-INVESTIGATION-OBSERVABILITY-FINOPS
+
+- **date_local**: 2026-12-03 (Europe/Paris)
+- **lane**: DEV `127.0.0.1:3100`, base `sfia_next_dev` port 5433. RECETTE PID 96312 non modifiée.
+- **branch**: `fix/next-cognitive-investigation-efficiency`
+- **base_main**: `d0544f44d8d9676dbe04682948f6daf90ec3a6a7`
+- **head_initial**: `314b827f4d1e57e15bf7e28f0bc4bc876dda7f40`
+- **construction_sha**: `c2882324b795df68b967a3325119a8bd01374664`
+- **web_tree**: `8a8c10fa0f3736d2ceb32387f7f0a039fb7301ce`
+- **build_id**: `zzCzthHdSTnrHbr_edw9j`
+- **schema_revision**: inchangé, `031`. Aucune migration.
+- **scope**: régularisation B-R01 à B-R04, puis lot C. Une page déjà vue peut être rouverte si la session n'est plus valable. Une restriction de document s'applique à ses révisions. Les notes réinjectées ne se dupliquent pas. Les appels web comptent les exécutions, pas les sources du journal. Un segment absent n'est pas le segment zéro. Un frais web non tarifé laisse le coût token en couverture partielle.
+- **checkpoint_b**: B REGULARIZATION DETERMINISTICALLY VERIFIED. Preuves dans `consultation-evidence-integration.test.ts`, provenance, c14, c19, c15, c16 et conducteur web.
+- **preuves_c**: projection FinOps, comptabilité d'usage et tarif. Exemple déterministe : 0,10 connu + 0,05 partiel + frais inconnus = 0,15 en couverture partielle. Aucun appel OpenAI, WEB LIVE ou Admin API.
+- **reserves**: deux échecs unitaires historiques hors diff. Dix-huit erreurs TypeScript historiques. Le test `reattaches the same counters` passe lorsque l'empreinte de clé attendue correspond à la lane ; sans cette liaison il est refusé par le garde de lane. Durées LIVE non mesurées. Les neuf usages historiques non rattachés ne sont pas réécrits. NO RELEASE. NOT ADOPTED.
+- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED
+- **note_sha**: le SHA de ce commit documentaire n'est pas inscrit ici. L'arbre web est celui de `c2882324`. Ce commit ne modifie pas `web/`.
+
 ## delivery_id: DELIV-2026-12-03-STUDIO-NEXT-INVESTIGATION-CONSULTATION-FINALIZATION

 - **date_local**: 2026-12-03 (Europe/Paris)
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 3fb1a4a7..41317b77 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,6 +1,6 @@
 # SFIA Studio Next — Living Roadmap

-## ÉTAT COURANT — 3 DÉCEMBRE 2026 : lot B livré pour revue
+## ÉTAT COURANT — 3 DÉCEMBRE 2026 : lot C livré pour revue

 **Nature :** Morris a reçu le lot A avec réserves et a ouvert le lot B dans le même cycle, avec la régularisation de continuité. Les consultations conservent leurs preuves et ne présentent pas une découverte comme une lecture. Le lot C reste fermé. Pas de LIVE, pas de RECETTE, pas de release.

@@ -8,12 +8,12 @@
 |---|---|
 | Branche | `fix/next-cognitive-investigation-efficiency` depuis main d0544f44 |
 | HEAD initial de ce lot | `4fbae98e38c0dc0141af968029b5734f5f29b80f` |
-| Construction | `986101ccdc9e4f3dccbb382f4c4c96fbe012abf2` |
-| Arbre web | `aa1859d9e9143dc452be651eddd347a081eae658` |
-| Build DEV | `HAQwdkR8lqe1e_k1D-tZa` |
+| Construction | `c2882324b795df68b967a3325119a8bd01374664` |
+| Arbre web | `8a8c10fa0f3736d2ceb32387f7f0a039fb7301ce` |
+| Build DEV | `zzCzthHdSTnrHbr_edw9j` |
 | Lot A | ACCEPTED WITH RESERVES — FOR CONSTRUCTION CONTINUATION |
-| Lot B | CORRECTION SOUMISE — REVUE EN ATTENTE |
-| Lot C | PLANNED — NOT STARTED |
+| Lot B | ACCEPTED WITH RESERVES — régularisation déterministe vérifiée |
+| Lot C | LIVRÉ POUR REVUE — pas de réception |

 ## ÉTAT PRÉCÉDENT — correction résiduelle du lot A

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
index 8299731e..29a94bce 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
@@ -650,6 +650,14 @@ export async function readProjectDocumentRevision(
   }

   if (!rev) {
+    recordToolSource(scope.sourceJournal, {
+      kind: "D4",
+      ref: input.revisionId
+        ? `document:${owned.id}/revision:${input.revisionId}`
+        : `document:${owned.id}`,
+      coverage: "DENIED",
+      notes: "REVISION_NOT_FOUND",
+    });
     return {
       status: "NOT_FOUND" as const,
       reason: "REVISION_NOT_FOUND",
@@ -683,6 +691,13 @@ export async function readProjectDocumentRevision(
       source_version: `v${rev.revisionNumber}`,
       meta: { revision_status: rev.status, chars_charged: charsCharged },
     });
+    recordToolSource(scope.sourceJournal, {
+      kind: "D4",
+      ref: `document:${owned.id}/revision:${rev.id}`,
+      versionOrSha: `v${rev.revisionNumber}`,
+      coverage: "STALE",
+      notes: "REVISION_NOT_AVAILABLE",
+    });
     return { ...denied, charsCharged };
   }

@@ -690,10 +705,13 @@ export async function readProjectDocumentRevision(
   const offset = Math.max(input.charOffset ?? 0, 0);
   const slice = rev.contentMarkdown.slice(offset);
   const trimmed = trimChars(slice, maxChars);
+  const reachedEnd = offset + trimmed.text.length >= rev.contentMarkdown.length;
+  const readCoverage: ToolCoverage =
+    offset > 0 || !reachedEnd || trimmed.coverage !== "COMPLETE" ? "PARTIAL" : "COMPLETE";

   const result = {
     status: "AVAILABLE" as const,
-    coverage: trimmed.coverage,
+    coverage: readCoverage,
     documentId: owned.id,
     title: owned.title,
     revisionId: rev.id,
@@ -704,7 +722,7 @@ export async function readProjectDocumentRevision(
     charOffset: offset,
     contentExcerpt: trimmed.text,
     contentLength: rev.contentMarkdown.length,
-    complete: trimmed.coverage === "COMPLETE" && offset === 0,
+    complete: readCoverage === "COMPLETE",
     note:
       trimmed.coverage === "PARTIAL"
         ? "Extrait partiel — ne pas citer comme lecture exhaustive"
@@ -736,10 +754,10 @@ export async function readProjectDocumentRevision(
     ref: result.resource_ref,
     title: owned.title,
     versionOrSha: `v${rev.revisionNumber}`,
-    coverage: trimmed.coverage,
+    coverage: readCoverage,
     ranges:
-      trimmed.coverage === "PARTIAL" || offset > 0
-        ? [`c${offset}-${offset + trimmed.text.length}`]
+      trimmed.text.length > 0
+        ? [`c:${offset}-${offset + trimmed.text.length - 1}`]
         : undefined,
     notes: "read_project_document_revision",
   });
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/investigation-continuation.ts b/projects/sfia-studio-next/web/src/domains/conversation/investigation-continuation.ts
index 2cdf158f..0e5591c7 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/investigation-continuation.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/investigation-continuation.ts
@@ -75,11 +75,19 @@ export function formatInvestigationContinuationContext(
   const refs = referencedIds(state);
   const rank = (source: InvestigationSourceRef) =>
     refs.has(source.ref) ? 0 : 1;
+  const blocked = (source: InvestigationSourceRef) =>
+    state.sources.some(
+      (item) =>
+        item.kind === source.kind &&
+        item.coverage === "DENIED" &&
+        !(item.versionOrSha ?? "").trim() &&
+        source.ref.startsWith(`${item.ref}/`),
+    );
   const restricted = state.sources.filter((s) =>
-    s.coverage === "DENIED" || s.coverage === "STALE" || s.coverage === "CONTRADICTORY",
+    s.coverage === "DENIED" || s.coverage === "STALE" || s.coverage === "CONTRADICTORY" || blocked(s),
   );
   const consulted = state.sources
-    .filter((s) => s.coverage === "CONSULTED" || s.coverage === "VERIFIED")
+    .filter((s) => (s.coverage === "CONSULTED" || s.coverage === "VERIFIED") && !blocked(s))
     .sort((a, b) => rank(a) - rank(b));
   const partial = state.sources.filter((s) => s.coverage === "PARTIAL");
   const discovered = state.sources.filter((s) => s.coverage === "DISCOVERED");
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts b/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
index fac1d414..8475d1dd 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
@@ -111,6 +111,17 @@ export function mergeSourceObservations(
     return (prior.versionOrSha ?? "").trim() === incomingVersion;
   });
   const prior = index >= 0 ? sources[index]! : null;
+  if (
+    prior &&
+    prior.coverage === incoming.coverage &&
+    (prior.lastAttempt ?? prior.coverage) === (incoming.lastAttempt ?? incoming.coverage) &&
+    (prior.notes ?? "") === (incoming.notes ?? "") &&
+    (prior.historicalCoverage ?? null) === (incoming.historicalCoverage ?? prior.historicalCoverage ?? null) &&
+    JSON.stringify(prior.ranges ?? []) ===
+      JSON.stringify(unionObservedRanges(prior.ranges, incoming.ranges))
+  ) {
+    return sources;
+  }
   const attempt = incoming.lastAttempt ?? incoming.coverage;
   const historical = strongestReading(
     prior?.historicalCoverage,
@@ -121,9 +132,9 @@ export function mergeSourceObservations(
   const versionlessDenial = sources.some(
     (item) =>
       item.kind === incoming.kind &&
-      item.ref === incoming.ref &&
       !(item.versionOrSha ?? "").trim() &&
-      item.coverage === "DENIED",
+      item.coverage === "DENIED" &&
+      (item.ref === incoming.ref || incoming.ref.startsWith(`${item.ref}/`)),
   );
   let current = attempt;
   if (
@@ -156,19 +167,44 @@ export function mergeSourceObservations(
     lastAttempt: attempt,
     ranges: unionObservedRanges(prior?.ranges, incoming.ranges),
     title: incoming.title || prior?.title,
-    notes:
-      [
-        prior?.notes,
-        incoming.notes,
-        prior && prior.coverage !== current ? `${prior.coverage}->${current}` : null,
-      ]
-        .filter(Boolean)
-        .join("; ") || undefined,
+    notes: joinObservationNotes(
+      prior?.notes,
+      incoming.notes,
+      prior && prior.coverage !== current ? `${prior.coverage}->${current}` : null,
+    ),
   };
-  if (index < 0) return [...sources, merged];
-  const copy = sources.slice();
-  copy[index] = merged;
-  return copy;
+  let next = index < 0 ? [...sources, merged] : sources.slice();
+  if (index >= 0) next[index] = merged;
+  if (incoming.coverage === "DENIED" && !(incoming.versionOrSha ?? "").trim()) {
+    next = next.map((item) => {
+      if (item.kind !== incoming.kind || item.ref === incoming.ref) return item;
+      if (!item.ref.startsWith(`${incoming.ref}/`)) return item;
+      if (item.coverage === "DENIED") return item;
+      return {
+        ...item,
+        historicalCoverage: strongestReading(item.historicalCoverage, item.coverage),
+        coverage: "DENIED" as SourceCoverage,
+        lastAttempt: "DENIED" as SourceCoverage,
+        notes: joinObservationNotes(item.notes, "restriction de la source entière"),
+      };
+    });
+  }
+  return next;
+}
+
+function joinObservationNotes(...parts: Array<string | null | undefined>): string | undefined {
+  const seen = new Set<string>();
+  const out: string[] = [];
+  for (const part of parts) {
+    if (!part) continue;
+    for (const piece of part.split(";")) {
+      const trimmed = piece.trim();
+      if (!trimmed || seen.has(trimmed)) continue;
+      seen.add(trimmed);
+      out.push(trimmed);
+    }
+  }
+  return out.length > 0 ? out.join("; ") : undefined;
 }

 /**
@@ -229,6 +265,9 @@ export function coverageForListedKey(
     return canonicalSourcePathKey(source.ref) === key;
   });
   if (matches.length === 0) return undefined;
+  if (matches.some((source) => /^git-(?:file|pdf):/i.test(source.ref)) && !/^git-(?:file|pdf):/i.test(key)) {
+    return undefined;
+  }
   const repos = new Set(matches.map((source) => source.ref.split(":")[1] ?? source.ref));
   const paths = new Set(
     matches.map((source) => {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 44d786cd..5e64864f 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -162,6 +162,7 @@ export type NoraGenerateResult = {
    * Never synthesize from toolCallsObserved count alone.
    */
   observedToolSources?: import("./investigation-state").InvestigationSourceRef[];
+  toolOperations?: import("./tool-source-journal").ToolOperationCounts;
   coverageNotes?: string;
   /** CKI delivery level actually observed for this generation. */
   ckiDelivery?: string;
@@ -843,6 +844,7 @@ async function fixtureReply(
       toolCallsObserved,
       d4CharsReturned,
       observedToolSources: sourceJournal.entries.slice(),
+      toolOperations: { ...sourceJournal.operations },
       coverageNotes: toolNotes || undefined,
       qualification: failed,
     };
@@ -894,6 +896,7 @@ async function fixtureReply(
     toolCallsObserved,
     d4CharsReturned,
     observedToolSources: sourceJournal.entries.slice(),
+      toolOperations: { ...sourceJournal.operations },
     coverageNotes: toolNotes || undefined,
     qualification,
   };
@@ -1168,6 +1171,8 @@ async function runLiveWithToolsInner(
             input.toolScope?.activityContext?.ownerPilotId ??
             null,
           segmentIndex: input.segmentIndex ?? null,
+          turnId: input.toolScope?.activityContext?.turnCommandId ?? null,
+          parentGenerationId: generationId,
         },
       });
       tools = [...tools, ...webTools];
@@ -1268,6 +1273,7 @@ async function runLiveWithToolsInner(
         toolCallsObserved: plan.calls,
         d4CharsReturned: 0,
         observedToolSources: sourceJournal.entries.slice(),
+      toolOperations: { ...sourceJournal.operations },
         qualification: {
           ...unavailableQualification("REALIZATION_ANALYSIS_SUBSTITUTE"),
           workDisposition: "COMPLETE",
@@ -1974,6 +1980,7 @@ async function runLiveWithToolsInner(
     toolCallsObserved,
     d4CharsReturned,
     observedToolSources: sourceJournal.entries.slice(),
+      toolOperations: { ...sourceJournal.operations },
     usage: providerUsage,
     qualification,
     cursorContractProduction: submittedProduction,
@@ -2121,6 +2128,7 @@ export async function generateNoraReply(input: NoraGenerateInput): Promise<NoraG
         toolCallsObserved: plan.calls,
         d4CharsReturned: 0,
         observedToolSources: sourceJournal.entries.slice(),
+      toolOperations: { ...sourceJournal.operations },
         qualification: {
           ...unavailableQualification("REALIZATION_ANALYSIS_SUBSTITUTE"),
           workDisposition: "COMPLETE",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/public-web-page-session.ts b/projects/sfia-studio-next/web/src/domains/conversation/public-web-page-session.ts
index d7e163d1..6f980eb2 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/public-web-page-session.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/public-web-page-session.ts
@@ -546,6 +546,7 @@ export function searchWebPageSession(input: {
       searchScope: "EXTRACTED_PAGES_ONLY" | "HTML_TEXT";
       extractedPages?: number[];
       pageCount?: number;
+      contentFingerprint?: string;
     }
   | { ok: false; reason: string } {
   const session = getWebPageSession(input.scope, input.url);
@@ -604,6 +605,7 @@ export function searchWebPageSession(input: {
       searchScope: "EXTRACTED_PAGES_ONLY",
       extractedPages: session.extractedPages,
       pageCount: session.pageCount,
+      contentFingerprint: session.contentFingerprint,
     };
   }

@@ -621,7 +623,13 @@ export function searchWebPageSession(input: {
     });
     idx = found + q.length;
   }
-  return { ok: true, hits, limits, searchScope: "HTML_TEXT" };
+  return {
+    ok: true,
+    hits,
+    limits,
+    searchScope: "HTML_TEXT",
+    contentFingerprint: session.contentFingerprint,
+  };
 }

 export function __resetWebPageSessionsForTests() {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/public-web-search-frontier.ts b/projects/sfia-studio-next/web/src/domains/conversation/public-web-search-frontier.ts
index 1a68dea7..e39ca2c6 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/public-web-search-frontier.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/public-web-search-frontier.ts
@@ -19,7 +19,7 @@ import {
 } from "./provider-emission-frontier";
 import { sanitizePublicWebQuery } from "./web-search-sanitize";
 import type { ToolSourceJournal } from "./tool-source-journal";
-import { recordToolSource } from "./tool-source-journal";
+import { noteToolOperation, recordToolSource } from "./tool-source-journal";

 export type OutboundWebRequest = {
   at: string;
@@ -327,6 +327,8 @@ export async function executePublicWebSearch(input: {
     conversationId?: string | null;
     ownerPilotId?: string | null;
     segmentIndex?: number | null;
+    turnId?: string | null;
+    parentGenerationId?: string | null;
   };
   env?: NodeJS.ProcessEnv | Record<string, string | undefined>;
   /** Deterministic tests only. Production uses the frontier client. */
@@ -458,6 +460,8 @@ async function executeDirectPublicWebSearch(
     conversationId?: string | null;
     ownerPilotId?: string | null;
     segmentIndex?: number | null;
+    turnId?: string | null;
+    parentGenerationId?: string | null;
   },
   transport?: typeof fetch,
 ): Promise<{
@@ -612,6 +616,7 @@ async function executeDirectPublicWebSearch(
         conversationId: finops?.conversationId ?? null,
         ownerPilotId: finops?.ownerPilotId ?? null,
         segmentIndex: finops?.segmentIndex ?? null,
+        turnId: finops?.turnId ?? null,
         modelRequested,
         modelApplied: null,
         durationMs: Date.now() - started,
@@ -625,7 +630,13 @@ async function executeDirectPublicWebSearch(
           callOrdinal: 0,
         }),
         errorCategory: String((e as Error)?.message ?? e).slice(0, 120),
-        limits: ["WEB_SEARCH_DIRECT_FAILED", "USAGE_UNCERTAIN"],
+        limits: [
+          "WEB_SEARCH_DIRECT_FAILED",
+          "USAGE_UNCERTAIN",
+          ...(finops?.parentGenerationId
+            ? [`PARENT_GENERATION:${finops.parentGenerationId}`]
+            : []),
+        ],
         costCoverage: "UNKNOWN",
         estimatedCostUsd: null,
       });
@@ -661,6 +672,7 @@ async function executeDirectPublicWebSearch(
       conversationId: finops?.conversationId ?? null,
       ownerPilotId: finops?.ownerPilotId ?? null,
       segmentIndex: finops?.segmentIndex ?? null,
+      turnId: finops?.turnId ?? null,
       modelRequested,
       durationMs: Date.now() - started,
       callOrdinal: 0,
@@ -669,6 +681,9 @@ async function executeDirectPublicWebSearch(
           ? "WEB_SEARCH_NUM_REQUESTS_UNVERIFIED"
           : `WEB_SEARCH_NUM_REQUESTS:${searchRequests}`,
         "WEB_SEARCH_FEE_NOT_IN_TOKEN_TARIFF",
+        ...(finops?.parentGenerationId
+          ? [`PARENT_GENERATION:${finops.parentGenerationId}`]
+          : []),
       ],
     });
     finopsPersisted = true;
@@ -1448,6 +1463,8 @@ export async function buildPublicWebFrontierTools(input: {
     conversationId?: string | null;
     ownerPilotId?: string | null;
     segmentIndex?: number | null;
+    turnId?: string | null;
+    parentGenerationId?: string | null;
   };
 }) {
   const { tool } = await import("@openai/agents");
@@ -1468,11 +1485,18 @@ export async function buildPublicWebFrontierTools(input: {
     for (const s of input.sourceJournal.entries) {
       if (s.kind === "WEB" && s.ref && s.notes !== "pilot_url_candidate_unauth") {
         // Prior CONSULTED/DISCOVERED from authorized search only.
+        const deniedWeb = new Set(
+          (input.sourceJournal?.entries ?? [])
+            .filter((entry) => entry.kind === "WEB" && entry.coverage === "DENIED")
+            .map((entry) => normalizeDiscoveredWebUrl(entry.ref))
+            .filter((entry): entry is string => Boolean(entry)),
+        );
         if (
-          s.coverage === "CONSULTED" ||
+          !deniedWeb.has(normalizeDiscoveredWebUrl(s.ref) ?? "") &&
+          (s.coverage === "CONSULTED" ||
           s.coverage === "VERIFIED" ||
           s.coverage === "PARTIAL" ||
-          (s.coverage === "DISCOVERED" && webSearchDiscoveryNote(s.notes))
+          (s.coverage === "DISCOVERED" && webSearchDiscoveryNote(s.notes)))
         ) {
           const n = normalizeDiscoveredWebUrl(s.ref);
           if (n) discoveredUrls.add(n);
@@ -1497,6 +1521,7 @@ function webReadObservation(input: {
     input.coverage === "PARTIAL" ||
     input.sourceTruncated === true ||
     limits.includes("PAGE_NOT_FULLY_CONSULTED") ||
+    limits.includes("NOT_FULLY_CONSULTED") ||
     limits.includes("EXCERPT_TRUNCATED") ||
     limits.includes("SOURCE_BYTES_TRUNCATED");
   const ranges: string[] = [];
@@ -1543,6 +1568,7 @@ function webReadObservation(input: {
           privateContextMarkers: markers,
           finops: input.finops,
         });
+        noteToolOperation(input.sourceJournal, "webSearch");
         if (result.status === "AVAILABLE") {
           input.budget.remainingCalls -= 1;
         }
@@ -1600,22 +1626,6 @@ function webReadObservation(input: {
             mode: webMode(),
           };
         }
-        const already = (input.sourceJournal?.entries ?? []).find(
-          (entry) =>
-            entry.kind === "WEB" &&
-            entry.ref === preview &&
-            (entry.coverage === "PARTIAL" || entry.coverage === "CONSULTED"),
-        );
-        if (already) {
-          return {
-            status: "AVAILABLE",
-            coverage: already.coverage,
-            url: preview,
-            excerpt: already.notes ?? "",
-            limits: ["ALREADY_OBSERVED", "NO_ADDITIONAL_OPEN"],
-            mode: webMode(),
-          };
-        }
         let authorized = discoveredUrls.has(preview);
         if (!authorized && args.pilotExplicitOpen === true) {
           // Provenance: URL must be a this-turn pilot candidate (explicit pilotText extract).
@@ -1650,7 +1660,46 @@ function webReadObservation(input: {
             mode: webMode(),
           };
         }
+        const already = (input.sourceJournal?.entries ?? []).find(
+          (entry) =>
+            entry.kind === "WEB" &&
+            entry.ref === preview &&
+            (entry.coverage === "PARTIAL" || entry.coverage === "CONSULTED"),
+        );
+        const blocked = (input.sourceJournal?.entries ?? []).some(
+          (entry) => entry.kind === "WEB" && entry.ref === preview && entry.coverage === "DENIED",
+        );
+        if (blocked) {
+          return {
+            status: "DENIED",
+            coverage: "DENIED",
+            url: preview,
+            excerpt: "",
+            limits: ["SOURCE_RESTRICTION_CURRENT"],
+            mode: webMode(),
+          };
+        }
+        const scope = resolveOpenSessionScope({
+          cognitiveWorkId: input.finops?.cognitiveWorkId ?? null,
+          projectId: input.finops?.projectId ?? null,
+          ownerPilotId: input.finops?.ownerPilotId ?? null,
+        });
+        const { getWebPageSession } = await import("./public-web-page-session");
+        const live = scope ? getWebPageSession(scope, preview) : null;
+        const sessionUsable = Boolean(live && Date.parse(live.expiresAt) > Date.now());
+        if (already && sessionUsable && args.pilotExplicitOpen !== true) {
+          noteToolOperation(input.sourceJournal, "webReuse");
+          return {
+            status: "AVAILABLE",
+            coverage: already.coverage,
+            url: preview,
+            excerpt: "",
+            limits: ["ALREADY_OBSERVED", "NO_ADDITIONAL_OPEN"],
+            mode: webMode(),
+          };
+        }
         input.budget.remainingCalls -= 1;
+        noteToolOperation(input.sourceJournal, "webOpen");
         const result = await executePublicWebOpenPage({
           url: args.url,
           allowedUrls: [...discoveredUrls],
@@ -1659,7 +1708,12 @@ function webReadObservation(input: {
           ownerPilotId: input.finops?.ownerPilotId ?? null,
         });
         if (result.status === "AVAILABLE") {
-          const observed = webReadObservation(result);
+          const returnedChars = result.excerpt?.length ?? 0;
+          const observed = webReadObservation({
+            ...result,
+            from: returnedChars > 0 ? 0 : undefined,
+            to: returnedChars > 0 ? returnedChars - 1 : undefined,
+          });
         recordToolSource(input.sourceJournal, {
             kind: "WEB",
             ref: result.url,
@@ -1712,6 +1766,7 @@ function webReadObservation(input: {
           };
         }
         input.budget.remainingCalls -= 1;
+        noteToolOperation(input.sourceJournal, "webRead");
         const { readWebPageProgressive } = await import(
           "./public-web-page-session"
         );
@@ -1801,6 +1856,7 @@ function webReadObservation(input: {
           };
         }
         input.budget.remainingCalls -= 1;
+        noteToolOperation(input.sourceJournal, "webRead");
         const { readWebPdfPages } = await import("./public-web-page-session");
         const pageFrom = Math.min(args.pageFrom, args.pageTo);
         const pageTo = Math.max(args.pageFrom, args.pageTo);
@@ -1818,13 +1874,12 @@ function webReadObservation(input: {
             limits: [read.reason, ...(read.limits ?? [])],
           };
         }
+        const returnedPages = read.pagesAvailable ?? [];
         const observed = webReadObservation({
           coverage: read.coverage,
           sourceTruncated: read.sourceTruncated,
           limits: read.limits,
           contentFingerprint: read.contentFingerprint,
-          pageFrom,
-          pageTo,
         });
         recordToolSource(input.sourceJournal, {
           kind: "WEB",
@@ -1832,7 +1887,7 @@ function webReadObservation(input: {
           title: preview,
           coverage: observed.coverage,
           versionOrSha: observed.versionOrSha,
-          ranges: observed.ranges,
+          ranges: returnedPages.map((page) => `p:${page}-${page}`),
           notes: `public_web_read_pdf_pages:${pageFrom}-${pageTo}`,
         });
         return {
@@ -1886,6 +1941,7 @@ function webReadObservation(input: {
           };
         }
         input.budget.remainingCalls -= 1;
+        noteToolOperation(input.sourceJournal, "webRead");
         const { searchWebPageSession } = await import(
           "./public-web-page-session"
         );
@@ -1906,6 +1962,7 @@ function webReadObservation(input: {
           ref: preview,
           title: preview,
           coverage: "PARTIAL",
+          versionOrSha: found.contentFingerprint ?? null,
           notes: `public_web_search_in_page:${found.hits.length}`,
         });
         return {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
index f2177cc1..99aa709d 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
@@ -2016,8 +2016,10 @@ export async function runNoraCognitiveTurn(
           modelApplied: reply.modelApplied,
           effortRequested: reply.effortRequested,
           effortApplied: reply.effortApplied,
-          webCalls: (reply.observedToolSources ?? []).filter((s) => s.kind === "WEB")
-            .length,
+          webCalls:
+            (reply.toolOperations?.webSearch ?? 0) +
+            (reply.toolOperations?.webOpen ?? 0) +
+            (reply.toolOperations?.webRead ?? 0),
           limits: [
             ...(usage.inputTokens == null ? ["USAGE_TOKENS_UNKNOWN"] : []),
             ...(usage.reasoningTokens == null
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/tool-source-journal.ts b/projects/sfia-studio-next/web/src/domains/conversation/tool-source-journal.ts
index b1ddbe99..45f4eb98 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/tool-source-journal.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/tool-source-journal.ts
@@ -10,12 +10,34 @@ import {
 } from "./investigation-state";
 import type { ToolCoverage } from "./d4-read-tools";

+export type ToolOperationCounts = {
+  webSearch: number;
+  webOpen: number;
+  webRead: number;
+  webReuse: number;
+  gitRead: number;
+  internalRead: number;
+};
+
 export type ToolSourceJournal = {
   entries: InvestigationSourceRef[];
+  operations: ToolOperationCounts;
   /** Fired when a concrete source is recorded — use for mid-turn OBSERVED activity. */
   onRecord?: (entry: InvestigationSourceRef) => void;
 };

+export function emptyToolOperationCounts(): ToolOperationCounts {
+  return { webSearch: 0, webOpen: 0, webRead: 0, webReuse: 0, gitRead: 0, internalRead: 0 };
+}
+
+export function noteToolOperation(
+  journal: ToolSourceJournal | null | undefined,
+  operation: keyof ToolOperationCounts,
+): void {
+  if (!journal) return;
+  journal.operations[operation] += 1;
+}
+
 export function seedToolSourceJournal(
   journal: ToolSourceJournal,
   sources: InvestigationSourceRef[] | null | undefined,
@@ -34,7 +56,11 @@ export function createToolSourceJournal(
     initialSources?: InvestigationSourceRef[];
   },
 ): ToolSourceJournal {
-  const journal: ToolSourceJournal = { entries: [], onRecord: opts?.onRecord };
+  const journal: ToolSourceJournal = {
+    entries: [],
+    operations: emptyToolOperationCounts(),
+    onRecord: opts?.onRecord,
+  };
   seedToolSourceJournal(journal, opts?.initialSources);
   return journal;
 }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts b/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
index f846c8e0..0e89d27c 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
@@ -463,6 +463,27 @@ export async function attributeConsumedProbeUsage(
         found = await readRows();
       }
     }
+    const children = await db
+        .select({
+          id: providerUsageObservations.id,
+          cognitiveWorkId: providerUsageObservations.cognitiveWorkId,
+          projectId: providerUsageObservations.projectId,
+          conversationId: providerUsageObservations.conversationId,
+          turnId: providerUsageObservations.turnId,
+        })
+        .from(providerUsageObservations)
+        .where(
+          and(
+            eq(providerUsageObservations.ownerPilotId, ownerPilotId),
+            eq(providerUsageObservations.preparationId, preparationId),
+            sql`${providerUsageObservations.limitsJson}::text LIKE ${`%PARENT_GENERATION:${generationId}%`}`,
+            sql`(${providerUsageObservations.lane} IS NULL OR ${providerUsageObservations.lane} = ${lane})`,
+          ),
+        );
+    const seen = new Set(found.map((row) => row.id));
+    for (const child of children) {
+      if (!seen.has(child.id)) found.push(child);
+    }
     if (found.length === 0) {
       releaseProbeClaimWhenIdle(generationId, normalized);
       return { updated: 0, refused: false };
@@ -548,6 +569,11 @@ export async function recordProviderUsageObservation(
       : estimateCostUsd(usageSlice, modelForTariff, estimateOpts);

   const mergedLimits = [...new Set([...(input.limits ?? []), ...cost.limits])];
+  const costCoverage =
+    cost.costCoverage === "KNOWN" &&
+    mergedLimits.includes("WEB_SEARCH_FEE_NOT_IN_TOKEN_TARIFF")
+      ? "PARTIAL"
+      : cost.costCoverage;
   const id = randomUUID();
   const cognitiveWorkId = claimedWorkId(input) ?? input.cognitiveWorkId ?? null;

@@ -583,7 +609,7 @@ export async function recordProviderUsageObservation(
       tariffVersion: cost.tariffVersion,
       estimatedCostUsd:
         cost.estimatedCostUsd == null ? null : String(cost.estimatedCostUsd),
-      costCoverage: cost.costCoverage,
+      costCoverage,
       status: input.status,
       granularity: input.granularity,
       providerResponseId: input.providerResponseId ?? null,
@@ -706,6 +732,7 @@ async function recordPerRequestUsages(
       granularity: "REQUEST",
       idempotencyKey,
       limits: baseLimits,
+      durationMs: null,
     });
   }
   return last;
diff --git a/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts b/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
index 0656bd51..68e502e5 100644
--- a/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
@@ -881,12 +881,17 @@ export async function loadFinOpsWorkDetail(

   const title = work.objective?.trim() || "Travail cognitif";
   const bySegment = new Map<number, ObservationRow[]>();
+  const unattributed: ObservationRow[] = [];
   for (const r of billableRows) {
-    const idx = r.segmentIndex ?? 0;
-    const list = bySegment.get(idx) ?? [];
+    if (r.segmentIndex == null) {
+      unattributed.push(r);
+      continue;
+    }
+    const list = bySegment.get(r.segmentIndex) ?? [];
     list.push(r);
-    bySegment.set(idx, list);
+    bySegment.set(r.segmentIndex, list);
   }
+  if (unattributed.length > 0) bySegment.set(-1, unattributed);

   const segments: FinOpsWorkSegment[] = [...bySegment.entries()]
     .sort(([a], [b]) => a - b)
@@ -895,7 +900,10 @@ export async function loadFinOpsWorkDetail(
       const tokens = aggregateTokenTotal(slice);
       return {
         segmentIndex,
-        label: head?.operation?.trim() || `Segment ${String(segmentIndex + 1).padStart(2, "0")}`,
+        label:
+          segmentIndex < 0
+            ? "Observation non attribuée à un segment"
+            : head?.operation?.trim() || `Segment ${String(segmentIndex + 1).padStart(2, "0")}`,
         model: finOpsModelDisplayLabel({
           modelApplied: head?.modelApplied,
           modelRequested: head?.modelRequested,
diff --git a/projects/sfia-studio-next/web/tests/unit/consultation-evidence-integration.test.ts b/projects/sfia-studio-next/web/tests/unit/consultation-evidence-integration.test.ts
index 30a1adcb..b00d738e 100644
--- a/projects/sfia-studio-next/web/tests/unit/consultation-evidence-integration.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/consultation-evidence-integration.test.ts
@@ -1,5 +1,6 @@
 import { describe, expect, it } from "vitest";
 import { cognitiveProgressFingerprint } from "@/domains/conversation/cognitive-conductor";
+import { aggregateEstimatedCost } from "@/domains/finops/usage-projection";
 import { noteGitToolSource } from "@/domains/conversation/git-activity-note";
 import { formatInvestigationContinuationContext } from "@/domains/conversation/investigation-continuation";
 import {
@@ -14,6 +15,7 @@ import {
   seedToolSourceJournal,
 } from "@/domains/conversation/tool-source-journal";
 import { buildPublicWebFrontierTools } from "@/domains/conversation/public-web-search-frontier";
+import { getWebPageSession } from "@/domains/conversation/public-web-page-session";

 const URL = "https://example.invalid/scripted-doc";

@@ -36,11 +38,14 @@ describe("consultation evidence reaches the producers", () => {
     expect(first.status).toBe("AVAILABLE");
     const recorded = journal.entries.find((entry) => entry.ref === URL);
     expect(recorded?.versionOrSha).toBeTruthy();
+    expect(recorded?.ranges?.[0]).toMatch(/^c:0-\d+$|^[0-9]+-[0-9]+$/);
     expect(recorded?.coverage === "CONSULTED" || recorded?.coverage === "PARTIAL").toBe(true);
     const second = await (
       open as unknown as { invoke: (ctx: unknown, raw: string) => Promise<{ limits?: string[] }> }
     ).invoke(undefined, JSON.stringify({ url: URL }));
     expect(second.limits).toContain("ALREADY_OBSERVED");
+    expect(journal.operations.webOpen).toBe(1);
+    expect(journal.operations.webReuse).toBe(1);
     expect(journal.entries.filter((entry) => entry.ref === URL)).toHaveLength(1);
     if (previous === undefined) delete process.env.SFIA_WEB_SEARCH_ENABLED;
     else process.env.SFIA_WEB_SEARCH_ENABLED = previous;
@@ -79,7 +84,7 @@ describe("consultation evidence reaches the producers", () => {
       { content: "", status: "COMPLETE", qualification: null, observedToolSources: journal.entries } as never,
       "lire app",
     );
-    expect(coverageForListedKey("src/app.ts", merged.sources)).toBe("PARTIAL");
+    expect(coverageForListedKey("src/app.ts", merged.sources)).toBeUndefined();
     const collided = mergeSourceObservations(merged.sources, {
       kind: "GIT",
       ref: "git-file:org/other:src/App.ts@main",
@@ -190,4 +195,90 @@ describe("consultation evidence reaches the producers", () => {
     expect(journal.entries[0]?.versionOrSha).toBe("fp-1");
     expect(journal.entries[0]?.lastAttempt).toBe("PARTIAL");
   });
+
+  it("B-R01 reopens a page after the session expires and refuses a restricted URL", async () => {
+    const previous = process.env.SFIA_WEB_SEARCH_ENABLED;
+    process.env.SFIA_WEB_SEARCH_ENABLED = "1";
+    delete process.env.SFIA_WEB_SEARCH_LIVE;
+    const journal = createToolSourceJournal();
+    const finops = { cognitiveWorkId: "cgw_reopen", projectId: "proj", ownerPilotId: "pilot" };
+    const tools = await buildPublicWebFrontierTools({
+      budget: { remainingCalls: 4, remainingChars: 8000 },
+      sourceJournal: journal,
+      attestedDiscoveredUrls: [URL],
+      finops,
+    });
+    const open = tools.find((tool) => tool.name === "public_web_open_page") as {
+      invoke: (ctx: unknown, raw: string) => Promise<{ status: string; limits?: string[] }>;
+    };
+    await open.invoke(undefined, JSON.stringify({ url: URL }));
+    const session = getWebPageSession(
+      { lane: "DEV", projectId: "proj", cognitiveWorkId: "cgw_reopen", ownerPilotId: "pilot" },
+      URL,
+    );
+    expect(session).toBeTruthy();
+    session!.expiresAt = new Date(Date.now() - 1000).toISOString();
+    const reopened = await open.invoke(undefined, JSON.stringify({ url: URL }));
+    expect(reopened.limits ?? []).not.toContain("ALREADY_OBSERVED");
+    expect(reopened.status).toBe("AVAILABLE");
+    journal.entries = mergeSourceObservations(journal.entries, {
+      kind: "WEB",
+      ref: URL,
+      coverage: "DENIED",
+      notes: "SOURCE_RESTRICTION",
+    });
+    const refused = await open.invoke(undefined, JSON.stringify({ url: URL }));
+    expect(refused.status).toBe("DENIED");
+    expect(refused.limits).toContain("SOURCE_RESTRICTION_CURRENT");
+    if (previous === undefined) delete process.env.SFIA_WEB_SEARCH_ENABLED;
+    else process.env.SFIA_WEB_SEARCH_ENABLED = previous;
+  });
+
+  it("B-R03 a document denial blocks reuse of a previously read revision", () => {
+    const read = mergeSourceObservations([], {
+      kind: "D4",
+      ref: "document:123/revision:456",
+      coverage: "CONSULTED",
+      versionOrSha: "v1",
+      historicalCoverage: "CONSULTED",
+    });
+    const denied = mergeSourceObservations(read, {
+      kind: "D4",
+      ref: "document:123",
+      coverage: "DENIED",
+      notes: "ACCESS_DENIED_OR_NOT_FOUND",
+    });
+    const revision = denied.find((entry) => entry.ref.endsWith("revision:456"));
+    expect(revision?.coverage).toBe("DENIED");
+    expect(revision?.historicalCoverage).toBe("CONSULTED");
+    const state = createEmptyInvestigation("reprise");
+    state.sources = denied;
+    const text = formatInvestigationContinuationContext(state);
+    expect(text).not.toMatch(/Lectures effectuées:[\s\S]*revision:456/);
+    expect(text).toContain("accès maintenant refusé");
+  });
+
+  it("B-R04 replaying a consolidated observation does not grow its notes", () => {
+    const once = mergeSourceObservations([], {
+      kind: "GIT",
+      ref: "git-file:org/alpha:src/app.ts@main",
+      coverage: "CONSULTED",
+      versionOrSha: "commit-a",
+      notes: "fichier lu",
+      ranges: ["10-20"],
+    });
+    const twice = mergeSourceObservations(once, once[0]!);
+    const thrice = mergeSourceObservations(twice, twice[0]!);
+    expect(thrice[0]?.notes).toBe("fichier lu");
+    const partial = aggregateEstimatedCost([
+      { costCoverage: "KNOWN", estimatedCostUsd: "0.10", granularity: "REQUEST", operation: "nora.generate_reply" },
+      { costCoverage: "PARTIAL", estimatedCostUsd: "0.05", granularity: "REQUEST", operation: "public_web.isolated_search" },
+      { costCoverage: "UNKNOWN", estimatedCostUsd: null, granularity: "REQUEST", operation: "public_web.isolated_search" },
+    ] as never);
+    expect(partial.kind).toBe("partial");
+    if (partial.kind === "partial" || partial.kind === "known") expect(partial.value).toBeCloseTo(0.15);
+    expect(cognitiveProgressFingerprint({ ...createEmptyInvestigation("x"), sources: thrice })).toBe(
+      cognitiveProgressFingerprint({ ...createEmptyInvestigation("x"), sources: once }),
+    );
+  });
 });
