# SFIA Review Pack — FULL — Cycle 08 — Ressources cumulées, certitude du contact, diagnostic d'allocation

Date du pack : 29 novembre 2026, Europe/Paris.
Profil Critical. Typologie EVOL / RUN ciblé.
Classe NO RELEASE. Version technique conservée : 0.0.0-dev.
STABLE NOT AVAILABLE. NOT ADOPTED.
Ce document remplace le pack local précédent. Il porte le candidat 8b0dfb5c et le diagnostic en lecture seule de l'allocation AtelierFlux.
Aucune correction d'allocation n'est incluse.

## A. Identité Git du candidat

- Dépôt : mcleland147/sfia-workspace
- Branche : sfia/next-ml5-integrated-delivery-20261123
- Commit : 8b0dfb5cbd4b069d944d62146cc70793e3342355
- Parent : 7e67875a88cf732e41ffdf67ccaa4af4e3bd4535
- Tree : 9c6608bdb7dd6e3c79d9d24155daada1a1a5d7a9
- Message : fix(studio-next): keep engaged resources and provider-contact certainty
- Publication : fast-forward depuis 7e67875a, sans amend, rebase, reset ni force-push
- Distant vérifié : même SHA, même parent, même tree, avance 0, retard 0
- URL : https://github.com/mcleland147/sfia-workspace/commit/8b0dfb5cbd4b069d944d62146cc70793e3342355
- origin/main attendu et non modifié : 997897fd7cf914771e7d08e8030dc7123fab7d25
- Index produit propre. Non suivis exclus : .tmp-sfia-review/ et projects/sfia-studio-next/web/.tmp-sfia-review/
- Delta : 8 fichiers, +313 / −15. Aucun fichier de production nouveau.
- Scan du delta : aucun secret, URL de base, jeton ni clé.

## B. Sources et périmètre

Sources de méthode : SFIA v2.6, routing guide v1.4, template v2.6. Sources Next lues pour ce cycle : SEF, roadmap, environnements, product versioning, product naming, décision de qualification sémantique, recette AtelierFlux, suivi correctif, calibration cognitive, as-built de consolidation et de bornes fournisseur, delivery-history, commit 7e67875a et handoff 9c8532a2. La gouvernance de l'ancien Studio n'est pas importée.

Périmètre réalisé :

- A. Après rattachement, un échec technique de segment persiste les ressources réellement engagées, sans capitaliser la qualification invalide et sans checkpoint de succès fictif.
- B. providerContacted = YES uniquement si le flux a été livré ou si chaque tentative de génération comptée est COMMITTED. UNCERTAIN reste UNCERTAIN. L'observation d'usage reste écrite quand une émission a eu lieu, sans inventer de volume.
- C. Diagnostic en lecture seule. Aucun changement de politique, de défaut, de prompt, de plafond ni d'allocation.

## C. Inventaire des 8 fichiers

Statut dans 8b0dfb5c :

- M projects/sfia-studio-next/construction/as-built-ml5-cognitive-consolidation-finale-20261126.md
- M projects/sfia-studio-next/construction/as-built-ml5-provider-native-bounds-20261126.md
- M projects/sfia-studio-next/construction/delivery-history.md
- M projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
- M projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
- M projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
- M projects/sfia-studio-next/web/tests/integration/ml5-cognitive-failure-continuity.pg.test.ts
- M projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts

Aucun fichier créé. Le patch final contient donc le diff complet et, par les lignes ajoutées, le texte nouveau des tests. Les octets exacts restent ceux du commit GitHub.

Transcription : les lignes de contexte vide du diff unifié, représentées par Git comme un seul espace, sont écrites ici par le caractère · afin que ce document passe le contrôle d'espaces finaux du publisher.

## D. Preuve A — ressources cumulées

Sur technicalFailure, le conducteur accumule d'abord les ressources du segment, ne remplace pas l'investigation, la production ni la qualification déjà validées, puis sort de la boucle avant le checkpoint de succès. Le chemin terminal appelle checkpointCognitiveWork avec la cause TECHNICAL_FAILURE_RESOURCES, l'état métier précédent, les ressources cumulées et le statut encore RUNNING, puis releaseCognitiveWorkLease avec restoreWorkAfterTechnicalFailure. Le claim a déjà incrémenté la révision ; ce checkpoint en ajoute une seconde. Le bail est libéré. L'identité du travail est conservée.

Distinctions conservées :

1. Échec du probe avant rattachement : aucun travail parasite, test de continuité existant.
2. Échec après rattachement : ressources du travail enrichies, y compris une mesure inconnue qui n'efface pas le cumul connu.
3. Refus avant émission : pas de consommation inventée ; le résumé d'émission vide reste emitted false et contact NONE.
4. Échec après un segment réussi : conclusions et production validées conservées.

La comptabilité FinOps n'est pas fusionnée avec l'enveloppe. sumOpt n'est pas modifié globalement.

Test PostgreSQL sfia_next_e2e, port 5433, exécuté le 29 novembre 2026 à 03:41:08, 3/3 verts :

- rejects two failures, then resumes the same work : deux échecs avant rattachement, puis reprise CONTINUE du même travail. Révision après échec post-claim = avant + 2. segmentCalls + 1.
- keeps prior resources and acquis when a later segment fails : ressources initiales segmentCalls 2, input 40, output 10, limite PRIOR_KNOWN. Segment réussi +5/+1 et conclusion « segment réussi ». Échec suivant avec input et output null et limite USAGE_TOKENS_UNKNOWN. Résultat : OPEN, propriétaire nul, seules les conclusions valides, jetons 45/11, segmentCalls 4, les deux limites, exactement un checkpoint TECHNICAL_FAILURE_RESOURCES. Enveloppe max 55, réserve 0, projection 0 : 56 jetons refusés, 50 jetons antérieurs acceptés.
- Le troisième test appartient au volet C et ne modifie pas l'allocation de production.

## E. Preuve B — certitude du contact

FailedEmissionUsage.contact vaut COMMITTED, UNCERTAIN ou NONE. emitted reste vrai si au moins une tentative de génération est COMMITTED ou UNCERTAIN, afin de conserver l'observation. contact vaut COMMITTED seulement si chaque tentative de génération comptée est COMMITTED. L'adaptateur pose providerContacted = YES seulement si streamingDelivered ou contact === COMMITTED. Sinon UNCERTAIN. Une tentative RELEASED ou un comptage d'entrée n'est pas une génération consommée. Aucun jeton nul n'est écrit comme mesure. Aucun backfill.

Couverture dans ml5-structured-output-failure, passage 9/9 du 29 novembre 2026 à 03:40:37, et dans les suites de frontière et d'accounting rejouées dans la même campagne :

- COMMITTED seul, mesure absente : contact COMMITTED, mesure nulle.
- UNCERTAIN seul : contact UNCERTAIN.
- Mixte : contact UNCERTAIN, mesure nulle.
- Aucune émission : emitted false, contact NONE.
- Mesure complète seulement si toutes les tentatives comptées sont MEASURED avec les deux volumes.
- Les companions et le comptage d'entrée ne sont pas additionnés comme une seconde génération.

Le test « recovers a locally valid qualification when the SDK rejects it » est ajouté sans assouplir le schéma : une sortie localement valide est rendue ; une sortie status invalide reste rejetée et recoveredLocallyValid reste faux.

## F. Diagnostic C — pourquoi Terra dans AtelierFlux

Lecture seule. Transaction BEGIN READ ONLY sur PG 5434 / sfia_next_recette_ml4, rc 0, COMMIT. Aucune mutation, aucun redémarrage, aucun appel Nora. Identités : projet proj_ce565f54-4ea4-487a-81b7-bbb901451e1d, préparation prep_29ae2269-6022-42cf-a36d-753998b567b4, conversation conv_16b93ad9-01f5-48ec-9f21-a7d71b6e558a, travail cgw_f3bc2cbb-eda7-4bb1-8783-01109fca6863.

Politique effective observée sur les traces RECETTE déjà établies, source 785253fd, build 1vUakgaqdIX7rRYMZIJQE : ml5-cog-policy-v5-provisional-v0.2-20261126, profil OPERATIONAL_PROVISIONAL, probe analyse, modèle demandé gpt-6.1-terra, effort medium. Le code non modifié de ce cycle confirme que le défaut opérationnel v0.2 est Terra medium, que Luna low/medium et Sol low/medium/high sont admis, et que Luna high et Terra high ne le sont pas. Le probe demande le défaut. proposedCognitiveModel et proposedCognitiveEffort sont facultatifs et visent le segment suivant. Une absence de proposition maintient le couple retenu. resolveContinuityCognitivePolicy lit la proposition persistée puis le couple détenu, pas la qualification du probe courant. Cette inertie d'un appel est réelle. Elle n'explique pas AtelierFlux, parce qu'aucune proposition acceptée n'a été stockée.

Travail courant : révision 15, OPEN, proposition de modèle vide, proposition d'effort vide, modelRequested gpt-6.1-terra, effortRequested medium, modelApplied UNVERIFIED, segmentCalls 5.

Les 14 checkpoints, révisions 2 à 15, causes CLAIM, SEGMENT_COMPLETE et AWAIT_PILOT, ont tous une proposition vide, modelRequested gpt-6.1-terra et modelApplied UNVERIFIED.

Générations cognitives distinctes observées dans provider_usage_observations. Plusieurs lignes par génération sont des tentatives HTTP ou des companions, pas d'autres modèles. Toutes demandent gpt-6.1-terra / medium, applied UNVERIFIED, status succeeded, granularity REQUEST.

| Cycle observé | Tour | Probe, work_id vide | Segment rattaché | Index | Demandé | Appliqué |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | tcmd_0af697f8-bf74-404b-a4bc-a020e103c02e | réponse du probe réutilisée, une seule génération | gen_9fcb4827-5fa5-4608-bc68-77cd3f9e3727 | vide | terra medium | UNVERIFIED |
| 2 | tcmd_52df9fc5-599e-4acb-9cfd-8ff385023baf | gen_381bcab2-7246-4dca-9ba2-ffbeda831229 | gen_5a452cc3-7237-4fa6-b91c-a69c0a8c5921 | 1 | terra medium | UNVERIFIED |
| 3 | tcmd_0b378ac5-0ffd-4dfd-9761-742b97a09869 | gen_da8a7192-1a4b-42d6-b495-8fee89c921c9 | gen_6a4457e9-6496-4a0c-bf9e-2db4859e5a4d | 2 | terra medium | UNVERIFIED |
| 4 | tcmd_6482004c-e292-48db-a43a-225e92672c0b | gen_f3d676d3-4662-4083-9859-a05b6c8e284a | gen_4d352ca4-199f-4063-a54b-b92afa2ee3f5 | 3 | terra medium | UNVERIFIED |
| 5, T07 COMPLETE | tcmd_90eb004d-e6ed-42d1-b9e7-f7d3e284b00c | gen_dcc75375-3d08-4c33-964b-e56eee3d96a0 | gen_9f2404ed-6198-44f6-b40d-94e329a6b750 | 4 | terra medium | UNVERIFIED |
| T08 UNKNOWN | tcmd_00249c4a-e57e-491c-897a-12277d3f7dc0 | gen_5dcff897-523c-4782-b525-5d300021bb89, trace policy terra medium | aucune ligne d'usage | — | terra medium dans la trace | non observé |
| T08 bis UNKNOWN | tcmd_d0e261cb-2fed-468b-860e-86c8aaf95915 | gen_19b707d7-48dd-4bfb-87e2-9213132786ca | aucune ligne d'usage | — | non retrouvée dans cet extrait d'usage | non observé |

Hors génération cognitive : deux lignes gpt-live-transcribe en échec, et deux lignes text-embedding-3-small. Aucune ligne luna. Aucune ligne sol. 43 lignes au total dans l'extrait.

Le numéro de campagne T01 à T06 n'est pas réattribué dans cette requête. Les cinq cycles réussis ci-dessus sont l'historique complet du travail jusqu'à T07 inclus. T07, T08 et T08 bis sont les tours déjà identifiés par ordinal utilisateur 10, 12 et 14.

Hypothèses :

| Hypothèse | Verdict | Preuve discriminante |
| --- | --- | --- |
| H1 Nora ne propose pas de changement | PROVEN pour toute qualification acceptée et persistée | 14 checkpoints et l'état courant ont une proposition vide. Une qualification acceptée contenant Luna aurait été écrite. |
| H2 La proposition est perdue avant persistance | REFUTED sur le chemin persisté | Aucune proposition stockée à perdre. Le texte brut non validé n'est pas conservé, donc l'énonciation brute n'est pas prouvée séparément. |
| H3 La proposition arrive trop tard pour le segment | Mécanisme PROVEN, cause REFUTED | Le test déterministe montre le décalage d'un appel. AtelierFlux n'a aucune proposition à décaler. |
| H4 Le moteur refuse et maintient Terra | REFUTED | Aucun reason code de refus, aucune suspension de ressource dans ces checkpoints. |
| H5 Un autre couple est admis mais l'adaptateur demande Terra | REFUTED | Chaque ligne demande terra medium. Aucun autre couple admis n'apparaît. |
| H6 Un autre modèle a été exécuté mais FinOps le cache | REFUTED comme modèle caché | applied reste UNVERIFIED partout. Rien ne montre Luna ou Sol. L'exécution fournisseur de Terra elle-même n'est pas prouvée. |
| H7 Le maintien de Terra est justifié par le travail demandé | PARTIALLY ESTABLISHED | Terra medium est le défaut et le couple détenu faute de proposition. Le caractère cognitivement approprié de ce maintien n'est pas prouvé. |

Test déterministe nouveau, sans fournisseur LIVE et sans modifier la politique : « keeps a probe on Terra and applies Luna only on the next useful call ». Politique v0.2, lane DEV, restaurées ensuite. Premier tour : un seul appel, terra medium, proposition persistée gpt-6-luna. Second tour : le probe reste terra medium, l'appel de segment utile suivant est gpt-6-luna medium. Donc une proposition Luna medium peut être appliquée au prochain appel utile. Elle n'est pas appliquée au probe qui la produit, ni à une réponse de probe déjà suffisante pour un travail neuf.

Réponses :

- Terra domine parce que chaque probe demande le défaut Terra medium et qu'aucune qualification acceptée n'a proposé autre chose. Le couple détenu reste donc Terra medium.
- Luna n'apparaît dans aucune proposition persistée, aucune demande fournisseur et aucune ligne FinOps d'AtelierFlux.
- Aucune proposition persistée n'est perdue. Le retard d'un appel existe dans le contrat et a été démontré hors AtelierFlux. Il est inutilisé ici.
- La continuité crée une inertie d'un appel lorsqu'une proposition existe. Elle ne crée pas, dans cette campagne, une boucle qui ignorerait Luna.
- L'allocation adaptative est opérationnelle sur le chemin testé : une proposition Luna medium admise est demandée au segment utile suivant. Elle n'a pas été exercée par les qualifications acceptées d'AtelierFlux.
- Les preuves suffisent à écarter un refus, une perte de proposition persistée et un modèle caché. Elles ne suffisent pas à dire que le modèle a prononcé ou non le mot Luna dans une sortie rejetée, ni que le fournisseur a exécuté Terra : applied reste UNVERIFIED.
- Correction minimale, non implémentée, à soumettre à Morris seulement si un défaut est retenu : aucune correction d'allocation n'est justifiée par les preuves persistées. Le seul écart de contrat démontré est le décalage normal entre la proposition du probe et le segment suivant. Le forcer sur le probe réutiliserait une réponse déjà produite ou ajouterait un appel non demandé.

## G. Résultats exacts des tests

Preuves déjà obtenues avant ce commit, distinguées des passages de ce cycle :

- Continuité PostgreSQL, 03:40:18, avant l'ajustement de nullabilité : 3/3. Rejoué après l'ajustement, 03:41:08 : 3/3. Même comportement.
- Non-régression, 03:40:37, 11 fichiers, 134 tests verts : resource suspend 1, cognitive resources 38, HTTP correlation 3, nora-adapter-corrective 10, c15 cognitive work 2, live output schema 15, structured output 9, emission frontier 27, usage accounting 14, c15 conductor 6, terminal 9.
- tsc avant l'ajustement : 18 diagnostics, dont 2 nouveaux dans le test de continuité. Après ajustement, 03:41 : 16 diagnostics, aucun dans les fichiers touchés. Les 16 restent les diagnostics historiques.
- next build de 8b0dfb5c : succès. Avertissements préexistants, aucune erreur.

Smoke DEV sans Nora, après démarrage du build : /login 200, /portfolio 200, /settings/consumption 200. Ces preuves ne résolvent pas l'incident LIVE.

## H. Identité du runtime DEV

- URL : http://127.0.0.1:3100
- PID auditeur : 64664, parent de lancement 64631
- Répertoire : worktree produit, projects/sfia-studio-next/web
- HEAD : 8b0dfb5cbd4b069d944d62146cc70793e3342355
- BUILD servi : 7fHSPbwmOUWEk_J1Q5-hR
- Build précédent conservé hors dépôt : -Ebs-0bBH8taZBZzwnh6k
- Lane du fichier d'environnement : DEV, base 127.0.0.1:5433 / sfia_next_dev, schéma 029 déjà présent. L'environnement du processus n'est pas lisible par ps.
- RECETTE non mutée : PID 34777, répertoire du candidat figé 785253fd, BUILD 1vUakgaqdIX7rRYMZIJQE, /login 200.

## I. CI

Les trois workflows déclenchent push et pull_request vers main seulement. Les push de studio-next et studio ont un filtre de chemins. interv360 également. Aucun workflow_dispatch. gh run list --commit 8b0dfb5c ne retourne aucun run. CI NOT TRIGGERED. Ce n'est pas CI PASS.

## J. Réserves

- Anomalie 04 OPEN jusqu'à preuve utilisateur. COG-REC-01 OPEN. Anomalies 01, 02, 03 et 05 OPEN.
- AtelierFlux SUSPENDED. USER QUALIFICATION SUSPENDED.
- Le modèle appliqué reste UNVERIFIED. L'incident LIVE n'est pas clos par ces tests.
- Aucune correction issue du diagnostic C. Aucun déploiement RECETTE. Aucune PR, aucun merge, aucune release.
- R5 IN PROGRESS. ML5 OPEN. Livraison 1 NOT ACCEPTED. Gate C OPEN. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

Verdict de ce pack : READY WITH RESERVES.

## Instruction ChatGPT

Avant toute réponse à Morris, consulter le commit produit https://github.com/mcleland147/sfia-workspace/commit/8b0dfb5cbd4b069d944d62146cc70793e3342355 et ce Review Handoff FULL distant sur sfia/review-handoff, fichier sfia-review-handoff/latest-chatgpt-review.md.

Vérifier indépendamment : la persistance des ressources après échec, l'intégrité de l'état métier, le fencing et la reprise, la certitude du contact fournisseur, l'absence de double comptage, les conclusions du diagnostic d'allocation, la conformité des tests et du périmètre. Ne pas déduire une réception de la seule publication Git.

## Patch intégral

diff --git a/projects/sfia-studio-next/construction/as-built-ml5-cognitive-consolidation-finale-20261126.md b/projects/sfia-studio-next/construction/as-built-ml5-cognitive-consolidation-finale-20261126.md
index d15457e0..d7c8b676 100644
--- a/projects/sfia-studio-next/construction/as-built-ml5-cognitive-consolidation-finale-20261126.md
+++ b/projects/sfia-studio-next/construction/as-built-ml5-cognitive-consolidation-finale-20261126.md
@@ -2,7 +2,7 @@
·
 Classe : **NO RELEASE** · Lane : **DEV** · Cutover RECETTE : **NON APPLIQUÉ**
·
-Complément 2026-11-29 — une qualification indisponible après échec technique n'ouvre pas de travail et n'en clôt aucun. Le travail déjà réclamé retrouve son état antérieur et son bail est libéré. L'activité terminale distingue le résultat inconnu, l'échec, l'interruption et la suspension d'une orientation terminée.
+Complément 2026-11-29 — une qualification indisponible après échec technique n'ouvre pas de travail et n'en clôt aucun. Le travail déjà réclamé retrouve son état antérieur et son bail est libéré. L'activité terminale distingue le résultat inconnu, l'échec, l'interruption et la suspension d'une orientation terminée. Les ressources engagées après rattachement sont persistées par le checkpoint existant, cause TECHNICAL_FAILURE_RESOURCES, sans capitaliser la qualification invalide.
·
 ## Architecture consolidée (KEEP)
·
diff --git a/projects/sfia-studio-next/construction/as-built-ml5-provider-native-bounds-20261126.md b/projects/sfia-studio-next/construction/as-built-ml5-provider-native-bounds-20261126.md
index d0101eea..802daa12 100644
--- a/projects/sfia-studio-next/construction/as-built-ml5-provider-native-bounds-20261126.md
+++ b/projects/sfia-studio-next/construction/as-built-ml5-provider-native-bounds-20261126.md
@@ -1,6 +1,6 @@
 # As-built — Comptage natif fournisseur, max_tool_calls, FinOps même périmètre (2026-11-26)
·
-Complément 2026-11-29 — une émission HTTP engagée dont `run()` échoue conserve les mesures natives quand elles sont complètes. Une mesure absente reste inconnue, sans jeton nul. Un refus avant émission ne crée pas d'observation. Le modèle appliqué reste `UNVERIFIED` tant qu'il n'est pas prouvé.
+Complément 2026-11-29 — une émission HTTP engagée dont `run()` échoue conserve les mesures natives quand elles sont complètes. Une mesure absente reste inconnue, sans jeton nul. Un refus avant émission ne crée pas d'observation. Le modèle appliqué reste `UNVERIFIED` tant qu'il n'est pas prouvé. Un contact fournisseur n'est affirmé que pour une tentative COMMITTED. Une tentative UNCERTAIN reste incertaine, même si une observation prudente est conservée.
·
 ## Causes racines traitées
·
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 21087d5c..ccb08edb 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,15 @@
+## delivery_id: DELIV-2026-11-29-ML5-COGNITIVE-RESOURCE-CONTACT-DEV
+
+- **date_local**: 2026-11-29 (Europe/Paris)
+- **lane**: DEV only — ressources cumulées après échec de segment, certitude du contact fournisseur
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `7e67875a88cf732e41ffdf67ccaa4af4e3bd4535`
+- **commit**: `fix(studio-next): keep engaged resources and provider-contact certainty`
+- **schema_revision**: inchangé, `029`
+- **scope**: persistance des ressources après échec rattaché ; contact YES réservé à une tentative COMMITTED ; diagnostic d'allocation non implémenté
+- **classe**: NO RELEASE · version technique `0.0.0-dev` · LIVE NOT RUN · CI NOT RUN · push borné de revue
+- **reserves**: anomalie 04 non close en LIVE ; allocation Luna non modifiée ; F2 non mesuré
+
 ## delivery_id: DELIV-2026-11-29-ML5-COGNITIVE-OUTPUT-FAILURE-DEV
·
 - **date_local**: 2026-11-29 (Europe/Paris)
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
index 54a0283f..ddc9df7a 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
@@ -150,6 +150,7 @@ export async function runCognitiveConductor(
   let qualification: NoraTurnQualification | null = null;
   let suspended = false;
   let technicalFailure = false;
+  let failedGenerationId: string | null = null;
   let suspendReason: string | null = null;
   let segmentsRun = 0;
·
@@ -307,6 +308,13 @@ export async function runCognitiveConductor(
       segmentCalls: 1,
       durationMs: Date.now() - started,
     });
+    if (segment.technicalFailure) {
+      technicalFailure = true;
+      failedGenerationId = segment.generationId ?? null;
+      replyText = segment.replyText || replyText;
+      qualification = segment.qualification ?? qualification;
+      break;
+    }
     investigation = evaluateContractReadiness(segment.investigation);
     replyText = segment.replyText || replyText;
     qualification = segment.qualification ?? qualification;
@@ -327,13 +335,6 @@ export async function runCognitiveConductor(
       suspendReason = "RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION";
     }
·
-    if (segment.technicalFailure) {
-      technicalFailure = true;
-      replyText = segment.replyText || replyText;
-      qualification = segment.qualification ?? qualification;
-      break;
-    }
-
     const nextProgressKey = progressFingerprint(investigation);
     if (nextProgressKey === lastProgressKey && segment.continueWork) {
       stagnantSegments += 1;
@@ -587,6 +588,23 @@ export async function runCognitiveConductor(
       interruptCause: priorInterrupt,
       createdThisTurn: !opened.resumed,
     });
+    // Persist engaged resources on the existing checkpoint path.
+    // The business state stays the last validated one: the failed qualification is not capitalised.
+    work = await checkpointCognitiveWork({
+      pilotId: input.pilotId,
+      workId: work.id,
+      ownerToken,
+      expectedRevision: revision,
+      cause: "TECHNICAL_FAILURE_RESOURCES",
+      state: work.state,
+      resources,
+      production: work.production,
+      status: "RUNNING",
+      interruptCause: restored.interruptCause,
+      turnCommandId: input.turnCommandId,
+      generationId: failedGenerationId,
+    });
+    revision = work.revision;
     await releaseCognitiveWorkLease({
       workId: work.id,
       ownerToken,
@@ -600,6 +618,9 @@ export async function runCognitiveConductor(
         interruptCause: restored.interruptCause,
         ownerToken: null,
         leaseUntil: null,
+        resources,
+        production: work.production,
+        state: work.state,
       },
       ownerToken,
       resumed: opened.resumed,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 3252d67a..b161909c 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1534,9 +1534,8 @@ async function runLiveWithToolsInner(
       // Once run() was invoked, contact is at best UNCERTAIN — message text is NOT proof of non-send.
       // A committed HTTP attempt is proof of emission. No automatic second run().
       const failedEmission = summarizeFailedEmissionUsage(getHttpAttemptsSnapshot());
-      const contact: "YES" | "NO" | "UNCERTAIN" = streamingDelivered
-        ? "YES"
-        : failedEmission.emitted
+      const contact: "YES" | "NO" | "UNCERTAIN" =
+        streamingDelivered || failedEmission.contact === "COMMITTED"
           ? "YES"
           : "UNCERTAIN";
       providerContacted = contact;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
index ef357ed0..a2b1ab9a 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
@@ -1171,8 +1171,12 @@ export type HttpAttemptSnapshot = {
   providerResponseId: string | null;
 };
·
+export type FailedEmissionContact = "COMMITTED" | "UNCERTAIN" | "NONE";
+
 export type FailedEmissionUsage = {
   emitted: boolean;
+  /** COMMITTED is confirmed provider contact. UNCERTAIN is not promoted to confirmed. */
+  contact: FailedEmissionContact;
   measured: {
     inputTokens: number;
     outputTokens: number;
@@ -1212,14 +1216,19 @@ export function summarizeFailedEmissionUsage(
       attempt.kind !== "http.input_tokens_count" &&
       (attempt.state === "COMMITTED" || attempt.state === "UNCERTAIN"),
   );
-  if (generation.length === 0) return { emitted: false, measured: null };
+  if (generation.length === 0) return { emitted: false, contact: "NONE", measured: null };
+  const contact: FailedEmissionContact = generation.every(
+    (attempt) => attempt.state === "COMMITTED",
+  )
+    ? "COMMITTED"
+    : "UNCERTAIN";
   const complete = generation.every(
     (attempt) =>
       attempt.usageState === "MEASURED" &&
       attempt.measuredInputTokens != null &&
       attempt.measuredOutputTokens != null,
   );
-  if (!complete) return { emitted: true, measured: null };
+  if (!complete) return { emitted: true, contact, measured: null };
   let inputTokens = 0;
   let outputTokens = 0;
   let totalTokens = 0;
@@ -1240,6 +1249,7 @@ export function summarizeFailedEmissionUsage(
   }
   return {
     emitted: true,
+    contact,
     measured: {
       inputTokens,
       outputTokens,
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-cognitive-failure-continuity.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-cognitive-failure-continuity.pg.test.ts
index 66ebe3f5..228e59c4 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-cognitive-failure-continuity.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-cognitive-failure-continuity.pg.test.ts
@@ -10,11 +10,13 @@ import { newId } from "@/lib/ids";
 import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
 import {
   checkpointCognitiveWork,
+  evaluateGlobalResourceEnvelope,
   getCognitiveWork,
   listCognitiveWorksForPreparation,
   openOrResumeCognitiveWork,
   releaseCognitiveWorkLease,
 } from "@/domains/conversation/cognitive-work";
+import { cognitiveWorkCheckpoints } from "@/db/schema";
 import { runCognitiveConductor } from "@/domains/conversation/cognitive-conductor";
 import {
   isTechnicalQualificationFailure,
@@ -151,7 +153,8 @@ describe.skipIf(!dockerOk())("cognitive failure leaves the open work intact", ()
     expect(afterClaim.ownerToken).toBeNull();
     expect(afterClaim.objective).toBe("Cadrage de l'atelier");
     expect(afterClaim.state.conclusions).toEqual(["règle d'attente conservée"]);
-    expect(afterClaim.revision).toBe(before.revision + 1);
+    expect(afterClaim.revision).toBe(before.revision + 2);
+    expect(afterClaim.resources.segmentCalls).toBe((before.resources.segmentCalls ?? 0) + 1);
·
     const resumed = await runNoraCognitiveTurn({
       pilotId: pilot.id,
@@ -197,4 +200,217 @@ describe.skipIf(!dockerOk())("cognitive failure leaves the open work intact", ()
     expect(finalList.map((work) => work.id)).toEqual([opened.work.id]);
     expect(checkpointed.id).toBe(opened.work.id);
   });
+
+  it("keeps prior resources and acquis when a later segment fails", async () => {
+    expect(process.env.DATABASE_URL).toMatch(/\/sfia_next_e2e(?:\?|$)/);
+    const pilot = (
+      await db.select().from(pilots).where(eq(pilots.githubUserId, "dev-github-a")).limit(1)
+    )[0];
+    if (!pilot) throw new Error("Pilot A missing");
+    const prepId = newId("prep");
+    await db.insert(preparations).values({
+      id: prepId,
+      ownerPilotId: pilot.id,
+      previewName: "Resource continuity",
+      status: "OPEN",
+    });
+    const opened = await openOrResumeCognitiveWork({
+      pilotId: pilot.id,
+      preparationId: prepId,
+      objective: "Conserver les ressources",
+      forceNew: true,
+    });
+    const state = evaluateContractReadiness({
+      ...createEmptyInvestigation("Conserver les ressources"),
+      conclusions: ["acquis déjà validé"],
+    });
+    await checkpointCognitiveWork({
+      pilotId: pilot.id,
+      workId: opened.work.id,
+      ownerToken: opened.ownerToken,
+      expectedRevision: opened.work.revision,
+      cause: "AWAIT_PILOT",
+      state,
+      resources: {
+        segmentCalls: 2,
+        inputTokens: 40,
+        outputTokens: 10,
+        limits: ["PRIOR_KNOWN"],
+      },
+      status: "OPEN",
+      interruptCause: "AWAIT_PILOT",
+    });
+    await releaseCognitiveWorkLease({
+      workId: opened.work.id,
+      ownerToken: opened.ownerToken,
+      status: "OPEN",
+      interruptCause: "AWAIT_PILOT",
+    });
+
+    const success = await runCognitiveConductor({
+      pilotId: pilot.id,
+      preparationId: prepId,
+      objective: "Conserver les ressources",
+      workId: opened.work.id,
+      maxSegmentsThisInvocation: 2,
+      runSegment: async ({ segmentIndex }) => {
+        if (segmentIndex === 0) {
+          return {
+            replyText: "Segment valide.",
+            qualification: null,
+            investigation: evaluateContractReadiness({
+              ...state,
+              conclusions: ["acquis déjà validé", "segment réussi"],
+            }),
+            continueWork: true,
+            resourcesDelta: { inputTokens: 5, outputTokens: 1 },
+          };
+        }
+        return {
+          replyText: "Sortie non validée.",
+          qualification: unavailableQualification("PROVIDER_SCHEMA_OR_OUTPUT"),
+          investigation: createEmptyInvestigation("qualification invalide à ignorer"),
+          continueWork: false,
+          technicalFailure: true,
+          resourcesDelta: {
+            inputTokens: null,
+            outputTokens: null,
+            limits: ["USAGE_TOKENS_UNKNOWN"],
+          },
+        };
+      },
+    });
+    expect(success.work.status).toBe("OPEN");
+    expect(success.work.ownerToken).toBeNull();
+    const stored = await getCognitiveWork({ pilotId: pilot.id, workId: opened.work.id });
+    expect(stored.state.conclusions).toEqual(["acquis déjà validé", "segment réussi"]);
+    expect(stored.state.conclusions).not.toContain("qualification invalide à ignorer");
+    expect(stored.resources.inputTokens).toBe(45);
+    expect(stored.resources.outputTokens).toBe(11);
+    expect(stored.resources.segmentCalls).toBe(4);
+    expect(stored.resources.limits).toContain("PRIOR_KNOWN");
+    expect(stored.resources.limits).toContain("USAGE_TOKENS_UNKNOWN");
+    const marks = await db
+      .select()
+      .from(cognitiveWorkCheckpoints)
+      .where(eq(cognitiveWorkCheckpoints.workId, opened.work.id));
+    expect(marks.filter((row) => row.cause === "TECHNICAL_FAILURE_RESOURCES")).toHaveLength(1);
+    const envelopeEnv = {
+      SFIA_COGNITIVE_MAX_TOKENS: "55",
+      SFIA_COGNITIVE_MAX_SEGMENTS: "120",
+      SFIA_COGNITIVE_REEVAL_TOKENS: "1000000",
+    };
+    const envelopeOpts = { reserveForRestitution: 0, projectedNextSegmentTokens: 0 };
+    expect(evaluateGlobalResourceEnvelope(stored.resources, envelopeEnv, envelopeOpts).ok).toBe(
+      false,
+    );
+    expect(
+      evaluateGlobalResourceEnvelope(
+        { ...stored.resources, inputTokens: 40, outputTokens: 10 },
+        envelopeEnv,
+        envelopeOpts,
+      ).ok,
+    ).toBe(true);
+  });
+
+  it("keeps a probe on Terra and applies Luna only on the next useful call", async () => {
+    const previousPolicy = process.env.SFIA_COG_PROVISIONAL_POLICY;
+    const previousLane = process.env.STUDIO_LANE;
+    process.env.SFIA_COG_PROVISIONAL_POLICY = "v0.2";
+    process.env.STUDIO_LANE = "DEV";
+    try {
+      const pilot = (
+        await db.select().from(pilots).where(eq(pilots.githubUserId, "dev-github-a")).limit(1)
+      )[0];
+      if (!pilot) throw new Error("Pilot A missing");
+      const prepId = newId("prep");
+      await db.insert(preparations).values({
+        id: prepId,
+        ownerPilotId: pilot.id,
+        previewName: "Allocation propagation",
+        status: "OPEN",
+      });
+      const seen: string[] = [];
+      const replyFor = (
+        proposed?: "gpt-6-luna",
+      ): NoraGenerateResult => {
+        const policy = buildCognitivePolicy("allocation", undefined, {
+          profileHint: "analyse",
+        });
+        return {
+          ...failureReply(),
+          status: "COMPLETE",
+          content: "Réponse suffisante pour ce tour.",
+          policy,
+          modelRequested: policy.modelRequested,
+          effortRequested: policy.effortRequested,
+          qualification: {
+            schemaVersion: "ml4c-sem-qual-v1",
+            status: "QUALIFIED",
+            goal: "observer l'allocation",
+            projectIntention: "",
+            desiredOutcome: "",
+            initialScope: "",
+            proposedProjectName: "",
+            intents: [],
+            replyDraft: "Réponse suffisante pour ce tour.",
+            cognitiveWorkRelation: "INDEPENDENT",
+            workDisposition: "AWAIT_PILOT",
+            proposedCognitiveModel: proposed,
+            proposedCognitiveEffort: proposed ? "medium" : undefined,
+          },
+        };
+      };
+      const first = await runNoraCognitiveTurn({
+        pilotId: pilot.id,
+        preparationId: prepId,
+        userText: "Premier échange",
+        contextSnippets: [],
+        generateReply: async (request) => {
+          seen.push(
+            `${request.policyOverride?.modelRequested ?? "none"}@${request.policyOverride?.effortRequested ?? "none"}`,
+          );
+          return replyFor("gpt-6-luna");
+        },
+      });
+      expect(seen).toEqual(["gpt-6.1-terra@medium"]);
+      const created = await getCognitiveWork({
+        pilotId: pilot.id,
+        workId: first.conductor.workId,
+      });
+      expect(created.state.proposedCognitiveModel).toBe("gpt-6-luna");
+      expect(created.resources.modelRequested).toBe("gpt-6.1-terra");
+
+      seen.length = 0;
+      await runNoraCognitiveTurn({
+        pilotId: pilot.id,
+        preparationId: prepId,
+        userText: "Deuxième échange",
+        contextSnippets: [],
+        generateReply: async (request) => {
+          seen.push(
+            `${request.policyOverride?.modelRequested ?? "none"}@${request.policyOverride?.effortRequested ?? "none"}`,
+          );
+          const produced = replyFor();
+          return {
+            ...produced,
+            modelRequested: request.policyOverride?.modelRequested ?? produced.modelRequested,
+            effortRequested: request.policyOverride?.effortRequested ?? produced.effortRequested,
+            qualification: {
+              ...produced.qualification!,
+              cognitiveWorkRelation: "CONTINUE",
+              proposedCognitiveWorkId: created.id,
+            },
+          };
+        },
+      });
+      expect(seen[0]).toBe("gpt-6.1-terra@medium");
+      expect(seen[1]).toBe("gpt-6-luna@medium");
+    } finally {
+      if (previousPolicy === undefined) delete process.env.SFIA_COG_PROVISIONAL_POLICY;
+      else process.env.SFIA_COG_PROVISIONAL_POLICY = previousPolicy;
+      if (previousLane === undefined) delete process.env.STUDIO_LANE;
+      else process.env.STUDIO_LANE = previousLane;
+    }
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts
index 5f3c03bd..1e525bb8 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts
@@ -191,6 +191,7 @@ describe("structured output failure boundary", () => {
     };
     expect(summarizeFailedEmissionUsage([unknown])).toEqual({
       emitted: true,
+      contact: "COMMITTED",
       measured: null,
     });
     const measured: HttpAttemptSnapshot = {
@@ -212,7 +213,46 @@ describe("structured output failure boundary", () => {
     });
     expect(summarizeFailedEmissionUsage([])).toEqual({
       emitted: false,
+      contact: "NONE",
       measured: null,
     });
+    const uncertain: HttpAttemptSnapshot = {
+      ...unknown,
+      attemptId: "att_uncertain",
+      state: "UNCERTAIN",
+    };
+    expect(summarizeFailedEmissionUsage([uncertain]).contact).toBe("UNCERTAIN");
+    expect(summarizeFailedEmissionUsage([measured, uncertain]).contact).toBe("UNCERTAIN");
+    expect(summarizeFailedEmissionUsage([measured, uncertain]).measured).toBeNull();
+    const released: HttpAttemptSnapshot = { ...measured, state: "RELEASED" };
+    expect(summarizeFailedEmissionUsage([released])).toEqual({
+      emitted: false,
+      contact: "NONE",
+      measured: null,
+    });
+  });
+
+  it("recovers a locally valid qualification when the SDK rejects it", () => {
+    const agent = {
+      processFinalOutput(_output: string): unknown {
+        throw new Error(SDK_REDACTED_FINAL_OUTPUT_MESSAGE);
+      },
+    };
+    const capture = bindLiveStructuredOutputGuard(agent);
+    const value = agent.processFinalOutput(validBody());
+    expect(capture.recoveredLocallyValid).toBe(true);
+    expect(capture.rule).toBe("sdk_rejected_locally_valid");
+    expect(validateNoraTurnQualification(value).ok).toBe(true);
+
+    const refusing = {
+      processFinalOutput(_output: string): unknown {
+        throw new Error(SDK_REDACTED_FINAL_OUTPUT_MESSAGE);
+      },
+    };
+    const refused = bindLiveStructuredOutputGuard(refusing);
+    expect(() => refusing.processFinalOutput(validBody({ status: 4 }))).toThrow(
+      SDK_REDACTED_FINAL_OUTPUT_MESSAGE,
+    );
+    expect(refused.recoveredLocallyValid).toBe(false);
   });
 });
