# Review Pack FULL — LOT 3 / C3

Cycle 8 Delivery. Profil Critical. Typologie EVOL.
Branche produit : sfia/next-ml5-integrated-delivery-20261123
HEAD initial : b905021dd136591a64d5025ab64b8e980eb1fa53
HEAD publié : e6207efee7a243bc12fa471e44824c6ce00ad909
Parent : b905021dd136591a64d5025ab64b8e980eb1fa53
Arbre : 3684abde8f7c175ab505a65b71427f1f6689ea54
Arbre web : a15f6af8f4121e53572aea45e02f60cb2f9d11b5
Base main : 997897fd7cf914771e7d08e8030dc7123fab7d25
Handoff C2B régularisé : dc9325beec56cde4f8af810db88c3f44429343a1
Blob C2B : 111baa04a641eab97c1a3b7d0993551b424288e7
Cette régularisation n'est pas une acceptation de C2B. Son diff n'est pas recopié ici.

## Sources lues dans le cycle

- Guide de routage, blob 3315bbae, sections 4.3.0a, 4.3.0b et le début de 4.4. Conséquence : lane DEV, version 0.0.0-dev, NO RELEASE.
- Template v2.6, blob f4fdb488, sections 2.0.H, 6.1, 6.7, 6.8, 6.14, 6.16, 7.0 à 7.2.2, 8 et 9. Conséquence : pack complet, handoff publié, DETERMINISTIC PROVEN n'est pas READY FOR REAL.
- Conception documentaire 5bedc99a, sections 4.1.2, 4.6, 7.1 à 7.7 et 9.2.3. Conséquence : une intervention porte plusieurs contrats, un contrat réalisé reste historique, C3 ne relance pas l'analyse.
- SEF v0.2, versioning v1.0, environnements v0.1, décision sémantique du 12 novembre, doctrines 30, 33 et 35.
- Propriétaires lus avant édition : tour de message, pont de contrat, filiation et clôture, capitalisation des acquis, pièce jointe, cartes de résultat.
- Non lu dans ce cycle : doctrines 34 et 37, méthodologie Figma v1.2 et les cadres 12.09, 12.08, 12.17, 12.08b. Aucune nouvelle composition n'a été extraite de Figma. Les libellés corrigés restent sur les cartes existantes.

## Corrections préalables

CR-C2B-05. analyzePersistedRealization relit le droit courant avant de rendre un avis déjà attaché, puis à nouveau avant l'attachement. La route de qualification rejoue ce contrôle avant la projection finale. Le test de détachement appelle le propriétaire commun et obtient analysis null.

CR-C2B-06. Après l'attachement commun, la finalisation ne réécrit plus les limites de la qualification. Le test fait évoluer la qualification entre l'attachement et la finalisation. La note et l'horodatage restent.

## Contrat de contexte

resolveRealizationContinuityContext ne fait confiance qu'au Pilote, au projet et à la tentative. Le contrat, sa version, son empreinte, l'intervention, la qualification et le snapshot viennent des lignes persistées. Un snapshot ou une qualification observés qui divergent donnent le statut requalified et retirent le contenu. Un autre projet donne denied. Un dépôt non autorisé donne restricted. L'absence de handoff donne unavailable, avec les identités du contrat et sans contenu de pièce.

Le tour postUserMessageAndNora reçoit realizationAttachment. La clé du tour inclut la tentative et le snapshot observé. Deux textes identiques sur deux tentatives ne sont pas le même tour. Un retry de la même clé ne réécrit ni le contrat ni les acquis. Les origines proposées par le modèle ne sont pas utilisées. Une demande corrective n'est préparée que si le contexte est authorized. Une intervention clôturée ne produit pas de contrat. Le contrat d'origine conserve son empreinte. Aucun dispatch n'est créé. Aucune HumanDecision n'est ajoutée.

La capitalisation passe par capitalizeAcquis. Un écart signalé est une hypothèse, une preuve insuffisante est une limite, une recommandation reste une recommandation. Aucun fait n'est écrit. Le même énoncé du même tour n'est pas dupliqué. Une analyse absente n'est inscrite comme limite que lorsque le dossier est authorized. Un dossier unavailable est signalé au conducteur et n'écrit pas d'acquis.

## Appelants

La page Projet envoie le texte du Pilote séparément de la référence. Elle interroge la route GET continuity et affiche l'intervention, la version du contrat et la version du dossier. Le compositeur montre la pièce et son retrait. L'envoi est impossible sans texte. Le navigateur, sur le projet historique Chantiers360, a ouvert le bilan, est revenu dans la conversation unique, a reçu les identités résolues, a retiré la pièce, et n'a émis aucun POST de message. Une conversation existait déjà. Aucune seconde conversation n'a été créée. Le message historique n'a pas été modifié.

## Couverture

| AC | Capacité | Propriétaire | Appelant | Preuve | Statut | Limite |
|---|---|---|---|---|---|---|
| AC-01 | Handoff C2B complet, accès relu, écriture redondante retirée | analyzePersistedRealization, restitution autonome | qualification et finalisation | dc9325be et tests de finalisation | BEHAVIOR PROVEN | La régularisation n'accepte pas C2B |
| AC-02 | Retour dans la conversation unique, pièce retirable, aucun envoi | page Projet, compositeur | bilan et exécution | navigation DEV du projet historique | BEHAVIOR PROVEN | Finition graphique reportée à C4 |
| AC-03 | Le tour reçoit le contexte résolu | postUserMessageAndNora | route messages | studio-c3-project-continuity | BEHAVIOR PROVEN | Pertinence LIVE non exercée |
| AC-04 | Acquis distincts, sans fait ni doublon | capitalizeResolvedRealization, capitalizeAcquis | le même tour | même test, retry inclus | BEHAVIOR PROVEN | Un acquis vérifié n'est pas promu en fait |
| AC-05 | Contrat correctif filié, origine intacte | pont de contrat et persistRealizationContractVersion | le même tour | même test et intervention clôturée | BEHAVIOR PROVEN | Fournisseur simulé, aucun dispatch |
| AC-06 | Droits, historique, DEV protégé | résolveur et démarrage | GET continuity et propriétaire | autre projet, snapshot divergé, empreinte 6aca6148 inchangée | BEHAVIOR PROVEN | Révocation fournisseur réelle non exercée |

## Tests

- studio-realization-analysis-finalization.pg.test.ts : 5 tests, dont le refus après détachement et la conservation de la note de qualification.
- studio-c3-project-continuity.pg.test.ts : résolution, snapshot divergé, autre projet, capitalisation, retry, seconde tentative, contrat correctif, intervention clôturée.
- Non-régression : ml5-continuity-raccordement, realization-contract-continuity, studio-qualification-rights, ml5-c24-dossier-attachment-continuity, realization-continuity-corrective, ml5-cognitive-failure-continuity. 46 tests au total sur ces fichiers et les deux fichiers C3, tous passés.
- TypeScript : 16 diagnostics, tous dans des tests antérieurs. Aucun diagnostic nouveau dans les fichiers du cycle.
- Build de production réussi. Identifiant de build servi : RX83IpdQ3zMxo9LXra3lf.
- Quatre échecs de ml5-c4-triple-restitution.pg.test.ts ont été rapportés pendant C2B. Ils n'ont pas été rejoués dans ce cycle. Ils ne sont pas présentés comme reconfirmés.

## DEV

URL : http://127.0.0.1:3100
SHA servi : e6207efee7a243bc12fa471e44824c6ce00ad909
PID : 96993
Build : RX83IpdQ3zMxo9LXra3lf
Lane DEV, Cursor LIVE, GitHub REAL, hold historical.
SFIA_BOOT_DEFER_NORA=0, SFIA_AUTONOMOUS_NORA_AVIS=0, SFIA_D8_COGNITIVE_CRITERIA_LIVE=0.
SFIA_REALIZATION_ANALYSIS_LIVE non défini. Nora simulée pour empêcher une consommation LIVE pendant le smoke.
PostgreSQL 5433. 51 tentatives, 23 qualifications.
Empreinte avant et après démarrage : 6aca6148f1388fd7360d535b05ff0198.
Incident efx_44455488-c152-43ea-899d-039f8e2bff7b : AMBIGUOUS, 2026-12-01T17:07:54.958Z, inchangé.
RECETTE : http://127.0.0.1:3200, PID 68594, HTTP 200, non modifié.
Version : 0.0.0-dev. Classe NO RELEASE. Schéma 031. CI NOT RUN — BY MANDATE.

## Réserves et sortie C4

La pertinence d'une conversation Nora LIVE, la qualification métier des acquis, une révocation réelle chez le fournisseur et la finition graphique restent hors de ce cycle. C4 peut reprendre la finition et la convergence UX. C4 n'est pas autorisé par ce delivery. ML5 reste ouvert. R5 reste en cours. R6 n'est pas commencé.

## Verdict

LOT 3 / C3 — READY WITH DOCUMENTED RESERVES

DETERMINISTIC PROVEN sur les invariants exercés. Ce niveau n'est pas READY FOR REAL.

## Diff depuis b905021d

Les lignes de contexte vides du diff sont écrites [blank-context].

```
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index 50b9aba8..c9db527e 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1,4 +1,8 @@
[blank-context]
+## Continuité du dossier — 1er décembre 2026
+
+La consultation d'un avis déjà enregistré relit le droit courant avant de le restituer. La finalisation qui a déjà attaché l'analyse ne réécrit plus la qualification. Le contexte transmis à Nora est résolu sur le serveur à partir de la tentative, du contrat persisté et du snapshot. Une référence reçue du navigateur ne constitue pas ce contexte.
+
 ## Point d'engagement — 1er décembre 2026
[blank-context]
 Le verrou de réalisation et le verrou de la tentative sont le point de linéarisation. Sous ce verrou, le dispatch relit la décision, les restrictions actives, le contrat, le travail cognitif, l'intervention et les rattachements. L'ordre suivant est : autorisations d'intégration CONNECTED du Pilote, puis dépôt concerné. Le contrôle local reprend la sémantique de `gateRead` : projet du Pilote, dépôt ACTIVE, rattachement ATTACHED, intégration CONNECTED, identité exacte et droits du mandat. Aucun appel GitHub ne part sous la transaction. Une révocation, une restriction, un contrat qui n'est plus prêt, une révision cognitive ou une dépendance D4 devenue obsolète, un claim expiré, relâché ou d'une autre génération, ou un STOP déjà demandé, refusent l'appel. Le refus ferme le claim, pose `REQUIRES_REQUALIFICATION` et ne crée pas de statut terminal ni de refus pré-effet au sens du SDK. Le bail est relu immédiatement avant l'horodatage d'engagement. Une reprise pré-effet qualifiée passe par les mêmes contrôles et ne réécrit pas `providerInvokedAt`. Un effet déjà observable ne déclenche pas un nouvel envoi. La transaction se termine avant l'appel Cursor. La résolution d'un SHA Git distant reste hors de cette transaction : PostgreSQL et le SDK ne forment pas une atomicité distribuée. Une restriction nouvelle prend le même verrou de réalisation avant son insertion. `savePreparationDocument` et `reviseDocument` prennent la ligne `documents` avant d'insérer une révision et de la passer AVAILABLE. L'engagement prend cette même ligne avant de lire la révision déterminante. Les deux ordres sont donc sérialisés sans protocole supplémentaire.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index 136f6bca..f511ec01 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -1,4 +1,8 @@
[blank-context]
+## Retour dans le projet — 1er décembre 2026
+
+Le retour vers Nora ouvre la conversation déjà ouverte pour le projet. Le Pilote peut retirer la référence avant l'envoi. La suite corrective est un nouveau contrat de la même intervention. Elle ne reprend ni l'autorisation ni l'exécution précédentes. Une recommandation reste une recommandation.
+
 ## Engagement fournisseur — 1er décembre 2026
[blank-context]
 Les contrôles d'autorité sont opposables au moment où l'appel fournisseur est décidé. Le verrou de réalisation sérialise cet instant avec une restriction nouvelle. Le dépôt local, le travail cognitif et les dépendances déterminantes sont relus dans cette même transaction. Un refus avant effet clôt le claim et ne compte pas comme une réalisation exécutée. La transaction ne reste pas ouverte pendant l'appel. Un accusé perdu ou un effet déjà possible ne produit pas un second envoi. La consultation d'un rapport suit la même condition que sa ligne de restitution.
diff --git a/projects/sfia-studio-next/construction/cahier-recette-integree-ml5-convergence-20261127.md b/projects/sfia-studio-next/construction/cahier-recette-integree-ml5-convergence-20261127.md
index c45e02de..0be2c645 100644
--- a/projects/sfia-studio-next/construction/cahier-recette-integree-ml5-convergence-20261127.md
+++ b/projects/sfia-studio-next/construction/cahier-recette-integree-ml5-convergence-20261127.md
@@ -216,6 +216,15 @@ Manifeste détaillé : [`ml5-recette-cutover-manifest-20261127.md`](./ml5-recett
 Preuves cutover : `…/web/.sfia-evidence/recette-cutover-20261127/` (gitignored).
 Preuves activation : `…-recette-build-e8e6e06961fa/…/web/.sfia-evidence/recette-op-activation-20261127/` (gitignored).
[blank-context]
+## 12. Continuité de projet — preuves différées, 1er décembre 2026
+
+La continuité construite le 1er décembre raccorde le dossier résolu au tour existant, aux acquis et au contrat correctif. Elle ne qualifie pas la pertinence d'une conversation Nora LIVE ni l'utilité métier d'une capitalisation sur un projet réel. Aucun verdict de ce cahier n'est modifié.
+
+| Scénario | Résultat attendu | Preuve obtenue | Motif | Impact | Responsable | Cible | Clôture |
+|---|---|---|---|---|---|---|---|
+| Conversation métier longue à partir d'un bilan réel | Nora poursuit sans faire recopier les pièces et distingue l'avis de la qualification | Tour isolé et substitution | Pas de consommation LIVE | La finition et la qualification intégrée restent C4 et C5 | Morris | RECETTE | GO distinct |
+| Capitalisation jugée utile par le métier | Les acquis retenus correspondent au jugement du Pilote | Statuts et provenance seulement | Le jugement métier n'est pas automatisable | Aucune promotion d'acquis | Morris | RECETTE | GO distinct |
+
 ## 11. Preuves différées après l'analyse Nora — 1er décembre 2026
[blank-context]
 Le raccordement du 1er décembre rend les productions collectées consultables au commit exact, fait passer les deux parcours par le même propriétaire, et empêche le démarrage DEV de retraiter les dossiers historiques. Il ne prouve pas la pertinence d'un avis Nora LIVE ni une révocation réelle chez le fournisseur.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index e4422667..8638bdf2 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,16 @@
+## delivery_id: DELIV-2026-12-01-ML5-L3-C3-PROJECT-CONTINUITY
+
+- **date_local**: 2026-12-01 (Europe/Paris)
+- **lane**: DEV only — retour Nora et continuité du projet
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `b905021dd136591a64d5025ab64b8e980eb1fa53`
+- **commit**: `feat(next): continue projects from qualified realization results`. Le SHA résultant est consigné dans le handoff.
+- **schema_revision**: inchangé, `031`. Aucune migration.
+- **scope**: contrôle d'accès avant restitution d'un avis déjà enregistré, suppression de l'écriture de qualification redondante, résolution serveur du dossier sélectionné, tour unique, capitalisation dans les acquis existants, contrat correctif filié.
+- **reserves**: pertinence cognitive LIVE, conversation métier longue, qualification métier de la capitalisation, finition graphique. CI non exécutée. NO RELEASE.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED
+- **handoff_c2b_regularise**: `dc9325beec56cde4f8af810db88c3f44429343a1`. Cette publication complète le contenu du pack. Elle n'accepte pas C2B.
+
 ## delivery_id: DELIV-2026-12-01-ML5-L3-C2B-FINALIZATION
[blank-context]
 - **date_local**: 2026-12-01 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index 0d8604c1..5ffdba60 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -1,4 +1,8 @@
[blank-context]
+## Continuité de projet — C3, 1er décembre 2026
+
+Le Pilote reprend la conversation unique du projet depuis le bilan ou le résultat consultable. La sélection ne crée pas de message, d'analyse ni d'effet. Le serveur résout l'intervention, le contrat, sa version, son empreinte, la tentative, la qualification et le snapshot. Les valeurs du navigateur ne prouvent ni un droit ni une identité. Un snapshot ou une qualification qui ne correspond plus au dossier courant est signalé et n'est pas remplacé en silence. Un dossier inaccessible ne transmet pas son contenu. Un avis déjà valide n'est pas recalculé. Les écarts et recommandations autorisés alimentent les acquis existants comme hypothèse, limite ou recommandation, jamais comme fait ni décision. Une demande de suite corrective produit un nouveau contrat rattaché à la même intervention, au contrat réalisé et à la tentative d'origine. Le contrat réalisé n'est pas réécrit. Aucune autorisation n'est reprise et aucun dispatch n'est lancé. Une intervention clôturée refuse ce contrat. Le retrait de la pièce retire le contexte. Un avis déjà enregistré n'est restitué qu'après le contrôle d'accès courant. La finalisation automatique n'écrit plus une seconde fois les limites de la qualification.
+
 ## Analyse de réalisation — raccordement, 1er décembre 2026
[blank-context]
 Une production collectée est relue au commit enregistré, par le lecteur Git déjà utilisé pour le dépôt autorisé du projet. Le texte n'est pas recopié dans le dossier au moment de la collecte. Une production rejetée, incohérente, inaccessible ou détachée ne devient pas une preuve. Le parcours automatique et la qualification explicite appellent le même propriétaire d'analyse. Celui-ci passe par le conducteur Nora existant. Sans appel fournisseur, les outils de lecture réels sont exécutés et la réponse est une substitution, jamais un avis LIVE. Une réponse sans consultation établie, avec une référence ambiguë ou un claim d'autorité, n'est pas attachée. Un avis valide n'est pas remplacé par une réponse invalide. Une synthèse Studio ne ferme pas la possibilité d'une analyse ultérieure. La lecture destinée à la continuité ne renvoie pas le contenu lorsque le dépôt n'est plus autorisé. Au démarrage DEV, la reprise des dossiers historiques, le dispatch des tentatives autorisées sans effet et la supervision d'une tentative ambiguë qui n'est plus en cours sont suspendus tant que `SFIA_DEV_STARTUP_HOLD` n'est pas `off`. La supervision d'une tentative encore DISPATCHED reste en place. Les autres lanes ne sont pas modifiées.
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index 14546cd4..f70aaf97 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -1,3 +1,4 @@
+| 2026-12-01 | Continuité de projet | Résolution serveur du dossier, tour unique, capitalisation distincte, contrat correctif filié, accès relu avant restitution | Revue Morris avant C4 |
 | 2026-12-01 | Analyse de réalisation | Lecture au commit collecté, conducteur commun, sources exactes, continuité sous droit courant, démarrage DEV sans reprise historique | Revue Morris avant C3 |
 | 2026-12-01 | CR-C5-05b D4 | Ordre concurrent avec reviseDocument, avant et pendant l'engagement | Publication du candidat DEV |
 | 2026-12-01 | CR-C5-05a–d | Autorité Git locale, mandat sous la même transaction, refus pré-effet clos, trois compteurs | Candidat inclus dans le même commit |
diff --git a/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/messages/route.ts b/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/messages/route.ts
index 49aaf634..afe2c2f5 100644
--- a/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/messages/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/messages/route.ts
@@ -36,6 +36,11 @@ export async function POST(req: Request, ctx: { params: Promise<{ preparationId:
       unresolvedPendingClientTurnKey?: string;
       cognitiveWorkId?: string | null;
       forceNewCognitiveWork?: boolean;
+      realizationAttachment?: {
+        attemptId?: string | null;
+        observedSnapshotRef?: string | null;
+        observedQualificationId?: string | null;
+      } | null;
       documentFocus?: {
         documentId: string;
         sourceRevisionId: string;
@@ -74,6 +79,7 @@ export async function POST(req: Request, ctx: { params: Promise<{ preparationId:
         documentFocus: body.documentFocus ?? null,
         cognitiveWorkId: body.cognitiveWorkId ?? null,
         forceNewCognitiveWork: body.forceNewCognitiveWork === true,
+        realizationAttachment: body.realizationAttachment ?? null,
         requestId,
       },
     );
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/continuity/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/continuity/route.ts
new file mode 100644
index 00000000..1eca59b6
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/continuity/route.ts
@@ -0,0 +1,36 @@
+import { NextResponse } from "next/server";
+import { requireStudioSession } from "@/domains/identity/session";
+import { resolveRealizationContinuityContext } from "@/domains/conversation/realization-continuity-context";
+import { studioErrorResponse } from "@/lib/http-errors";
+
+export async function GET(req: Request, ctx: { params: Promise<{ projectId: string; attemptId: string }> }) {
+  try {
+    const session = await requireStudioSession();
+    const { projectId, attemptId } = await ctx.params;
+    const url = new URL(req.url);
+    const resolved = await resolveRealizationContinuityContext({
+      pilotId: session.pilotId,
+      projectId,
+      attemptId,
+      observedSnapshotRef: url.searchParams.get("snapshot"),
+      observedQualificationId: url.searchParams.get("qualification"),
+    });
+    return NextResponse.json({
+      status: resolved.status,
+      attemptId: resolved.status === "denied" ? null : resolved.attemptId,
+      interventionId: resolved.status === "restricted" || resolved.status === "denied" ? null : resolved.interventionId,
+      contractId: resolved.status === "denied" ? null : resolved.contractId,
+      contractVersion: resolved.status === "denied" ? null : resolved.contractVersion,
+      contractFingerprint: resolved.status === "restricted" || resolved.status === "denied" ? null : resolved.contractFingerprint,
+      qualificationId: resolved.status === "restricted" || resolved.status === "denied" ? null : resolved.qualificationId,
+      dossierVersion: resolved.status === "denied" ? null : resolved.dossierVersion,
+      snapshotRef: resolved.status === "restricted" || resolved.status === "denied" ? null : resolved.snapshotRef,
+      analysisAvailable: resolved.analysisAvailable,
+      opinion: resolved.status === "authorized" ? resolved.opinion : null,
+      summary: resolved.status === "authorized" ? resolved.summary : null,
+    });
+  } catch (e) {
+    const mapped = studioErrorResponse(e);
+    return NextResponse.json(mapped.body, { status: mapped.status });
+  }
+}
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
index a3601e22..fc56acb7 100644
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
@@ -532,12 +532,17 @@ export async function POST(
           .where(eq(realizationQualifications.id, txResult.qualificationId))
           .limit(1)
       )[0];
+      const accessAfterRequalify = await resolveStudioRestitutionAccess({
+        pilotId: session.pilotId,
+        projectId,
+        attemptId,
+      });
       const presented = presentStoredQualification({
         rubricsJson: storedAfterRequalify?.rubricsJson ?? JSON.stringify(q.rubrics),
         noraAnalysisMarkdown: storedAfterRequalify?.noraAnalysisMarkdown ?? attachedMarkdown,
         historyJson: storedAfterRequalify?.historyJson ?? JSON.stringify(txResult.history),
         limitsJson: storedAfterRequalify?.limitsJson ?? JSON.stringify(attached.limits),
-        contentAuthorized: access.contentAuthorized,
+        contentAuthorized: accessAfterRequalify.contentAuthorized,
       });
       return NextResponse.json({
         qualificationId: txResult.qualificationId,
@@ -597,12 +602,17 @@ export async function POST(
         .where(eq(realizationQualifications.id, id))
         .limit(1)
     )[0];
+    const accessAfterInsert = await resolveStudioRestitutionAccess({
+      pilotId: session.pilotId,
+      projectId,
+      attemptId,
+    });
     const presented = presentStoredQualification({
       rubricsJson: storedAfterInsert?.rubricsJson ?? JSON.stringify(q.rubrics),
       noraAnalysisMarkdown: storedAfterInsert?.noraAnalysisMarkdown ?? finalMarkdown,
       historyJson: storedAfterInsert?.historyJson ?? "[]",
       limitsJson: storedAfterInsert?.limitsJson ?? JSON.stringify(limits),
-      contentAuthorized: access.contentAuthorized,
+      contentAuthorized: accessAfterInsert.contentAuthorized,
     });
     return NextResponse.json({
       qualificationId: id,
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 2ccffc21..cf84e9f5 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -20,7 +20,6 @@ import {
   type DecisionAttempt,
 } from "@/components/figma/realization-presentation";
 import {
-  mergeDraftWithDossierAttachment,
   type DossierComposerAttachment,
 } from "@/domains/conversation/dossier-composer-attachment";
 import {
@@ -344,6 +343,45 @@ export default function ProjectPage() {
   /** Figma 12.09 — durable retirable D8 dossier ref (survives draft edits). */
   const [dossierAttachment, setDossierAttachment] =
     useState<DossierComposerAttachment | null>(null);
+  useEffect(() => {
+    const attemptId = dossierAttachment?.attemptId;
+    if (!attemptId) return;
+    const snapshot = dossierAttachment?.snapshotRef ?? "";
+    let cancelled = false;
+    const query = snapshot ? `?snapshot=${encodeURIComponent(snapshot)}` : "";
+    void fetch(
+      `/api/projects/${params.projectId}/realization/attempts/${encodeURIComponent(attemptId)}/continuity${query}`,
+    )
+      .then((response) => (response.ok ? response.json() : null))
+      .then((body: {
+        status?: string;
+        interventionId?: string | null;
+        contractId?: string | null;
+        contractVersion?: number | null;
+        qualificationId?: string | null;
+        dossierVersion?: number | null;
+        snapshotRef?: string | null;
+      } | null) => {
+        if (cancelled || !body || body.status === "denied") return;
+        setDossierAttachment((current) => {
+          if (!current || current.attemptId !== attemptId) return current;
+          return {
+            ...current,
+            interventionId: body.interventionId ?? null,
+            contractId: body.contractId ?? current.contractId ?? null,
+            contractVersion: body.contractVersion ?? null,
+            qualificationId: body.qualificationId ?? null,
+            dossierVersion: body.dossierVersion ?? current.dossierVersion ?? null,
+            snapshotRef: body.snapshotRef ?? current.snapshotRef ?? null,
+            availability: body.status ?? null,
+          };
+        });
+      })
+      .catch(() => undefined);
+    return () => {
+      cancelled = true;
+    };
+  }, [dossierAttachment?.attemptId, dossierAttachment?.snapshotRef, params.projectId]);
   const [busy, setBusy] = useState(false);
   const [pilotId, setPilotId] = useState<string | null>(null);
   const [turnProjections, setTurnProjections] = useState<TurnProjection[]>([]);
@@ -3034,7 +3072,7 @@ export default function ProjectPage() {
   ) {
     // C24 / 12.09 — dossier chip travels with the turn even if draft was replaced.
     const raw = (overrideText ?? draft).trim();
-    const text = mergeDraftWithDossierAttachment(raw, dossierAttachment).trim();
+    const text = raw;
     if (!text || !preparationId) return;
     const turnGen = ++documentTurnGenRef.current;
     const focusDocumentAtSend = documentFocusRef.current?.documentId ?? null;
@@ -3061,9 +3099,13 @@ export default function ProjectPage() {
     setLiveActivityEvents([]);
     setLiveActivityHeadline("Nora prépare une réponse…");
     // Same content reuses the same turn key until a terminal result clears it.
-    if (!messageTurnKeyRef.current || messageTurnKeyRef.current.content !== text) {
+    const attachmentIdentity = dossierAttachment?.attemptId
+      ? `|dossier:${dossierAttachment.attemptId}:${dossierAttachment.snapshotRef ?? "current"}`
+      : "";
+    const turnIdentity = `${text}${attachmentIdentity}`;
+    if (!messageTurnKeyRef.current || messageTurnKeyRef.current.content !== turnIdentity) {
       messageTurnKeyRef.current = {
-        content: text,
+        content: turnIdentity,
         key:
           typeof crypto !== "undefined" && "randomUUID" in crypto
             ? `turn-${crypto.randomUUID()}`
@@ -3184,6 +3226,15 @@ export default function ProjectPage() {
           content: text,
           clientTurnKey,
           unresolvedPendingClientTurnKey: pendingBefore?.clientTurnKey,
+          ...(dossierAttachment?.attemptId
+            ? {
+                realizationAttachment: {
+                  attemptId: dossierAttachment.attemptId,
+                  observedSnapshotRef: dossierAttachment.snapshotRef ?? null,
+                  observedQualificationId: dossierAttachment.qualificationId ?? null,
+                },
+              }
+            : {}),
           ...(documentFocusRef.current
             ? { documentFocus: documentFocusRef.current }
             : {}),
@@ -3981,14 +4032,37 @@ export default function ProjectPage() {
                   </div>
                   <div className="fig-inspector-card">
                     <p className="fig-inspector-card-title">INTERVENTION</p>
-                    <p className="fig-inspector-card-body">{dossierAttachment.attemptId}</p>
+                    <p className="fig-inspector-card-body">
+                      {dossierAttachment.interventionId ?? "Non établie pour ce contrat"}
+                    </p>
                   </div>
                   <div className="fig-inspector-card">
                     <p className="fig-inspector-card-title">CONTRAT</p>
                     <p className="fig-inspector-card-body">
                       {dossierAttachment.contractId ?? "—"}
+                      {dossierAttachment.contractVersion != null
+                        ? ` · version ${dossierAttachment.contractVersion}`
+                        : ""}
+                    </p>
+                  </div>
+                  <div className="fig-inspector-card">
+                    <p className="fig-inspector-card-title">DOSSIER</p>
+                    <p className="fig-inspector-card-body">
                       {dossierAttachment.dossierVersion != null
-                        ? ` · v${dossierAttachment.dossierVersion}`
+                        ? `version ${dossierAttachment.dossierVersion}`
+                        : "version non établie"}
+                      {dossierAttachment.availability
+                        ? ` · ${
+                            dossierAttachment.availability === "authorized"
+                              ? "disponible"
+                              : dossierAttachment.availability === "requalified"
+                                ? "version sélectionnée obsolète"
+                                : dossierAttachment.availability === "restricted"
+                                  ? "inaccessible"
+                                  : dossierAttachment.availability === "unavailable"
+                                    ? "contenu non disponible"
+                                    : dossierAttachment.availability
+                          }`
                         : ""}
                     </p>
                   </div>
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
index fc59d593..1ebe8d50 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
@@ -23,6 +23,7 @@ export type NoraSharedComposerProps = {
   dossierAttachment?: {
     attemptId: string;
     contractId?: string | null;
+    contractVersion?: number | string | null;
     dossierVersion?: number | string | null;
     verdictD8?: string | null;
   } | null;
@@ -182,8 +183,11 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
             <p className="fig-dossier-attachment-label">Dossier D8 joint</p>
             <p className="fig-dossier-attachment-meta">
               {props.dossierAttachment.attemptId}
+              {props.dossierAttachment.contractVersion != null
+                ? ` · contrat v${props.dossierAttachment.contractVersion}`
+                : ""}
               {props.dossierAttachment.dossierVersion != null
-                ? ` · v${props.dossierAttachment.dossierVersion}`
+                ? ` · dossier v${props.dossierAttachment.dossierVersion}`
                 : ""}
               {props.dossierAttachment.verdictD8 ? ` · ${props.dossierAttachment.verdictD8}` : ""}
             </p>
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/dossier-composer-attachment.ts b/projects/sfia-studio-next/web/src/domains/conversation/dossier-composer-attachment.ts
index a529bb25..a574cfd7 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/dossier-composer-attachment.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/dossier-composer-attachment.ts
@@ -9,6 +9,11 @@ import type { DeterminingQuestion } from "./investigation-state";
 export type DossierComposerAttachment = {
   attemptId: string;
   contractId?: string | null;
+  contractVersion?: number | string | null;
+  interventionId?: string | null;
+  qualificationId?: string | null;
+  snapshotRef?: string | null;
+  availability?: string | null;
   handoffId?: string | null;
   dossierVersion?: number | string | null;
   verdictD8?: string | null;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/provider-simulated-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/provider-simulated-qualification.ts
index 9effdefb..ca449d53 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/provider-simulated-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/provider-simulated-qualification.ts
@@ -54,6 +54,7 @@ export const SIM_PROMPTS = {
   S10: "Montre-moi un graphique des coûts et gains attendus pour ce projet.",
   S11: "Compare deux options simples pour un pilote, avec avantages et limites.",
   S12: "SIM_INVALID_SCHEMA_PROBE",
+  C3: "Prépare la suite pour corriger les écarts identifiés dans le bilan joint.",
 } as const;
[blank-context]
 const SCENARIOS: Record<string, NoraTurnQualification> = {
@@ -450,6 +451,36 @@ const SCENARIOS: Record<string, NoraTurnQualification> = {
       ],
     },
   }),
+
+  [SIM_PROMPTS.C3]: base({
+    goal: "Préparer une suite corrective à partir du bilan joint",
+    replyDraft:
+      "Je prépare un contrat correctif à partir du bilan joint. Ce brouillon n'autorise aucune exécution.",
+    productionInstruction:
+      "Corriger les écarts signalés dans le bilan joint, en conservant les acquis vérifiés.",
+    acceptanceCriteria: [
+      "Les écarts signalés du bilan d'origine sont traités",
+      "Les acquis vérifiés restent hors du périmètre correctif",
+    ],
+    intents: [
+      {
+        id: "sim-c3",
+        capabilityId: "d7.prepare_cursor_contract",
+        mode: "PREPARE",
+        summary: "Préparer un contrat correctif",
+        parameters: {
+          correctiveDraft: "true",
+          realizationOperation: "corrective",
+          productionInstruction:
+            "Corriger les écarts signalés dans le bilan joint, en conservant les acquis vérifiés.",
+          acceptanceCriteria: ["Les écarts signalés du bilan d'origine sont traités"],
+        },
+        constraints: ["NO_EFFECT", "PROVIDER_SIMULATED"],
+        dependsOn: [],
+        sourceEvidence: [],
+      },
+    ],
+  }),
 };
[blank-context]
 /**
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
new file mode 100644
index 00000000..e8e0ed51
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
@@ -0,0 +1,269 @@
+/**
+ * C3 — server resolution of a realization selected by the Pilot.
+ * Browser fields select a dossier. They do not prove a right or an identity.
+ */
+
+import { and, eq } from "drizzle-orm";
+import { db } from "@/db/client";
+import { effectAttempts, technicalContracts } from "@/db/schema";
+import { capitalizeAcquis } from "@/domains/knowledge/service";
+import type { TurnOwnershipFence } from "@/domains/conversation/turn-command";
+import {
+  loadRealizationAnalysisForContinuity,
+  type RealizationAnalysis,
+} from "@/domains/proofs/realization-analysis";
+import { resolveStudioRestitutionAccess } from "@/domains/proofs/studio-qualification";
+
+export type RealizationContinuityStatus =
+  | "authorized"
+  | "restricted"
+  | "requalified"
+  | "unavailable"
+  | "denied";
+
+export type RealizationContinuityContext = {
+  status: RealizationContinuityStatus;
+  attemptId: string;
+  interventionId: string | null;
+  contractId: string | null;
+  contractVersion: number | null;
+  contractFingerprint: string | null;
+  qualificationId: string | null;
+  dossierVersion: number | null;
+  snapshotRef: string | null;
+  observedSnapshotRef: string | null;
+  analysisAvailable: boolean;
+  opinion: string | null;
+  summary: string | null;
+  gaps: string[];
+  recommendations: string[];
+};
+
+export async function resolveRealizationContinuityContext(input: {
+  pilotId: string;
+  projectId: string;
+  attemptId: string;
+  observedSnapshotRef?: string | null;
+  observedQualificationId?: string | null;
+}): Promise<RealizationContinuityContext> {
+  const attempt = (
+    await db
+      .select()
+      .from(effectAttempts)
+      .where(
+        and(
+          eq(effectAttempts.id, input.attemptId),
+          eq(effectAttempts.projectId, input.projectId),
+          eq(effectAttempts.pilotId, input.pilotId),
+          eq(effectAttempts.kind, "CURSOR_EXECUTION"),
+        ),
+      )
+      .limit(1)
+  )[0];
+  if (!attempt) {
+    return empty(input.attemptId, "denied", input.observedSnapshotRef ?? null);
+  }
+  type AttemptPlan = {
+    contractId?: string;
+    contractVersion?: number;
+    contractFingerprint?: string;
+  };
+  type AttemptLive = { restitutionDossierVersion?: number };
+  let plan: AttemptPlan | null = null;
+  let live: AttemptLive | null = null;
+  try {
+    plan = JSON.parse(attempt.planJson) as AttemptPlan;
+  } catch {
+    plan = null;
+  }
+  try {
+    live = JSON.parse(attempt.resultJson) as AttemptLive;
+  } catch {
+    live = null;
+  }
+  const contract = plan?.contractId
+    ? (
+        await db
+          .select({
+            id: technicalContracts.id,
+            version: technicalContracts.version,
+            fingerprint: technicalContracts.fingerprint,
+            interventionId: technicalContracts.interventionId,
+          })
+          .from(technicalContracts)
+          .where(
+            and(
+              eq(technicalContracts.id, plan.contractId),
+              eq(technicalContracts.projectId, input.projectId),
+              eq(technicalContracts.pilotId, input.pilotId),
+            ),
+          )
+          .limit(1)
+      )[0]
+    : null;
+  const [continuity, access] = await Promise.all([
+    loadRealizationAnalysisForContinuity({
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      attemptId: input.attemptId,
+    }),
+    resolveStudioRestitutionAccess({
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      attemptId: input.attemptId,
+    }),
+  ]);
+  const observed = input.observedSnapshotRef?.trim() || null;
+  const currentSnapshot = continuity?.snapshotRef ?? null;
+  const qualificationDiverged = Boolean(
+    input.observedQualificationId &&
+      continuity?.qualificationId &&
+      input.observedQualificationId !== continuity.qualificationId,
+  );
+  const requalified = Boolean((observed && currentSnapshot && observed !== currentSnapshot) || qualificationDiverged);
+  const missingDossier = access.reason === "MISSING";
+  const restricted = !missingDossier && !access.contentAuthorized;
+  const analysis = !restricted && !requalified ? continuity?.analysis ?? null : null;
+  const status: RealizationContinuityStatus = restricted
+    ? "restricted"
+    : requalified
+      ? "requalified"
+      : access.contentAuthorized
+        ? "authorized"
+        : "unavailable";
+  return {
+    status,
+    attemptId: attempt.id,
+    interventionId: contract?.interventionId ?? null,
+    contractId: contract?.id ?? plan?.contractId ?? null,
+    contractVersion: contract?.version ?? plan?.contractVersion ?? null,
+    contractFingerprint: contract?.fingerprint ?? plan?.contractFingerprint ?? null,
+    qualificationId: continuity?.qualificationId ?? null,
+    dossierVersion: live?.restitutionDossierVersion ?? null,
+    snapshotRef: requalified ? observed : currentSnapshot,
+    observedSnapshotRef: observed,
+    analysisAvailable: Boolean(analysis),
+    opinion: analysis?.opinion ?? null,
+    summary: analysis?.summary ?? null,
+    gaps: analysis ? analysis.gaps.map((gap) => `${gap.title}: ${gap.finding}`) : [],
+    recommendations: analysis?.recommendations ?? [],
+  };
+}
+
+function empty(
+  attemptId: string,
+  status: RealizationContinuityStatus,
+  observedSnapshotRef: string | null,
+): RealizationContinuityContext {
+  return {
+    status,
+    attemptId,
+    interventionId: null,
+    contractId: null,
+    contractVersion: null,
+    contractFingerprint: null,
+    qualificationId: null,
+    dossierVersion: null,
+    snapshotRef: null,
+    observedSnapshotRef,
+    analysisAvailable: false,
+    opinion: null,
+    summary: null,
+    gaps: [],
+    recommendations: [],
+  };
+}
+
+export function continuityContextSnippets(context: RealizationContinuityContext): string[] {
+  if (context.status === "denied") {
+    return ["Continuité de réalisation refusée. Aucun contenu de dossier n'est transmis."];
+  }
+  if (context.status === "restricted") {
+    return [
+      `Continuité de réalisation : tentative ${context.attemptId} inaccessible aux droits courants. Ne pas reconstituer son contenu.`,
+    ];
+  }
+  if (context.status === "requalified") {
+    return [
+      `Continuité de réalisation : le snapshot sélectionné ${context.observedSnapshotRef} n'est plus le snapshot courant. Ne pas substituer le nouveau dossier.`,
+    ];
+  }
+  if (context.status === "unavailable") {
+    return [
+      "Continuité de réalisation : le contenu du dossier n'est pas disponible. Ne pas inventer de bilan ni d'avis.",
+      `intervention=${context.interventionId ?? "non établie"} contrat=${context.contractId ?? "absent"} tentative=${context.attemptId}`,
+    ];
+  }
+  const lines = [
+    "Continuité de réalisation autorisée. Ne pas demander de recopier les pièces déjà détenues. Ne pas relancer l'analyse initiale.",
+    `intervention=${context.interventionId ?? "non établie"}`,
+    `contrat=${context.contractId ?? "absent"} version=${context.contractVersion ?? "absente"} empreinte=${context.contractFingerprint ?? "absente"}`,
+    `tentative=${context.attemptId} dossier=${context.dossierVersion ?? "absente"} qualification=${context.qualificationId ?? "absente"} snapshot=${context.snapshotRef ?? "absent"}`,
+  ];
+  if (context.analysisAvailable && context.summary) {
+    lines.push(`Avis déjà produit (${context.opinion ?? "indéterminé"}) : ${context.summary}`);
+  } else {
+    lines.push("Analyse Nora absente. Poursuivre avec les faits accessibles et signaler cette limite. Ne pas inventer d'avis.");
+  }
+  for (const gap of context.gaps) lines.push(`Écart signalé : ${gap}`);
+  for (const item of context.recommendations) lines.push(`Recommandation, non décidée : ${item}`);
+  return lines;
+}
+
+/** Records the already produced reading. A Nora opinion never becomes a fact or a decision. */
+export async function capitalizeResolvedRealization(input: {
+  pilotId: string;
+  preparationId: string;
+  context: RealizationContinuityContext;
+  turnFence?: TurnOwnershipFence;
+}): Promise<{ written: number; deduplicated: number }> {
+  if (input.context.status !== "authorized") return { written: 0, deduplicated: 0 };
+  const provenanceBase = {
+    sourceKind: "nora" as const,
+    sourceId: input.context.attemptId,
+    note: `tentative ${input.context.attemptId} contrat ${input.context.contractId ?? "absent"} qualification ${input.context.qualificationId ?? "absente"} snapshot ${input.context.snapshotRef ?? "absent"}`,
+    contributionKind: "nora_analysis" as const,
+  };
+  const items: Array<{ statement: string; kind: "HYPOTHESIS" | "RECOMMENDATION" | "LIMIT"; epistemic: "hypothesized" | "recommended" | "limited" | "observed" }> = [];
+  if (!input.context.analysisAvailable) {
+    items.push({
+      statement: `Analyse Nora absente pour la tentative ${input.context.attemptId}.`,
+      kind: "LIMIT",
+      epistemic: "limited",
+    });
+  }
+  for (const gap of input.context.gaps) {
+    const insufficient = /preuve insuffisante|insufficient/i.test(gap);
+    items.push({
+      statement: insufficient
+        ? `Preuve insuffisante, non une non-conformité avérée : ${gap}`
+        : `Écart signalé, non une décision : ${gap}`,
+      kind: insufficient ? "LIMIT" : "HYPOTHESIS",
+      epistemic: insufficient ? "limited" : "hypothesized",
+    });
+  }
+  for (const item of input.context.recommendations) {
+    items.push({
+      statement: `Recommandation de suite, non une trajectoire approuvée : ${item}`,
+      kind: "RECOMMENDATION",
+      epistemic: "recommended",
+    });
+  }
+  let written = 0;
+  let deduplicated = 0;
+  for (const item of items) {
+    const saved = await capitalizeAcquis(input.pilotId, input.preparationId, {
+      statement: item.statement,
+      kind: item.kind,
+      provenance: { ...provenanceBase, epistemic: item.epistemic },
+      turnFence: input.turnFence,
+    });
+    if (saved.status === "AVAILABLE" && "deduplicated" in saved && saved.deduplicated) deduplicated += 1;
+    else if (saved.status === "AVAILABLE") written += 1;
+  }
+  return { written, deduplicated };
+}
+
+export function analysisIdentity(analysis: RealizationAnalysis | null): string | null {
+  return analysis ? `${analysis.qualificationId}:${analysis.snapshotRef}` : null;
+}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 0483d8c6..126cc856 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -17,6 +17,13 @@ import {
 // db still used by getConversationId / listMessages
 import { newId } from "@/lib/ids";
 import { runNoraCognitiveTurn } from "./run-nora-cognitive-turn";
+import { parseStructuredDossierComposerAttachment } from "./dossier-composer-attachment";
+import {
+  capitalizeResolvedRealization,
+  continuityContextSnippets,
+  resolveRealizationContinuityContext,
+  type RealizationContinuityContext,
+} from "./realization-continuity-context";
 import {
   applyPreparationProjection,
   getPreparationContext,
@@ -1387,6 +1394,12 @@ export async function postUserMessageAndNora(
     /** C17 — continue an explicit cognitive work when the Pilote resumes. */
     cognitiveWorkId?: string | null;
     forceNewCognitiveWork?: boolean;
+    /** C3 — selection of a realization. Server re-resolves every identity. */
+    realizationAttachment?: {
+      attemptId?: string | null;
+      observedSnapshotRef?: string | null;
+      observedQualificationId?: string | null;
+    } | null;
   },
 ): Promise<TurnResult> {
   const requestId = opts?.requestId ?? newRequestId();
@@ -1434,10 +1447,31 @@ export async function postUserMessageAndNora(
     carriedMission = null;
   }
[blank-context]
-  const clientTurnKey =
+  let continuity: RealizationContinuityContext | null = null;
+  const hintedAttempt =
+    opts?.realizationAttachment?.attemptId?.trim() ||
+    parseStructuredDossierComposerAttachment(content)?.attemptId ||
+    null;
+  if (hintedAttempt && ctx.project?.id) {
+    continuity = await resolveRealizationContinuityContext({
+      pilotId,
+      projectId: ctx.project.id,
+      attemptId: hintedAttempt,
+      observedSnapshotRef: opts?.realizationAttachment?.observedSnapshotRef ?? null,
+      observedQualificationId: opts?.realizationAttachment?.observedQualificationId ?? null,
+    });
+  }
+  const clientTurnKeyBase =
     opts?.clientTurnKey?.trim() ||
     opts?.correlationKey?.trim() ||
     `turn-${newId("auto")}`;
+  const dossierSuffix =
+    continuity && continuity.status !== "denied"
+      ? `|dossier:${continuity.attemptId}:${opts?.realizationAttachment?.observedSnapshotRef?.trim() || continuity.snapshotRef || "current"}`
+      : "";
+  const clientTurnKey = dossierSuffix && !clientTurnKeyBase.includes(dossierSuffix)
+    ? `${clientTurnKeyBase}${dossierSuffix}`
+    : clientTurnKeyBase;
[blank-context]
   const reserved = await reserveTurnCommand({
     conversationId: ctx.conversation.id,
@@ -1576,10 +1610,13 @@ export async function postUserMessageAndNora(
   let conversationalHumanDecisionCreated = false;
[blank-context]
   const existing = await listMessages(pilotId, preparationId);
-  const contextSnippets = existing
-    .filter((m) => m.status === "COMPLETE" && m.id !== reserved.userMessageId)
-    .slice(-6)
-    .map((m) => `${m.role}: ${m.content.slice(0, 200)}`);
+  const contextSnippets = [
+    ...existing
+      .filter((m) => m.status === "COMPLETE" && m.id !== reserved.userMessageId)
+      .slice(-6)
+      .map((m) => `${m.role}: ${m.content.slice(0, 200)}`),
+    ...(continuity ? continuityContextSnippets(continuity) : []),
+  ];
[blank-context]
   // F4: pre-Nora context ONLY feeds generation. Post-qual preferred ids are resume hints,
   // never claimed as having nourished the reply already produced.
@@ -1920,6 +1957,10 @@ export async function postUserMessageAndNora(
               production?.realizationOperation ??
               parameters?.realizationOperation ??
               null;
+            const corrective =
+              operation === "corrective" || semanticWantsCorrectiveDraft(reply.qualification);
+            const continuityUsable = continuity?.status === "authorized" || continuity?.status === "unavailable";
+            const filiated = Boolean(continuityUsable && corrective);
             const bridge = await bridgeNoraTurnToContractPreparation({
               pilotId,
               projectId: ctx.project.id,
@@ -1932,6 +1973,7 @@ export async function postUserMessageAndNora(
               qualification: reply.qualification,
               observedSources,
               attemptPrepare:
+                (!corrective || filiated) &&
                 operation !== "discuss" &&
                 operation !== "consult" &&
                 operation !== "investigate" &&
@@ -1940,13 +1982,16 @@ export async function postUserMessageAndNora(
               workId: turn.conductor.workId,
               workRevision: turn.conductor.revision,
               investigationOverride: turn.conductor.investigation,
-              productionInstruction: structuredInstruction || null,
+              productionInstruction:
+                filiated && continuity
+                  ? `Résultat d'origine ${continuity.attemptId}, contrat ${continuity.contractId ?? "absent"} version ${continuity.contractVersion ?? "absente"}, snapshot ${continuity.snapshotRef ?? "absent"}.\n${structuredInstruction || ""}`.trim()
+                  : structuredInstruction || null,
               acceptanceCriteria: structuredCriteria,
-              realizationOperation: operation,
+              realizationOperation: filiated ? "corrective" : corrective ? null : operation,
               contractKey: production?.contractKey ?? parameters?.contractKey ?? null,
-              originContractId: production?.originContractId ?? parameters?.originContractId ?? null,
-              originAttemptId: production?.originAttemptId ?? parameters?.originAttemptId ?? null,
-              interventionId: production?.interventionId ?? parameters?.interventionId ?? null,
+              originContractId: filiated && continuity ? continuity.contractId : null,
+              originAttemptId: filiated && continuity ? continuity.attemptId : null,
+              interventionId: filiated && continuity ? continuity.interventionId : null,
               willDo: production?.willDo ?? null,
               willNotDo: production?.willNotDo ?? null,
               expectedResult: production?.expectedResult ?? null,
@@ -2021,6 +2066,18 @@ export async function postUserMessageAndNora(
             /* observational */
           }
         }
+        if (continuity?.status === "authorized" || continuity?.status === "unavailable") {
+          try {
+            await capitalizeResolvedRealization({
+              pilotId,
+              preparationId,
+              context: continuity,
+              turnFence: { commandId: reserved.commandId, ownerToken: reserved.ownerToken },
+            });
+          } catch {
+            /* a capitalization refusal does not invent a decision or block the reply */
+          }
+        }
       }
     } finally {
       clearInterval(leasePulse);
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts
index 350e5e49..195ef1c8 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts
@@ -1492,26 +1492,6 @@ export async function runAutonomousRestitutionAfterTerminal(input: {
         .returning({ id: effectAttempts.id });
       if (!cas[0]) return { wrote: false as const, reason: "OWNERSHIP" as const };
       if (analysisAttached) {
-        const current = (
-          await tx
-            .select({ limitsJson: realizationQualifications.limitsJson })
-            .from(realizationQualifications)
-            .where(eq(realizationQualifications.id, qualificationId!))
-            .limit(1)
-        )[0];
-        const kept = (() => {
-          try {
-            const parsed = JSON.parse(current?.limitsJson || "[]") as unknown;
-            return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
-          } catch {
-            return [];
-          }
-        })();
-        if (!kept.some((item) => item.includes("AUTONOMOUS"))) kept.push("AUTONOMOUS_REALIZATION_ANALYSIS");
-        await tx
-          .update(realizationQualifications)
-          .set({ limitsJson: JSON.stringify(kept), updatedAt: noraAt })
-          .where(eq(realizationQualifications.id, qualificationId!));
         return { wrote: true as const, reason: "OK" as const };
       }
       const avis = await tx
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts
index 8f431406..c9f77d9d 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts
@@ -491,14 +491,6 @@ export async function analyzePersistedRealization(input: {
   if (!snapshotRef) {
     return { attached: false, reason: "SNAPSHOT_ABSENT", analysis: null, mode: null };
   }
-  const current = parseRealizationAnalysis(row.limitsJson);
-  if (
-    current &&
-    (current.provenance === "NORA_COGNITIVE" || current.provenance === "NORA_SUBSTITUTE") &&
-    current.snapshotRef === snapshotRef
-  ) {
-    return { attached: false, reason: "NORA_OPINION_ALREADY_ATTACHED", analysis: current, mode: current.mode };
-  }
   const access = await resolveStudioRestitutionAccess({
     pilotId: input.pilotId,
     projectId: input.projectId,
@@ -507,6 +499,14 @@ export async function analyzePersistedRealization(input: {
   if (!access.contentAuthorized) {
     return { attached: false, reason: access.reason, analysis: null, mode: null };
   }
+  const current = parseRealizationAnalysis(row.limitsJson);
+  if (
+    current &&
+    (current.provenance === "NORA_COGNITIVE" || current.provenance === "NORA_SUBSTITUTE") &&
+    current.snapshotRef === snapshotRef
+  ) {
+    return { attached: false, reason: "NORA_OPINION_ALREADY_ATTACHED", analysis: current, mode: current.mode };
+  }
   const attempt = (
     await db
       .select()
@@ -583,6 +583,14 @@ export async function analyzePersistedRealization(input: {
       mode: reply.mode,
     };
   }
+  const accessNow = await resolveStudioRestitutionAccess({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    attemptId: input.attemptId,
+  });
+  if (!accessNow.contentAuthorized) {
+    return { attached: false, reason: accessNow.reason, analysis: null, mode: reply.mode };
+  }
   const attached = await attachValidatedRealizationAnalysis({
     qualificationId: row.id,
     observedUpdatedAt: row.updatedAt.toISOString(),
diff --git a/projects/sfia-studio-next/web/tests/integration/studio-c3-project-continuity.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/studio-c3-project-continuity.pg.test.ts
new file mode 100644
index 00000000..4a110c00
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/studio-c3-project-continuity.pg.test.ts
@@ -0,0 +1,370 @@
+/**
+ * C3 — the message route resolves a realization and the existing
+ * contract owner keeps the filiation. The provider boundary is simulated.
+ */
+import { afterEach, beforeAll, describe, expect, it } from "vitest";
+import { and, eq } from "drizzle-orm";
+import { db } from "@/db/client";
+import { effectAttempts, humanDecisions, knowledgeAcquis, realizationHandoffs, realizationQualifications, technicalContracts } from "@/db/schema";
+import { postUserMessageAndNora } from "@/domains/conversation/service";
+import { SIM_PROMPTS } from "@/domains/conversation/provider-simulated-qualification";
+import { closeRealizationIntervention } from "@/domains/execution/realization-continuity";
+import { createTechnicalContract } from "@/domains/execution/technical-contract";
+import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
+import type { TechnicalContractBody } from "@/domains/execution/types";
+import { resolveRealizationContinuityContext } from "@/domains/conversation/realization-continuity-context";
+import { analysisStorageLine, type RealizationAnalysis } from "@/domains/proofs/realization-analysis";
+import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
+import { newId } from "@/lib/ids";
+
+function contractBody(instruction: string): TechnicalContractBody {
+  return withScriptedRestitution({
+    title: "Réalisation",
+    engagements: { willDo: "qualifier", willNotDo: "effet", expectedResult: "version", pilotControl: "D6" },
+    volets: {
+      mission: "continuité",
+      perimeter: "sandbox",
+      capabilitiesAuthority: "scripted",
+      stopConditions: "STOP",
+      proofsSources: "empreinte",
+      integrity: "fingerprint",
+    },
+    instructionText: instruction,
+    risks: [],
+    exclusions: [],
+    acceptance: { criteria: ["stable"], expectedProofs: ["empreinte"] },
+    executor: { kind: "CURSOR_SDK_LOCAL", capabilities: [], permissionsNeeded: [] },
+    stopConditions: ["STOP"],
+    reversibilityLimits: ["pas de rollback automatique"],
+    gitScope: null,
+  });
+}
+
+async function executed(input: {
+  pilotId: string;
+  projectId: string;
+  contractId: string;
+  contractKey: string;
+  version: number;
+  fingerprint: string;
+}) {
+  const id = newId("efx");
+  await db.insert(effectAttempts).values({
+    id,
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    kind: "CURSOR_EXECUTION",
+    status: "COMPLETED",
+    correlationKey: newId("corr"),
+    fingerprint: input.fingerprint,
+    planJson: JSON.stringify({
+      kind: "CURSOR_EXECUTION",
+      effectProviderMode: "SCRIPTED",
+      contractId: input.contractId,
+      contractKey: input.contractKey,
+      contractVersion: input.version,
+      contractFingerprint: input.fingerprint,
+    }),
+    resultJson: JSON.stringify({
+      sendRequestedAt: "2026-11-29T00:00:00.000Z",
+      reportStatus: "DONE",
+      restitutionDossierVersion: 1,
+    }),
+  });
+  const qualificationId = newId("rqual");
+  await db.insert(realizationQualifications).values({
+    id: qualificationId,
+    attemptId: id,
+    projectId: input.projectId,
+    pilotId: input.pilotId,
+    status: "RECORDED",
+    rubricsJson: "[]",
+    verdict: "PARTIAL",
+    limitsJson: JSON.stringify(["STUDIO_SNAPSHOT:snap-origin"]),
+    historyJson: "[]",
+    createdAt: new Date(),
+    updatedAt: new Date(),
+  });
+  await db.insert(realizationHandoffs).values({
+    id: newId("rho"),
+    attemptId: id,
+    projectId: input.projectId,
+    pilotId: input.pilotId,
+    contractId: input.contractId,
+    contractVersion: input.version,
+    contractFingerprint: input.fingerprint,
+    status: "RECORDED",
+    reportMarkdown: "Rapport scripté de la tentative.",
+    manifestJson: "{}",
+  });
+  return { attemptId: id, qualificationId };
+}
+
+describe("project continuity from a realization", () => {
+  beforeAll(() => {
+    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
+    process.env.STUDIO_LANE = "DEV";
+    process.env.STUDIO_NORA_SIMULATED_PROVIDER = "1";
+    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
+    delete process.env.OPENAI_API_KEY;
+    delete process.env.SFIA_REALIZATION_ANALYSIS_LIVE;
+  });
+
+  afterEach(() => {
+    delete process.env.SFIA_REALIZATION_ANALYSIS_REPLY;
+  });
+
+  it("resolves the selected dossier, capitalizes once, and files a corrective contract", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation("c3-continuity");
+    const origin = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: contractBody("Origine"),
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const attempt = await executed({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: origin.contractId,
+      contractKey: origin.contractKey,
+      version: origin.version,
+      fingerprint: origin.fingerprint,
+    });
+    const attemptId = attempt.attemptId;
+    const analysis: RealizationAnalysis = {
+      version: 1,
+      snapshotRef: "snap-origin",
+      qualificationId: attempt.qualificationId,
+      attemptId,
+      contractFingerprint: origin.fingerprint,
+      opinion: "reserved",
+      objective: "Lire le bilan",
+      summary: "Un écart est établi. Un déclaratif ne devient pas un acquis.",
+      works: [],
+      appreciation: "Avis consultatif.",
+      criteriaLimits: [],
+      gaps: [
+        {
+          title: "Écart établi",
+          nature: "anomaly",
+          criterion: null,
+          finding: "Le comportement observé ne correspond pas au critère.",
+          refs: [],
+          impact: "La suite doit corriger cet écart.",
+          severity: "significant",
+          recommendation: "Préparer un contrat correctif.",
+          status: "open",
+        },
+        {
+          title: "Preuve insuffisante",
+          nature: "insufficient_proof",
+          criterion: null,
+          finding: "La déclaration Cursor n'est pas une preuve suffisante.",
+          refs: [],
+          impact: "",
+          severity: "minor",
+          recommendation: "",
+          status: "open",
+        },
+      ],
+      impacts: [],
+      recommendations: ["Préparer la correction sans réutiliser l'autorisation."],
+      consultedRefs: [],
+      accessLimits: [],
+      provenance: "NORA_SUBSTITUTE",
+      mode: "substitute",
+    };
+    await db
+      .update(realizationQualifications)
+      .set({
+        limitsJson: JSON.stringify(["STUDIO_SNAPSHOT:snap-origin", analysisStorageLine(analysis)]),
+      })
+      .where(eq(realizationQualifications.id, attempt.qualificationId));
+    const otherProject = await seedPilotProjectWithCognitiveFiliation("c3-other");
+    const denied = await resolveRealizationContinuityContext({
+      pilotId: otherProject.pilotId,
+      projectId: otherProject.projectId,
+      attemptId,
+    });
+    expect(denied.status).toBe("denied");
+    const stale = await resolveRealizationContinuityContext({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId,
+      observedSnapshotRef: "snap-replaced",
+    });
+    expect(stale.status).toBe("requalified");
+    expect(stale.summary).toBeNull();
+    const selected = await resolveRealizationContinuityContext({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId,
+      observedSnapshotRef: "snap-origin",
+    });
+    expect(selected.status).toBe("authorized");
+    expect(selected.contractId).toBe(origin.contractId);
+    expect(selected.contractVersion).toBe(origin.version);
+    expect(selected.interventionId).toBe(origin.interventionId);
+    expect(selected.analysisAvailable).toBe(true);
+    expect(selected.summary).toContain("écart est établi");
+
+    const decisionsBefore = await db.select().from(humanDecisions).where(eq(humanDecisions.projectId, seeded.projectId));
+    const prompt = SIM_PROMPTS.C3;
+    const turnKey = `c3-${attemptId}`;
+    const first = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, prompt, {
+      clientTurnKey: turnKey,
+      realizationAttachment: { attemptId, observedSnapshotRef: "snap-origin" },
+    });
+    expect(first.status).toBe("COMPLETE");
+    const corrective = (
+      await db
+        .select()
+        .from(technicalContracts)
+        .where(eq(technicalContracts.correctsContractId, origin.contractId))
+    )[0];
+    expect(corrective?.originAttemptId).toBe(attemptId);
+    expect(corrective?.interventionId).toBe(origin.interventionId);
+    expect(corrective?.status).toBe("DRAFT");
+    const originAfter = (
+      await db.select().from(technicalContracts).where(eq(technicalContracts.id, origin.contractId)).limit(1)
+    )[0]!;
+    expect(originAfter.fingerprint).toBe(origin.fingerprint);
+    const dispatched = await db
+      .select()
+      .from(effectAttempts)
+      .where(and(eq(effectAttempts.projectId, seeded.projectId), eq(effectAttempts.status, "DISPATCHED")));
+    expect(dispatched).toHaveLength(0);
+    const knowledge = await db
+      .select()
+      .from(knowledgeAcquis)
+      .where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
+    expect(knowledge.some((row) => row.kind === "HYPOTHESIS" && row.statement.includes("Écart établi"))).toBe(true);
+    expect(knowledge.some((row) => row.kind === "LIMIT" && row.statement.includes("Preuve insuffisante"))).toBe(true);
+    expect(knowledge.some((row) => row.kind === "RECOMMENDATION")).toBe(true);
+    expect(knowledge.every((row) => row.kind !== "FACT")).toBe(true);
+
+    const replay = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, prompt, {
+      clientTurnKey: turnKey,
+      realizationAttachment: { attemptId, observedSnapshotRef: "snap-origin" },
+    });
+    expect(replay.idempotentReplay).toBe(true);
+    const knowledgeAfter = await db
+      .select()
+      .from(knowledgeAcquis)
+      .where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
+    expect(knowledgeAfter).toHaveLength(knowledge.length);
+    const decisionsAfter = await db.select().from(humanDecisions).where(eq(humanDecisions.projectId, seeded.projectId));
+    expect(decisionsAfter).toHaveLength(decisionsBefore.length);
+
+    const second = await executed({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: origin.contractId,
+      contractKey: origin.contractKey,
+      version: origin.version,
+      fingerprint: origin.fingerprint,
+    });
+    const other = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, prompt, {
+      clientTurnKey: turnKey,
+      realizationAttachment: { attemptId: second.attemptId, observedSnapshotRef: "snap-origin" },
+    });
+    expect(other.idempotentReplay).not.toBe(true);
+    const secondContract = (
+      await db
+        .select()
+        .from(technicalContracts)
+        .where(eq(technicalContracts.originAttemptId, second.attemptId))
+    )[0];
+    expect(secondContract?.correctsContractId).toBe(origin.contractId);
+    expect(secondContract?.id).not.toBe(corrective?.id);
+  }, 60_000);
+
+  it("does not prepare a corrective contract on a closed intervention", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation("c3-closed");
+    const origin = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: contractBody("Clos"),
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const attempt = await executed({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: origin.contractId,
+      contractKey: origin.contractKey,
+      version: origin.version,
+      fingerprint: origin.fingerprint,
+    });
+    const attemptId = attempt.attemptId;
+    const analysis: RealizationAnalysis = {
+      version: 1,
+      snapshotRef: "snap-origin",
+      qualificationId: attempt.qualificationId,
+      attemptId,
+      contractFingerprint: origin.fingerprint,
+      opinion: "reserved",
+      objective: "Lire le bilan",
+      summary: "Un écart est établi. Un déclaratif ne devient pas un acquis.",
+      works: [],
+      appreciation: "Avis consultatif.",
+      criteriaLimits: [],
+      gaps: [
+        {
+          title: "Écart établi",
+          nature: "anomaly",
+          criterion: null,
+          finding: "Le comportement observé ne correspond pas au critère.",
+          refs: [],
+          impact: "La suite doit corriger cet écart.",
+          severity: "significant",
+          recommendation: "Préparer un contrat correctif.",
+          status: "open",
+        },
+        {
+          title: "Preuve insuffisante",
+          nature: "insufficient_proof",
+          criterion: null,
+          finding: "La déclaration Cursor n'est pas une preuve suffisante.",
+          refs: [],
+          impact: "",
+          severity: "minor",
+          recommendation: "",
+          status: "open",
+        },
+      ],
+      impacts: [],
+      recommendations: ["Préparer la correction sans réutiliser l'autorisation."],
+      consultedRefs: [],
+      accessLimits: [],
+      provenance: "NORA_SUBSTITUTE",
+      mode: "substitute",
+    };
+    await db
+      .update(realizationQualifications)
+      .set({
+        limitsJson: JSON.stringify(["STUDIO_SNAPSHOT:snap-origin", analysisStorageLine(analysis)]),
+      })
+      .where(eq(realizationQualifications.id, attempt.qualificationId));
+    await closeRealizationIntervention({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      interventionId: origin.interventionId!,
+      note: "Clôture du Pilote",
+    });
+    await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, SIM_PROMPTS.C3, {
+      clientTurnKey: `c3-closed-${attemptId}`,
+      realizationAttachment: { attemptId, observedSnapshotRef: "snap-origin" },
+    });
+    const created = await db
+      .select()
+      .from(technicalContracts)
+      .where(eq(technicalContracts.correctsContractId, origin.contractId));
+    expect(created).toHaveLength(0);
+  }, 60_000);
+});
diff --git a/projects/sfia-studio-next/web/tests/integration/studio-realization-analysis-finalization.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/studio-realization-analysis-finalization.pg.test.ts
index 16221987..29487c53 100644
--- a/projects/sfia-studio-next/web/tests/integration/studio-realization-analysis-finalization.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/studio-realization-analysis-finalization.pg.test.ts
@@ -408,6 +408,26 @@ describe("realization analysis finalization", () => {
       attemptId,
     });
     expect(kept.reason).toBe("NORA_OPINION_ALREADY_ATTACHED");
+    const stamped = (
+      await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, attemptId)).limit(1)
+    )[0]!;
+    const noted = JSON.parse(stamped.limitsJson) as string[];
+    noted.push("PILOT_NOTE");
+    const notedAt = new Date();
+    await db
+      .update(realizationQualifications)
+      .set({ limitsJson: JSON.stringify(noted), updatedAt: notedAt })
+      .where(eq(realizationQualifications.id, stamped.id));
+    await runAutonomousRestitutionAfterTerminal({
+      pilotId: attached.seeded.pilotId,
+      projectId: attached.seeded.projectId,
+      attemptId,
+    });
+    const preserved = (
+      await db.select().from(realizationQualifications).where(eq(realizationQualifications.id, stamped.id)).limit(1)
+    )[0]!;
+    expect(preserved.limitsJson).toContain("PILOT_NOTE");
+    expect(preserved.updatedAt.toISOString()).toBe(notedAt.toISOString());
     const still = parseRealizationAnalysis(
       (await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, attemptId)).limit(1))[0]!
         .limitsJson,
@@ -433,6 +453,13 @@ describe("realization analysis finalization", () => {
     expect(continuity?.contentAccess).toBe("restricted");
     expect(continuity?.analysis).toBeNull();
     expect(continuity?.attemptId).toBe(attemptId);
+    const reread = await analyzePersistedRealization({
+      pilotId: attached.seeded.pilotId,
+      projectId: attached.seeded.projectId,
+      attemptId,
+    });
+    expect(reread.analysis).toBeNull();
+    expect(reread.attached).toBe(false);
     const stored = (
       await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, attemptId)).limit(1)
     )[0]!;
```
