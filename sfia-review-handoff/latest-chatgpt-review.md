# Review Pack FULL — fiabilité de la sortie structurée Nora

Date : 2026-12-06 14:05 CET
Contrat : SFIA v2.6 cycle 8 Delivery, typologie INC, profil Critical, qualification N05.
Nature : régularisation du Review Pack et publication Git du candidat déjà servi. Aucune modification fonctionnelle.
GO Morris : compléter le pack, pousser le HEAD existant 6ed8f3be, republier le handoff. Pas de nouveau commit technique, pas de PR, pas de merge, pas de RECETTE, pas de réception N05.

## 1. Git Truth Check

Initial, conforme :

- dépôt mcleland147/sfia-workspace
- worktree /Users/morris/Projects/sfia-wt-next-contract-readiness-20261206
- branche fix/next-contract-readiness-continuity
- HEAD 6ed8f3befe5a05ddd980bd0806e5889854a16184
- parent af03c6fbc75caa8abae0b361e28c4c33b394a0f5
- origin de la branche avant push : b0744e4842b498f3a680d08b0442c98cebf0cb56
- origin/main : 48314eb3f66ce4df7d1b7736196da12d78991cce
- ahead 2, behind 0, arbre propre
- commits non poussés : af03c6fb puis 6ed8f3be
- handoff d2bc31475263d53a0d4c546e7b0677866547a450 blob 46f1c5ddd67cbc3c071de55a469c48fe134a5717
- checkpoint documentaire b6e5cbd0 non fusionné

Publication projet, fast-forward :

- b0744e48..6ed8f3be vers origin/fix/next-contract-readiness-continuity
- aucun nouveau commit
- après fetch : origin = 6ed8f3befe5a05ddd980bd0806e5889854a16184
- parent distant af03c6fb
- arbre dépôt 494de436b3a43a4c34633f87c6b56ef79ebcce2b
- arbre projects/sfia-studio-next 40e1e7a3876b764cc873201353394262cdf66b2c
- arbre web 9ced1e86fafe4f122953819c85ab994d6dea0f79
- arbre web/src d743df7bae2559dc57eca069ef384d157862e708
- API GitHub : sha 6ed8f3be, parent af03c6fb, tree 494de436

Les workflows CI ne se déclenchent que sur push de main ou pull request vers main. Ce push de branche ne lance ni CI, ni déploiement, ni promotion.

## 2. Identité DEV

Processus 44438, cwd du worktree web du candidat, port 3100, login 200.
Build sur disque CwW1rWk3GvobGOQq5cp88, produit après le commit 6ed8f3be, arbre propre depuis.
Le processus n'a pas été reconstruit ni redémarré.
L'empreinte SFIA_SOURCE_SHA du processus n'est pas relisible sans dump d'environnement. L'identité établie est l'artefact .next servi par ce PID, construit depuis cet arbre, BUILD_ID inchangé.
RECETTE : PID 3712, cwd du worktree c37b30260abb96e2eeb40aef0be2d91d637379bb, build SOI04SIZu7eLTtxuYaeT2, login 200. Non mutée.
Rollback : l'artefact DEV af03c6fb (kud7rbvuvwkfDkX3pkTF4) a été écrasé. Y revenir exige une reconstruction. Le rollback historique c37b3026 / ld6No00XZuQl2atvhv3_B reste distinct.
Version technique 0.0.0-dev. NO RELEASE. STABLE NOT AVAILABLE. Schéma 032.

## 3. Diagnostic conservé

Tour tcmd_223f4ddb-6803-416d-bceb-94e988d63965, message msg_7586beb1, génération gen_0c0ad530.
UNKNOWN / INTERRUPTED. Qualification UNAVAILABLE / TECHNICAL_SEGMENT_BOUNDARY.
Observation serveur : PROVIDER_SCHEMA_OR_OUTPUT, chemin remainingWorkItems.1.status, règle sdk_redacted:invalid_value, 36448/3880 jetons, aucun outil, aucun plafond.
La valeur du statut et le JSON brut ne sont pas en base.
Production technique de 1433 caractères captée puis non consolidée. Contrats du projet : 0.
Cause commune de classe avec N04 : un enrichissement invalide rejetait toute la sortie. Champ distinct. Les tours COMPLETE tcmd_c0c132b4 et tcmd_5866c735 ne sont pas ce rejet.

## 4. Analyse A1 — isolation des items

Code publié, semantic-qualification.ts :

- retainValidLabeledItems, lignes 677-692 : conserve un objet dont status est dans l'enum. N'examine ni id, ni text, ni importance.
- prepareLiveStructuredOutput, lignes 732-743 : pour remainingWorkItems et determiningQuestions, si au moins un item est écarté, le tableau restant remplace la clé. Si plus aucun item, la clé est supprimée. Ce n'est pas un tableau vide.
- adjusted passe à true, lignes 747-753. inspectLiveStructuredOutput ne nomme pas la collection écartée. Aucune restitution au Pilote. editorialProduction ne porte pas ces retraits.

Consommateurs non modifiés par 6ed8f3be :

- mergeQuestions, run-nora-cognitive-turn.ts 194-228 : fusion par id seulement. Une liste absente ou vide ne met pas à jour les questions. Les questions déjà persistées restent.
- mergeRemainingWork, mêmes fichier lignes 303-327 : champ absent ou invalide = liste antérieure conservée. Tableau valide = remplacement par les textes OPEN ou BLOCKED de ce tour. Un tableau explicitement vide signifie plus de travail restant, ligne 528.
- evaluateContractReadiness, investigation-state.ts 594-655 : une question DETERMINANT persistée et non ANSWERED bloque contractReady. Le prédicat ne voit pas un item écarté avant persistance.
- investigationAdmitsContractPreparation, lignes 680-698 : refuse INSUFFICIENT, budget, restriction, ou contractReady false. Il ne reconstitue pas une question absente.
- Le commentaire C16 du bridge, nora-contract-bridge.ts vers 535 : un DRAFT incomplet peut être préparé. READY reste ailleurs.

Réponses :

1. Oui, démontré par le code. Un item au statut hors enum disparaît du tableau validé. Aucun chemin, aucun événement et aucun texte n'indiquent son retrait. Le drapeau adjusted reste interne.

2. Oui pour une question nouvelle dont le statut n'est pas dans OPEN, ANSWERED, BLOCKED, DEFERRED. Elle n'entre pas dans mergeQuestions. Une question dont le statut est valide mais dont l'importance ou le texte est invalide n'est pas retirée par ce filtre : le schéma entier peut encore échouer.

3. Oui. Une question déjà persistée dont la nouvelle représentation est écartée n'est pas réécrite. mergeQuestions ne touche que les ids encore présents. Elle reste à son statut antérieur.

4. Une collection entièrement écartée devient absente, pas vide. L'absence conserve les questions et le remaining work antérieurs. Un tableau vide explicite, lui, est une déclaration de liste vide et peut effacer le remaining work. Le correctif ne transforme pas l'invalidité en liste vide.

5. Les consommateurs distinguent absent et tableau vide. Ils ne distinguent pas une collection partiellement écartée d'une collection émise sans ces items. Aucun troisième état « invalidée » n'est persisté.

6. Le champ investigationSufficiency n'est pas réécrit. L'effet indirect est réel : une question déterminante nouvelle écartée n'existe pas pour evaluateContractReadiness. Si aucune question ouverte antérieure ne subsiste, contractReady peut devenir vrai alors que l'émission brute contenait une question non consolidée. Ce n'est pas un cas EquipLoans observé : ce projet a toujours 0 contrat.

7. DRAFT : le bridge peut préparer un DRAFT incomplet si l'intention et les autres conditions passent. Une question jamais persistée ne le bloque pas. READY : le gate lit les questions persistées. Une question déterminante déjà ouverte continue de bloquer. Une question nouvelle écartée avant persistance ne bloque pas READY. Aucun READY conversationnel n'est ajouté. Aucun DRAFT fautif n'a été observé sur EquipLoans.

8. Non. Pas d'observation technique nommant les items écartés, pas de restitution explicite.

Risque démontré : disparition silencieuse d'un item nouveau au statut hors enum, et indistinction avec une omission volontaire. Risque non observé en production : un DRAFT ou un READY obtenu grâce à cette disparition. Protection effective : une question déjà persistée reste opposable ; une collection entièrement invalide ne devient pas une liste vide. Absence de preuve : valeur exacte du statut du tour tcmd_223f4ddb ; aucun rejeu naturel.

## 5. Analyse A2 — réserve R12

Garanties présentes sur af03c6fb, inchangées par 6ed8f3be :

- service.ts 2157-2166 : si la préparation est demandée et prepared est null, la réponse reçoit « Le contrat technique n'a pas été enregistré. » plus le motif du bridge, le motif d'investigation, ou « La préparation n'a pas abouti. »
- service.ts 2168-2185 : un événement d'activité LIMITED est ajouté, avec blockedReason.
- Le bridge pose un blockedReason sur la plupart des refus, y compris clé absente et mission déjà existante.

Limites, réserve non fermée :

- La phrase propriétaire est ajoutée. La prose de Nora n'est pas réécrite. Les deux peuvent coexister. Aucun analyseur lexical n'a été ajouté, conformément au contrat.
- nora-contract-bridge.ts 671-678 : les opérations discuss, consult et investigate renvoient blockedReason null. Le service compense alors par le motif d'investigation ou la phrase de repli, si wantsPrepare est vrai.
- service.ts 2192-2218 : une exception du bridge écrit un événement FAILED. Elle n'ajoute pas la phrase à la réponse. Une affirmation cognitive de succès peut rester seule dans ce cas.
- Le tour tcmd_223f4ddb n'a pas atteint le bridge. Sa phrase de frontière dit que la production n'est pas consolidée. Cela ne ferme pas R12.

R12 reste ouverte.

## 6. Analyse A3 — réserve R14

Ordre statique au SHA 6ed8f3be :

- lockRealization, realization-continuity.ts 96-98 : pg_advisory_xact_lock sur la clé projet:realization.
- restoreLostPilotWaitForDraft, contract-pilot-wait.ts 241-288 : ce verrou d'abord, puis FOR UPDATE du contrat, relecture de la dernière version de la clé, puis FOR UPDATE du travail, puis contrôle de révision, puis écriture.
- writeVersion, realization-continuity.ts 705-706 : le même verrou avant l'insertion d'une version.
- closeRealizationIntervention, ligne 1105 : verrou d'abord.
- préparation d'une tentative Cursor, cursor-attempt-service.ts 660-661 : verrou d'abord.
- commitProviderCall, lignes 129-201 : verrou d'abord, puis tentative, décision, contrat et travail.
- claimCursorAttempt, cursor-claim.ts 78-89 : lecture sans verrou de ligne, puis verrou de réalisation, puis FOR UPDATE de la tentative.
- commitContractReady, realization-continuity.ts 1183-1217 : lecture du contrat sans FOR UPDATE, puis verrou, puis relecture de la version, puis FOR UPDATE du travail.

Le trou relevé est fermé statiquement pour l'insertion concurrente : writeVersion et la reprise prennent le même verrou avant de juger ou d'écrire la version applicable. Aucun ordre inverse verrou de ligne du contrat puis attente du verrou de réalisation n'a été trouvé sur ces chemins. La lecture préalable de READY et du claim ne tient pas de FOR UPDATE.

Ce n'est pas une preuve d'entrelacement. Les 11 tests sont séquentiels. Ils refusent une version dépassée et une révision déplacée. Ils ne lancent pas deux transactions concurrentes. R14 n'est pas BEHAVIOR PROVEN. Aucun interblocage n'est démontré. Aucune correction supplémentaire n'est faite sous ce mandat.

## 7. Diff af03c6fb..6ed8f3be

Cinq fichiers, +65 −2. Blobs distants identiques aux blobs locaux.

- semantic-qualification.ts ea25d910cac20f1c0d06193231e97c5c1f9ddb07
- contract-pilot-wait.ts c099969ee7b9d089d8d6fd5886e29fb6ad80830f
- contract-pilot-wait.test.ts ecbe1d65d861b53aa72ccf71f68905a987796fae
- delivery-history.md f2343e91a6d976a7cc9a9ed4a80f79871ff34371
- rapport-qualification-n05-20261206.md cc8d9d180fd3dc6b73c21a4d55708b0d21255083

```
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 2c94286c..f2343e91 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## Complément DEV — 06/12/2026 — sortie structurée et verrou de reprise
+
+Parent local `af03c6fb`. Tour EquipLoans `tcmd_223f4ddb` : `PROVIDER_SCHEMA_OR_OUTPUT`, chemin `remainingWorkItems.1.status`, règle `invalid_value`, 36448/3880 jetons, aucun plafond. Une instruction technique de 1433 caractères était déjà captée et n'a pas été consolidée. Aucun contrat créé. Le statut hors contrat d'un item facultatif est écarté avant la validation, sans inventer de statut. La reprise d'attente prend le verrou de réalisation du projet avant de relire la version applicable. Tests de continuité PASS sur `sfia_next_e2e`. NO RELEASE. `0.0.0-dev`. Le SHA servi est celui du commit de cette note. N05 non reçu. RECETTE non modifiée.
+
 ## Complément DEV — 06/12/2026 — continuité d'investigation EquipLoans

 Parent du candidat précédent `b0744e48`. Sur EquipLoans Cap 595564f0, les questions ouvertes étaient présentées sans identifiant, donc une réponse structurée avec un nouvel identifiant ne les mettait pas à jour. Une clé de contrat proposée sans ligne existante était traitée comme une mission déjà créée, d'où « prepared null » alors que l'exécution n'avait aucun contrat. La réponse annonçait un contrat sans production propriétaire. La reprise READY verrouille maintenant le contrat et le travail avant d'écrire, sur la révision évaluée. Huit tests de continuité plus le cas de clé proposée, et le contexte d'investigation, PASS sur `sfia_next_e2e`. NO RELEASE. `0.0.0-dev`. Le SHA servi est celui du commit de cette note. N05 non reçu. RECETTE non modifiée. Les questions RM-03 encore ouvertes restent une contradiction non arbitrée.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md
index ada38cff..cc8d9d18 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md
@@ -36,7 +36,7 @@ IN : état/filiation cognitive, reprise existante, contrôles et restitution REA

 Contrôler le gate complet en DEV avec adaptateurs existants et bases isolées : identité et droits, filiation, confirmation exacte, restrictions/questions déterminantes, sufficiency, obligations, format, empreinte, destination/autorité Git, concurrence, READY distinct de toute autorisation. Tester refus et succès, nouveaux et historiques, non-régression des autres travaux et contrats. Un refus ultérieur légitime doit être rendu visible et conservé ; ne pas le masquer pour obtenir READY. La recette Procura reste protégée jusqu'à un GO de livraison distinct.

-N05-R19 : les questions ouvertes étaient montrées sans identifiant. Nora a répondu avec de nouveaux identifiants (`q-repo-target`, `q-rm01-scope`) sans clôturer `target-repository` et `rm01-confirmation`. Le contexte transmet maintenant l'identifiant stable. Pas de rapprochement lexical. N05-R20 : les deux formulations RM-03 coexistent (`rm03-document-inconsistency` OPEN et `q-rm03-document-conflict` DEFERRED). La contradiction documentaire n'est pas arbitrée. N05-R21 : « Points à clarifier » lit les points ouverts du Journal, pas les questions d'investigation. Distinction conservée. N05-R22 : le premier tour EquipLoans est UNKNOWN, qualification UNAVAILABLE ; les lectures sont conservées et le tour suivant reprend le même travail. R11/R12 : EquipLoans reproduit un bridge sans DRAFT. Cause supplémentaire démontrée : une clé proposée sans contrat existant était lue comme une mission déjà là. R14 : la reprise écrit sous verrou, sur la révision évaluée, sans mutation puis refus. Complément après revue : l'attente est retirée si le DRAFT n'est pas conservé ; la reprise exige la version applicable, la révision d'origine et une trace durable ; l'interface lit `resumeAvailable`. Candidat construit. La sauvegarde conserve la cause d'avant le claim. Un nouveau DRAFT dont le travail est `OPEN` sans attente, ou `CONTINUE`, est aligné sur `AWAIT_PILOT` avant la version. Un DRAFT déjà `OPEN` / cause vide ou `CONTINUE` se reprend par « Reprendre la qualification », même révision, même empreinte, puis le bouton READY relance le service complet. Le motif serveur s'affiche à côté du bouton. `CONTINUE`, une cause vide, une suspension et un échec ne deviennent pas admissibles par le prédicat. Aucune capacité conversationnelle. Preuves sur `sfia_next_e2e`, pas sur Procura. N05 non reçu. N06 non autorisé. R14 n'est pas BEHAVIOR PROVEN sur Procura. R15–R18 et R01–R13 restent ouverts.
+Nouvel essai `tcmd_223f4ddb` sur `af03c6fb` : sortie structurée refusée au chemin `remainingWorkItems.1.status` (`invalid_value`), aucun plafond, production technique de 1433 caractères non consolidée, toujours 0 contrat. Le champ facultatif invalide est retiré avant validation. R14 : la reprise prend `lockRealization` avant de juger la version applicable. N05-R19 : les questions ouvertes étaient montrées sans identifiant. Nora a répondu avec de nouveaux identifiants (`q-repo-target`, `q-rm01-scope`) sans clôturer `target-repository` et `rm01-confirmation`. Le contexte transmet maintenant l'identifiant stable. Pas de rapprochement lexical. N05-R20 : les deux formulations RM-03 coexistent (`rm03-document-inconsistency` OPEN et `q-rm03-document-conflict` DEFERRED). La contradiction documentaire n'est pas arbitrée. N05-R21 : « Points à clarifier » lit les points ouverts du Journal, pas les questions d'investigation. Distinction conservée. N05-R22 : le premier tour EquipLoans est UNKNOWN, qualification UNAVAILABLE ; les lectures sont conservées et le tour suivant reprend le même travail. R11/R12 : EquipLoans reproduit un bridge sans DRAFT. Cause supplémentaire démontrée : une clé proposée sans contrat existant était lue comme une mission déjà là. R14 : la reprise écrit sous verrou, sur la révision évaluée, sans mutation puis refus. Complément après revue : l'attente est retirée si le DRAFT n'est pas conservé ; la reprise exige la version applicable, la révision d'origine et une trace durable ; l'interface lit `resumeAvailable`. Candidat construit. La sauvegarde conserve la cause d'avant le claim. Un nouveau DRAFT dont le travail est `OPEN` sans attente, ou `CONTINUE`, est aligné sur `AWAIT_PILOT` avant la version. Un DRAFT déjà `OPEN` / cause vide ou `CONTINUE` se reprend par « Reprendre la qualification », même révision, même empreinte, puis le bouton READY relance le service complet. Le motif serveur s'affiche à côté du bouton. `CONTINUE`, une cause vide, une suspension et un échec ne deviennent pas admissibles par le prédicat. Aucune capacité conversationnelle. Preuves sur `sfia_next_e2e`, pas sur Procura. N05 non reçu. N06 non autorisé. R14 n'est pas BEHAVIOR PROVEN sur Procura. R15–R18 et R01–R13 restent ouverts.


 | Champ | Valeur |
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
index b5e6d69b..ea25d910 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
@@ -674,6 +674,23 @@ export function isolateInvalidDocumentProposal(
   return { reason: `DOCUMENT_PROPOSAL_INVALID:${path}:${code}`, detached: true };
 }

+const REMAINING_WORK_STATUS = new Set(["OPEN", "RESOLVED", "REPLACED", "OBSOLETE", "BLOCKED"]);
+const QUESTION_STATUS = new Set(["OPEN", "ANSWERED", "BLOCKED", "DEFERRED"]);
+
+/** Drop optional items whose enum is not the contract. Do not invent a status. */
+function retainValidLabeledItems(
+  value: unknown,
+  allowed: Set<string>,
+): { items: unknown[] | null; dropped: boolean } {
+  if (!Array.isArray(value)) return { items: null, dropped: false };
+  const items = value.filter((item) => {
+    if (!item || typeof item !== "object" || Array.isArray(item)) return false;
+    const status = (item as { status?: unknown }).status;
+    return typeof status === "string" && allowed.has(status);
+  });
+  return { items, dropped: items.length !== value.length };
+}
+
 export function prepareLiveStructuredOutput(raw: unknown): {
   value: unknown;
   detachedTitle: boolean;
@@ -712,11 +729,28 @@ export function prepareLiveStructuredOutput(raw: unknown): {
     delete record.preparationAssessmentExplanation;
     detachedAssessment = true;
   }
+  let detachedCollections = false;
+  for (const [key, allowed] of [
+    ["remainingWorkItems", REMAINING_WORK_STATUS],
+    ["determiningQuestions", QUESTION_STATUS],
+  ] as const) {
+    if (!(key in record)) continue;
+    const kept = retainValidLabeledItems(record[key], allowed);
+    if (!kept.dropped) continue;
+    detachedCollections = true;
+    if (kept.items && kept.items.length > 0) record[key] = kept.items;
+    else delete record[key];
+  }
   const beforeProposal = record.documentProposal;
   const isolated = isolateInvalidDocumentProposal(record);
   const proposalChanged = record.documentProposal !== beforeProposal;
   const adjusted =
-    detachedTitle || detachedAssessment || isolated.detached || proposalChanged || detachedEditorial;
+    detachedTitle ||
+    detachedAssessment ||
+    isolated.detached ||
+    proposalChanged ||
+    detachedEditorial ||
+    detachedCollections;
   if (!adjusted) {
     return {
       value: raw,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/contract-pilot-wait.ts b/projects/sfia-studio-next/web/src/domains/execution/contract-pilot-wait.ts
index c446d463..c099969e 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/contract-pilot-wait.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/contract-pilot-wait.ts
@@ -239,6 +239,8 @@ export async function restoreLostPilotWaitForDraft(input: {
   alreadyAdmissible: boolean;
 }> {
   return db.transaction(async (tx) => {
+    const { lockRealization } = await import("./realization-continuity");
+    await lockRealization(tx, input.projectId);
     const contract = (
       await tx
         .select()
diff --git a/projects/sfia-studio-next/web/tests/unit/contract-pilot-wait.test.ts b/projects/sfia-studio-next/web/tests/unit/contract-pilot-wait.test.ts
index 0cfd2aac..ecbe1d65 100644
--- a/projects/sfia-studio-next/web/tests/unit/contract-pilot-wait.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/contract-pilot-wait.test.ts
@@ -6,6 +6,11 @@ import {
 import { lostPilotWait } from "@/domains/execution/contract-pilot-wait";
 import { formatInvestigationContinuationContext } from "@/domains/conversation/investigation-continuation";
 import { createEmptyInvestigation } from "@/domains/conversation/investigation-state";
+import {
+  NoraTurnQualificationLiveOutputSchema,
+  prepareLiveStructuredOutput,
+  SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
+} from "@/domains/conversation/semantic-qualification";

 describe("technical save keeps the cause captured before claim", () => {
   it("drops the cause only when the durable work is complete", () => {
@@ -47,4 +52,22 @@ describe("technical save keeps the cause captured before claim", () => {
     expect(block).toContain("id=target-repository");
     expect(block).toContain("Quel dépôt ?");
   });
+
+  it("drops an optional remaining-work status outside the contract without rejecting the qualification", () => {
+    const prepared = prepareLiveStructuredOutput({
+      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
+      status: "QUALIFIED",
+      goal: "Préparer le contrat",
+      replyDraft: "Le périmètre est limité.",
+      intents: [],
+      remainingWorkItems: [
+        { id: "keep", text: "Relire RM-03", status: "OPEN" },
+        { id: "drop", text: "Autre", status: "ANSWERED" },
+      ],
+    });
+    expect(prepared.adjusted).toBe(true);
+    const items = (prepared.value as { remainingWorkItems?: Array<{ id: string }> }).remainingWorkItems;
+    expect(items?.map((item) => item.id)).toEqual(["keep"]);
+    expect(NoraTurnQualificationLiveOutputSchema.safeParse(prepared.value).success).toBe(true);
+  });
 });

```

## 8. Plage cumulée b0744e48..6ed8f3be

af03c6fb, 13 fichiers, +222 −62 : identifiants de questions, clé proposée absente, motif si prepared est null, reprise sous verrou de lignes, hint lost_pilot_wait.
6ed8f3be, 5 fichiers, +65 −2 : filtre de statut et verrou de réalisation commun.
14 fichiers au total sur les deux commits. Aucun .env, aucun dump, aucun .next, aucun motif de secret dans le diff cumulé.
Le code non modifié de ce SHA est lisible intégralement sur la branche distante. ChatGPT n'est pas limité aux fichiers du diff.

Liens immuables :

- commit : https://github.com/mcleland147/sfia-workspace/commit/6ed8f3befe5a05ddd980bd0806e5889854a16184
- diff du cycle : https://github.com/mcleland147/sfia-workspace/compare/af03c6fbc75caa8abae0b361e28c4c33b394a0f5...6ed8f3befe5a05ddd980bd0806e5889854a16184
- diff cumulé : https://github.com/mcleland147/sfia-workspace/compare/b0744e4842b498f3a680d08b0442c98cebf0cb56...6ed8f3befe5a05ddd980bd0806e5889854a16184
- schéma : https://github.com/mcleland147/sfia-workspace/blob/6ed8f3befe5a05ddd980bd0806e5889854a16184/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
- reprise : https://github.com/mcleland147/sfia-workspace/blob/6ed8f3befe5a05ddd980bd0806e5889854a16184/projects/sfia-studio-next/web/src/domains/execution/contract-pilot-wait.ts
- verrou : https://github.com/mcleland147/sfia-workspace/blob/6ed8f3befe5a05ddd980bd0806e5889854a16184/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
- fusion : https://github.com/mcleland147/sfia-workspace/blob/6ed8f3befe5a05ddd980bd0806e5889854a16184/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
- readiness : https://github.com/mcleland147/sfia-workspace/blob/6ed8f3befe5a05ddd980bd0806e5889854a16184/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
- restitution : https://github.com/mcleland147/sfia-workspace/blob/6ed8f3befe5a05ddd980bd0806e5889854a16184/projects/sfia-studio-next/web/src/domains/conversation/service.ts

## 9. Preuves et limites

Tests déjà exécutés avant cette régularisation, non relancés : 11 PASS sur sfia_next_e2e, port 5433 ; TypeScript CI exit 0. Le test ajouté est dans le diff ci-dessus. Il écarte un statut ANSWERED synthétique et conserve l'item OPEN. C'est une preuve déterministe de schéma, pas une génération réelle, pas une concurrence, pas une qualification naturelle.
Revue statique A1/A2/A3 : faite sur le SHA publié. Aucun nouveau test. Aucun appel fournisseur. Le message Morris n'a pas été rejoué.
Fake / Real : DETERMINISTIC PROVEN n'implique pas READY FOR REAL.

## 10. Réserves maintenues

R12 ouverte. R14 fermée statiquement, non prouvée par entrelacement. R01–R11, R13, R15–R22 conservées. Questions RM-03 non arbitrées. N05 non reçu. N06 non autorisé. RECETTE non livrée. Pas de PR. Pas de merge.

## 11. Prochaine action

Revue ChatGPT du code distant 6ed8f3be et de ce pack. La qualification naturelle DEV reste suspendue jusqu'au verdict de cette revue. Ne pas renvoyer le message EquipLoans depuis Cursor.

## 12. Verdict de régularisation

DEV SOURCE PUBLISHED — REMOTE VERIFIED
Le handoff de ce pack est publié dans le commit indiqué par le rapport Cursor, après vérification distante.
READY FOR COMPLETE CHATGPT CODE REVIEW
Ce verdict ne reprend pas la qualification fonctionnelle DEV.
Ne pas prononcer N05 ACCEPTED, RECETTE READY, READY FOR N06, READY FOR REAL, READY FOR MERGE, ML5 CLOSED, STABLE, ADOPTED.
