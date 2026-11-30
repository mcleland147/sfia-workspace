# Review Pack — C2 — Transmission intégrale et lancement automatique

- Date : 2026-11-30 12:00 CET
- Cycle : 08 Delivery projet
- Profil : Critical
- Typologie : INC
- Gouvernance : D3
- Environnement : DEV SCRIPTED
- Review Pack : FULL
- Review Handoff : required / publish-in-cycle

## Git Truth

Entrée locale vérifiée, identique au distant :

- Dépôt : mcleland147/sfia-workspace
- Worktree : /Users/morris/Projects/sfia-wt-next-ml5-20261123
- Branche : sfia/next-ml5-integrated-delivery-20261123
- HEAD d'entrée : c21c54b9efee2844f0a97282f2d9bd151c7e6719
- Tree d'entrée : 8dcb2756e73445272f9f4d3217ea3e1199f9b3b5
- origin/main : 997897fd7cf914771e7d08e8030dc7123fab7d25
- Branche documentaire non modifiée : docs/next-openai-studio-convergence-20261126 à 717ea1f10b7aa7187d1badfdde2cd68e70f32e15
- Handoff d'entrée : 11a80de22b620051fca15e5d6ecab68c0947e5b6
- Blob d'entrée : 83e7de309a99d302d35238d8885509ca956a78b1

Sortie :

- HEAD : c18bb350a18596dbc6764b7dc376f02970b393f2
- Tree : 05cbfecc9cd53313d636eb7cf37c136186b242ed
- Distant vérifié : c18bb350a18596dbc6764b7dc376f02970b393f2
- Avance : c21c54b9..c18bb350, fast-forward
- Aucune PR ouverte
- CI NOT RUN — BY MANDATE. Les workflows ne partent que sur pull_request vers main ou push vers main.

Les fichiers temporaires historiques restent non suivis et hors commit.

## GO Morris

Construction C2, tests DEV SCRIPTED, commit et push sur la branche produit, runtime DEV, Review Handoff externe. Aucun GO Cursor LIVE, Nora LIVE, C3, C4 ou C5.

## Sources

SFIA v2.6 déjà établie sur main. Conception v0.11 blob 0549277bc3404acfc8b500e3fd7211d74a6c0562 et suivi ML5 blob d3a6d75453ad12a14690da43d9caaf1006368363 identifiés, non modifiés, non poussés. La construction suit le mandat C2 et les propriétaires produit à c21c54b9. SDK installé @cursor/sdk 1.4.2. Frame Figma 12.06a non retranscrite : la comparaison graphique exhaustive est reportée en RECETTE intégrée.

## Qualification SDK 1.4.2

Paquet installé, version 1.4.2, types dans dist/esm. Agent.create, Agent.resume et Agent.prompt existent. Agent.send accepte une chaîne ou un message structuré, un idempotencyKey optionnel, et retourne une promesse de Run. Le README installé documente des limites de fs et le résumé de contexte. Il ne documente pas de plafond d'octets du message ni une garantie d'idempotence. Aucun appel LIVE. Le double envoi SCRIPTED ne prouve pas l'idempotence du fournisseur. Les identifiants scripted-agent et scripted-run sont qualifiés SCRIPTED.

## Résultat construit

Après Oui, la route authorize appelle dispatchCursorExecution dans la même requête. Le navigateur ne poste plus /dispatch et ne reprend plus une tentative AUTHORIZED au montage. Le payload est construit après le claim depuis la ligne fraîche. Il contient la projection Markdown du contrat, le format technique v1, et l'enveloppe de tentative. transmissionFingerprint est le SHA-256 des octets UTF-8 de cette chaîne. Il est stocké à côté du texte dans resultJson. L'adaptateur SCRIPTED enregistre la chaîne reçue. Un test PostgreSQL lit cette chaîne pour une mission de modification et une mission d'audit. Une révocation après le claim n'appelle pas l'adaptateur. Seul SCRIPTED/SCRIPTED passe. LIVE et les divergences lèvent CURSOR_LIVE_DISPATCH_FORBIDDEN avant l'import du SDK. Le mandat de restitution existe sans branche ni SHA imposés. main et master restent refusés. Aucune écriture Git métier.

## Preuves

- tests/unit/ml5-integral-transmission.test.ts : 5 tests, empreinte, projection, mandat sans branche, quatre modes, présentation.
- tests/integration/ml5-c1-restitution-destination.pg.test.ts : 5 tests, dont la capture du payload et la révocation après claim.
- Rejoués et verts : obligations, option A, readiness, invariants, anti-duplicat, dispatch PostgreSQL, autorité, continuité, C21, C24 fencing, C9, C12.
- TypeScript : les 16 diagnostics hors périmètre sont inchangés. Aucun diagnostic nouveau dans les fichiers C2.
- Build Next : réussi. Build DEV : jGfSfGRBPcE1rXPZqFyUF. URL : http://127.0.0.1:3100. Processus 3265. Login HTTP 200. RECETTE 3200, processus 68594, inchangée.
- Schéma 031 inchangé. Dépendance SDK inchangée.

## Réserves

- Réception SDK LIVE non prouvée. T-05 et T-06 non qualifiés. C3, C4 et C5 non autorisés.
- Aucun plafond de taille SDK documenté : un payload incompatible ne peut pas être refusé sur une limite qui n'est pas écrite.
- La permission d'écriture Cursor n'est pas déduite d'une lecture GitHub Studio.
- Une consigne de workspace n'est pas un confinement. Écart de réalisme avant C5.
- Comparaison graphique Figma/runtime reportée à la RECETTE intégrée.
- Les 16 diagnostics TypeScript hors C2 restent une réserve.
- Les réserves du lot 1 restent ouvertes.
- Fermer le navigateur après l'enregistrement du Oui n'arrête pas la requête serveur déjà engagée. La perte du processus serveur avant l'envoi laisse la tentative AUTHORIZED. Aucun worker nouveau n'a été ajouté.

## Verdict du pack

C2 — INTEGRAL CONTRACT TRANSMISSION AND AUTOMATIC LAUNCH IMPLEMENTED — DEV READY FOR CRITICAL REVIEW WITH DOCUMENTED RESERVES.

C1 ACCEPTED IN DEV WITH DOCUMENTED RESERVES. C3 NON AUTORISÉ. LOT 1 NOT ACCEPTED. LOT 2 IN PROGRESS. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Exemple non sensible

Cet exemple est produit par projectIntegralContract et projectCursorTransmission, les mêmes fonctions que le chemin d'envoi. Le test PostgreSQL prouve que l'adaptateur SCRIPTED reçoit le texte construit par ces fonctions et que son empreinte égale celle persistée. Les identités ci-dessous sont fictives.

# Mission de qualification

- Contrat : tctr_exemple
- Clé : k_exemple
- Version : 1
- Intervention : int_exemple
- Corrige : aucune
- Tentative d'origine : aucune
- Empreinte : empreinte-contrat-exemple
- État : READY

## Engagements

Ce qui sera fait : Lire le module
Ce qui ne sera pas fait : Ne pas le modifier
Résultat attendu : Une note
Contrôle du Pilote : Le Pilote décide

## Volets

Mission : Auditer
Périmètre : Le module local
Capacités et autorité : Lecture
STOP : STOP si le dépôt change
Preuves et sources : Note de lecture
Intégrité : Version inspectée

## Instruction

Auditer le module local.
Ne rien modifier.

## Critères

- la note existe

## Preuves attendues

- note de lecture

## Obligations de restitution

- Rapport SDK
- Review Handoff
- Productions Git
Format technique v1 demandé à Cursor. Le SDK ne garantit pas une sortie JSON native. Conserver le retour original.
Rapport SDK : {"format":"sfia.cursor.sdk-report","version":"v1","required":["projectId","interventionId","contractId","contractVersion","contractFingerprint","attemptId","summary","done","notDone","declaredVerdict","expectedResult","testsRun","testsFailed","testsNotRun","blockers","reserves","limits","repository","branchUsed","workSha","handoffCommitSha","handoffPath","manifestPath","absences"],"optional":["sdkRunId","baseRef","baseSha"]}
Manifeste : {"format":"sfia.cursor.collection-manifest","version":"v1","entry":["kind","role","attemptId","repository","branch","commit","path","nativeRef","availability","contentFingerprint","absenceReason"]}
Review Handoff : Identification ; Objectif et périmètre autorisé ; Sources consultées ; Travaux réalisés ; Travaux non réalisés ; Inventaire des fichiers ; Contenus ou références immuables ; Diffs et sections modifiées ; Commandes et vérifications ; Tests ; Preuves ; Productions externes ; Écarts ; Blocages, réserves et risques ; Dette et condition de sortie ; Informations Git ; Verdict déclaré et limites ; Référence du manifeste.
workSha et handoffCommitSha restent distincts. Le manifeste ne cite pas le SHA du commit qui le contient.

## Exclusions

- aucune écriture

## Risques

- lecture incomplète

## Exécuteur

Type : CURSOR_SDK_LOCAL
- Capacité nécessaire : lire
- Permission nécessaire : dépôt autorisé

## STOP

- STOP si le dépôt change

## Réversibilité

- pas de rollback automatique

## Git

Git requis : non
Dépôt autorisé : acme/docs-projet
Opérations autorisables : create_branch, commit, push
Modification du dépôt métier : non
Restriction de référence : aucune
Restriction de branche : aucune — Cursor la choisit
Restriction de SHA : aucune
Restriction de chemin : aucune — Cursor l'organise

## Lancement

- Tentative : efx_exemple
- Pilote : plt_exemple
- Projet : prj_exemple
- Mode : SCRIPTED
- Workspace : /tmp/workspace-qualification
- Décision : hdec_exemple
- Qualification : qual_exemple

Ces métadonnées identifient la tentative. Elles ne modifient pas la mission.
CONTRACT_FP eff92690baf82fdfd32bcc408a61bdc19166886e33ec8af9fe67fa4f1f0d3964
INSTRUCTION_FP b61d9450834daca8888c6a745a8eec414050e1e54fbe9798a496f8a7f8bc5175
TRANSMISSION_FP 61e0532d41ffb16d842b06741a2ced02d11a1fb0f9af7d3e32ffd8059c5202ae

## Diff c21c54b9..c18bb350

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index 7af91fb4..44e32007 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1636,3 +1636,11 @@ Le tour Nora LIVE unique du 30 novembre, fixture `proj_5df7937b-744f-4a7c-90d1-3
 ## 18.14.11. Correction C1 — destination résolue, transmission non construite

 `resolveAuthorizedRestitutionDestination` est le seul propriétaire de la destination pour la préparation Nora et la création manuelle. Il confirme le dépôt autorisé et sa lisibilité. Il n'inscrit ni branche, ni SHA, ni chemin, sauf restriction déterminante déclarée. `restitutionAuthorityGap` est rejoué à READY, à la préparation, à l'autorisation et au dispatch. L'absence de `repositoryId` sur un contrat historique ne réécrit pas la ligne. Le format de restitution v1 est écrit dans `acceptance.commonObligations`. La transmission intégrale et son empreinte restent hors de ce cycle. La comparaison graphique exhaustive est une réserve de RECETTE, pas une preuve de conformité.
+
+## 18.14.12. C2 — octets transmis et lancement dans la requête d'autorisation
+
+Le payload est construit après le claim, depuis la ligne fraîche du contrat. `projectIntegralContract` inclut la référence de base et le format technique v1 demandé. `projectCursorTransmission` ajoute l'enveloppe de tentative. `transmissionFingerprint` est le SHA-256 des octets UTF-8 de ce payload. L'adaptateur SCRIPTED enregistre la chaîne reçue. Le test lit cette chaîne, pas une seconde projection.
+
+`dispatchCursorRun` refuse tout mode autre que SCRIPTED/SCRIPTED avant l'import du SDK. Le SDK 1.4.2 expose `Agent.create`, `Agent.send(message, { idempotencyKey })` et `Agent.resume`. Aucun plafond de taille du message n'est documenté dans le paquet installé. Aucune idempotence réelle n'est déduite du double envoi SCRIPTED. Aucun appel LIVE n'a été effectué.
+
+Le mandat Git de restitution n'est plus nul seulement parce que la branche et le SHA sont absents. Le préflight d'une branche n'est exécuté que lorsqu'une branche est imposée. La comparaison graphique reste une réserve de RECETTE.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index 09b0e67d..ee9443ac 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -791,3 +791,9 @@ La préparation fonctionnelle est suffisamment cadrée pour une revue de clôtur
 **Constat de construction du 30 novembre 2026, sur la branche produit.** Il n'ouvre pas la branche documentaire et ne remplace pas la conception v0.10.

 Une réalisation Cursor emporte trois obligations de restitution au format v1 : le rapport SDK, le Review Handoff Markdown et les productions Git avec leur manifeste. La destination est le dépôt autorisé rattaché au projet. Studio n'impose ni branche, ni SHA, ni chemin. Cursor les choisit dans ce dépôt, sans élargir la mission. Une restriction déterminante propre à la mission reste opposable. La restitution ne transforme pas une lecture ou une mission externe en modification du dépôt. Un besoin Git encore indéterminé bloque le contrat prêt. Le volet 5 porte ces exigences. Les exemples des frames restent fictifs. La transmission intégrale vers le SDK n'est pas établie par ce complément. La comparaison graphique exhaustive est reportée à la RECETTE intégrée.
+
+## 19.10. Complément C2 — le Oui transmet le contrat inspecté
+
+**Constat de construction du 30 novembre 2026, sur la branche produit.** Il n'ouvre pas la branche documentaire.
+
+Le Pilote inspecte le contrat, confirme Oui, et Studio transmet ce contrat. Le texte transmis ajoute seulement l'identité de la tentative, le mode, le workspace et la décision. Ces métadonnées ne changent pas la mission. Le navigateur n'est pas propriétaire du lancement : fermer la page après l'enregistrement du Oui ne crée pas un second envoi et n'annule pas l'autorisation. Un échec de transmission laisse l'autorisation enregistrée et ne présente pas une prise en charge Cursor. Le mode de qualification n'est pas une exécution réelle. Un contrat incomplet ou dont le dépôt n'est plus applicable n'est pas proposé à l'exécution, dans Travail comme dans Exécution. Le serveur reste le contrôle opposable.
diff --git a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
index db56a055..ee58e30a 100644
--- a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
+++ b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
@@ -173,3 +173,7 @@ Verdicts applicables : `ML5 PARTIAL — GOVERNED GAPS`, `ML5 INTEGRATED — QUAL
 ## 7. Fait C1 du 30 novembre 2026

 La restitution Git d'une réalisation Cursor vise le dépôt autorisé du projet. Elle n'impose pas la branche, le SHA ni le chemin. Elle ne rend pas Git obligatoire pour créer un projet ou pour le travail cognitif de Nora. Le format v1 des trois restitutions est une exigence du contrat, pas une collecte. T-03 reste partiel jusqu'à C2. La conformité ML5 n'est pas déclarée.
+
+## 8. Fait C2 du 30 novembre 2026
+
+T-03 est qualifié pour le contrat intégral remis à l'adaptateur SCRIPTED. Il n'est pas qualifié pour une réception SDK LIVE. T-05 et T-06 ne sont pas qualifiés. CA-04, CA-05, CA-06, CA-09 et CA-10 sont couverts pour le parcours SCRIPTED de transmission et de lancement, avec les réserves de supervision, de collecte et de LIVE. La conformité ML5 n'est pas déclarée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index d1407e67..5f072df2 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -6003,3 +6003,14 @@ Cette synchronisation ne modifie ni code ni RECETTE/STABLE, ne clôt pas les ré
 - **Réserve** : comparaison graphique exhaustive Figma/runtime reportée à la RECETTE intégrée, propriétaire Morris, sortie lors de cette recette. La transmission intégrale reste C2.
 - **Statut** : correction locale · C2 NON AUTORISÉ · LOT 1 NOT ACCEPTED — NOT ADOPTED

+## DELIV-2026-11-30-ML5-C2-INTEGRAL-TRANSMISSION
+
+- **Date** : 2026-11-30
+- **Cycle** : 08 Delivery / Critical · lot 2 · C2
+- **Base** : `c21c54b9efee2844f0a97282f2d9bd151c7e6719`
+- **Nature** : après Oui, le serveur transmet le contrat intégral à l'adaptateur SCRIPTED et lance la tentative dans la même requête. Le navigateur ne possède plus le lancement. Trois empreintes distinctes. Le mandat de restitution existe sans branche imposée. LIVE reste refusé.
+- **Schéma** : 031 inchangé · aucune migration · SDK 1.4.2 inchangé
+- **Versioning** : 0.0.0-dev · NO RELEASE · STABLE NOT AVAILABLE
+- **Réserve** : réception SDK LIVE non prouvée. Collecte et supervision hors cycle. Comparaison graphique exhaustive reportée à la RECETTE intégrée. Seize diagnostics TypeScript hors périmètre inchangés.
+- **Statut** : SHA et build consignés dans le Review Pack · C3 NON AUTORISÉ · LOT 1 NOT ACCEPTED · LOT 2 IN PROGRESS · NOT ADOPTED
+
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index 758a9c99..ab49773f 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -189,3 +189,15 @@ Le besoin Git inconnu reste inconnu. `required` ne signifie plus que le dépôt

 Les trois obligations portent le format v1 : rapport SDK, Review Handoff Markdown et productions Git avec manifeste. Elles sont inspectables dans le volet 5. Les cartes séparées ont été retirées. La comparaison graphique exhaustive Figma/runtime est reportée à la RECETTE intégrée, sur décision de Morris. La transmission intégrale vers le SDK reste C2.

+## C2 — transmission intégrale et lancement serveur (2026-11-30)
+
+Après Oui, la route d'autorisation déclenche le dispatch dans la même requête. Le navigateur ne rappelle plus `/dispatch` et ne reprend plus une tentative AUTHORIZED à l'ouverture. Le payload remis à l'adaptateur est `projectCursorTransmission` du contrat frais relu après le claim : projection Markdown du contrat, format technique v1, enveloppe de corrélation. `transmissionFingerprint` porte sur ces octets UTF-8. Il est distinct de l'empreinte du contrat et de celle de l'instruction. Le texte et l'empreinte sont conservés dans `resultJson`.
+
+Le contrôle de restitution et le mode sont rejoués après le claim, avant l'appel. Une révocation à cet instant n'appelle pas l'adaptateur et marque l'échec sans simuler un démarrage. Seul le couple plan SCRIPTED / mode résolu SCRIPTED passe. LIVE et toute divergence lèvent `CURSOR_LIVE_DISPATCH_FORBIDDEN` avant l'import du SDK. Le chemin LIVE inatteignable enverrait le même payload, pas l'instruction seule.
+
+`buildCursorGitMandateFromScope` produit un mandat de restitution quand le dépôt et les opérations autorisables sont établis, même sans branche ni SHA. Une branche `main` ou `master`, ou une branche imposée égale à la référence, reste refusée. Aucune écriture Git métier n'est exécutée.
+
+Le SDK installé est `@cursor/sdk` 1.4.2. `Agent.send` accepte une chaîne et un `idempotencyKey` optionnel, et retourne une promesse de `Run`. `Agent.resume` existe. Le README installé ne documente pas de plafond d'octets du message ni une garantie d'idempotence. Aucun appel LIVE n'a été fait. Les identifiants `scripted-agent-*` et `scripted-run-*` sont qualifiés SCRIPTED.
+
+La collecte des trois restitutions, la supervision longue et la qualification LIVE restent hors de ce cycle.
+
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index 5b756a40..0b5794ca 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -143,7 +143,7 @@ Les colonnes `État`/`Preuve et revue` sont **éditables à chaque revue signifi
 | ☐ | `D04` | Afficher les quatre engagements : ce qui sera fait, non fait, résultat attendu, contrôle du Pilote. | PARTIEL | `ContractViewer` ; BROWSER Figma F2 manquant |
 | ☐ | `D05` | Rendre inspectables les six volets R2 D7 : mission, périmètre, capacités/autorité, STOP, preuves/sources, intégrité. | PARTIEL | `ContractViewer` volets ; F2 manquant |
 | ☐ | `D06` | Afficher l'instruction technique complète en lecture défilante, sans troncature ni substitution des champs de réponse Nora. | PARTIEL | Stockage full `instruction_text` + UI expand ; F2 12.14 manquant |
-| ☐ | `D07` | Garantir identité de version/empreinte entre texte inspecté, texte autorisé et octets effectivement transmis au SDK. | PARTIEL | Fingerprint + authorize inspect match + dispatch recheck ; LIVE SDK non prouvé |
+| ☐ | `D07` | Garantir identité de version/empreinte entre texte inspecté, texte autorisé et octets effectivement transmis au SDK. | PARTIEL | C2 : payload intégral capturé à la frontière SCRIPTED, trois empreintes distinctes ; réception SDK LIVE non prouvée |
 | ☐ | `D08` | Requalifier un changement matériel d'instruction, périmètre, cible, risque, droit ou version avant lancement. | PARTIEL | `isMaterialContractChange` + requalification au dispatch |
 | ☐ | `D09` | Implémenter la visionneuse Travail 50/50 avec fil Nora utilisable, carte de contrat et navigation vers Exécution. | NV | — |
 | ☐ | `D10` | Exécuter uniquement après acte explicite Exécuter et confirmation générique Oui/Non ; Non sans effet. | PARTIEL | `confirmed:true` requis API + dialog `d6-confirm-launch` dans `CursorRealizationSurface` ; BROWSER F2 non prouvé |
@@ -374,7 +374,7 @@ Mouvement : **B09 NOT_IMPL → IMPLEMENTED** (agent isolé LIVE + open fetch + p
 |---|---|---|
 | T-01 | Investigation + contrat Nora | PARTIAL |
 | T-02 | Refus Pilote sans effet | PARTIAL (Exécution Non) |
-| T-03 | Autorisation contrat exact | PARTIAL |
+| T-03 | Autorisation contrat exact | PARTIAL — C2 prouve le payload SCRIPTED, pas la réception LIVE |
 | T-04 | ACK perdu sans second envoi | PG PASS |
 | T-05 | Mission longue navigateur fermé | NOT PROVEN |
 | T-06 | STOP effets partiels | PARTIAL |
@@ -604,3 +604,26 @@ Addendum append-only. Le lot 1 n'est pas accepté. Le produit reste à `5254c2f0
 | Composition | Décision Morris : conserver le runtime. Page 12 corrigée dans Figma. Conversation 668×614 à y 231, visionneuse 668×858 à y 96, écart 22. Compositeur runtime y 870, natif y 869. |
 | Provenance | UNCHANGED ne rattache pas le contrat au tour courant. Test de projection ajouté. |
 | Nora LIVE | Un tour, fixture isolée, conclusion insuffisante, contrat inchangé, sas Q1 fermé sans décision. Pas de Q2. |
+
+## 12. Addendum — C2, 30 novembre 2026
+
+Addendum append-only. Les 99 lignes du registre conservent leur statut publié, sauf `D07` et `T-03`, mis à jour dans ce cycle. Aucune exigence n'est retirée. Les réserves du lot 1 restent ouvertes.
+
+| Exigence | Statut | Propriétaire | Preuve | Réserve | Sortie |
+|---|---|---|---|---|---|
+| C2-01 | OBSERVÉ | `@cursor/sdk` 1.4.2 | types `Agent.send`, `idempotencyKey`, `Agent.resume` | Aucun plafond d'octets documenté. Aucun appel LIVE. | C5 |
+| C2-02 | TENU EN SCRIPTED | `projectIntegralContract` | test unitaire de projection | Le schéma n'est pas une sortie native du SDK. | C4 pour la collecte |
+| C2-03 | TENU COMME EXIGENCE | `restitution-format.ts` | exemples dans la projection | Parseur non construit. | C4 |
+| C2-04 | TENU | enveloppe de `projectCursorTransmission` | payload capturé | Identifiants SDK LIVE absents. Les identifiants scripted sont qualifiés. | C5 |
+| C2-05 | TENU | `transmissionFingerprint` | déterminisme, Unicode, saut de ligne | — | — |
+| C2-06 | TENU | `readScriptedTransmission` | PostgreSQL, mutation et audit | Réception LIVE non prouvée. | C5 |
+| C2-07 | TENU | relecture après claim | révocation après claim, aucun appel | — | — |
+| C2-08 | TENU | `buildCursorGitMandateFromScope` | mandat sans branche | Permission d'écriture Cursor non prouvée. | C5 |
+| C2-09 | CONSERVÉ | `workspace-resolver` | refus des chemins client | Le texte n'est pas un confinement. | C5 |
+| C2-10 | TENU | `dispatchCursorRun` | quatre combinaisons de mode | LIVE interdit. | C5 |
+| C2-11 | TENU | route authorize | le navigateur ne rappelle plus dispatch | Perte du processus serveur avant envoi reste AUTHORIZED. | C3 observe |
+| C2-12 | TENU | claim, lease, replay | second dispatch idempotent, ACK perdu déjà couvert | Pas de réconciliation avancée. | C3 |
+| C2-13 | CONSERVÉ | sas Oui/Non | refus et fermeture existants | — | — |
+| C2-14 | TENU | `contractLaunchBlocked` et contrôle serveur | obligations ou dépôt absents | — | — |
+| C2-15 | TENU | `authorizationOutcome` | états distincts, plus de `simulated: true` | Comparaison graphique reportée. | RECETTE |
+| C2-16 | HORS CYCLE | interfaces existantes conservées | non requalifiées | C3, C4, C5 non autorisés. | GO distinct |
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 145fc7c6..9bd89334 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -11,6 +11,7 @@ import { ContractViewer, type ContractViewerModel } from "@/components/figma/Con
 import { D6ConfirmLaunch } from "@/components/figma/D6ConfirmLaunch";
 import {
   authorizationOutcome,
+  contractLaunchBlocked,
   pilotRealizationMessage,
 } from "@/components/figma/realization-presentation";
 import {
@@ -1137,6 +1138,7 @@ export default function ProjectPage() {

   async function prepareTravailD6() {
     if (!contractViewer || contractViewer.status !== "READY" || contractViewer.historical) return;
+    if (contractLaunchBlocked(contractViewer)) return;
     setTravailD6Busy(true);
     setStatus("");
     try {
@@ -1190,6 +1192,7 @@ export default function ProjectPage() {
         error?: string;
         message?: string;
         decisionId?: string;
+        status?: string;
         dispatch?: { status?: string; message?: string; error?: string };
       };
       if (!auth.ok) {
@@ -1199,8 +1202,9 @@ export default function ProjectPage() {
       }
       setStatus(
         authorizationOutcome({
-          simulated: true,
-          completed: aj.dispatch?.status === "COMPLETED",
+          dispatchStatus: aj.dispatch?.status ?? null,
+          attemptStatus: aj.status,
+          mode: "SCRIPTED",
         }),
       );
       setTravailD6AttemptId(null);
@@ -3808,7 +3812,9 @@ export default function ProjectPage() {
                   selectSurface("execution");
                 }}
                 onRequestExecute={
-                  contractViewer.status === "READY" && !contractViewer.historical
+                  contractViewer.status === "READY" &&
+                  !contractViewer.historical &&
+                  !contractLaunchBlocked(contractViewer)
                     ? () => void prepareTravailD6()
                     : undefined
                 }
diff --git a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
index 2fc02315..3758a953 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
@@ -8,6 +8,7 @@

 import { useState } from "react";
 import { SafeMarkdown } from "@/components/SafeMarkdown";
+import { restitutionFormatMarkdown } from "@/domains/execution/restitution-format";
 import {
   blockedReasonLabel,
   contractStatusLabel,
@@ -315,6 +316,9 @@ export function ContractViewer(props: {
                         empty="Les productions Git ne sont pas au contrat."
                         testId="contract-restitution"
                       />
+                      {c.acceptance?.commonObligations ? (
+                        <p data-testid="contract-restitution-format">{restitutionFormatMarkdown()}</p>
+                      ) : null}
                       <p data-testid="contract-git">{gitScopeLabel(c.gitScope)}</p>
                       <p data-testid="contract-git-ops">
                         {c.gitScope?.publicationOps?.length
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 20a0d485..15d85822 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -14,6 +14,7 @@ import {
   attemptStatusLabel,
   attemptTone,
   authorizationOutcome,
+  contractLaunchBlocked,
   contractStatusLabel,
   currentVersionsByKey,
   interventionStatusLabel,
@@ -159,9 +160,6 @@ export function CursorRealizationSurface(props: {
     handoffId: string;
     expectedUpdatedAt: string | null;
   } | null>(null);
-  /** One-shot resume of AUTHORIZED orphans — avoid dispatch hammer loops. */
-  const resumedAuthorizedRef = useRef<Set<string>>(new Set());
-
   const reload = useCallback(async () => {
     const [cRes, aRes, iRes] = await Promise.all([
       fetch(`/api/projects/${props.projectId}/realization/contracts`),
@@ -240,37 +238,6 @@ export function CursorRealizationSurface(props: {
     }
   }, [mode, attempts]);

-  /** C24 — resume AUTHORIZED Cursor attempts left after D6 Oui without dispatch (nav/crash). */
-  useEffect(() => {
-    const orphaned = attempts.filter(
-      (a) =>
-        a.status === "AUTHORIZED" &&
-        Boolean(a.decisionId) &&
-        !resumedAuthorizedRef.current.has(a.attemptId),
-    );
-    if (orphaned.length === 0) return;
-    let cancelled = false;
-    const resume = async () => {
-      for (const a of orphaned.slice(0, 2)) {
-        if (cancelled) return;
-        resumedAuthorizedRef.current.add(a.attemptId);
-        try {
-          await fetch(
-            `/api/projects/${props.projectId}/realization/attempts/${a.attemptId}/dispatch`,
-            { method: "POST" },
-          );
-        } catch {
-          /* one-shot; Pilote can re-open surface */
-        }
-      }
-      if (!cancelled) await reload();
-    };
-    void resume();
-    return () => {
-      cancelled = true;
-    };
-  }, [attempts, props.projectId, reload]);
-
   /** E05 — poll DISPATCHED attempts beyond ACK; reconcile is observational, not a second dispatch. */
   useEffect(() => {
     const dispatched = attempts.filter(
@@ -411,36 +378,14 @@ export function CursorRealizationSurface(props: {
         await reload();
         return;
       }
-      if (!aj.dispatch && aj.status === "AUTHORIZED") {
-        const disp = await fetch(
-          `/api/projects/${props.projectId}/realization/attempts/${pendingAttemptId}/dispatch`,
-          { method: "POST", keepalive: true },
-        );
-        const dj = (await disp.json().catch(() => ({}))) as {
-          error?: string;
-          message?: string;
-          status?: string;
-        };
-        if (!disp.ok) {
-          showPilot(dj.message ?? dj.error);
-        } else {
-          setStatusExact("");
-          setStatus(
-            authorizationOutcome({
-              simulated: true,
-              completed: dj.status === "COMPLETED",
-            }),
-          );
-        }
-      } else {
-        setStatusExact("");
-        setStatus(
-          authorizationOutcome({
-            simulated: true,
-            completed: (aj.dispatch?.status ?? aj.status) === "COMPLETED",
-          }),
-        );
-      }
+      setStatusExact("");
+      setStatus(
+        authorizationOutcome({
+          dispatchStatus: aj.dispatch?.status ?? null,
+          attemptStatus: aj.status ?? null,
+          mode: "SCRIPTED",
+        }),
+      );
       setConfirmOpen(false);
       await reload();
     } finally {
@@ -723,10 +668,12 @@ export function CursorRealizationSurface(props: {
         historical: selectedIsHistorical,
       }
     : null;
+  const launchBlock = selectedContract ? contractLaunchBlocked(selectedContract.body) : null;
   const selectedExecutable =
     !!selectedContract &&
     selectedContract.status === "READY" &&
     !selectedIsHistorical &&
+    !launchBlock &&
     !attempts.some(
       (attempt) =>
         attempt.plan.contractId === selectedContract.id &&
@@ -862,7 +809,7 @@ export function CursorRealizationSurface(props: {
                         .filter((attempt) => attempt.plan.contractId === selectedContract.id)
                         .map((attempt) => (
                           <li key={attempt.attemptId}>
-                            {attempt.plan.effectProviderMode === "SCRIPTED" ? "Simulation" : "Réalisation"}
+                            {attempt.plan.effectProviderMode === "SCRIPTED" ? "Qualification" : "Réalisation"}
                             {" · "}
                             {attemptStatusLabel(attempt.status)}
                           </li>
@@ -887,6 +834,9 @@ export function CursorRealizationSurface(props: {
                       Vérifier si le contrat est prêt
                     </button>
                   ) : null}
+                  {launchBlock && selectedContract?.status === "READY" && !selectedIsHistorical ? (
+                    <p data-testid="execution-not-applicable">{launchBlock}</p>
+                  ) : null}
                   {selectedExecutable ? (
                     <button
                       type="button"
@@ -1140,7 +1090,7 @@ export function CursorRealizationSurface(props: {
                                                 <span className={`fig-tree-bullet ${tone(attempt.status)}`} aria-hidden="true">•</span>
                                                 <span className="fig-tree-title">
                                                   {attempt.plan.effectProviderMode === "SCRIPTED"
-                                                    ? "Simulation"
+                                                    ? "Qualification"
                                                     : "Réalisation"}
                                                 </span>
                                                 <span className={`fig-tree-status ${tone(attempt.status)}`}>
@@ -1290,7 +1240,7 @@ export function CursorRealizationSurface(props: {
                         .filter((attempt) => attempt.plan.contractId === selectedContract.id)
                         .map((attempt) => (
                           <li key={attempt.attemptId}>
-                            {attempt.plan.effectProviderMode === "SCRIPTED" ? "Simulation" : "Réalisation"}
+                            {attempt.plan.effectProviderMode === "SCRIPTED" ? "Qualification" : "Réalisation"}
                             {" · "}
                             {attemptStatusLabel(attempt.status)}
                           </li>
@@ -1432,7 +1382,7 @@ export function CursorRealizationSurface(props: {
                   <section className="fig-exec-situation" data-testid="execution-tentatives">
                     <p className="fig-cv-kicker">TENTATIVES TECHNIQUES</p>
                     <p className="fig-cv-meta">
-                      {focusAttempt.plan.effectProviderMode === "SCRIPTED" ? "Simulation" : "Réalisation"}
+                      {focusAttempt.plan.effectProviderMode === "SCRIPTED" ? "Qualification" : "Réalisation"}
                       {" · "}
                       {attemptStatusLabel(focusAttempt.status)}
                     </p>
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
index 8177d38e..f931963c 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
@@ -183,22 +183,59 @@ export function terminalLabel(status: string | null | undefined): string {
   return "État à confirmer";
 }

+export function contractLaunchBlocked(body: {
+  acceptance?: {
+    commonObligations?: {
+      sdkReport?: string;
+      reviewHandoff?: string;
+      gitProductions?: string;
+    } | null;
+  } | null;
+  gitScope?: {
+    repositoryFullName?: string | null;
+    determinantUnknown?: boolean;
+    contradictory?: boolean;
+    authorityGap?: string | null;
+  } | null;
+} | null | undefined): string | null {
+  const obligations = body?.acceptance?.commonObligations;
+  if (!obligations?.sdkReport || !obligations.reviewHandoff || !obligations.gitProductions) {
+    return "Les obligations de restitution de cette version ne sont pas applicables.";
+  }
+  const git = body?.gitScope;
+  if (!git?.repositoryFullName || git.determinantUnknown || git.contradictory || git.authorityGap) {
+    return "Le mandat Git de cette version n'est plus applicable.";
+  }
+  return null;
+}
+
 export function authorizationOutcome(input: {
   refused?: boolean;
-  simulated?: boolean;
-  completed?: boolean;
+  dispatchStatus?: string | null;
+  attemptStatus?: string | null;
+  mode?: string | null;
 }): string {
   if (input.refused) {
     return "Vous avez refusé cette réalisation. Aucune action n'a été lancée.";
   }
-  if (input.simulated && input.completed) {
-    return "La simulation de cette réalisation est terminée. Ce n'est pas une réalisation réelle.";
+  const status = input.dispatchStatus ?? input.attemptStatus ?? "";
+  if (status === "FAILED") {
+    return "Votre autorisation est enregistrée. La transmission n'a pas abouti. Aucune prise en charge n'est établie.";
+  }
+  if (status === "AMBIGUOUS") {
+    return "Votre autorisation est enregistrée. L'état de la transmission est incertain. Aucun nouvel envoi n'est lancé.";
+  }
+  if (status === "COMPLETED" && input.mode === "SCRIPTED") {
+    return "La transmission a été remise au mode de qualification. La prise en charge Cursor réelle n'est pas observée.";
+  }
+  if (status === "COMPLETED") {
+    return "La transmission est terminée. Sa conformité n'est pas établie par ce seul achèvement.";
   }
-  if (input.completed) {
-    return "La réalisation est terminée. Sa conformité n'est pas établie par ce seul achèvement.";
+  if (status === "DISPATCHED") {
+    return "La transmission a été demandée. La prise en charge n'est pas encore observée.";
   }
-  if (input.simulated) {
-    return "L'autorisation est enregistrée. La réalisation lancée est une simulation.";
+  if (status === "AUTHORIZED") {
+    return "Votre autorisation est enregistrée. La transmission n'est pas encore établie.";
   }
   return "Votre autorisation est enregistrée.";
 }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index c2e3aa50..abf988c2 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -13,7 +13,8 @@ import {
 } from "./cursor-sdk-adapter";
 import { isClaimActive, readClaim } from "./claim-lease";
 import { continuityTestHooks } from "./realization-continuity";
-import { instructionFingerprint } from "./technical-contract-fingerprint";
+import { instructionFingerprint, transmissionFingerprint } from "./technical-contract-fingerprint";
+import { projectCursorTransmission, projectIntegralContract, technicalContractFromRow } from "./technical-contract";
 import { resolveCursorWorkspace } from "./workspace-resolver";
 import type { CursorExecutionPlan, CursorLiveProjection } from "./types";

@@ -857,7 +858,7 @@ export async function dispatchCursorExecution(input: {
   if (cursorLiveDispatchBlocked(plan.effectProviderMode, resolvedMode)) {
     throw new StudioError(
       "INVALID_REQUEST",
-      "Dispatch Cursor LIVE refusé jusqu'à la transmission intégrale du contrat.",
+      "Mode divergent ou LIVE — aucun envoi fournisseur.",
       { exposeMessage: true },
     );
   }
@@ -998,6 +999,8 @@ export async function dispatchCursorExecution(input: {
   if (continuityTestHooks.afterClaimBeforeRecheck) {
     await continuityTestHooks.afterClaimBeforeRecheck();
   }
+  let transmissionText = "";
+  let transmissionFp = "";
   try {
     const freshContract = (
       await db.select().from(technicalContracts).where(eq(technicalContracts.id, plan.contractId)).limit(1)
@@ -1038,6 +1041,59 @@ export async function dispatchCursorExecution(input: {
         { exposeMessage: true },
       );
     }
+    if (freshContract.fingerprint !== plan.contractFingerprint || freshContract.status !== "READY") {
+      throw new StudioError(
+        "REQUIRES_REQUALIFICATION",
+        "Le contrat applicable a changé après le claim — aucun envoi",
+        { exposeMessage: true },
+      );
+    }
+    const freshBody = technicalContractFromRow(freshContract).body;
+    const postClaimGaps = [
+      ...restitutionBlockedReasons(freshBody),
+      await restitutionAuthorityGap({
+        pilotId: input.pilotId,
+        projectId: input.projectId,
+        body: freshBody,
+      }),
+    ].filter(Boolean);
+    if (postClaimGaps.length > 0) {
+      throw new StudioError(
+        "REQUIRES_REQUALIFICATION",
+        `Autorité de restitution révoquée après le claim : ${postClaimGaps.join(", ")}. Aucun appel fournisseur.`,
+        { exposeMessage: true },
+      );
+    }
+    const resolvedAfterClaim = resolveCursorAdapterMode();
+    if (cursorLiveDispatchBlocked(plan.effectProviderMode, resolvedAfterClaim)) {
+      throw new StudioError(
+        "INVALID_REQUEST",
+        "Mode divergent ou LIVE après le claim — aucun envoi",
+        { exposeMessage: true },
+      );
+    }
+    const markdown = projectIntegralContract({
+      contractId: freshContract.id,
+      contractKey: freshContract.contractKey,
+      version: freshContract.version,
+      fingerprint: freshContract.fingerprint,
+      status: freshContract.status,
+      interventionId: freshContract.interventionId,
+      correctsContractId: freshContract.correctsContractId,
+      originAttemptId: freshContract.originAttemptId,
+      body: freshBody,
+    });
+    transmissionText = projectCursorTransmission({
+      contractMarkdown: markdown,
+      attemptId: row.id,
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      mode: plan.effectProviderMode,
+      workspaceCwd: plan.workspaceCwd,
+      decisionId: freshAttempt?.decisionId ?? row.decisionId,
+      qualificationRef: plan.qualificationRef ?? null,
+    });
+    transmissionFp = transmissionFingerprint(transmissionText);
   } catch (mandateErr) {
     const failLive: CursorLiveProjection = {
       terminalStatus: "error",
@@ -1067,6 +1123,7 @@ export async function dispatchCursorExecution(input: {
     dispatched = await dispatchCursorRun({
       attemptId: row.id,
       instructionText: contract.instructionText,
+      transmissionText,
       instructionFingerprint: plan.instructionFingerprint,
       workspaceCwd: plan.workspaceCwd,
       idempotencyKey: row.id,
@@ -1078,12 +1135,14 @@ export async function dispatchCursorExecution(input: {
        */
       waitForTerminal:
         liveWait || (plan.effectProviderMode === "SCRIPTED" && !scriptedPhased),
-    });
+    }, plan.effectProviderMode === "LIVE" ? "LIVE" : "SCRIPTED");
   } catch (e) {
     const failLive: CursorLiveProjection = {
       ...live,
       sendRequestedAt,
       terminalStatus: "unknown",
+      transmissionText,
+      transmissionFingerprint: transmissionFp,
       limits: ["DISPATCH_SEND_FAILED", String((e as Error)?.message ?? "error").slice(0, 120)],
     };
     await persistCursorOwnedResult({
@@ -1106,6 +1165,8 @@ export async function dispatchCursorExecution(input: {
     terminalStatus: dispatched.terminalStatus,
     reportStatus: "EXPECTED",
     reportMarkdown: dispatched.resultText ?? null,
+    transmissionText,
+    transmissionFingerprint: transmissionFp,
     limits: dispatched.limits,
   };

diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-git-option-a.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-git-option-a.ts
index daa1897e..6f25e6d5 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-git-option-a.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-git-option-a.ts
@@ -13,8 +13,8 @@ import { join } from "node:path";

 export type CursorGitMandate = {
   repositoryFullName: string;
-  baseRef: string;
-  workBranch: string;
+  baseRef: string | null;
+  workBranch: string | null;
   baseSha: string | null;
   allowedOps: Array<"commit" | "push" | "create_branch">;
   /** PR/merge require distinct mandate — never implied by develop/push. */
@@ -121,10 +121,11 @@ export function buildCursorGitMandateFromScope(
   const repositoryFullName = (gitScope?.repositoryFullName ?? "").trim();
   const baseRef = (gitScope?.baseRef ?? "").trim();
   const workBranch = (gitScope?.workBranch ?? "").trim();
-  const restitution = Boolean(gitScope?.restitutionFolderRule?.trim());
+  const restitution = Boolean(gitScope?.publicationOps?.length || gitScope?.restitutionFolderRule?.trim());
   if (!gitScope || (!gitScope.required && !restitution)) return null;
-  if (!repositoryFullName || !baseRef || !workBranch) return null;
+  if (!repositoryFullName) return null;
   if (workBranch === "main" || workBranch === "master") return null;
+  if (baseRef && workBranch && workBranch === baseRef) return null;
   const declared = (gitScope.publicationOps ?? []).filter(
     (op): op is "create_branch" | "commit" | "push" =>
       op === "create_branch" || op === "commit" || op === "push",
@@ -133,8 +134,8 @@ export function buildCursorGitMandateFromScope(
     declared.length > 0 ? declared : ["commit", "push", "create_branch"];
   return {
     repositoryFullName,
-    baseRef,
-    workBranch,
+    workBranch: workBranch || null,
+    baseRef: baseRef || null,
     baseSha: gitScope.baseSha?.trim() || null,
     allowedOps,
     allowPullRequest: gitScope.publicationOps ? false : Boolean(opts?.allowPullRequest),
@@ -284,6 +285,18 @@ export function preflightCursorGitOptionA(input: {
   if (m.allowMerge || m.allowPullRequest) {
     limits.push("PR_OR_MERGE_REQUIRES_DISTINCT_MANDATE_FLAG");
   }
+  if (!m.baseRef || !m.workBranch) {
+    return {
+      ok: true,
+      mandate: m,
+      workspacePath: input.workspacePath,
+      remoteUrl: null,
+      observedBaseSha: null,
+      observedLocalHead: null,
+      observedBranch: null,
+      limits: [...limits, "NO_IMPOSED_BRANCH"],
+    };
+  }

   // CP-01: self-confirming call pattern (contract SHA as observed, workspaceExists:true forced)
   // without independent observations → refuse.
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
index eab6a80f..b62a6227 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
@@ -19,8 +19,10 @@ export type CursorAdapterMode = "SCRIPTED" | "LIVE";

 export type CursorDispatchInput = {
   attemptId: string;
-  /** Exact authorized instruction bytes. */
+  /** Exact authorized instruction bytes. Kept for correlation. The sent payload is transmissionText. */
   instructionText: string;
+  /** Exact contract bytes handed to the provider boundary. */
+  transmissionText?: string;
   instructionFingerprint: string;
   workspaceCwd: string;
   /** SDK idempotency — must equal attemptId to prevent blind retry. */
@@ -227,8 +229,15 @@ const scriptedRuns = new Map<
   }
 >();

+const scriptedTransmissions = new Map<string, string>();
+
+export function readScriptedTransmission(attemptId: string): string | null {
+  return scriptedTransmissions.get(attemptId) ?? null;
+}
+
 export function __resetScriptedCursorRunsForTests(): void {
   scriptedRuns.clear();
+  scriptedTransmissions.clear();
 }

 /** When true, SCRIPTED returns DISPATCHED/RUNNING first; reconcile advances to finished. */
@@ -308,7 +317,15 @@ export async function dispatchCursorRun(
   mode = resolveCursorAdapterMode(),
 ): Promise<CursorDispatchResult> {
   const sendRequestedAt = new Date().toISOString();
+  const resolved = resolveCursorAdapterMode();
+  if (mode !== "SCRIPTED" || resolved !== "SCRIPTED") {
+    throw new Error(
+      "CURSOR_LIVE_DISPATCH_FORBIDDEN — effet LIVE non autorisé, aucun appel fournisseur",
+    );
+  }
+  const payload = input.transmissionText ?? input.instructionText;
   if (mode === "SCRIPTED") {
+    scriptedTransmissions.set(input.attemptId, payload);
     const existing = scriptedRuns.get(input.idempotencyKey);
     if (existing) {
       return {
@@ -375,9 +392,9 @@ export async function dispatchCursorRun(
     };
   }

-  // C1 — integral transmission does not exist yet. No LIVE provider call.
+  // Integral transmission is built. LIVE effect remains unauthorized.
   throw new Error(
-    "CURSOR_LIVE_DISPATCH_FORBIDDEN — transmission intégrale absente, aucun appel fournisseur",
+    "CURSOR_LIVE_DISPATCH_FORBIDDEN — effet LIVE non autorisé, aucun appel fournisseur",
   );

   // LIVE path — dynamic import so unit tests without entitlement still load.
@@ -401,7 +418,7 @@ export async function dispatchCursorRun(
   let ackReceivedAt: string | null = null;
   let runObservedAt: string | null = null;
   let lastActivitySummary: string | null = null;
-  const run = await agent.send(input.instructionText, {
+  const run = await agent.send(payload, {
     idempotencyKey: input.idempotencyKey,
     onDelta: () => {
       if (!runObservedAt) runObservedAt = new Date().toISOString();
diff --git a/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
new file mode 100644
index 00000000..f4d62440
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
@@ -0,0 +1,86 @@
+/**
+ * Technical shape requested with the v1 restitution obligations.
+ * The SDK is not shown to guarantee a native JSON response.
+ * Parsing and collection belong to a later cycle.
+ */
+
+export const RESTITUTION_SDK_REPORT_SHAPE = {
+  format: "sfia.cursor.sdk-report",
+  version: "v1",
+  required: [
+    "projectId",
+    "interventionId",
+    "contractId",
+    "contractVersion",
+    "contractFingerprint",
+    "attemptId",
+    "summary",
+    "done",
+    "notDone",
+    "declaredVerdict",
+    "expectedResult",
+    "testsRun",
+    "testsFailed",
+    "testsNotRun",
+    "blockers",
+    "reserves",
+    "limits",
+    "repository",
+    "branchUsed",
+    "workSha",
+    "handoffCommitSha",
+    "handoffPath",
+    "manifestPath",
+    "absences",
+  ],
+  optional: ["sdkRunId", "baseRef", "baseSha"],
+} as const;
+
+export const RESTITUTION_MANIFEST_SHAPE = {
+  format: "sfia.cursor.collection-manifest",
+  version: "v1",
+  entry: [
+    "kind",
+    "role",
+    "attemptId",
+    "repository",
+    "branch",
+    "commit",
+    "path",
+    "nativeRef",
+    "availability",
+    "contentFingerprint",
+    "absenceReason",
+  ],
+} as const;
+
+export const RESTITUTION_HANDOFF_HEADINGS = [
+  "Identification",
+  "Objectif et périmètre autorisé",
+  "Sources consultées",
+  "Travaux réalisés",
+  "Travaux non réalisés",
+  "Inventaire des fichiers",
+  "Contenus ou références immuables",
+  "Diffs et sections modifiées",
+  "Commandes et vérifications",
+  "Tests",
+  "Preuves",
+  "Productions externes",
+  "Écarts",
+  "Blocages, réserves et risques",
+  "Dette et condition de sortie",
+  "Informations Git",
+  "Verdict déclaré et limites",
+  "Référence du manifeste",
+] as const;
+
+export function restitutionFormatMarkdown(): string {
+  return [
+    "Format technique v1 demandé à Cursor. Le SDK ne garantit pas une sortie JSON native. Conserver le retour original.",
+    `Rapport SDK : ${JSON.stringify(RESTITUTION_SDK_REPORT_SHAPE)}`,
+    `Manifeste : ${JSON.stringify(RESTITUTION_MANIFEST_SHAPE)}`,
+    `Review Handoff : ${RESTITUTION_HANDOFF_HEADINGS.join(" ; ")}.`,
+    "workSha et handoffCommitSha restent distincts. Le manifeste ne cite pas le SHA du commit qui le contient.",
+  ].join("\n");
+}
diff --git a/projects/sfia-studio-next/web/src/domains/execution/technical-contract-fingerprint.ts b/projects/sfia-studio-next/web/src/domains/execution/technical-contract-fingerprint.ts
index 2e7cfaa3..19e6413e 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/technical-contract-fingerprint.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/technical-contract-fingerprint.ts
@@ -9,6 +9,11 @@ export function instructionFingerprint(instructionText: string): string {
   return createHash("sha256").update(instructionText, "utf8").digest("hex");
 }

+/** Hash of the exact UTF-8 payload handed to the adapter. */
+export function transmissionFingerprint(payload: string): string {
+  return createHash("sha256").update(Buffer.from(payload, "utf8")).digest("hex");
+}
+
 /** Fingerprint of the exact inspectable/authorized/transmitted contract bytes. */
 export function technicalContractFingerprint(body: TechnicalContractBody): string {
   return createHash("sha256")
diff --git a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
index e9248a6f..ccd37e89 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
@@ -9,6 +9,7 @@ import {
 } from "./technical-contract-fingerprint";
 import { persistRealizationContractVersion } from "./realization-continuity";
 import { restitutionBlockedReasons } from "./restitution-obligations";
+import { restitutionFormatMarkdown } from "./restitution-format";

 export {
   instructionFingerprint,
@@ -74,6 +75,7 @@ export function projectIntegralContract(input: {
         `Dépôt autorisé : ${git.repositoryFullName ?? "non établi"}`,
         `Opérations autorisables : ${(git.publicationOps ?? []).join(", ") || "non établies"}`,
         `Modification du dépôt métier : ${git.businessMutation ? "oui" : "non"}`,
+        `Restriction de référence : ${git.baseRef ?? "aucune"}`,
         `Restriction de branche : ${git.workBranch ?? "aucune — Cursor la choisit"}`,
         `Restriction de SHA : ${git.baseSha ?? "aucune"}`,
         `Restriction de chemin : ${git.restitutionFolderRule ?? "aucune — Cursor l'organise"}`,
@@ -126,6 +128,7 @@ export function projectIntegralContract(input: {
           `- ${input.body.acceptance.commonObligations.sdkReport}`,
           `- ${input.body.acceptance.commonObligations.reviewHandoff}`,
           `- ${input.body.acceptance.commonObligations.gitProductions}`,
+          restitutionFormatMarkdown(),
         ]
       : ["- Aucune obligation commune n'est enregistrée sur cette version."]),
     "",
@@ -158,6 +161,34 @@ export function projectIntegralContract(input: {
   return lines.join("\n");
 }

+/** Exact bytes handed to the adapter. The fingerprint is stored beside them, not inside them. */
+export function projectCursorTransmission(input: {
+  contractMarkdown: string;
+  attemptId: string;
+  pilotId: string;
+  projectId: string;
+  mode: string;
+  workspaceCwd: string;
+  decisionId: string | null;
+  qualificationRef: string | null;
+}): string {
+  return [
+    input.contractMarkdown,
+    "",
+    "## Lancement",
+    "",
+    `- Tentative : ${input.attemptId}`,
+    `- Pilote : ${input.pilotId}`,
+    `- Projet : ${input.projectId}`,
+    `- Mode : ${input.mode}`,
+    `- Workspace : ${input.workspaceCwd}`,
+    `- Décision : ${input.decisionId ?? "non enregistrée"}`,
+    `- Qualification : ${input.qualificationRef ?? "non citée"}`,
+    "",
+    "Ces métadonnées identifient la tentative. Elles ne modifient pas la mission.",
+  ].join("\n");
+}
+
 export function evaluateContractReadiness(input: {
   body: TechnicalContractBody;
   unknownRestrictions?: string[];
@@ -343,7 +374,7 @@ export async function getTechnicalContract(input: {
       .limit(1)
   )[0];
   if (!row) throw new StudioError("NOT_FOUND", "Contrat technique introuvable");
-  return rowToContract(row);
+  return technicalContractFromRow(row);
 }

 export async function listTechnicalContracts(input: {
@@ -365,10 +396,10 @@ export async function listTechnicalContracts(input: {
       ),
     )
     .orderBy(desc(technicalContracts.createdAt));
-  return rows.map(rowToContract);
+  return rows.map(technicalContractFromRow);
 }

-function rowToContract(row: typeof technicalContracts.$inferSelect) {
+export function technicalContractFromRow(row: typeof technicalContracts.$inferSelect) {
   const body: TechnicalContractBody = {
     title: row.title,
     engagements: JSON.parse(row.engagementsJson) as TechnicalContractBody["engagements"],
diff --git a/projects/sfia-studio-next/web/src/domains/execution/types.ts b/projects/sfia-studio-next/web/src/domains/execution/types.ts
index f12d9358..7f04fe8f 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/types.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/types.ts
@@ -141,6 +141,9 @@ export type CursorLiveProjection = {
   restitutionCompletedAt?: string | null;
   /** Runtime-collected report text when present on the attempt. */
   reportMarkdown?: string | null;
+  /** Exact payload handed to the adapter, and its UTF-8 fingerprint. */
+  transmissionText?: string | null;
+  transmissionFingerprint?: string | null;
   limits?: string[];
   claim?: unknown;
 };
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c1-restitution-destination.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c1-restitution-destination.pg.test.ts
index 4286d3f7..0d922d4b 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c1-restitution-destination.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c1-restitution-destination.pg.test.ts
@@ -16,6 +16,9 @@ import {
   dispatchCursorExecution,
   prepareCursorExecution,
 } from "@/domains/execution/cursor-attempt-service";
+import { readScriptedTransmission } from "@/domains/execution/cursor-sdk-adapter";
+import { continuityTestHooks } from "@/domains/execution/realization-continuity";
+import { transmissionFingerprint } from "@/domains/execution/technical-contract-fingerprint";
 import { getTechnicalContract } from "@/domains/execution/technical-contract";
 import { resolveGitHubProvider } from "@/domains/integrations/github-provider";
 import {
@@ -303,4 +306,116 @@ describe("C1 nominal restitution destination", () => {
       }),
     ).rejects.toThrow(/GIT_NOT_AUTHORIZED/);
   });
+
+  it("hands the integral contract to the scripted adapter for a mutation and an audit", async () => {
+    for (const git of [
+      { gitNeed: "required" as const, gitEffect: "mutate" as const, mission: "Modifier et restituer", proof: "diff du module" },
+      { gitNeed: "required" as const, gitEffect: "read" as const, mission: "Auditer et restituer", proof: "note de lecture" },
+    ]) {
+      const attached = await attachedProject();
+      const { seeded, contract } = await produce(attached, git);
+      await qualifyTechnicalContractReadyServerSide({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        contractId: contract.id,
+        preparationId: seeded.preparationId,
+      });
+      const ready = await getTechnicalContract({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        contractId: contract.id,
+      });
+      const prepared = await prepareCursorExecution({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        contractId: contract.id,
+        correlationKey: newId("corr"),
+        workspaceKey: "default",
+      });
+      await authorizeCursorExecution({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        attemptId: prepared.attemptId,
+        statement: "Oui, cette version",
+        inspectedFingerprint: ready.fingerprint,
+        confirmed: true,
+        inspectedQualificationRef: prepared.plan.qualificationRef ?? null,
+      });
+      const dispatched = await dispatchCursorExecution({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        attemptId: prepared.attemptId,
+      });
+      const payload = readScriptedTransmission(prepared.attemptId);
+      expect(payload).toBeTruthy();
+      expect(payload).toContain(ready.fingerprint);
+      expect(payload).toContain(ready.body.acceptance.commonObligations?.sdkReport);
+      expect(payload).toContain(attached.repo.fullName);
+      expect(payload).toContain("sfia.cursor.sdk-report");
+      expect(payload).toContain(`Tentative : ${prepared.attemptId}`);
+      expect(payload).toContain("Mode : SCRIPTED");
+      expect(dispatched.live.transmissionFingerprint).toBe(transmissionFingerprint(payload!));
+      expect(dispatched.live.transmissionFingerprint).not.toBe(ready.fingerprint);
+      expect(dispatched.live.transmissionText).toBe(payload);
+      const replay = await dispatchCursorExecution({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        attemptId: prepared.attemptId,
+      });
+      expect(replay.idempotent).toBe(true);
+      expect(readScriptedTransmission(prepared.attemptId)).toBe(payload);
+    }
+  });
+
+  it("does not call the adapter when the repository is revoked after the claim", async () => {
+    const attached = await attachedProject();
+    const { seeded, contract } = await produce(attached, {
+      gitNeed: "required",
+      gitEffect: "read",
+      mission: "Auditer puis révoquer après claim",
+      proof: "note de lecture",
+    });
+    await qualifyTechnicalContractReadyServerSide({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: contract.id,
+      preparationId: seeded.preparationId,
+    });
+    const ready = await getTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: contract.id,
+    });
+    const prepared = await prepareCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: contract.id,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+    });
+    await authorizeCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: prepared.attemptId,
+      statement: "Oui, cette version",
+      inspectedFingerprint: ready.fingerprint,
+      confirmed: true,
+      inspectedQualificationRef: prepared.plan.qualificationRef ?? null,
+    });
+    continuityTestHooks.afterClaimBeforeRecheck = async () => {
+      await disconnectIntegration(seeded.pilotId);
+    };
+    try {
+      await expect(
+        dispatchCursorExecution({
+          pilotId: seeded.pilotId,
+          projectId: seeded.projectId,
+          attemptId: prepared.attemptId,
+        }),
+      ).rejects.toThrow(/GIT_NOT_AUTHORIZED/);
+      expect(readScriptedTransmission(prepared.attemptId)).toBeNull();
+    } finally {
+      continuityTestHooks.afterClaimBeforeRecheck = null;
+    }
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-c12-ack-drop-fault.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-c12-ack-drop-fault.test.ts
index fdcd0156..deee0062 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-c12-ack-drop-fault.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-c12-ack-drop-fault.test.ts
@@ -12,6 +12,7 @@ describe("ML5 C12 T-04 DROP_ACK fault injection (SCRIPTED)", () => {
   });

   it("throws DROP_ACK after scripted send intent materialized in memory", async () => {
+    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
     process.env.SFIA_CURSOR_FAULT_AFTER_SEND = "DROP_ACK";
     await expect(
       dispatchCursorRun(
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-c9-d6-refuse-phased.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-c9-d6-refuse-phased.test.ts
index 937ab0e5..0511df39 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-c9-d6-refuse-phased.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-c9-d6-refuse-phased.test.ts
@@ -21,6 +21,7 @@ describe("ML5 C9 SCRIPTED phased + D6 refuse helpers", () => {
   });

   it("SCRIPTED phased returns RUNNING observation without terminal", async () => {
+    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
     process.env.SFIA_CURSOR_SCRIPTED_PHASED = "1";
     const d = await dispatchCursorRun(
       {
@@ -42,6 +43,7 @@ describe("ML5 C9 SCRIPTED phased + D6 refuse helpers", () => {
   });

   it("SCRIPTED non-phased still finishes immediately", async () => {
+    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
     const d = await dispatchCursorRun(
       {
         attemptId: "efx_test_immediate",
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-cursor-attempt-invariants.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-cursor-attempt-invariants.test.ts
index 84647af8..14a21f0b 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-cursor-attempt-invariants.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-cursor-attempt-invariants.test.ts
@@ -18,6 +18,8 @@ describe("ML5 E — Cursor SDK adapter invariants (SCRIPTED)", () => {
   });

   it("idempotent replay does not create a second scripted run identity", async () => {
+    const previous = process.env.SFIA_CURSOR_EFFECT_MODE;
+    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
     __resetScriptedCursorRunsForTests();
     const input = {
       attemptId: "efx_test_1",
@@ -31,6 +33,7 @@ describe("ML5 E — Cursor SDK adapter invariants (SCRIPTED)", () => {
     expect(a.agentId).toBe(b.agentId);
     expect(a.runId).toBe(b.runId);
     expect(b.limits).toContain("IDEMPOTENT_REPLAY");
+    process.env.SFIA_CURSOR_EFFECT_MODE = previous;
   });

   it("STOP requested documents cancel ≠ rollback", async () => {
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-integral-transmission.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-integral-transmission.test.ts
new file mode 100644
index 00000000..e60644aa
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-integral-transmission.test.ts
@@ -0,0 +1,151 @@
+import { afterEach, describe, expect, it } from "vitest";
+import { buildCursorGitMandateFromScope } from "@/domains/execution/cursor-git-option-a";
+import {
+  dispatchCursorRun,
+  readScriptedTransmission,
+  __resetScriptedCursorRunsForTests,
+} from "@/domains/execution/cursor-sdk-adapter";
+import { transmissionFingerprint } from "@/domains/execution/technical-contract-fingerprint";
+import {
+  projectCursorTransmission,
+  projectIntegralContract,
+} from "@/domains/execution/technical-contract";
+import {
+  authorizationOutcome,
+  contractLaunchBlocked,
+} from "@/components/figma/realization-presentation";
+import type { TechnicalContractBody } from "@/domains/execution/types";
+
+const previousMode = process.env.SFIA_CURSOR_EFFECT_MODE;
+
+afterEach(() => {
+  process.env.SFIA_CURSOR_EFFECT_MODE = previousMode;
+  __resetScriptedCursorRunsForTests();
+});
+
+function body(): TechnicalContractBody {
+  return {
+    title: "Mission",
+    engagements: {
+      willDo: "Mission",
+      willNotDo: "Hors périmètre",
+      expectedResult: "Résultat",
+      pilotControl: "Le Pilote décide",
+    },
+    volets: {
+      mission: "Mission",
+      perimeter: "Périmètre",
+      capabilitiesAuthority: "Lecture",
+      stopConditions: "STOP",
+      proofsSources: "Preuves",
+      integrity: "Intégrité",
+    },
+    instructionText: "Instruction exacte\nligne 2 — café",
+    risks: ["risque"],
+    exclusions: ["exclusion"],
+    acceptance: {
+      criteria: ["critère"],
+      expectedProofs: ["preuve"],
+      commonObligations: {
+        formatVersion: "v1",
+        sdkReport: "Rapport SDK",
+        reviewHandoff: "Review Handoff",
+        gitProductions: "Productions Git",
+      },
+    },
+    executor: { kind: "CURSOR_SDK_LOCAL", capabilities: ["lire"], permissionsNeeded: ["dépôt"] },
+    stopConditions: ["STOP"],
+    reversibilityLimits: ["pas de rollback"],
+    gitScope: {
+      required: false,
+      repositoryFullName: "acme/docs-projet",
+      baseRef: "main",
+      workBranch: null,
+      baseSha: null,
+      publicationOps: ["create_branch", "commit", "push"],
+      businessMutation: false,
+    },
+  };
+}
+
+describe("integral transmission", () => {
+  it("hashes the exact UTF-8 payload and changes when those bytes change", () => {
+    const payload = "contrat\nligne — café";
+    expect(transmissionFingerprint(payload)).toBe(transmissionFingerprint(payload));
+    expect(transmissionFingerprint(payload)).not.toBe(transmissionFingerprint(`${payload}\n`));
+    expect(transmissionFingerprint(payload)).not.toBe(transmissionFingerprint(payload.replace("é", "e")));
+    expect(transmissionFingerprint(payload)).toHaveLength(64);
+  });
+
+  it("keeps the base reference and the restitution shape in the projected contract", () => {
+    const markdown = projectIntegralContract({
+      contractId: "tctr_1",
+      contractKey: "k",
+      version: 1,
+      fingerprint: "abc",
+      status: "READY",
+      interventionId: null,
+      body: body(),
+    });
+    expect(markdown).toContain("Restriction de référence : main");
+    expect(markdown).toContain("sfia.cursor.sdk-report");
+    expect(markdown).toContain("sfia.cursor.collection-manifest");
+    expect(markdown).toContain("Informations Git");
+    const sent = projectCursorTransmission({
+      contractMarkdown: markdown,
+      attemptId: "efx_1",
+      pilotId: "plt_1",
+      projectId: "prj_1",
+      mode: "SCRIPTED",
+      workspaceCwd: "/tmp/ws",
+      decisionId: "hdec_1",
+      qualificationRef: "qual_1",
+    });
+    expect(sent.startsWith(markdown)).toBe(true);
+    expect(sent).toContain("Ces métadonnées identifient la tentative");
+    expect(transmissionFingerprint(sent)).not.toBe(transmissionFingerprint(markdown));
+  });
+
+  it("builds a restitution mandate when the contract imposes no branch", () => {
+    const mandate = buildCursorGitMandateFromScope(body().gitScope);
+    expect(mandate?.repositoryFullName).toBe("acme/docs-projet");
+    expect(mandate?.workBranch).toBeNull();
+    expect(mandate?.baseRef).toBe("main");
+    expect(mandate?.allowedOps).toEqual(["create_branch", "commit", "push"]);
+    expect(mandate?.allowPullRequest).toBe(false);
+  });
+
+  it("accepts only a SCRIPTED plan resolved as SCRIPTED", async () => {
+    const input = {
+      attemptId: "efx_mode",
+      instructionText: "instruction seule",
+      transmissionText: "contrat intégral\nα",
+      instructionFingerprint: "fp",
+      workspaceCwd: "/tmp/unused",
+      idempotencyKey: "efx_mode",
+    };
+    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
+    await expect(dispatchCursorRun(input, "LIVE")).rejects.toThrow(/CURSOR_LIVE_DISPATCH_FORBIDDEN/);
+    expect(readScriptedTransmission("efx_mode")).toBeNull();
+    process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
+    await expect(dispatchCursorRun(input, "SCRIPTED")).rejects.toThrow(/CURSOR_LIVE_DISPATCH_FORBIDDEN/);
+    await expect(dispatchCursorRun(input, "LIVE")).rejects.toThrow(/CURSOR_LIVE_DISPATCH_FORBIDDEN/);
+    expect(readScriptedTransmission("efx_mode")).toBeNull();
+    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
+    const accepted = await dispatchCursorRun(
+      { ...input, attemptId: "efx_ok", idempotencyKey: "efx_ok" },
+      "SCRIPTED",
+    );
+    expect(accepted.mode).toBe("SCRIPTED");
+    expect(readScriptedTransmission("efx_ok")).toBe("contrat intégral\nα");
+  });
+
+  it("does not present an incomplete contract as executable", () => {
+    expect(contractLaunchBlocked({ acceptance: { commonObligations: null }, gitScope: null })).toMatch(/obligations/);
+    expect(
+      authorizationOutcome({ dispatchStatus: "FAILED", attemptStatus: "AUTHORIZED", mode: "SCRIPTED" }),
+    ).toMatch(/n'a pas abouti/);
+    expect(authorizationOutcome({ dispatchStatus: "COMPLETED", mode: "SCRIPTED" })).toMatch(/qualification/);
+    expect(authorizationOutcome({ dispatchStatus: "AMBIGUOUS" })).toMatch(/incertain/);
+  });
+});
```
