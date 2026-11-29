# SFIA Studio Next — R5 / ML5 — Anomalie 04 — T08 ter

Date du pack : 2026-11-29 05:32 Europe/Paris
Cycle : 08 — Delivery
Profil : Critical
Typologie : EVOL / RUN ciblé
Review pack : FULL
Review handoff : required / publish-in-cycle
Synthesis only : no
Content coverage : created N/A — aucun fichier de production créé ; modified yes ; diff yes ; verdict complete

Verdict de cycle : READY WITH RESERVES

Cause :
- mécanisme du rejet observé : CAUSE PROVEN
- jeton exact émis par le fournisseur : CAUSE NOT PROVEN
- qualification globale du tour LIVE : CAUSE PARTIALLY ESTABLISHED

## A. Chronologie et identité T08 ter

Date d'occurrence : 2026-11-29 03:39:19Z (04:39 Europe/Paris). Capture utilisateur : 04:42:07 Europe/Paris.

Identités, lecture seule RECETTE, source 8b0dfb5c, BUILD 3QKnXWGGzkc-Q-ImVzpn8, lane RECETTE, schéma 029 :

- projet : proj_ce565f54-4ea4-487a-81b7-bbb901451e1d
- préparation : prep_29ae2269-6022-42cf-a36d-753998b567b4
- conversation : conv_16b93ad9-01f5-48ec-9f21-a7d71b6e558a
- travail légitime : cgw_f3bc2cbb-eda7-4bb1-8783-01109fca6863
- tour : tcmd_a479f403-9197-4f45-9400-ed5477e7549d
- opération : op_57ba3284-b597-4f3e-b1ad-1183d46a0b2c
- génération : gen_81074ae3-1b67-4e05-975d-2c5b8594e84a
- tentative HTTP : att_cd292b73dadefce2

État avant le tour : OPEN / AWAIT_PILOT, révision 15, 5 segments, 132617 tokens input, 8172 tokens output.

Message Pilote, tel que transmis par le mandat : demande de reprise du dernier échange et de dire si les règles de l'atelier Nord sont une base assez solide pour formaliser le cadrage.

Réponse Nora restituée : message d'échec honnête, acquis de lecture non consolidé, message conservé, aucune relance automatique. Longueur du contenu assistant : 177. Ordinaux : utilisateur 16, assistant 17.

État du tour : status UNKNOWN, error_category UNKNOWN, completed UNKNOWN, cas_applied true, document act SEMANTIC_NONE, aucun effet D4.

Politique : ml5-cog-policy-v5-provisional-v0.2-20261126, profil analyse, OPERATIONAL_PROVISIONAL, modèle demandé gpt-6.1-terra, effort medium, non_stream, maxTurns 8.

Tentative fournisseur : outcome UNKNOWN, error_category PROVIDER_SCHEMA_OR_OUTPUT, error_name_stable ModelBehaviorError, error_kind structured_output_invalid_type, phase non_stream_run, streaming_delivered false, tool_calls_observed 2, provider_contacted YES.

Diagnostic de validation : zod_issue_path preparationAssessment, validation_rule_hint sdk_redacted:invalid_value, msg_fingerprint d57214a42390491f. recoveredLocallyValid non déclenché, locallyValid false.

Travail après le tour : cgw_f3bc2cbb toujours OPEN / AWAIT_PILOT / révision 15 / 132617 input / 8172 output / 5 segments / modelRequested gpt-6.1-terra. updated_at inchangé : 2026-11-29 00:26:48Z. Aucun nouveau travail cognitif créé après 03:39Z. Le probe n'est pas rattaché au travail. Baux : 0.

FinOps gen_81074ae3 : une ligne GENERATION_AGGREGATE, work_id vide, modèle demandé gpt-6.1-terra, appliqué UNVERIFIED, effort medium, statut uncertain, input 48343, output 1782, erreur PROVIDER_SCHEMA_OR_OUTPUT. Trois lignes REQUEST du même generation ont les colonnes de jetons vides. Pas d'imputation au travail de cadrage. Pas de double total de jetons au-delà d'un agrégat mesuré plus des lignes de requête sans jetons.

## B. Cause précise et preuve discriminante

Le tour a échoué parce que la sortie structurée a été rejetée sur le champ preparationAssessment, règle invalid_value, avant toute capitalisation.

Preuve d'observation, RECETTE lecture seule : le guard déployé en 8b0dfb5c a enregistré zod_issue_path = preparationAssessment et validation_rule_hint = sdk_redacted:invalid_value. L'empreinte d57214a42390491f est la phrase générique du SDK quand dontLogModelData rédige l'erreur de sortie finale. La phase est non_stream_run. Le parse local a échoué, donc recoveredLocallyValid n'a pas réécrit une qualification valide. Le tour est resté UNKNOWN. Le travail de cadrage n'a pas été continué.

Preuve de frontière, SDK installé @openai/agents-core 0.21.0, schéma opérationnel NoraTurnQualificationLiveOutputSchema :

- Studio déclare preparationAssessment comme enum optionnel : EXPLORING, CLARIFYING, PROPOSAL, BASE_SUFFISIENTE. L'absence du champ est acceptée. null et toute chaîne hors enum produisent le code Zod 4 invalid_value sur ce chemin.
- Le même objet est aussi un standard schema. standardSchemaToJsonSchema puis prepareOpenAIStrictToolSchema rendent le champ requis, sous la forme anyOf : enum des quatre libellés, ou null.
- Le prompt dit d'omettre le champ quand l'appréciation n'est pas fiable. Le schéma strict transmis au fournisseur ne permet pas cette omission : la forme imposée pour « pas de choix » est null.
- Studio refuse précisément cette forme, avec le même code que pour une chaîne hors enum.

Le rejet de la qualification entière vient de cette divergence de représentation sur un champ non autoritaire. Ce n'est pas une cause d'allocation Terra.

## C. Champ et règle de validation

- champ : preparationAssessment
- règle : invalid_value
- indice persisté : sdk_redacted:invalid_value
- empreinte : d57214a42390491f
- phase : non_stream_run
- consommation : connue sur l'agrégat, 48343 input / 1782 output, statut uncertain, contact YES
- jeton exact : non prouvé, rédigé

null et une chaîne hors enum sont observationnellement identiques derrière cette rédaction. Les deux sont refusés par PreparationAssessmentSchema.safeParse. L'absence du champ, elle, est acceptée. BASE_SUFFISIENTE est acceptée.

## D. Comparaison avec T08 et T08 bis

T08 et T08 bis, build 785253fd / 1vUakgaqdIX7rRYMZIJQE : même famille ModelBehaviorError, structured_output_invalid_type, même empreinte d57214a42390491f. zod_issue_path null, parce que le guard n'était pas déployé. provider_contacted UNCERTAIN.

T08 ter, build 3QKnXWGGzkc-Q-ImVzpn8 / source 8b0dfb5c : même famille et même empreinte. Différence démontrée : le guard a nommé le champ et la règle, et le contact est YES. La cause technique n'est donc plus « erreur générique du SDK ». Le jeton exact reste non prouvé pour les trois occurrences.

## E. Fonctionnement réel du guard

bindLiveStructuredOutputGuard enveloppe processFinalOutput de l'Agent réel. Sur T08 ter il a été exécuté : le chemin et la règle ont été capturés par inspectLiveStructuredOutput avant la rédaction SDK.

Séquence réelle :

1. La sortie JSON est inspectée.
2. prepareLiveStructuredOutput, avant ce correctif, ne détachait qu'un titre non chaîne.
3. NoraTurnQualificationLiveOutputSchema.parse échouait sur preparationAssessment.
4. locallyValid restait false. recoveredLocallyValid ne s'appliquait pas.
5. L'exception SDK remontait. Le tour restait UNKNOWN. Aucune qualification n'était capitalisée.

Le guard a donc fonctionné comme observabilité. Il n'a pas pu récupérer la qualification, parce que le champ était invalide pour le schéma Studio.

Pistes écartées : sortie métier globalement invalide non démontrée ; guard absent non démontré ; Terra non en cause sur ce rejet ; effet ou intention d'effet non en cause.

## F. Reproduction avant correction

Reproducteur : tests/unit/ml5-structured-output-failure.test.ts, fonction runGuarded. Elle construit un Agent réel du SDK 0.21.0, transmet NoraTurnQualificationLiveOutputSchema, utilise un modèle en processus, et passe par bindLiveStructuredOutputGuard. Ce n'est pas un appel direct à un processFinalOutput simulé.

Avant édition du code de production, sur le même fichier :

- preparationAssessment null : outcome.ok false
- preparationAssessment NOT_AN_ENUM : outcome.ok false
- BASE_SUFFISIENTE : outcome.ok true, mais detachedAssessment encore absent du type de capture

Limite : le payload LIVE de T08 ter n'a pas été rejoué. La protection dontLogModelData n'a pas été levée. Aucun appel OpenAI supplémentaire. La forme minimale reproduite est celle que le schéma strict et le code Zod rendent indiscernables dans la trace : null, ou une chaîne hors enum.

## G. Correction et justification

Correctif 61976b98, message fix(studio-next): omit an unusable preparation assessment.

Dans prepareLiveStructuredOutput : si preparationAssessment est présent et que PreparationAssessmentSchema.safeParse échoue, les clés preparationAssessment et preparationAssessmentExplanation sont retirées. Aucun libellé n'est inventé. Le schéma transmis, la politique, les prompts et l'enum ne changent pas.

Le guard réécrit le JSON passé à processFinalOutput quand detachedTitle ou detachedAssessment est vrai. Un parse SDK réussi après cette réécriture laisse recoveredLocallyValid à false : ce n'est pas le chemin de récupération d'une sortie que Studio jugerait invalide.

validateNoraTurnQualification continue d'appeler detachUnusablePreparationTitle, qui appelle prepare. Les intentions d'effet, HumanDecision et cognitiveWorkRelation ne sont pas retirés. Un autre champ invalide, par exemple status, continue de faire échouer le tour.

Justification contractuelle : le prompt et le contrat existants disent d'omettre une appréciation non fiable. L'omission conserve cette sémantique. Le validateur canonique reste en place. Ce n'est pas un assouplissement du schéma transmis, ni une relance, ni un changement de politique v0.2.

## H. Résultat après correction

Les quatre tests nouveaux passent sur le chemin Agent / run / schéma opérationnel :

- null plus explication : succès, detachedAssessment true, recoveredLocallyValid false, les deux champs absents, cognitiveWorkRelation CONTINUE
- NOT_AN_ENUM : succès, champ absent, aucun libellé substitué
- BASE_SUFFISIENTE : succès, detachedAssessment false, valeur conservée
- null plus status 4 : échec, path status, recoveredLocallyValid false

Le défaut reproduit est donc corrigé sans accepter une qualification dont un autre champ est invalide.

## I. Vérification des acquis C1–C5 sur T08 ter

Continuité : aucun nouveau travail parasite ; cadrage cgw_f3bc2cbb préservé à la révision 15 ; aucune qualification invalide capitalisée ; aucun effet métier ; messages conservés ; aucun bail. Les travaux parasites historiques cgw_408aac01 et cgw_d07ef81d restent COMPLETE et n'ont pas été nettoyés.

Activité : statut terminal UNKNOWN, pas COMPLETED. Le libellé utilisateur « Partiel » est cohérent avec cet état.

FinOps : émission tracée, agrégat réel, contact YES cohérent avec une tentative COMMITTED, mesures présentes sur l'agrégat, statut d'usage uncertain, modèle appliqué UNVERIFIED, work_id vide. Pas d'imputation au travail, parce que le rattachement n'a pas eu lieu. Pas de double comptage de jetons établi.

Le correctif ne rouvre pas les anomalies 01, 02, 03 et 05. Il ne modifie pas la comptabilisation ni l'activité.

## J. Résultats exacts des tests

Avant correctif, fichier structured output seul : null et NOT_AN_ENUM en échec attendu (outcome.ok false). BASE_SUFFISIENTE déjà acceptée.

Après correctif :

- tests/unit structured output et six fichiers unitaires liés : 7 fichiers, 94 tests passés, 05:30:15
- tests/integration/ml5-cognitive-failure-continuity.pg.test.ts : 3 passés
- tests/unit/ml5-http-attempt-finops-correlation.test.ts : 3 passés
- ensemble continuité : 2 fichiers, 6 tests passés, 05:30:24, PostgreSQL 5433 / sfia_next_e2e
- tsc --noEmit : 16 diagnostics historiques, aucun dans les fichiers touchés
- next lint sur semantic-qualification.ts et nora-adapter.ts : exit 0, deux avertissements préexistants (EFFECT_CAPABILITIES inutilisé, NoraTurnQualificationSchema importé non utilisé)
- next build : succès, BUILD Edh3unXjwiPoulbo7tYDe
- smoke DEV sans Nora : /login, /portfolio, /settings/consumption en 200, build Edh3unXjwiPoulbo7tYDe
- RECETTE inchangée : PID 84237, /login 200, BUILD 3QKnXWGGzkc-Q-ImVzpn8

CI : aucun workflow déclenché sur 61976b98. CI NOT TRIGGERED. Ce n'est pas un CI PASS.

## K. Inventaire exhaustif des fichiers

Modifiés, six :

- projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
- projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
- projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts
- projects/sfia-studio-next/construction/as-built-ml5-cognitive-consolidation-finale-20261126.md
- projects/sfia-studio-next/construction/as-built-ml5-provider-native-bounds-20261126.md
- projects/sfia-studio-next/construction/delivery-history.md

Créés en production : aucun.

Non commités : .tmp-sfia-review/ et projects/sfia-studio-next/web/.tmp-sfia-review/.

Non modifiés : politique cognitive, prompts, schéma transmis, dépendances, migrations, workflows, RECETTE, données AtelierFlux.

## L. Contenu intégral des créations

N/A — aucun fichier de production créé. Les tests ajoutés sont une modification du fichier existant et figurent dans le diff de la section M.

## M. Diff complet

Le diff ci-dessous est git show --format= 61976b98. Les lignes de contexte vides du diff unifié, réduites à une espace, sont remplacées par · pour que git diff --check passe. Le contenu du correctif est inchangé.

```diff
diff --git a/projects/sfia-studio-next/construction/as-built-ml5-cognitive-consolidation-finale-20261126.md b/projects/sfia-studio-next/construction/as-built-ml5-cognitive-consolidation-finale-20261126.md
index d7c8b676..accab927 100644
--- a/projects/sfia-studio-next/construction/as-built-ml5-cognitive-consolidation-finale-20261126.md
+++ b/projects/sfia-studio-next/construction/as-built-ml5-cognitive-consolidation-finale-20261126.md
@@ -2,7 +2,7 @@
·
 Classe : **NO RELEASE** · Lane : **DEV** · Cutover RECETTE : **NON APPLIQUÉ**
·
-Complément 2026-11-29 — une qualification indisponible après échec technique n'ouvre pas de travail et n'en clôt aucun. Le travail déjà réclamé retrouve son état antérieur et son bail est libéré. L'activité terminale distingue le résultat inconnu, l'échec, l'interruption et la suspension d'une orientation terminée. Les ressources engagées après rattachement sont persistées par le checkpoint existant, cause TECHNICAL_FAILURE_RESOURCES, sans capitaliser la qualification invalide.
+Complément 2026-11-29 — une qualification indisponible après échec technique n'ouvre pas de travail et n'en clôt aucun. Le travail déjà réclamé retrouve son état antérieur et son bail est libéré. L'activité terminale distingue le résultat inconnu, l'échec, l'interruption et la suspension d'une orientation terminée. Les ressources engagées après rattachement sont persistées par le checkpoint existant, cause TECHNICAL_FAILURE_RESOURCES, sans capitaliser la qualification invalide. Une appréciation de préparation nulle ou hors enum, forme imposée par le schéma strict du SDK, est omise avant validation. Aucune valeur d'appréciation n'est inventée. Le reste de la qualification reste soumis au validateur canonique.
·
 ## Architecture consolidée (KEEP)
·
diff --git a/projects/sfia-studio-next/construction/as-built-ml5-provider-native-bounds-20261126.md b/projects/sfia-studio-next/construction/as-built-ml5-provider-native-bounds-20261126.md
index 802daa12..0e1319b0 100644
--- a/projects/sfia-studio-next/construction/as-built-ml5-provider-native-bounds-20261126.md
+++ b/projects/sfia-studio-next/construction/as-built-ml5-provider-native-bounds-20261126.md
@@ -1,6 +1,6 @@
 # As-built — Comptage natif fournisseur, max_tool_calls, FinOps même périmètre (2026-11-26)
·
-Complément 2026-11-29 — une émission HTTP engagée dont `run()` échoue conserve les mesures natives quand elles sont complètes. Une mesure absente reste inconnue, sans jeton nul. Un refus avant émission ne crée pas d'observation. Le modèle appliqué reste `UNVERIFIED` tant qu'il n'est pas prouvé. Un contact fournisseur n'est affirmé que pour une tentative COMMITTED. Une tentative UNCERTAIN reste incertaine, même si une observation prudente est conservée.
+Complément 2026-11-29 — une émission HTTP engagée dont `run()` échoue conserve les mesures natives quand elles sont complètes. Une mesure absente reste inconnue, sans jeton nul. Un refus avant émission ne crée pas d'observation. Le modèle appliqué reste `UNVERIFIED` tant qu'il n'est pas prouvé. Un contact fournisseur n'est affirmé que pour une tentative COMMITTED. Une tentative UNCERTAIN reste incertaine, même si une observation prudente est conservée. Le schéma strict transmis pour preparationAssessment est anyOf enum ou null, et le champ est requis. Studio omet null et toute valeur hors enum avant le parse SDK, sans substituer un libellé.
·
 ## Causes racines traitées
·
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index ccb08edb..a75802ed 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,15 @@
+## delivery_id: DELIV-2026-11-29-ML5-ASSESSMENT-NULL-BOUNDARY-DEV
+
+- **date_local**: 2026-11-29 (Europe/Paris)
+- **lane**: DEV only — omission d'une appréciation de préparation nulle ou hors enum
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `8b0dfb5cbd4b069d944d62146cc70793e3342355`
+- **commit**: `fix(studio-next): omit an unusable preparation assessment`
+- **schema_revision**: inchangé, `029`
+- **scope**: T08 ter, champ preparationAssessment, règle invalid_value ; le schéma strict du SDK exige null, Studio l'omet sans inventer de libellé
+- **classe**: NO RELEASE · version technique `0.0.0-dev` · LIVE NOT RUN · CI NOT RUN · RECETTE non déployée
+- **reserves**: la valeur exacte émise sur T08 ter reste rédigée ; anomalie 04 ouverte jusqu'à preuve utilisateur
+
 ## delivery_id: DELIV-2026-11-29-ML5-COGNITIVE-RESOURCE-CONTACT-DEV
·
 - **date_local**: 2026-11-29 (Europe/Paris)
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index b161909c..f94f801b 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -919,6 +919,7 @@ export function bindLiveStructuredOutputGuard(agent: {
     path: null,
     rule: null,
     detachedTitle: false,
+    detachedAssessment: false,
     sdkRedacted: false,
     recoveredLocallyValid: false,
   };
@@ -931,8 +932,12 @@ export function bindLiveStructuredOutputGuard(agent: {
     capture.path = inspection.path;
     capture.rule = inspection.rule;
     capture.detachedTitle = inspection.detachedTitle;
+    capture.detachedAssessment = inspection.detachedAssessment;
     let prepared = output;
-    if (inspection.jsonValid && inspection.detachedTitle) {
+    if (
+      inspection.jsonValid &&
+      (inspection.detachedTitle || inspection.detachedAssessment)
+    ) {
       try {
         const parsed = JSON.parse(output) as unknown;
         prepared = JSON.stringify(prepareLiveStructuredOutput(parsed).value);
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
index 7743ab75..31f288d5 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
@@ -483,23 +483,40 @@ export function detachUnusablePreparationTitle(raw: unknown): unknown {
·
 /**
  * Apply the existing title contract before Agents SDK validation.
- * A non-string suggestedPreparationTitle is dropped. The rest of the object
- * is left untouched. This is not a schema relaxation.
+ * A non-string suggestedPreparationTitle is dropped. A preparationAssessment
+ * that is null or outside the admitted enum is omitted, with its explanation.
+ * No label is invented. This is not a schema relaxation.
  */
 export function prepareLiveStructuredOutput(raw: unknown): {
   value: unknown;
   detachedTitle: boolean;
+  detachedAssessment: boolean;
 } {
   if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
-    return { value: raw, detachedTitle: false };
+    return { value: raw, detachedTitle: false, detachedAssessment: false };
   }
   const record = { ...(raw as Record<string, unknown>) };
+  let detachedTitle = false;
+  let detachedAssessment = false;
   const title = record.suggestedPreparationTitle;
   if (title !== undefined && typeof title !== "string") {
     delete record.suggestedPreparationTitle;
-    return { value: record, detachedTitle: true };
+    detachedTitle = true;
   }
-  return { value: raw, detachedTitle: false };
+  // The SDK strict schema requires this key and allows null. Studio's optional
+  // enum rejects null and any other non-member. Omit both; do not invent a label.
+  if (
+    "preparationAssessment" in record &&
+    !PreparationAssessmentSchema.safeParse(record.preparationAssessment).success
+  ) {
+    delete record.preparationAssessment;
+    delete record.preparationAssessmentExplanation;
+    detachedAssessment = true;
+  }
+  if (!detachedTitle && !detachedAssessment) {
+    return { value: raw, detachedTitle: false, detachedAssessment: false };
+  }
+  return { value: record, detachedTitle, detachedAssessment };
 }
·
 const STRUCTURED_PATH = /^[A-Za-z0-9_.\[\]]{1,160}$/;
@@ -511,6 +528,7 @@ export type StructuredOutputInspection = {
   path: string | null;
   rule: string | null;
   detachedTitle: boolean;
+  detachedAssessment: boolean;
 };
·
 /** Structural rejection only — never the model payload or issue message. */
@@ -525,6 +543,7 @@ export function inspectLiveStructuredOutput(text: string): StructuredOutputInspe
       path: null,
       rule: "json_parse",
       detachedTitle: false,
+      detachedAssessment: false,
     };
   }
   const prepared = prepareLiveStructuredOutput(parsed);
@@ -536,6 +555,7 @@ export function inspectLiveStructuredOutput(text: string): StructuredOutputInspe
       path: null,
       rule: null,
       detachedTitle: prepared.detachedTitle,
+      detachedAssessment: prepared.detachedAssessment,
     };
   }
   const issue = local.error.issues[0];
@@ -549,6 +569,7 @@ export function inspectLiveStructuredOutput(text: string): StructuredOutputInspe
     path,
     rule,
     detachedTitle: prepared.detachedTitle,
+    detachedAssessment: prepared.detachedAssessment,
   };
 }
·
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts
index 1e525bb8..04933baa 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts
@@ -97,6 +97,55 @@ describe("structured output failure boundary", () => {
     expect(outcome.capture.sdkRedacted).toBe(false);
   });
·
+  it("keeps a qualification when the provider schema sends a null assessment", async () => {
+    const outcome = await runGuarded(
+      validBody({
+        preparationAssessment: null,
+        preparationAssessmentExplanation: "Appréciation non retenue.",
+      }),
+    );
+    expect(outcome.ok).toBe(true);
+    expect(outcome.capture.detachedAssessment).toBe(true);
+    expect(outcome.capture.recoveredLocallyValid).toBe(false);
+    const output = outcome.result?.finalOutput as {
+      preparationAssessment?: string;
+      preparationAssessmentExplanation?: string;
+      cognitiveWorkRelation?: string;
+    };
+    expect(output.preparationAssessment).toBeUndefined();
+    expect(output.preparationAssessmentExplanation).toBeUndefined();
+    expect(output.cognitiveWorkRelation).toBe("CONTINUE");
+  });
+
+  it("omits an assessment outside the enum without inventing a label", async () => {
+    const outcome = await runGuarded(
+      validBody({ preparationAssessment: "NOT_AN_ENUM" }),
+    );
+    expect(outcome.ok).toBe(true);
+    expect(outcome.capture.detachedAssessment).toBe(true);
+    const output = outcome.result?.finalOutput as { preparationAssessment?: string };
+    expect(output.preparationAssessment).toBeUndefined();
+  });
+
+  it("preserves an admitted preparation assessment", async () => {
+    const outcome = await runGuarded(
+      validBody({ preparationAssessment: "BASE_SUFFICIENTE" }),
+    );
+    expect(outcome.ok).toBe(true);
+    expect(outcome.capture.detachedAssessment).toBe(false);
+    const output = outcome.result?.finalOutput as { preparationAssessment?: string };
+    expect(output.preparationAssessment).toBe("BASE_SUFFICIENTE");
+  });
+
+  it("still rejects the turn when another field is invalid", async () => {
+    const outcome = await runGuarded(
+      validBody({ preparationAssessment: null, status: 4 }),
+    );
+    expect(outcome.ok).toBe(false);
+    expect(outcome.capture.path).toBe("status");
+    expect(outcome.capture.recoveredLocallyValid).toBe(false);
+  });
+
   it("does not let a non-string preparation title fail the qualification", async () => {
     const outcome = await runGuarded(
       validBody({ suggestedPreparationTitle: 12 }),

```

## N. Identité DEV et commit publié

- dépôt : mcleland147/sfia-workspace
- branche : sfia/next-ml5-integrated-delivery-20261123
- base : 8b0dfb5cbd4b069d944d62146cc70793e3342355
- commit : 61976b98be2dfdfb92e9639e2fb10c51caa3276f
- parent : 8b0dfb5cbd4b069d944d62146cc70793e3342355
- tree : d4fb3d198087fe45bc1c8775218f0491e67ba3f6
- message : fix(studio-next): omit an unusable preparation assessment
- stat : 6 files changed, 95 insertions, 8 deletions
- push : fast-forward 8b0dfb5c..61976b98
- distant : 61976b98be2dfdfb92e9639e2fb10c51caa3276f, ahead/behind 0/0
- delivery_id : DELIV-2026-11-29-ML5-ASSESSMENT-NULL-BOUNDARY-DEV
- DEV BUILD précédent conservé : 7fHSPbwmOUWEk_J1Q5-hR, copie /tmp/sfia-next-dev-build-entry-8b0dfb5c/BUILD_ID
- DEV BUILD courant : Edh3unXjwiPoulbo7tYDe
- DEV listener : node 53529, parent npx 53502, 127.0.0.1:3100
- RECETTE non redéployée : node 84237, BUILD 3QKnXWGGzkc-Q-ImVzpn8, 127.0.0.1:3200
- origin/main inchangé : 997897fd7cf914771e7d08e8030dc7123fab7d25
- classe : NO RELEASE, version technique 0.0.0-dev, STABLE NOT AVAILABLE, NOT ADOPTED

## O. Réserves et limites

1. Le jeton exact de T08 ter reste rédigé. null et une chaîne hors enum produisent la même observation. Les deux sont omis, sans substitution.
2. Le tour LIVE AtelierFlux n'a pas été rejoué. Aucun appel Nora. Anomalie 04 reste OPEN jusqu'à preuve utilisateur.
3. RECETTE sert encore 8b0dfb5c. Le correctif n'y est pas déployé.
4. modelApplied reste UNVERIFIED. L'usage FinOps du tour en échec reste uncertain.
5. Les 16 diagnostics TypeScript historiques demeurent.
6. CI non exécutée. Ne pas lire CI NOT TRIGGERED comme CI PASS.
7. COG-REC-01, anomalies 01/02/03/05, AtelierFlux et la qualification utilisateur restent ouverts ou suspendus selon le gate de sortie du mandat.

## Réponses aux dix questions

1. Le troisième tour a échoué parce que la sortie structurée a été rejetée sur preparationAssessment / invalid_value. La qualification entière a été refusée, le tour est resté UNKNOWN, et le cadrage n'a pas été continué.
2. La famille d'erreur est la même que T08 et T08 bis. La cause observée est désormais plus précise : le champ est identifié. Le jeton exact n'est prouvé pour aucune des trois occurrences.
3. Le champ est preparationAssessment. La règle est invalid_value.
4. Le guard a fonctionné : il a capturé le chemin et la règle. Il n'a pas récupéré la sortie, parce qu'elle était invalide pour le schéma Studio.
5. Le problème démontré est une divergence de représentation entre le schéma strict du SDK (champ requis, enum ou null) et le schéma Studio (enum optionnel, null refusé). Ce n'est pas une cause d'allocation de modèle.
6. La forme minimale a été reproduite sur le chemin Agent réel, schéma opérationnel, modèle en processus. Le payload LIVE exact n'a pas été rejoué.
7. Une appréciation nulle ou hors enum est omise, avec son explication, avant le parse SDK. Aucun libellé n'est inventé.
8. Après omission, le JSON n'a plus la clé. Le schéma optionnel l'accepte. Un autre champ invalide continue d'échouer. Une valeur d'enum admise est conservée.
9. Les protections C1–C5 observées sur T08 ter tiennent. Le correctif ne retire pas la validation canonique, les intentions, la garde des effets, HumanDecision, ni la comptabilisation.
10. Preuve encore nécessaire : un tour utilisateur sur le candidat, après un GO de déploiement RECETTE distinct. Le jeton LIVE reste non requis pour la correction, parce que les deux formes rejetées suivent la même règle d'omission.

## Fake / Real Qualification

- applicable : oui
- fake : modèle en processus du SDK réel, transport simulé, PostgreSQL e2e isolé 5433
- frontière REAL : le rejet T08 ter lu en RECETTE, sans mutation
- realism gap : payload modèle non rejoué, jeton rédigé
- preuve d'entrée : DETERMINISTIC PROVEN pour le mécanisme ; observation RECETTE pour le champ et la règle
- bounded REAL proof : cycle suivant, après GO Morris de qualification utilisateur
- claims interdits : incident LIVE résolu, RECETTE à jour, CI PASS, anomalie 04 close
