# SFIA Studio Next — TRA-01 ensemble 3 — finition, DEV et qualification LIVE

Date et heure du rapport : 2026-12-15 09:48 CET

Profil : Critical, confirmé par Morris. Cycle 8 — Delivery / implémentation. EVOL / CAPA. SFIA v2.6. SEF v0.2.

Review pack : FULL. Mono-cycle. Handoff REQUIRED. publish-in-cycle. Push L3 borné.

## 1. Git

Repository mcleland147/sfia-workspace. Branche `feat/next-observability-finops`.

Base du lot : `5cdf5c0d7857485fd8df24bb905c8f5d23be4760`.
Main : `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d`.
HEAD publié : `7097256e45818e9759ee5f46d736e81d0b4b8784`.
Arbre `projects/sfia-studio-next/web` : `29dd03c5d434cf8cb8f24a3787e1c411f26d48b2`, identique à `5ccd7c567`.
Push fast-forward : `5cdf5c0d7..7097256e4`. Aucune PR, aucun merge, aucune promotion.

Handoff précédent : `2031a99ac1526b792c6774e9fb6a7752e38860c1`, blob `f11b747b5b7b05a45fc3992ac12a3880d8937a22`.

Blobs de méthode relus et concordants : guide `3315bbae4757ad42255d16cba47d9e32be2a7842`, template `f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1`.

## 2. Cause historique rectifiée

`continueWork = false` est déjà présent dans `7d4e83afb91c42eef13a8162c72d16ac29a07ce1`, ligne 2053 de `run-nora-cognitive-turn.ts`. Le commit qui l'introduit est `2611d937231abcf2c19e9da3bc224f63f1e37fcf`, le 4 décembre 2026, « consolidate native adaptive cognitive architecture ». Le merge de délégation `8bd4c59f` du 9 décembre ne l'introduit pas. Les documents de ce lot ont été corrigés. Les usages historiques Terra et Sol ne sont pas une preuve d'escalade adaptative. Le défaut v0.2 Luna medium et l'arrêt après un segment expliquent le Luna observé ensuite.

## 3. Allocation implémentée

Luna first, pas Luna only. Un nouveau travail nominal commence sur Luna medium.

Un CONTINUE qui propose un couple que Studio admet réellement différent ouvre le segment suivant du même tour, avant le travail restant. Le modèle ne change pas au milieu d'une invocation. Un COMPLETE ne relance pas. Une proposition refusée qui peut tenir le couple déjà admis ne provoque pas une seconde émission. Une proposition refusée sans maintien suspend, efface la proposition pour ne pas la rejouer, et n'appelle pas le fournisseur. `policyOverride` explicite du tour prime sur la proposition de la probe. La limite `RESOURCE_CHANGE_CONTINUATION` ouvre l'itération suivante ; elle n'est pas une admission. L'admission a lieu dans `resolvePolicy` du segment suivant.

Les limites posées en mémoire après un segment, notamment `RESTITUTION_PHASE`, sont reportées quand le segment suivant relit le travail. Les jetons du segment restent additionnés par `mergeCheckpointResources`. Le test de restitution C2/C4 était rouge parce que la fixture ignorait `getCognitiveWork` et `tokenRemainder`. La fixture reprend maintenant la fonction réelle de fusion. Les oracles n'ont pas été abaissés. Les deux tests passent.

Le plafond de qualification `SFIA_QUALIFICATION_MAX_USD` refuse une émission dont la réservation, au tarif Sol non caché du catalogue interne, dépasse le plafond. L'entrée de la requête à venir est comptée deux fois quand le comptage natif d'entrée est obligatoire et n'a pas de tarif propre. Une émission sans jeton réservable est refusée. Les recherches web hébergées sont à zéro pendant cette enveloppe, faute de tarif attesté. Ce n'est pas un tarif inventé.

## 4. FinOps implémenté

Le moteur `estimateCostUsd` n'est pas reconstruit. La quatrième carte affiche la complétude des estimations. Le sous-texte garde le recensement des requêtes. `UNVERIFIED` et `INCONNU` ne sont pas des modèles appliqués dans les filtres. Les libellés d'opérations connues sont fonctionnels. Une ligne sans travail cognitif reste visible. Une génération Nora sans travail est libellée « Sans travail cognitif », pas comme un service autonome. Un service qui n'est pas Nora reste « Service autonome ». Aucun travail Nora n'est créé pour une dictée.

Le projet d'un tour conversationnel n'est retenu que si l'observation et le travail n'ont pas de projet, que le tour et la conversation appartiennent au même pilote, et que l'identifiant de conversation ne contredit pas le tour. Aucune réécriture historique.

Largeur de page : `max-width: 1358px`.

## 5. Tests

Unitaires ciblés, 63 PASS après la finition, dont allocation, restitution C2/C4, refus, qualification indisponible, projection, tarif Sol, C16. Délégation : `cognitive-delegation.test.ts` et `cognitive-delegation-refusal.integration.test.ts`, 9 PASS.

| Cas | Résultat |
|---|---|
| C01 simple | PASS, un appel Luna medium |
| C02 Terra | PASS |
| C03 Sol | PASS, dans le parcours qui enchaîne |
| C04 désescalade | PASS |
| C05 effort seul | PASS |
| C06 couple conjoint | PASS |
| C07 maintien | PASS |
| C08 refus sans substitution | PASS, message et aucun appel |
| C09 COMPLETE | PASS, pas de relance |
| C10 plusieurs segments | PASS |
| C11 reprise | PASS, le second tour reprend Terra medium sans rejouer la proposition |
| C12 Nora et spécialiste | PARTIEL, régressions de délégation vertes, pas de nouveau double comptage exercé |
| C13 qualification indisponible | PASS |
| C14 sans cognitiveWorkId | PASS unitaire pour le projet du tour ; parcours PostgreSQL non rejoué |
| C15 autorité et fences | PARTIEL, refus et délégation verts, suite D6/D7/D9 complète non rejouée |

Typecheck des fichiers touchés : aucune erreur nouvelle. Le build de production `next build` réussit. Des avertissements lint préexistants restent hors de ce lot. La suite PostgreSQL complète n'a pas été relancée.

## 6. UX authentifiée

Session DEV de test, Pilote A, port 3100, build alors `BZ8eO2lptRX-J0_s5QJWA`, puis le build servi final reprend le même écran.

Synthèse, fenêtre interne 1920 px, page 1358 px :

- Estimation Studio 4,15 $, avec des coûts inconnus explicités.
- Tokens 11,3 M, recensement partiel.
- Travaux aboutis 45, en cours 24, observations non attribuées 229.
- Couverture des estimations 0 %. Sous-texte : 705 / 705 requêtes recensées, coûts entièrement PARTIAL ou inconnus.
- Filtre modèle : Transcribe, Luna, Terra, Sol. `UNVERIFIED` n'apparaît pas.
- Filtre projet renseigné. Les noms de projets ne sont pas recopiés ici.

Détail d'une consommation sans travail `nora.generate_reply` : titre « Génération d'une réponse par Nora », estimation 0,33 $ partielle, 1,5 M de tokens, 145 requêtes, tarif `ml5-tariff-catalog-v1-2026-11-26`, chronologie Luna ou Terra marqués « demandé », statuts Partiel et Inconnu distincts. Pas de capture publiée : la liste des projets est un contenu d'activité.

## 7. Qualification LIVE

Enveloppe armée seulement le temps des essais, puis retirée. Le serveur nominal a été relancé sans elle, même build `HjzD8dGmz7hp_siqJFsBj`.

Limites : 4 tours, 8 requêtes HTTP, 120 000 jetons d'entrée, 40 000 de sortie, 30 000 / 8 000 par requête, recherches web 0, plafond 2 USD au tarif Sol non caché. Campagne `tra01-e3-20261215`.

Préparation isolée créée pour l'essai : `prep_610eec94-de0f-4b3a-a6d3-a0ca18222ed7`. Aucun projet existant modifié. Pas de Git, Cursor REAL, Notion, dispatch, ni dictée.

Tour A, question simple. Génération `gen_6cfdfb8c-dd5a-4981-8d79-4d6152309098`. Une contribution : Luna medium demandé, appliqué UNVERIFIED, 430 / 56 jetons, 0,000071 USD PARTIAL, 1 requête. Tour COMPLETE en une tentative, 0 outil. Activité 4 secondes.

Tour B, contradiction de deux règles d'approbation. Génération `gen_ffbc09a9-0013-4ecc-93d7-0198b956927f`. Une contribution : Luna medium demandé, appliqué UNVERIFIED, 616 / 184 jetons, 0,0001536 USD PARTIAL, 1 requête. Travail `cgw_8d2e6cea-8074-4d90-a60c-2d5592585f67` COMPLETE, un segment, aucune proposition conservée.

Cumul : 2 tours, 2 requêtes fournisseur, 1 286 jetons, 0,0002246 USD PARTIAL. Le plafond Sol n'a pas été approché. Les lignes DETAIL ne sont pas additionnées.

Les deux messages assistant ont un contenu vide et `replyDraft` de longueur 0. La qualité de la réponse n'est donc pas démontrée, malgré des jetons de sortie. Les scénarios C et D n'ont pas été lancés : une nouvelle émission n'aurait pas permis de lire le résultat. L'enveloppe restante n'a pas été consommée pour cela.

BEHAVIOR PROVEN, limité : une demande simple et une contradiction sont terminées sur Luna medium, en un appel chacune, sans escalade. L'escalade et la désescalade naturelles ne sont pas prouvées. B2 reste OPEN. Cause : Nora n'a pas proposé d'autre couple, et le texte de réponse n'a pas été restitué dans le message. Action : instruire pourquoi `replyDraft` et le contenu du message restent vides alors que des jetons de sortie sont comptés, puis rejouer un tour naturel sous une nouvelle enveloppe.

## 8. Delivery

DEV : `http://127.0.0.1:3100`, build `HjzD8dGmz7hp_siqJFsBj`, pid 54967 après retrait de l'enveloppe, schéma 033, `SFIA_COMPOSER_DICTATION=1` et `WS_NO_BUFFER_UTIL=1` toujours dans `.env.local`. Version `0.0.0-dev`. NO RELEASE. STABLE NOT AVAILABLE.

RECETTE non modifiée : source `31c982319230c38560a4b65e46d7a6f1978c0ec6`, build `3gfTFBfm5MbMCKmnkIlks`, port 3200, schéma 032.

Retour arrière DEV : répertoire `/Users/morris/Projects/sfia-dev-rollback-LAgowTj62v4Q`, build `LAgowTj62v4Q-czFB5ZGl`.

## 9. Réserves

- B2 OPEN. Escalade et désescalade LIVE non observées. Texte de réponse non restitué.
- C12 et C15 partiels.
- PostgreSQL d'attribution par tour non rejoué.
- Tarif web, embeddings et dictée non attestés commercialement. La dictée reste à 0,017 USD/min de cadrage. Les estimations sont PARTIAL, pas des factures.
- Les identifiants Luna, Terra et Sol restent des noms produit Studio.

## 10. Décisions Morris

Aucune acceptation n'est prononcée. Prochaine capacité : réception de l'ensemble 3, qualification intégrée TRA-01, puis N08 sous les gates applicables.

ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. NOT ADOPTED.

## 11. Review pack

1. Date : 2026-12-15 09:48 CET
2. Git : section 1
3. Sources : méthode, template, handoff précédent, code d'allocation et FinOps
4. Actions : sections 2 à 8
5. Fichiers : 21 fichiers dans le diff, aucun fichier source nouveau
6. Diff : section 13
7. Validations : section 5 et section 7
8. Garde-fous : pas de RECETTE, pas de migration, pas d'export PostgreSQL, pas de doctrine
9. Review pack réinitialisé : oui
10. Mis à jour : oui, mono-cycle
11. Niveau : full
12. Pas de stub : confirmé
13. Cycle courant seulement : confirmé
14. Ouverture : confirmé
15. Réserves : section 9
16. Décisions : section 10
17. Couverture : diffs complets, pas synthesis only
18. Handoff : required, publish-in-cycle, push L3 oui, source `.tmp-sfia-review/chatgpt-review.md`, branche `sfia/review-handoff`, fichier `sfia-review-handoff/latest-chatgpt-review.md`. Distant avant : `2031a99ac1526b792c6774e9fb6a7752e38860c1`. Distant après : le commit de cette publication.
19. Verdict : section 12
20. Fake / Real : les tests C01–C11 utilisent un transport substitué. Les deux tours LIVE sont réels et bornés. DETERMINISTIC PROVEN n'est pas présenté comme la preuve de toute l'allocation. BEHAVIOR PROVEN est limité à la section 7.

## 12. Verdict

FINOPS AND ADAPTIVE COGNITIVE ALLOCATION — DEV DELIVERED — REMOTE VERIFIED — READY FOR INDEPENDENT REVIEW.

BEHAVIOR PROVEN seulement pour deux tours Luna medium, un appel chacun, sans escalade observée. B2 OPEN.

> **Instruction ChatGPT obligatoire :**
>
> Avant de répondre à Morris, ChatGPT doit lire :
>
> branche : `sfia/review-handoff`
> fichier : `sfia-review-handoff/latest-chatgpt-review.md`
>
> Relire le candidat Git `7097256e45818e9759ee5f46d736e81d0b4b8784`, les diffs, les résultats LIVE et les preuves DEV. Vérifier l'allocation cognitive et la cohérence FinOps. Ne pas prononcer l'acceptation Morris.
>
> Puis produire une synthèse : objectif, actions, résultats, réserves, distinction entre observation et décision, verdict, prochaine action de Morris.
>
> Si le handoff distant est ancien ou incomplet : REVIEW HANDOFF INCOMPLETE — CANONICAL REMOTE NOT UPDATED.

## 13. Diff complet `5cdf5c0d..7097256e4`

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md b/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
index 617a6a52c..0ab750ddd 100644
--- a/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
+++ b/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
@@ -12,6 +12,8 @@ Réserves non levées : lectures complémentaires LIVE et profondeur réelle des

 [Arbitrage Morris §6](../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md#6-arbitrage-morris--réception-du-correctif-et-reprise-de-la-campagne). Aucun changement des clauses normatives d'admission, de sécurité, d'autorité ou de FinOps. Les suivis de versions ci-dessous sont historiques.

+> **Suivi as-built — 15/12/2026, allocation dans le tour.** Un travail nominal v0.2 démarre sur Luna medium. Si Nora continue et propose un autre couple admis, le segment suivant du même tour s'exécute sur ce couple avant le travail restant. Le modèle ne change pas au milieu d'une invocation fournisseur. Une réponse complète ne crée pas d'invocation supplémentaire. Une proposition d'effort seul est conservée. Un couple refusé sans maintien suspend le travail sans substitution. Ce comportement est prouvé par les tests du conducteur substitué. Il n'est pas prouvé en qualification naturelle. Le catalogue, le ledger et l'autorité sont inchangés. Candidat local non publié. Ce paragraphe ne modifie pas le contrat validé.
+
 > **Suivi as-built — 04/12/2026, parcours intégré.** Une URL découverte ne déclenche plus de segment, même si la qualification dit CONTINUE. Le modèle du parent ne change pas dans le Runner en cours. Une proposition admise est demandée au fournisseur lorsque le même travail est poursuivi. Terra high n'est pas émis. La recherche scriptée et l'ouverture refusée se terminent sans seconde génération. CT-10/11 restent différés. Ce paragraphe ne modifie pas le contrat validé.

 > **Suivi as-built — 03/12/2026, lot B.** Une lecture partielle ultérieure de la même version ne remplace plus la preuve de lecture. Une autre version ou un autre dépôt reste une preuve distincte. La restitution sépare découverte, extrait, lecture et restriction. La phrase de ce paragraphe qui laissait une URL découverte ouvrir un segment si Nora continuait est remplacée par le suivi du 04/12. L'attribution FinOps reste au lot C. Ce paragraphe ne modifie pas le contrat validé.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
index b40c8feb3..fa000c141 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
@@ -4,7 +4,7 @@

 Le présent état, consolidé le 15/12/2026 sur la branche candidate sous GO documentaire Morris, supersède le [checkpoint de reprise du 14/12](https://github.com/mcleland147/sfia-workspace/commit/e859104b8fa6ee6a375e6da4f677154b284841d8) et les anciens statuts de construction/réception ci-dessous. Le checkpoint séparé reste conservé ; pas de cherry-pick ni de merge de ses anciens états. Main reste `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d` ; base de cette consolidation `51c45be5afd4dfda502d8ca39c0b08968e6748e9`. Le changement est documentaire, sans nouveau mandat technique, modification de doctrine, PR, merge, promotion, émission fournisseur ou adoption.

-**TRA-01 IN PROGRESS — CANDIDATE ONLY / NOT MERGED / GLOBAL ACCEPTANCE NOT PRONOUNCED.** Ensemble 1 IMPLEMENTED WITH RESERVES ; ensemble 2 MORRIS FINAL ACCEPTANCE WITH RESERVES (DEV) ; dictée DEV et RECETTE rétablies fonctionnellement (retours Morris) ; ensemble 3 NOT STARTED ; qualification intégrée NOT RUN. B1/B2 OPEN ; N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
+**TRA-01 IN PROGRESS — CANDIDATE ONLY / NOT MERGED / GLOBAL ACCEPTANCE NOT PRONOUNCED.** Ensemble 1 IMPLEMENTED WITH RESERVES ; ensemble 2 MORRIS FINAL ACCEPTANCE WITH RESERVES (DEV) ; dictée FUNCTIONALLY RESTORED ; ensemble 3 IMPLEMENTED locally, deterministic validation reported, LIVE not proven, source not published ; qualification intégrée NOT RUN. B1 OPEN ; B2 OPEN until natural qualification ; N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

 | Lane | Source servie rapportée | BUILD_ID / accès | Schéma / dernier PID rapporté |
 |---|---|---|---|
@@ -49,7 +49,15 @@ Correctif transport DEV déjà publié : conservation des événements précoces
 | Restitution cognitive / Notion V3 | Tour `tcmd_34aa84c7-2248-42bb-b026-cbf7e120577a` : réponse « contrat non modifié » alors qu'un brouillon V3 existe ; cohérence réponse/effet à qualifier, pas de preuve d'approbation non autorisée. B1/B2 restent ouverts ; aucun changement de conducteur induit. |
 | Dictée — mesure et finalisation | Transcription DEV observée, session annulée et non finalisée nominalement ; RECETTE confirmée par Morris, trace terminale non collectée. PCM accepté et envoi mis en file distincts d'un acquittement fournisseur ; aligner volume/durée/base `PCM_SENT` si divergence, vérifier arrêt nominal, unicité et couverture. Tarif 0,017 USD/min historique non revérifié ; aucune facture attestée. Ces limites sont des réserves de preuve/mesure, non une nouvelle panne de transcription. |

-La prochaine capacité est **ensemble 3 — Consommation et coûts : cadrage et conception à engager, NOT STARTED**. Examiner l'interface et les lecteurs existants, les mesures effectivement disponibles, puis définir résultat utilisateur, périmètres et attribution, UX, calculs et architecture ; ledger unique, unités natives, coûts estimés/facturés/inconnus, couverture, budgets et non-double comptage. Pas de GO de construction. Après réception de cet ensemble : qualification intégrée TRA-01 (preuves sécurité/lecture/mesures/performance et réserves), puis gates d'intégration et livraison appropriés avant N08. N08 reste la qualification naturelle sur nouveau projet complexe, avec B1/B2 et Procura préservé ; écritures métier confinées à un dossier à cadrer sous GO distinct.
+### Ensemble 3 — candidat local du 15/12/2026
+
+Implémenté sur la base `5cdf5c0d`. Build DEV servi `HjzD8dGmz7hp_siqJFsBj`, port 3100, schéma 033. Retour arrière : `LAgowTj62v4Q-czFB5ZGl`. Retour arrière DEV : `LAgowTj62v4Q-czFB5ZGl`, conservé hors du répertoire servi. RECETTE inchangée.
+
+Le défaut v0.2 reste Luna medium. `continueWork = false` est déjà dans `7d4e83af`, introduit le 4 décembre par `2611d9372`, et non par le merge `8bd4c59f`. Une proposition n'ouvrait pas le segment suivant. Le conducteur n'ouvre désormais un segment supplémentaire que si la qualification continue et que Studio admet un couple différent. Une réponse complète ne relance pas. Une proposition d'effort seul est enregistrée. Un refus sans ressource déjà admise suspend, avec le message existant, sans émission. Le catalogue n'est pas élargi. Les usages historiques Terra et Sol ne sont pas une preuve d'escalade.
+
+La carte de couverture affiche la complétude des estimations. Le filtre de modèle ignore `UNVERIFIED`. Les opérations connues ont un libellé. La largeur de page est 1 358 px. Le moteur de tarif n'est pas reconstruit. Les totaux historiques du diagnostic restent des références, pas des valeurs attendues.
+
+52 tests unitaires ciblés PASS. La qualification naturelle LIVE n'a pas été lancée. B2 reste OPEN tant que cette qualification n'est pas faite sous GO d'émission. Prochaine capacité : réception de l'ensemble 3, qualification intégrée TRA-01, puis N08 sous les gates applicables.

 Les sections suivantes sont les snapshots historiques de construction, pas l'identité runtime actuelle.

diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 9354b277b..96c4a686a 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,13 @@
+## ÉTAT COURANT CANDIDAT — 15/12/2026 — ensemble 3 local, non publié
+
+Candidat construit sur `5cdf5c0d7857485fd8df24bb905c8f5d23be4760`. Build DEV servi `HjzD8dGmz7hp_siqJFsBj`, port 3100, schéma 033. Retour arrière : `LAgowTj62v4Q-czFB5ZGl`. Le build de retour arrière `LAgowTj62v4Q-czFB5ZGl` est conservé hors du répertoire servi. RECETTE non modifiée. Version `0.0.0-dev`. NO RELEASE.
+
+Allocation : un travail nominal v0.2 démarre sur Luna medium. Une qualification qui continue et propose un couple différent est admise avant le segment suivant du même tour. Une réponse complète ne relance pas. Une proposition d'effort seul est tracée et appliquée. Un couple refusé sans maintien suspend le travail, sans appel fournisseur et sans substitution. La cause du Luna observé depuis le 9 décembre est le défaut opérationnel Luna-first déjà en place, plus l'arrêt systématique après un segment. `continueWork = false` est déjà présent dans `7d4e83af` ; il est introduit le 4 décembre par `2611d9372`. Le merge de délégation `8bd4c59f` ne l'introduit pas. Le catalogue v0.2 est inchangé depuis la référence du 8 décembre. Les usages Terra et Sol antérieurs correspondent au défaut `legacy_sol` ou à un autre chemin, pas à une escalade adaptative démontrée.
+
+FinOps : la quatrième carte affiche la complétude des estimations, plus le recensement des requêtes à 100 %. Un modèle `UNVERIFIED` n'est plus traité comme modèle appliqué dans les filtres. Les opérations connues ont un libellé fonctionnel. La page est bornée à 1 358 px. Le moteur de coût n'est pas reconstruit.
+
+Preuves déterministes ciblées : 52 tests PASS sur les suites d'allocation, de continuité, de refus, de projection et de conduite C16. Qualification naturelle LIVE non lancée : GO d'émission Morris requis. B2 reste OPEN. Réception Morris non prononcée.
+
 ## ÉTAT COURANT CANDIDAT — 15/12/2026 — DELIV-2026-12-15-TRA01-LIVE-ACCEPTANCE-DICTATION-RESTORE

 **TRA-01 ensemble 2 — MORRIS FINAL ACCEPTANCE WITH RESERVES (DEV)** ; [source de réception](https://github.com/mcleland147/sfia-workspace/commit/10aba7bcc7dd1a26e491b15fb8e48003daacc3b6), BUILD_ID `EVg2G8B15XPmywuvspghK`, [handoff clôture](https://github.com/mcleland147/sfia-workspace/blob/95e9abc4f2ef0680298b814fdd7997baa8a1e153/sfia-review-handoff/latest-chatgpt-review.md). Rendu reçu : titre métier contextualisé, chronologie sans triple répétition, historique extérieur, modèle/effort admis visibles. Durées : borne transactionnelle ; API détaillée et historique à harmoniser. Candidat ultérieur dictée conserve l'activité LIVE.
diff --git a/projects/sfia-studio-next/web/src/components/finops/FinOpsConsumptionPanel.tsx b/projects/sfia-studio-next/web/src/components/finops/FinOpsConsumptionPanel.tsx
index e0ec1b5f6..bd4730d99 100644
--- a/projects/sfia-studio-next/web/src/components/finops/FinOpsConsumptionPanel.tsx
+++ b/projects/sfia-studio-next/web/src/components/finops/FinOpsConsumptionPanel.tsx
@@ -285,9 +285,9 @@ export function FinOpsConsumptionPanel() {
                 </p>
               </article>
               <article className="finops-1306-kpi">
-                <p className="finops-1306-kpi-label">Couverture mesure</p>
+                <p className="finops-1306-kpi-label">Couverture des estimations</p>
                 <p className="finops-1306-kpi-value">
-                  {formatMeasuredPercent(summary.kpis.measureCoveragePercent)}
+                  {formatMeasuredPercent(summary.kpis.estimationCompletenessPercent)}
                 </p>
                 <p className="finops-1306-kpi-sub">{kpiSubCoverage(summary.kpis)}</p>
               </article>
diff --git a/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx b/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx
index 1bf3c1d39..37cfb574f 100644
--- a/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx
+++ b/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx
@@ -4,6 +4,7 @@ import Link from "next/link";
 import { useCallback, useEffect, useState } from "react";
 import type { FinOpsWorkDetailDto } from "@/domains/finops/usage-read-service";
 import {
+  finOpsOperationLabel,
   finOpsShortModelLabel,
   formatIntegerFr,
   formatMeasuredTokens,
@@ -188,7 +189,7 @@ export function FinOpsWorkDetailPanel({ workId }: { workId: string }) {
                     >
                       <span className="finops-1306-timeline-at">{formatTimelineAt(ev.at)}</span>
                       <span className="finops-1306-timeline-op">
-                        {ev.operation?.trim() || "Observation fournisseur"}
+                        {finOpsOperationLabel(ev.operation)}
                       </span>
                       <span>{finOpsShortModelLabel(ev.model) ?? "—"}</span>
                       <span className="finops-1306-timeline-coverage">
diff --git a/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css b/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css
index d4164472c..6d2f5e9c0 100644
--- a/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css
+++ b/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css
@@ -1,5 +1,7 @@
 .finops-1306-page {
-  max-width: 1180px;
+  width: 100%;
+  max-width: 1358px;
+  margin-inline: auto;
 }

 .finops-1306 {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
index f4f311e43..06cae17c1 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
@@ -420,7 +420,14 @@ export async function runCognitiveConductor(
       segment.resourcesDelta ?? {};
     void remainderInput;
     void remainderOutput;
-    resources = accumulateResources(persistedNow.resources, {
+    const persistedLimits = new Set(persistedNow.resources.limits ?? []);
+    const carriedLimits = [
+      ...(persistedNow.resources.limits ?? []),
+      ...(resources.limits ?? []).filter((limit) => !persistedLimits.has(limit)),
+    ];
+    resources = accumulateResources(
+      { ...persistedNow.resources, limits: carriedLimits },
+      {
       ...metadataDelta,
       segmentCalls: 1,
       durationMs: Date.now() - started,
@@ -581,10 +588,9 @@ export async function runCognitiveConductor(
       break;
     }

-    // Nominal native conduction: a CONTINUE, a discovered URL, or a progress
-    // fingerprint does not open another intellectual segment. The Runner already
-    // held the tool loop. One further segment exists only to spend the
-    // restitution reserve after a real envelope soft-stop.
+    // continueThis can be set by a boundary or a resource change. Only the
+    // resource-change limit below opens another segment. A discovered URL or a
+    // progress fingerprint does not.
     const againNow = evaluateGlobalResourceEnvelope(resources, process.env, {
       reserveForRestitution: restitutionPhase ? 0 : 24_000,
       projectedNextSegmentTokens: restitutionPhase
@@ -627,7 +633,16 @@ export async function runCognitiveConductor(
       suspendReason = againNow.reason ?? "GLOBAL_BUDGET_EXHAUSTED";
       break;
     }
-    break;
+    // RESOURCE_CHANGE_CONTINUATION only asks for the next admission. It is not
+    // itself an admission: the next segment admits, refuses, or holds. A bare
+    // CONTINUE stops here.
+    if (
+      !(segment.resourcesDelta?.limits ?? []).includes(
+        "RESOURCE_CHANGE_CONTINUATION",
+      )
+    ) {
+      break;
+    }
   }

   // C17: only a real global envelope exhaustion poisons sufficiency as BUDGET_EXHAUSTED.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-resources/index.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-resources/index.ts
index 125c3e6ef..a2a33e865 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-resources/index.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-resources/index.ts
@@ -57,6 +57,7 @@ export {
   TARIFF_CATALOG_VERSION,
   TARIFF_PROVENANCE,
   applyLongContextMultipliers,
+  conservativeAdmittedReservationUsd,
   effectiveTariffRates,
   getTariffEntry,
   resolvesLongContextTier,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-resources/tariff-catalog.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-resources/tariff-catalog.ts
index b27e6e107..2e9ad4d2e 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-resources/tariff-catalog.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-resources/tariff-catalog.ts
@@ -105,6 +105,38 @@ export function applyLongContextMultipliers(
   };
 }

+/**
+ * Upper bound of an admitted couple, using Sol short-context uncached rates.
+ * The upcoming input is priced twice when a mandatory input-count call has no
+ * tariff of its own. This does not claim that call is free, and it does not
+ * invent a provider slug.
+ */
+export function conservativeAdmittedReservationUsd(input: {
+  committedInputTokens: number;
+  committedOutputTokens: number;
+  reservedInputTokens: number;
+  reservedOutputTokens: number;
+  doubleReservedInput?: boolean;
+}): number | null {
+  const sol = getTariffEntry("gpt-6.2-sol");
+  if (!sol) return null;
+  const short = sol.shortContextStandard;
+  const reservedInput = Math.max(0, input.reservedInputTokens);
+  const reservedOutput = Math.max(0, input.reservedOutputTokens);
+  const reservedRates = resolvesLongContextTier(reservedInput)
+    ? applyLongContextMultipliers(short)
+    : short;
+  return (
+    (Math.max(0, input.committedInputTokens) * short.inputUncachedUsdPerMillion +
+      reservedInput *
+        (input.doubleReservedInput ? 2 : 1) *
+        reservedRates.inputUncachedUsdPerMillion +
+      Math.max(0, input.committedOutputTokens) * short.outputUsdPerMillion +
+      reservedOutput * reservedRates.outputUsdPerMillion) /
+    1_000_000
+  );
+}
+
 export function effectiveTariffRates(
   modelId: CognitiveModelId,
   inputTokens: number,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work-attachment.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work-attachment.ts
index cff65ac14..56b09e8d4 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work-attachment.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work-attachment.ts
@@ -129,7 +129,10 @@ export function attachmentLimitQualification(input: {
     workDisposition: "AWAIT_PILOT",
     cognitiveWorkRelation: input.kind === "clarify" ? "CLARIFY" : undefined,
     intents: [],
-    replyDraft: "",
+    replyDraft:
+      input.kind === "clarify"
+        ? ATTACHMENT_SEMANTIC_CLARIFY
+        : ATTACHMENT_TECHNICAL_LIMIT,
     continueChoices: attachmentResumeChoices(input),
   };
 }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 4bd49c15e..c4e7ad3cc 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1747,7 +1747,7 @@ async function runLiveWithToolsInner(
     "  • determiningQuestions[] avec id stable, status OPEN/ANSWERED, answerSummary + sourceRefs si résolu — jamais résoudre une question sans réponse explicite.",
     "  • remainingWorkItems[] versionnés (OPEN/RESOLVED/OBSOLETE/…) — ≠ acceptanceCriteria.",
     "  • cognitiveProfileHint=simple|analyse|investigation pour adapter les moyens (selon le sens — jamais la longueur seule).",
-    "  • proposedCognitiveModel=gpt-6-luna|gpt-6.1-terra|gpt-6.2-sol et/ou proposedCognitiveEffort=none|low|medium|high|xhigh|max : proposition pour la prochaine invocation du même travail. Studio l'admet ou la refuse. Cela n'ouvre pas un nouveau segment et ne change pas le modèle au milieu du Runner. Omettre = maintenir le couple déjà admis.",
+    "  • proposedCognitiveModel=gpt-6-luna|gpt-6.1-terra|gpt-6.2-sol et/ou proposedCognitiveEffort=none|low|medium|high|xhigh|max : couple pour le travail restant. Si workDisposition=CONTINUE et que ce couple diffère de celui de cette invocation, Studio l'admet ou le refuse, puis le segment suivant du même tour s'exécute sur le couple admis, avant ce travail. Cela ne change pas le modèle au milieu du Runner. Si workDisposition=COMPLETE, la proposition n'ouvre pas de segment. Omettre les deux champs = maintenir le couple déjà admis. Ne propose un changement que s'il est justifié par la difficulté, l'ambiguïté, les contradictions, les capacités, la criticité, l'interdépendance, le travail restant, la qualité attendue ou l'efficience.",
     "  • investigationMode=TARGETED|EXHAUSTIVE|OPEN selon le périmètre sémantique (pas un mot-clé ni un nombre isolé).",
     "  • investigationSufficiency=SUFFICIENT|INSUFFICIENT|UNKNOWN — SUFFICIENT quand l'objectif est atteignable avec les acquis (arrêter les lectures inutiles, restituer).",
     "  • Une question simple se répond directement. lancer_mission_lecture est facultatif : une lecture bornée de documents ou de Git, jamais le web, jamais un effet. Tu poursuis ton raisonnement, puis recuperer_mission_lecture si le constat t'est utile, ou abandonner_mission_lecture s'il ne l'est plus. Tu restes l'interlocutrice et tu ne présentes que les constats réellement récupérés.",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
index 4c8121c82..64d8c1ca0 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
@@ -35,6 +35,7 @@ import {
 } from "./provider-response-continuity";
 import {
   admitModelEffort,
+  conservativeAdmittedReservationUsd,
   getResourceCatalogEntry,
   type CognitiveEffort,
   type CognitiveModelId,
@@ -788,9 +789,12 @@ export function attachConfiguredLiveCampaignFromEnv(
     maxOutputTokens: num("SFIA_LIVE_MAX_OUTPUT_TOKENS", web ? 100_000 : 60_000),
     maxInputTokensPerRequest: num("SFIA_LIVE_MAX_INPUT_TOKENS_PER_REQ", 100_000),
     maxOutputTokensPerRequest: num("SFIA_LIVE_MAX_OUTPUT_TOKENS_PER_REQ", 10_000),
-    maxHostedSearches: web
-      ? num("SFIA_LIVE_MAX_HOSTED_SEARCHES", 5)
-      : null,
+    maxHostedSearches:
+      (env.SFIA_QUALIFICATION_MAX_USD || "").trim() !== ""
+        ? num("SFIA_LIVE_MAX_HOSTED_SEARCHES", 0)
+        : web
+          ? num("SFIA_LIVE_MAX_HOSTED_SEARCHES", 5)
+          : null,
     maxDirectOpens: web ? num("SFIA_LIVE_MAX_DIRECT_OPENS", 10) : null,
   });
 }
@@ -1900,6 +1904,45 @@ function settleCognitiveEmission(
  * Reserve one HTTP emission attempt before network contact.
  * Prefer calling via createFrontierAwareFetch — do not count run() as HTTP.
  */
+function qualificationUsdCap(env: NodeJS.ProcessEnv): number | null {
+  const raw = (env.SFIA_QUALIFICATION_MAX_USD || "").trim();
+  if (!raw) return null;
+  const value = Number(raw);
+  return Number.isFinite(value) && value >= 0 ? value : null;
+}
+
+function qualificationUsdRefusal(
+  env: NodeJS.ProcessEnv,
+  campaign: CampaignEnvelope,
+  reservedInputTokens: number,
+  reservedOutputTokens: number,
+): { ok: false; reasonCode: "CAMPAIGN_ENVELOPE_EXHAUSTED"; reason: string } | null {
+  const cap = qualificationUsdCap(env);
+  if (cap == null) return null;
+  if (reservedInputTokens <= 0 && reservedOutputTokens <= 0) {
+    return {
+      ok: false,
+      reasonCode: "CAMPAIGN_ENVELOPE_EXHAUSTED",
+      reason: "QUALIFICATION_USD_UNPRICED",
+    };
+  }
+  const usd = conservativeAdmittedReservationUsd({
+    committedInputTokens: campaign.inputTokensCommitted + campaign.inputTokensReserved,
+    committedOutputTokens: campaign.outputTokensCommitted + campaign.outputTokensReserved,
+    reservedInputTokens,
+    reservedOutputTokens,
+    doubleReservedInput: campaign.requireNativeInputBound,
+  });
+  if (usd == null || usd > cap) {
+    return {
+      ok: false,
+      reasonCode: "CAMPAIGN_ENVELOPE_EXHAUSTED",
+      reason: `QUALIFICATION_USD_CEILING usd=${usd ?? "unpriced"} cap=${cap}`,
+    };
+  }
+  return null;
+}
+
 export function reserveHttpEmission(input: {
   kind?: EmissionAttemptKind;
   url: string;
@@ -2093,6 +2136,30 @@ export function reserveHttpEmission(input: {
         reason: `inputTokenCountReserved=${campaign.inputTokenCountAttemptsReserved}+1 max=${campaign.maxInputTokenCountAttempts}`,
       };
     }
+    if (qualificationUsdCap(env) != null) {
+      if (campaign.httpAttemptsReserved + 1 > campaign.maxHttpAttempts) {
+        campaign.suspended = true;
+        campaign.suspendReason = "CAMPAIGN_HTTP_ATTEMPTS_EXHAUSTED";
+        persistCampaignEnvelope(campaign);
+        return {
+          ok: false,
+          reasonCode: "CAMPAIGN_ENVELOPE_EXHAUSTED",
+          reason: `httpReserved=${campaign.httpAttemptsReserved}+1 max=${campaign.maxHttpAttempts}`,
+        };
+      }
+      const counted = Math.max(
+        demonstrableInputTokenBound(bodyJson) ?? 0,
+        conservativeBodyTokenEstimate(bodyJson) ?? 0,
+      );
+      const countUsd = qualificationUsdRefusal(env, campaign, counted, 0);
+      if (countUsd) {
+        campaign.suspended = true;
+        campaign.suspendReason = "QUALIFICATION_USD_CEILING";
+        persistCampaignEnvelope(campaign);
+        return countUsd;
+      }
+      campaign.httpAttemptsReserved += 1;
+    }
     campaign.inputTokenCountAttemptsReserved += 1;
     persistCampaignEnvelope(campaign);
     const attemptId = newAttemptId();
@@ -2333,6 +2400,13 @@ export function reserveHttpEmission(input: {
       reason: cognitive.reason,
     };
   }
+  const usdRefusal = qualificationUsdRefusal(env, campaign, inTok, outTok);
+  if (usdRefusal) {
+    campaign.suspended = true;
+    campaign.suspendReason = "QUALIFICATION_USD_CEILING";
+    persistCampaignEnvelope(campaign);
+    return usdRefusal;
+  }
   const attemptId = newAttemptId();
   noteCognitiveEmissionOpened(attemptId, inTok, outTok);

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
index 8f56c5503..50f25ebc1 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
@@ -10,6 +10,7 @@ import {
 } from "./cognitive-conductor";
 import {
   buildCognitivePolicy,
+  buildResourceContinuitySuspendMessage,
   resolveContinuityCognitivePolicy,
 } from "./cognitive-policy";
 import {
@@ -1490,7 +1491,7 @@ export async function runNoraCognitiveTurn(
     };
     return {
       ...shell,
-      content: "",
+      content: qualification.replyDraft,
       status: "UNKNOWN",
       streamingNotes: "ATTACHMENT_CLARIFY",
       toolCallsObserved: 0,
@@ -1564,6 +1565,34 @@ export async function runNoraCognitiveTurn(
     return 3;
   })();

+  const probeProposal = {
+    modelId: probeReply?.qualification?.proposedCognitiveModel ?? null,
+    effort: probeReply?.qualification?.proposedCognitiveEffort ?? null,
+  };
+  const probeHeld = {
+    modelId: probeReply?.modelRequested ?? null,
+    effort: probeReply?.effortRequested ?? null,
+  };
+  const seededFromProbe =
+    probeReply?.qualification?.workDisposition === "CONTINUE"
+      ? resolveContinuityCognitivePolicy({
+          seed: input.objective ?? input.userText,
+          proposal: probeProposal,
+          held: probeHeld,
+        })
+      : null;
+  const proposalRefused = seededFromProbe?.reasonCodes.includes(
+    "RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION",
+  );
+  const seededChangesCouple =
+    seededFromProbe != null &&
+    (seededFromProbe.modelRequested !== probeHeld.modelId ||
+      seededFromProbe.effortRequested !== probeHeld.effort);
+  // A refused proposal stays the segment policy so Studio suspends it.
+  // Comparing only the resolved couple would hide the refusal behind Luna.
+  const seededPolicy =
+    proposalRefused || seededChangesCouple ? seededFromProbe : null;
+
   const runConductorOnce = (workId: string | null | undefined, forceNew: boolean) =>
     runCognitiveConductor({
     pilotId: input.pilotId,
@@ -1620,15 +1649,13 @@ export async function runNoraCognitiveTurn(
       let base =
         segmentIndex === 0 && input.policyOverride
           ? input.policyOverride
+          : segmentIndex === 0 && seededPolicy
+            ? seededPolicy
           : restitutionPhase
             ? resolveContinuityCognitivePolicy({
                 seed,
                 profileHint: hint === "simple" ? "simple" : "analyse",
-                // Prefer Nora proposal / held couple; medium only as technical default.
-                effortHint: asEffortHint(
-                  proposal.effort || held.effort,
-                  "medium",
-                ),
+                effortHint: asEffortHint(proposal.effort || held.effort, "medium"),
                 proposal,
                 held,
               })
@@ -1636,10 +1663,7 @@ export async function runNoraCognitiveTurn(
               ? resolveContinuityCognitivePolicy({
                   seed,
                   profileHint: "investigation",
-                  effortHint: asEffortHint(
-                    proposal.effort || held.effort,
-                    "high",
-                  ),
+                  effortHint: asEffortHint(proposal.effort || held.effort, "medium"),
                   proposal,
                   held,
                 })
@@ -1647,10 +1671,7 @@ export async function runNoraCognitiveTurn(
                 ? resolveContinuityCognitivePolicy({
                     seed,
                     profileHint: "simple",
-                    effortHint: asEffortHint(
-                      proposal.effort || held.effort,
-                      "low",
-                    ),
+                    effortHint: asEffortHint(proposal.effort || held.effort, "medium"),
                     proposal,
                     held,
                   })
@@ -1841,7 +1862,10 @@ export async function runNoraCognitiveTurn(
           work.state.proposedCognitiveModel ?? policy.modelRequested;
         const refusedEffort =
           work.state.proposedCognitiveEffort ?? policy.effortRequested;
-        const suspendReplyText = "";
+        const suspendReplyText = buildResourceContinuitySuspendMessage(
+          refusedModel,
+          refusedEffort,
+        );
         const suspendQualification = unavailableQualification(
           "RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION",
         );
@@ -1892,6 +1916,8 @@ export async function runNoraCognitiveTurn(
           qualification: suspendQualification,
           investigation: {
             ...work.state,
+            proposedCognitiveModel: null,
+            proposedCognitiveEffort: null,
             remainingWork: [
               ...work.state.remainingWork,
               `Allocation refusée sans substitution silencieuse: ${refusedModel}@${refusedEffort}`,
@@ -1926,7 +1952,7 @@ export async function runNoraCognitiveTurn(
         !probeConsumed &&
         !hasPriorAcquis &&
         !attachmentProbeUsed &&
-        !attachmentQualProbeRan
+        !seededPolicy
       ) {
         probeConsumed = true;
         reply = probeReply;
@@ -2088,7 +2114,8 @@ export async function runNoraCognitiveTurn(
           reply.usage?.provenance !== "substituted-accounting";
       }
       const observedProposal = reply.qualification?.proposedCognitiveModel ?? null;
-      if (observedProposal && input.conversationId && input.turnCommandId) {
+      const observedEffort = reply.qualification?.proposedCognitiveEffort ?? null;
+      if ((observedProposal || observedEffort) && input.conversationId && input.turnCommandId) {
         try {
           const { appendActivityEvent } = await import("./activity-projection");
           await appendActivityEvent({
@@ -2099,13 +2126,13 @@ export async function runNoraCognitiveTurn(
             phase: "allocation.proposal",
             nature: "OBSERVED",
             status: "COMPLETED",
-            summary: `Proposition d'allocation ${observedProposal}`,
+            summary: `Proposition d'allocation ${observedProposal ?? "même modèle"} ${observedEffort ?? ""}`.trim(),
             detail: {
               version: 1,
               workId: work.id,
               actor: "NORA",
               proposedModel: observedProposal,
-              proposedEffort: reply.qualification?.proposedCognitiveEffort ?? null,
+              proposedEffort: observedEffort,
             },
           });
         } catch {
@@ -2185,11 +2212,30 @@ export async function runNoraCognitiveTurn(
             interruptLiftedByPilot: resume.interruptLiftedByPilot,
           })
         : null;
-      // Native conduction: the Runner already held the tool loop. Studio does not
-      // relaunch because of CONTINUE, a discovered URL, a technical boundary, or
-      // remaining work. A real envelope soft-stop can still fund one restitution
-      // segment inside the conductor.
-      const continueWork = false;
+      // A CONTINUE alone does not open another segment. A proposal that changes
+      // the admitted couple does: the next segment runs on that resource before
+      // the remaining work, still inside this invocation.
+      const proposedModel = reply.qualification?.proposedCognitiveModel ?? null;
+      const proposedEffort = reply.qualification?.proposedCognitiveEffort ?? null;
+      const nextCouple = resolveContinuityCognitivePolicy({
+        seed: work.objective || input.userText,
+        proposal: { modelId: proposedModel, effort: proposedEffort },
+        held: {
+          modelId: policy.modelRequested,
+          effort: policy.effortRequested,
+        },
+      });
+      const admittedChange =
+        !nextCouple.reasonCodes.includes(
+          "RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION",
+        ) &&
+        (nextCouple.modelRequested !== policy.modelRequested ||
+          nextCouple.effortRequested !== policy.effortRequested);
+      const continueWork =
+        !technicalFailure &&
+        !technicalBoundary &&
+        reply.qualification?.workDisposition === "CONTINUE" &&
+        admittedChange;
       const usage = usageFromReply(reply);
       const remainder = segmentTokenRemainder({
         replyUsesDurableIncorporation,
@@ -2238,6 +2284,7 @@ export async function runNoraCognitiveTurn(
                   usage.outputTokens,
                 ),
           limits: [
+            ...(continueWork ? ["RESOURCE_CHANGE_CONTINUATION"] : []),
             ...(probeCarry.unknownUnreconciled || probeCarry.partialUnreconciled
               ? ["COGNITIVE_USAGE_UNRECONCILED"]
               : []),
diff --git a/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts b/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
index b399e73c0..9e6f0f7d9 100644
--- a/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
@@ -67,11 +67,19 @@ export function filterBillableFinOpsRows<T extends { limitsJson?: string[] | nul
 export function effectiveFinOpsProjectId(input: {
   observationProjectId?: string | null;
   workProjectId?: string | null;
+  /**
+   * Project of the conversational turn. Used only when the observation and the
+   * work both have no project. A contradiction with either of them is ignored
+   * here: the caller must not pass a turn project in that case.
+   */
+  turnProjectId?: string | null;
 }): string | null {
   const obs = input.observationProjectId?.trim() || null;
   const work = input.workProjectId?.trim() || null;
+  const turn = input.turnProjectId?.trim() || null;
   if (obs && work && obs !== work) return null;
-  return work ?? obs ?? null;
+  if (obs || work) return work ?? obs;
+  return turn;
 }

 /**
@@ -154,6 +162,23 @@ export function finOpsSliceModelLabel(
 }

 /** Subtext under « Couverture mesure » — avoids 100 % / 0 % estimation mismatch without lying. */
+export function finOpsOperationLabel(operation: string | null | undefined): string {
+  switch ((operation || "").trim()) {
+    case "nora.generate_reply":
+      return "Génération d'une réponse par Nora";
+    case "audio.composer_dictation":
+      return "Transcription d'une dictée";
+    case "public_web.isolated_search":
+      return "Recherche web publique";
+    case "embeddings.derived_query":
+      return "Embedding d'une recherche dérivée";
+    case "":
+      return "Observation fournisseur";
+    default:
+      return operation!.trim();
+  }
+}
+
 export function finOpsMeasureCoverageSubtext(kpis: {
   totalRequests: number;
   measuredRequests: number;
diff --git a/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts b/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
index b79a358d2..faed87dcc 100644
--- a/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
@@ -2,6 +2,8 @@ import { and, desc, eq, gte, ilike, inArray, or, sql } from "drizzle-orm";
 import { db } from "@/db/client";
 import {
   cognitiveWorks,
+  conversationTurnCommands,
+  conversations,
   projects,
   providerUsageObservations,
 } from "@/db/schema";
@@ -20,6 +22,7 @@ import {
   projectFinOpsWorkMeasures,
   finOpsConfirmedValueLabel,
   finOpsModelDisplayLabel,
+  finOpsOperationLabel,
   finOpsSliceModelLabel,
   isFinOpsWorkAttributionConflict,
   sumBillableProviderRequests,
@@ -93,16 +96,50 @@ function baseObservationWhere(
             inArray(providerUsageObservations.cognitiveWorkId, worksOnA),
           )
         : null;
+    const viaTurn = sql`EXISTS (
+      SELECT 1
+      FROM conversation_turn_commands t
+      INNER JOIN conversations c ON c.id = t.conversation_id
+      LEFT JOIN cognitive_works w ON w.id = ${providerUsageObservations.cognitiveWorkId}
+      WHERE t.id = ${providerUsageObservations.turnId}
+        AND t.owner_pilot_id = ${providerUsageObservations.ownerPilotId}
+        AND c.owner_pilot_id = ${providerUsageObservations.ownerPilotId}
+        AND c.project_id = ${input.projectId}
+        AND ${providerUsageObservations.projectId} IS NULL
+        AND (
+          ${providerUsageObservations.cognitiveWorkId} IS NULL
+          OR w.project_id IS NULL
+        )
+        AND (
+          ${providerUsageObservations.conversationId} IS NULL
+          OR ${providerUsageObservations.conversationId} = t.conversation_id
+        )
+        AND (w.id IS NULL OR w.owner_pilot_id = t.owner_pilot_id)
+        AND (w.project_id IS NULL OR w.project_id = c.project_id)
+    )`;
     conditions.push(
-      viaWorkNullObs ? or(directConcordant, viaWorkNullObs)! : directConcordant!,
+      or(
+        viaWorkNullObs ? or(directConcordant, viaWorkNullObs)! : directConcordant!,
+        viaTurn,
+      )!,
     );
   }
   if (input.model) {
     const pattern = `%${input.model}%`;
     conditions.push(
       or(
-        ilike(providerUsageObservations.modelApplied, pattern),
-        ilike(providerUsageObservations.modelRequested, pattern),
+        and(
+          sql`${providerUsageObservations.modelApplied} IS NOT NULL`,
+          sql`upper(${providerUsageObservations.modelApplied}) NOT IN ('UNVERIFIED', 'INCONNU')`,
+          ilike(providerUsageObservations.modelApplied, pattern),
+        ),
+        and(
+          sql`(
+            ${providerUsageObservations.modelApplied} IS NULL
+            OR upper(${providerUsageObservations.modelApplied}) IN ('UNVERIFIED', 'INCONNU')
+          )`,
+          ilike(providerUsageObservations.modelRequested, pattern),
+        ),
       )!,
     );
   }
@@ -203,21 +240,65 @@ async function loadObservations(
     )
     .orderBy(desc(providerUsageObservations.createdAt));
   if (!input.projectId) return rows;
+  const turnById = await loadStrictTurnProjects(pilotId, rows);
   // Defense in depth — drop residual conflicts (obs≠work) and multi-scope works.
   return rows.filter((r) => {
     if (r.cognitiveWorkId && conflictWorkIds.has(r.cognitiveWorkId)) return false;
     const workPid = r.cognitiveWorkId
       ? workProjectById.get(r.cognitiveWorkId) ?? null
       : null;
+    const turn = r.turnId ? turnById.get(r.turnId) : undefined;
+    const turnProject =
+      turn &&
+      !r.projectId &&
+      !workPid &&
+      (!r.conversationId || r.conversationId === turn.conversationId)
+        ? turn.projectId
+        : null;
     return (
       effectiveFinOpsProjectId({
         observationProjectId: r.projectId,
         workProjectId: workPid,
+        turnProjectId: turnProject,
       }) === input.projectId
     );
   });
 }

+async function loadStrictTurnProjects(
+  pilotId: string,
+  rows: ObservationRow[],
+): Promise<Map<string, { conversationId: string; projectId: string | null }>> {
+  const turnIds = [...new Set(rows.flatMap((row) => (row.turnId ? [row.turnId] : [])))];
+  const out = new Map<string, { conversationId: string; projectId: string | null }>();
+  if (turnIds.length === 0) return out;
+  const found = await db
+    .select({
+      turnId: conversationTurnCommands.id,
+      conversationId: conversationTurnCommands.conversationId,
+      projectId: conversations.projectId,
+    })
+    .from(conversationTurnCommands)
+    .innerJoin(
+      conversations,
+      eq(conversations.id, conversationTurnCommands.conversationId),
+    )
+    .where(
+      and(
+        inArray(conversationTurnCommands.id, turnIds),
+        eq(conversationTurnCommands.ownerPilotId, pilotId),
+        eq(conversations.ownerPilotId, pilotId),
+      ),
+    );
+  for (const row of found) {
+    out.set(row.turnId, {
+      conversationId: row.conversationId,
+      projectId: row.projectId,
+    });
+  }
+  return out;
+}
+
 export async function loadFinOpsFilterOptions(pilotId: string) {
   const lane = studioLane();
   const projectRows = await db
@@ -228,18 +309,33 @@ export async function loadFinOpsFilterOptions(pilotId: string) {

   const modelRows = await db
     .select({
-      model: sql<string>`COALESCE(${providerUsageObservations.modelApplied}, ${providerUsageObservations.modelRequested})`,
+      model: sql<string>`CASE
+        WHEN ${providerUsageObservations.modelApplied} IS NOT NULL
+          AND upper(${providerUsageObservations.modelApplied}) NOT IN ('UNVERIFIED', 'INCONNU')
+        THEN ${providerUsageObservations.modelApplied}
+        ELSE ${providerUsageObservations.modelRequested}
+      END`,
     })
     .from(providerUsageObservations)
     .where(
       and(
         eq(providerUsageObservations.ownerPilotId, pilotId),
         sql`(${providerUsageObservations.lane} IS NULL OR ${providerUsageObservations.lane} = ${lane})`,
-        sql`COALESCE(${providerUsageObservations.modelApplied}, ${providerUsageObservations.modelRequested}) IS NOT NULL`,
+        sql`CASE
+          WHEN ${providerUsageObservations.modelApplied} IS NOT NULL
+            AND upper(${providerUsageObservations.modelApplied}) NOT IN ('UNVERIFIED', 'INCONNU')
+          THEN ${providerUsageObservations.modelApplied}
+          ELSE ${providerUsageObservations.modelRequested}
+        END IS NOT NULL`,
       ),
     )
     .groupBy(
-      sql`COALESCE(${providerUsageObservations.modelApplied}, ${providerUsageObservations.modelRequested})`,
+      sql`CASE
+        WHEN ${providerUsageObservations.modelApplied} IS NOT NULL
+          AND upper(${providerUsageObservations.modelApplied}) NOT IN ('UNVERIFIED', 'INCONNU')
+        THEN ${providerUsageObservations.modelApplied}
+        ELSE ${providerUsageObservations.modelRequested}
+      END`,
     );

   return {
@@ -790,6 +886,38 @@ export async function loadFinOpsWorks(
     };
   });

+  const autonomous = new Map<string, ObservationRow[]>();
+  for (const row of rows) {
+    if (row.cognitiveWorkId || !isBillableFinOpsObservationRow(row)) continue;
+    const key = row.operation?.trim() || "__sans_operation__";
+    const list = autonomous.get(key) ?? [];
+    list.push(row);
+    autonomous.set(key, list);
+  }
+  for (const [operation, slice] of autonomous) {
+    const last = slice[0]?.createdAt ?? new Date();
+    items.push({
+      cognitiveWorkId: `svc:${encodeURIComponent(operation)}`,
+      title: finOpsOperationLabel(operation === "__sans_operation__" ? "" : operation),
+      projectId: input.projectId ?? null,
+      projectName: null,
+      modelsLabel: uniqueModelsLabel(
+        slice.map((row) =>
+          finOpsModelDisplayLabel({
+            modelApplied: row.modelApplied,
+            modelRequested: row.modelRequested,
+          }),
+        ),
+      ),
+      tokens: aggregateTokenTotal(slice),
+      estimatedCostUsd: aggregateEstimatedCost(slice),
+      statusLabel: operation.startsWith("nora.")
+        ? "Sans travail cognitif"
+        : "Service autonome",
+      lastObservedAt: last.toISOString(),
+    });
+  }
+
   items.sort(
     (a, b) =>
       new Date(b.lastObservedAt).getTime() - new Date(a.lastObservedAt).getTime(),
@@ -845,6 +973,9 @@ export async function loadFinOpsWorkDetail(
   pilotId: string,
   cognitiveWorkId: string,
 ): Promise<FinOpsWorkDetailDto> {
+  if (cognitiveWorkId.startsWith("svc:")) {
+    return loadAutonomousServiceDetail(pilotId, cognitiveWorkId);
+  }
   const work = (
     await db
       .select({
@@ -976,6 +1107,69 @@ export async function loadFinOpsWorkDetail(
   };
 }

+async function loadAutonomousServiceDetail(
+  pilotId: string,
+  cognitiveWorkId: string,
+): Promise<FinOpsWorkDetailDto> {
+  const operation = decodeURIComponent(cognitiveWorkId.slice(4));
+  const lane = studioLane();
+  const operationWhere =
+    operation === "__sans_operation__"
+      ? sql`${providerUsageObservations.operation} IS NULL OR ${providerUsageObservations.operation} = ''`
+      : eq(providerUsageObservations.operation, operation);
+  const rows = await db
+    .select()
+    .from(providerUsageObservations)
+    .where(
+      and(
+        eq(providerUsageObservations.ownerPilotId, pilotId),
+        sql`${providerUsageObservations.cognitiveWorkId} IS NULL`,
+        operationWhere,
+        sql`(${providerUsageObservations.lane} IS NULL OR ${providerUsageObservations.lane} = ${lane})`,
+      ),
+    )
+    .orderBy(desc(providerUsageObservations.createdAt));
+  if (rows.length === 0) throw new StudioError("NOT_FOUND", "Service introuvable");
+  const billableRows = filterBillableFinOpsRows(rows);
+  const measures = projectFinOpsWorkMeasures(rows);
+  const providerRequestsTotal = sumBillableProviderRequests(billableRows);
+  return {
+    cognitiveWorkId,
+    title: finOpsOperationLabel(operation === "__sans_operation__" ? "" : operation),
+    projectId: null,
+    projectName: null,
+    statusLabel: operation.startsWith("nora.")
+      ? "Sans travail cognitif"
+      : "Service autonome",
+    kpis: {
+      estimatedCostUsd: aggregateEstimatedCost(rows),
+      totalTokens: aggregateTokenTotal(rows),
+      providerRequests:
+        billableRows.length === 0
+          ? { kind: "empty" }
+          : providerRequestsTotal > 0
+            ? { kind: "known", value: providerRequestsTotal }
+            : { kind: "unknown", reason: "Requêtes non observées" },
+      segmentCount: { kind: "empty" },
+    },
+    measures,
+    segments: [],
+    timeline: billableRows.map((row) => ({
+      id: row.id,
+      at: row.createdAt.toISOString(),
+      operation: row.operation,
+      model: finOpsModelDisplayLabel({
+        modelApplied: row.modelApplied,
+        modelRequested: row.modelRequested,
+      }),
+      status: row.status,
+      costCoverage: row.costCoverage,
+    })),
+    tariffVersion: rows.find((row) => row.tariffVersion)?.tariffVersion ?? null,
+    accountingScopes: groupAccountingScopes(rows),
+  };
+}
+
 function groupAccountingScopes(
   rows: Array<{
     accountingScopeId?: string | null;
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-c16-cognitive-integration.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-c16-cognitive-integration.test.ts
index 1f6305f01..5d30833be 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-c16-cognitive-integration.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-c16-cognitive-integration.test.ts
@@ -478,6 +478,7 @@ describe("ML5 C16 — integrated cognitive conductor", () => {
       id: "cgw_test",
       status: "OPEN",
       interruptCause: null,
+      resources: { segmentCalls: 0 },
     });
     openOrResumeCognitiveWork.mockImplementation(async () => ({
       work: {
@@ -519,6 +520,7 @@ describe("ML5 C16 — integrated cognitive conductor", () => {
       id: "cgw_test",
       status: "OPEN",
       interruptCause: "AWAIT_PILOT",
+      resources: { segmentCalls: 0 },
     });
     openOrResumeCognitiveWork.mockImplementation(async () => ({
       work: {
@@ -584,6 +586,7 @@ describe("ML5 C16 — integrated cognitive conductor", () => {
       id: "cgw_test",
       status: "OPEN",
       interruptCause: "AWAIT_PILOT",
+      resources: { segmentCalls: 0 },
     });
     openOrResumeCognitiveWork.mockImplementation(async () => ({
       work: {
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-c2-c4-restitution-conductor.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-c2-c4-restitution-conductor.test.ts
index 43034757b..d07324b99 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-c2-c4-restitution-conductor.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-c2-c4-restitution-conductor.test.ts
@@ -3,7 +3,10 @@
  * discarding restitution headroom; without acquis, soft-stop suspends.
  */
 import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
-import { evaluateGlobalResourceEnvelope } from "@/domains/conversation/cognitive-work";
+import {
+  evaluateGlobalResourceEnvelope,
+  mergeCheckpointResources,
+} from "@/domains/conversation/cognitive-work";
 import { buildResourceContinuitySuspendMessage } from "@/domains/conversation/cognitive-policy";
 import {
   createEmptyInvestigation,
@@ -11,6 +14,7 @@ import {
 } from "@/domains/conversation/investigation-state";

 const openOrResumeCognitiveWork = vi.fn();
+const getCognitiveWork = vi.fn();
 const heartbeatCognitiveWork = vi.fn();
 const checkpointCognitiveWork = vi.fn();
 const releaseCognitiveWorkLease = vi.fn();
@@ -20,6 +24,7 @@ vi.mock("@/domains/conversation/cognitive-work", async (importOriginal) => {
   return {
     ...actual,
     openOrResumeCognitiveWork: (...args: unknown[]) => openOrResumeCognitiveWork(...args),
+    getCognitiveWork: (...args: unknown[]) => getCognitiveWork(...args),
     heartbeatCognitiveWork: (...args: unknown[]) => heartbeatCognitiveWork(...args),
     checkpointCognitiveWork: (...args: unknown[]) => checkpointCognitiveWork(...args),
     releaseCognitiveWorkLease: (...args: unknown[]) => releaseCognitiveWorkLease(...args),
@@ -56,6 +61,11 @@ describe("ML5 C2/C4 — restitution phase conductor", () => {
     process.env.SFIA_COGNITIVE_MAX_SEGMENTS = ENVELOPE_ENV.SFIA_COGNITIVE_MAX_SEGMENTS;

     let revision = 1;
+    const stored = new Map<string, Record<string, unknown>>();
+    const remember = (work: Record<string, unknown>) => {
+      stored.set(String(work.id), work);
+      return work;
+    };
     const baseWork = {
       id: "cgw_restitution",
       ownerPilotId: "pilot",
@@ -73,29 +83,42 @@ describe("ML5 C2/C4 — restitution phase conductor", () => {
       production: { kind: "NONE" as const, status: "IDLE" as const, parts: [] },
       interruptCause: null as string | null,
     };
-    openOrResumeCognitiveWork.mockImplementation(async () => ({
-      work: { ...baseWork, revision },
-      resumed: false,
-      ownerToken: "tok",
-    }));
+    getCognitiveWork.mockImplementation(async (input: { workId: string }) => {
+      return stored.get(input.workId) ?? null;
+    });
+    openOrResumeCognitiveWork.mockImplementation(async () => {
+      const work = remember({ ...baseWork, revision });
+      return { work, resumed: false, ownerToken: "tok" };
+    });
     heartbeatCognitiveWork.mockResolvedValue(true);
     checkpointCognitiveWork.mockImplementation(
       async (input: {
+        workId: string;
         expectedRevision: number;
         state: unknown;
-        resources: unknown;
+        resources: { segmentCalls?: number; limits?: string[] };
+        tokenRemainder?: { inputTokens?: number | null; outputTokens?: number | null } | null;
         production: unknown;
         status?: string;
       }) => {
+        const current = (stored.get(input.workId) ?? baseWork) as {
+          resources: { segmentCalls?: number; limits?: string[] };
+        };
         revision = input.expectedRevision + 1;
-        return {
+        const next = remember({
           ...baseWork,
+          id: input.workId,
           revision,
           status: input.status ?? "RUNNING",
           state: input.state,
-          resources: input.resources,
+          resources: mergeCheckpointResources(
+            current.resources as never,
+            input.resources as never,
+            input.tokenRemainder,
+          ),
           production: input.production,
-        };
+        });
+        return next;
       },
     );
     releaseCognitiveWorkLease.mockResolvedValue(undefined);
@@ -173,24 +196,26 @@ describe("ML5 C2/C4 — restitution phase conductor", () => {
   });

   it("soft-stop without acquis suspends without RESTITUTION_PHASE", async () => {
+    const work = {
+      id: "cgw_no_acquis",
+      ownerPilotId: "pilot",
+      preparationId: "prep",
+      projectId: null,
+      conversationId: null,
+      status: "RUNNING" as const,
+      revision: 2,
+      ownerToken: "tok",
+      leaseUntil: new Date(Date.now() + 60_000),
+      objective: "vide",
+      expectedOutcome: null,
+      state: createEmptyInvestigation("vide"),
+      resources: { segmentCalls: 0, limits: [] as string[] },
+      production: { kind: "NONE" as const, status: "IDLE" as const, parts: [] },
+      interruptCause: null,
+    };
+    getCognitiveWork.mockResolvedValue(work);
     openOrResumeCognitiveWork.mockImplementation(async () => ({
-      work: {
-        id: "cgw_no_acquis",
-        ownerPilotId: "pilot",
-        preparationId: "prep",
-        projectId: null,
-        conversationId: null,
-        status: "RUNNING" as const,
-        revision: 2,
-        ownerToken: "tok",
-        leaseUntil: new Date(Date.now() + 60_000),
-        objective: "vide",
-        expectedOutcome: null,
-        state: createEmptyInvestigation("vide"),
-        resources: { segmentCalls: 0, limits: [] as string[] },
-        production: { kind: "NONE" as const, status: "IDLE" as const, parts: [] },
-        interruptCause: null,
-      },
+      work,
       resumed: true,
       ownerToken: "tok",
     }));
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-cognitive-resource-suspend-turn.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-cognitive-resource-suspend-turn.test.ts
index 6e1a82842..8aa2a0473 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-cognitive-resource-suspend-turn.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-cognitive-resource-suspend-turn.test.ts
@@ -5,6 +5,7 @@ import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
 import { createEmptyInvestigation } from "@/domains/conversation/investigation-state";

 const openOrResumeCognitiveWork = vi.fn();
+const getCognitiveWork = vi.fn();
 const heartbeatCognitiveWork = vi.fn();
 const checkpointCognitiveWork = vi.fn();
 const releaseCognitiveWorkLease = vi.fn();
@@ -17,6 +18,7 @@ vi.mock("@/domains/conversation/cognitive-work", async (importOriginal) => {
     ...actual,
     openOrResumeCognitiveWork: (...args: unknown[]) =>
       openOrResumeCognitiveWork(...args),
+    getCognitiveWork: (...args: unknown[]) => getCognitiveWork(...args),
     heartbeatCognitiveWork: (...args: unknown[]) => heartbeatCognitiveWork(...args),
     checkpointCognitiveWork: (...args: unknown[]) => checkpointCognitiveWork(...args),
     releaseCognitiveWorkLease: (...args: unknown[]) =>
@@ -48,6 +50,7 @@ describe("runNoraCognitiveTurn — RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTIT
     process.env.SFIA_COG_PROVISIONAL_POLICY = "v0.2";

     listCognitiveWorksForPreparation.mockResolvedValue([]);
+    getCognitiveWork.mockResolvedValue(null);
     heartbeatCognitiveWork.mockResolvedValue(true);
     releaseCognitiveWorkLease.mockResolvedValue(undefined);
     generateNoraReply.mockRejectedValue(
@@ -77,6 +80,8 @@ describe("runNoraCognitiveTurn — RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTIT
       interruptCause: null as string | null,
     };

+    listCognitiveWorksForPreparation.mockResolvedValue([baseWork]);
+    getCognitiveWork.mockResolvedValue(baseWork);
     openOrResumeCognitiveWork.mockImplementation(async () => ({
       work: { ...baseWork, revision },
       resumed: true,
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-finops-tariff-resolve.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-finops-tariff-resolve.test.ts
index 9c945ee08..97cec2318 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-finops-tariff-resolve.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-finops-tariff-resolve.test.ts
@@ -3,6 +3,7 @@ import {
   estimateCostUsd,
   resolveTariffModel,
 } from "@/domains/conversation/usage-accounting";
+import { conservativeAdmittedReservationUsd } from "@/domains/conversation/cognitive-resources/tariff-catalog";

 describe("ML5 FinOps tariff model resolution", () => {
   it("falls back from UNVERIFIED sentinel to modelRequested", () => {
@@ -46,4 +47,29 @@ describe("ML5 FinOps tariff model resolution", () => {
     expect(cost.estimatedCostUsd).toBeNull();
     expect(cost.costCoverage).toBe("UNKNOWN");
   });
+
+  it("prices a qualification reservation at Sol uncached rates", () => {
+    const atCeiling = conservativeAdmittedReservationUsd({
+      committedInputTokens: 0,
+      committedOutputTokens: 200_000,
+      reservedInputTokens: 0,
+      reservedOutputTokens: 0,
+    });
+    expect(atCeiling).toBeCloseTo(2, 6);
+    const over = conservativeAdmittedReservationUsd({
+      committedInputTokens: 0,
+      committedOutputTokens: 200_000,
+      reservedInputTokens: 0,
+      reservedOutputTokens: 1,
+    });
+    expect(over).toBeGreaterThan(2);
+    const doubled = conservativeAdmittedReservationUsd({
+      committedInputTokens: 0,
+      committedOutputTokens: 0,
+      reservedInputTokens: 1_000,
+      reservedOutputTokens: 0,
+      doubleReservedInput: true,
+    });
+    expect(doubled).toBeCloseTo(0.004, 6);
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts
index 2a87488a2..5a2910f64 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts
@@ -15,6 +15,7 @@ import {
   formatModelBreakdownCost,
   formatUsdAxisFr,
   finOpsMeasureCoverageSubtext,
+  finOpsOperationLabel,
   finOpsModelDisplayLabel,
   effectiveFinOpsProjectId,
   effectiveFinOpsProjectIdForWork,
@@ -186,6 +187,45 @@ describe("ML5 E06 — FinOps usage projection", () => {
     expect(formatModelBreakdownCost({ costUsd: 1.2, coverage: "PARTIAL" })).toContain("1,20");
   });

+  it("uses a turn project only when the observation and the work have none", () => {
+    expect(
+      effectiveFinOpsProjectId({
+        observationProjectId: null,
+        workProjectId: null,
+        turnProjectId: "proj_a",
+      }),
+    ).toBe("proj_a");
+    expect(
+      effectiveFinOpsProjectId({
+        observationProjectId: "proj_b",
+        workProjectId: null,
+        turnProjectId: "proj_a",
+      }),
+    ).toBe("proj_b");
+    expect(
+      effectiveFinOpsProjectId({
+        observationProjectId: "proj_b",
+        workProjectId: "proj_a",
+      }),
+    ).toBeNull();
+  });
+
+  it("labels known provider operations without inventing a purpose", () => {
+    expect(finOpsOperationLabel("nora.generate_reply")).toBe(
+      "Génération d'une réponse par Nora",
+    );
+    expect(finOpsOperationLabel("public_web.isolated_search")).toBe(
+      "Recherche web publique",
+    );
+    expect(finOpsOperationLabel("audio.composer_dictation")).toBe(
+      "Transcription d'une dictée",
+    );
+    expect(finOpsOperationLabel("embeddings.derived_query")).toBe(
+      "Embedding d'une recherche dérivée",
+    );
+    expect(finOpsOperationLabel("custom.operation")).toBe("custom.operation");
+  });
+
   it("finOpsMeasureCoverageSubtext explains zero KNOWN estimation with observed requests", () => {
     const sub = finOpsMeasureCoverageSubtext({
       totalRequests: 4,
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-luna-first-allocation.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-luna-first-allocation.test.ts
index aeb597ee1..7accd809b 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-luna-first-allocation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-luna-first-allocation.test.ts
@@ -30,13 +30,14 @@ function reply(partial: {
   model?: "gpt-6-luna" | "gpt-6.1-terra" | "gpt-6.2-sol";
   effort?: "low" | "medium" | "high";
   disposition?: "CONTINUE" | "COMPLETE";
+  requested?: "gpt-6-luna" | "gpt-6.1-terra" | "gpt-6.2-sol";
 }): NoraGenerateResult {
   return {
     content: "Réponse du segment.",
     status: "COMPLETE",
     generationId: "gen_alloc",
     mode: "deterministic-fixture",
-    modelRequested: "gpt-6-luna",
+    modelRequested: partial.requested ?? "gpt-6-luna",
     modelApplied: null,
     effortRequested: "medium",
     effortApplied: null,
@@ -82,11 +83,13 @@ describe("DEV Luna-first allocation path", () => {
     process.env.SFIA_COGNITIVE_ADMISSION_MODE = "operational";
     process.env.SFIA_COG_PROVISIONAL_POLICY = "v0.2";
     listCognitiveWorksForPreparation.mockResolvedValue([]);
-    getCognitiveWork.mockResolvedValue(null);
+    getCognitiveWork.mockImplementation(async (input: { workId: string }) => works.get(input.workId) ?? null);
     heartbeatCognitiveWork.mockResolvedValue(true);
     releaseCognitiveWorkLease.mockResolvedValue(undefined);
     const works = new Map<string, Record<string, unknown>>();
-    openOrResumeCognitiveWork.mockImplementation(async () => {
+    openOrResumeCognitiveWork.mockImplementation(async (args: { workId?: string | null }) => {
+      const existing = args.workId ? works.get(args.workId) : undefined;
+      if (existing) return { work: existing, resumed: true, ownerToken: "tok" };
       const work = {
         id: "cgw_luna",
         ownerPilotId: "pilot",
@@ -132,7 +135,10 @@ describe("DEV Luna-first allocation path", () => {
     }
   });

-  async function turn(generate: (input: NoraGenerateInput) => Promise<NoraGenerateResult>) {
+  async function turn(
+    generate: (input: NoraGenerateInput) => Promise<NoraGenerateResult>,
+    workId?: string,
+  ) {
     const { runNoraCognitiveTurn } = await import(
       "@/domains/conversation/run-nora-cognitive-turn"
     );
@@ -141,6 +147,7 @@ describe("DEV Luna-first allocation path", () => {
       preparationId: "prep",
       projectId: "proj",
       conversationId: "conv",
+      workId,
       turnCommandId: "tcmd_alloc",
       userText: "Quelle heure est-il à Paris ?",
       contextSnippets: [],
@@ -151,49 +158,130 @@ describe("DEV Luna-first allocation path", () => {
     });
   }

-  it("keeps the initial Luna admission when a later model is proposed", async () => {
+  it("holds the current couple when the proposal is refused", async () => {
     const seen: string[] = [];
+    const result = await turn(async (input) => {
+      seen.push(
+        `${input.policyOverride?.modelRequested}@${input.policyOverride?.effortRequested}`,
+      );
+      return reply({ model: "gpt-6-luna", effort: "high", disposition: "CONTINUE" });
+    });
+    expect(seen).toEqual(["gpt-6-luna@medium"]);
+    expect(result.conductor?.suspended).toBe(false);
+  });
+
+  it("resumes the admitted couple without replaying the proposal", async () => {
+    const first: string[] = [];
     await turn(async (input) => {
-      const policy = input.policyOverride;
-      seen.push(`${policy?.modelRequested}@${policy?.effortRequested}`);
-      if (seen.length === 1) {
-        expect(policy?.reasonCodes).toContain("COG_INITIAL_LUNA_FIRST_DEV");
-        return reply({ model: "gpt-6.1-terra", effort: "medium", disposition: "CONTINUE" });
+      first.push(
+        `${input.policyOverride?.modelRequested}@${input.policyOverride?.effortRequested}`,
+      );
+      if (first.length === 1) {
+        return reply({
+          model: "gpt-6.1-terra",
+          effort: "medium",
+          disposition: "CONTINUE",
+          requested: "gpt-6-luna",
+        });
       }
-      return reply({ disposition: "COMPLETE" });
+      return reply({ disposition: "COMPLETE", requested: "gpt-6.1-terra" });
     });
-    expect(seen).toEqual(["gpt-6-luna@medium"]);
+    expect(first).toEqual(["gpt-6-luna@medium", "gpt-6.1-terra@medium"]);
+    listCognitiveWorksForPreparation.mockResolvedValue([
+      {
+        id: "cgw_luna",
+        status: "RUNNING",
+        ownerPilotId: "pilot",
+        preparationId: "prep",
+        state: createEmptyInvestigation("Répondre"),
+      },
+    ]);
+    const second: string[] = [];
+    await turn(async (input) => {
+      second.push(
+        `${input.policyOverride?.modelRequested}@${input.policyOverride?.effortRequested}`,
+      );
+      return reply({ disposition: "COMPLETE", requested: "gpt-6.1-terra" });
+    }, "cgw_luna");
+    expect(second).toEqual(["gpt-6.1-terra@medium"]);
+  });

-    seen.length = 0;
+  it("finishes a simple request on Luna without a second call", async () => {
+    const seen: string[] = [];
     await turn(async (input) => {
       seen.push(
         `${input.policyOverride?.modelRequested}@${input.policyOverride?.effortRequested}`,
       );
-      return reply({ disposition: "CONTINUE" });
+      return reply({ disposition: "COMPLETE" });
     });
     expect(seen).toEqual(["gpt-6-luna@medium"]);
   });

-  it("does not start another generation to apply a proposed effort", async () => {
+  it("keeps the admitted couple when the reply continues without a new proposal", async () => {
     const seen: string[] = [];
     await turn(async (input) => {
       seen.push(
         `${input.policyOverride?.modelRequested}@${input.policyOverride?.effortRequested}`,
       );
       if (seen.length === 1) {
-        return reply({ model: "gpt-6-luna", effort: "low", disposition: "CONTINUE" });
+        return reply({ model: "gpt-6.1-terra", effort: "medium", disposition: "CONTINUE" });
+      }
+      return reply({ disposition: "CONTINUE" });
+    });
+    expect(seen).toEqual(["gpt-6-luna@medium", "gpt-6.1-terra@medium"]);
+  });
+
+  it("admits a Terra proposal for the segment that still has work", async () => {
+    const seen: string[] = [];
+    await turn(async (input) => {
+      const policy = input.policyOverride;
+      seen.push(`${policy?.modelRequested}@${policy?.effortRequested}`);
+      if (seen.length === 1) {
+        expect(policy?.reasonCodes).toContain("COG_INITIAL_LUNA_FIRST_DEV");
+        return reply({ model: "gpt-6.1-terra", effort: "medium", disposition: "CONTINUE" });
       }
       return reply({ disposition: "COMPLETE" });
     });
-    expect(seen).toEqual(["gpt-6-luna@medium"]);
+    expect(seen).toEqual(["gpt-6-luna@medium", "gpt-6.1-terra@medium"]);
+  });

-    seen.length = 0;
+  it("applies an effort-only proposal on the next segment of the same turn", async () => {
+    const seen: string[] = [];
     await turn(async (input) => {
       seen.push(
         `${input.policyOverride?.modelRequested}@${input.policyOverride?.effortRequested}`,
       );
-      return reply({ model: "gpt-6-luna", effort: "high", disposition: "CONTINUE" });
+      if (seen.length === 1) {
+        return reply({ model: "gpt-6-luna", effort: "low", disposition: "CONTINUE" });
+      }
+      return reply({ disposition: "COMPLETE" });
+    });
+    expect(seen).toEqual(["gpt-6-luna@medium", "gpt-6-luna@low"]);
+  });
+
+  it("does not open a segment when the proposal has no remaining work", async () => {
+    const seen: string[] = [];
+    await turn(async (input) => {
+      seen.push(`${input.policyOverride?.modelRequested}@${input.policyOverride?.effortRequested}`);
+      return reply({ model: "gpt-6.2-sol", effort: "high", disposition: "COMPLETE" });
     });
     expect(seen).toEqual(["gpt-6-luna@medium"]);
   });
+
+  it("de-escalates Sol to Luna on the following segment", async () => {
+    const seen: string[] = [];
+    await turn(async (input) => {
+      const model = input.policyOverride?.modelRequested;
+      seen.push(`${model}@${input.policyOverride?.effortRequested}`);
+      if (seen.length === 1) {
+        return reply({ model: "gpt-6.2-sol", effort: "high", disposition: "CONTINUE" });
+      }
+      return reply({ model: "gpt-6-luna", effort: "medium", disposition: "CONTINUE" });
+    });
+    expect(seen).toEqual([
+      "gpt-6-luna@medium",
+      "gpt-6.2-sol@high",
+      "gpt-6-luna@medium",
+    ]);
+  });
 });
```
