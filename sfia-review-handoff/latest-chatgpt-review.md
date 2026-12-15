# SFIA Studio Next — R5 / ML5 / TRA-01 — Ensemble 3

Date et heure du rapport : 2026-12-15 09:12 CET

Profil : Critical. Justification retenue pour l'exécution : conducteur cognitif, ressources, frontière fournisseur, continuité, délégation, intégrité comptable et sécurité des données. Morris a demandé de passer à la résolution avec cette justification.

Cycle 8 — Delivery / implémentation. Typologie EVOL / CAPA. SFIA v2.6. SEF v0.2.

Review pack : FULL. Mono-cycle. Handoff REQUIRED. Mode publish-in-cycle. Push L3 borné autorisé pour `sfia/review-handoff` uniquement.

## 1. Local Git Truth Check

Repository : mcleland147/sfia-workspace. Périmètre : `projects/sfia-studio-next/`. Worktree : `/Users/morris/Projects/sfia-wt-next-observability-finops`.

Branche projet : `feat/next-observability-finops`.

HEAD local et distant de la branche, après fast-forward documentaire uniquement : `5cdf5c0d7857485fd8df24bb905c8f5d23be4760`.

HEAD local avant ce fast-forward : `51c45be5afd4dfda502d8ca39c0b08968e6748e9`. L'ancêtre était valide. Aucun reset, clean, rebase ou force push.

Main : `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d`.

Dernier handoff avant ce cycle : `52bf2cbe5e152e9f38b213a41c20438988711c57`, blob `0bdcf4f0c7e9155ea95584282bee5ad928025584`.

Preuve PostgreSQL historique, non modifiée : `9435c9168437a123a49cba4477011932ba65e9e5`, blob `cd41ddac0170cc3db691b9de929b9d5f15bcf487`, chemin `sfia-review-handoff/finops-diagnostic-evidence.json`.

Le candidat de ce cycle est local, non commité, non poussé. Aucun GO Git de publication de la branche projet n'a été consommé. Aucune PR, aucun merge, aucune promotion.

## 2. Cause historique de l'allocation

Références comparées :

- avant délégation parallèle : `7d4e83afb91c42eef13a8162c72d16ac29a07ce1`
- délégation intégrée : `8bd4c59fd14c2778c4d60cefd3dabcedfd22bc6f`
- HEAD documentaire actuel : `5cdf5c0d7857485fd8df24bb905c8f5d23be4760`

À `7d4e83af`, la politique v0.2 a déjà le défaut Luna medium (`PROVISIONAL_V02_LUNA_FIRST_RESOURCE`). Hors politique provisoire admise, le repli reste `legacy_sol` (Sol medium). Le catalogue admis n'a pas changé entre cette référence et le HEAD actuel : Luna low/medium, Terra medium, Sol low/medium/high.

À `8bd4c59f`, `run-nora-cognitive-turn.ts` force `continueWork = false`. Une proposition de Nora est enregistrée au plus dans l'état, puis ignorée pour le segment suivant du même tour. Le conducteur s'arrête ensuite par un `break` inconditionnel. Une proposition d'effort sans changement de modèle n'ouvrait pas l'événement `allocation.proposal`.

Les générations Nora demandées, déjà établies par le diagnostic, restent des ressources demandées et non des modèles appliqués attestés. Le recours historique à Terra ou à Sol, y compris avant le 1er décembre en RECETTE, ne démontre pas une escalade adaptative. Il est compatible avec le défaut `legacy_sol`, avec une politique antérieure, ou avec un autre chemin d'exécution. Il n'a pas été réinterprété comme une preuve d'escalade.

## 3. Comportement implémenté

Cible : Luna first, pas Luna only. Un nouveau travail nominal v0.2 commence sur Luna medium.

Nora reste propriétaire de la qualification. Studio admet, refuse ou maintient. Aucun second conducteur, aucun second ledger, aucun classifieur lexical, aucun seuil de longueur, aucun élargissement du catalogue, aucune nouvelle table.

Chemin rétabli :

1. La qualification initiale du tour peut proposer un modèle, un effort, ou les deux.
2. Si la disposition est CONTINUE et que le couple proposé diffère du couple de cette invocation, Studio l'admet selon la politique existante.
3. Le segment suivant du même tour reçoit ce couple avant le travail restant. Le modèle ne change pas au milieu d'une invocation fournisseur.
4. Si la disposition est COMPLETE, aucune relance n'est ouverte, même si un couple est proposé.
5. Un CONTINUE sans changement de couple n'ouvre pas de segment. Le `break` du conducteur reste en place pour ce cas.
6. Seule la limite `RESOURCE_CHANGE_CONTINUATION`, posée par le tour Nora quand le couple change, autorise l'itération suivante.
7. Un couple refusé sans ressource déjà admise suspend le travail. Le message existant `buildResourceContinuitySuspendMessage` est maintenant le texte rendu. Aucune substitution silencieuse, aucun appel fournisseur.
8. Une qualification technique indisponible, alors qu'un travail ouvert existe, rend le message d'attachement déjà écrit. Aucun travail n'est créé pour une page seulement découverte.
9. `allocation.proposal` est émis aussi pour une proposition d'effort seul.

L'instruction transmise à Nora dit désormais qu'un CONTINUE avec un couple différent est admis avant le segment suivant du même tour, et qu'un COMPLETE n'ouvre pas de segment. Elle demande un changement seulement s'il est justifié par la difficulté, l'ambiguïté, les contradictions, les capacités, la criticité, l'interdépendance, le travail restant, la qualité attendue ou l'efficience.

## 4. FinOps implémenté

Le moteur `estimateCostUsd` et le catalogue `ml5-tariff-catalog-v1-2026-11-26` ne sont pas reconstruits. Aucun tarif n'a été inventé. Aucun coût inconnu n'est présenté comme nul. Aucune revalorisation historique.

La quatrième carte affiche `estimationCompletenessPercent`, sous le libellé « Couverture des estimations ». Le sous-texte conserve le recensement des requêtes. Un 100 % de requêtes recensées avec une estimation entièrement PARTIAL n'est plus le grand chiffre.

Le filtre et les options de modèle utilisent le modèle appliqué seulement s'il n'est ni `UNVERIFIED` ni `INCONNU`. Sinon ils utilisent le modèle demandé. Un modèle non attesté n'est pas proposé comme modèle appliqué.

Libellés ajoutés, sans inventer une activité pour une opération inconnue :

- `nora.generate_reply` : Génération d'une réponse par Nora
- `public_web.isolated_search` : Recherche web publique
- `audio.composer_dictation` : Transcription d'une dictée
- `embeddings.derived_query` : Embedding d'une recherche dérivée
- opération inconnue : le code technique est conservé

La page FinOps a `width: 100%`, `max-width: 1358px`, marges automatiques. À une fenêtre de 1680 px, cela vise un contenu de 1358 px dans la colonne principale, avec des marges équilibrées. Les largeurs plus petites se réduisent. Aucun nouveau dashboard.

Les totaux historiques du diagnostic restent des références, pas des valeurs attendues : DEV 470 brutes, 133 retenues, 132 partielles, 1 inconnue, 0,31075915 USD ; RECETTE 1808 brutes, 714 retenues, 672 partielles, 42 inconnues, 5,57987181 USD.

Limites tarifaires inchangées : les identifiants Luna, Terra et Sol sont des noms produit Studio, pas des slugs publics attestés. Le cache manquant laisse l'entrée au prix non caché et la couverture PARTIAL. Le raisonnement et l'écriture de cache ne sont pas tarifés. La dictée à 0,017 USD/min reste un tarif de cadrage, hors catalogue cognitif. Une estimation n'est pas une facture.

## 5. Résultats déterministes

Frontière utilisée : `runNoraCognitiveTurn` et `runCognitiveConductor`, avec `generateReply` substitué. Pas de second Runner. Pas d'appel fournisseur.

| Cas | Résultat | Preuve |
|---|---|---|
| C01 demande simple | PASS | un seul appel, `gpt-6-luna@medium`, disposition COMPLETE |
| C02 Luna vers Terra | PASS | second appel `gpt-6.1-terra@medium` |
| C03 vers Sol | PASS | second appel `gpt-6.2-sol@high` dans le parcours de désescalade |
| C04 désescalade | PASS | troisième appel `gpt-6-luna@medium` |
| C05 effort seul | PASS | second appel `gpt-6-luna@low` |
| C06 couple conjoint | PASS | Luna medium vers Sol high |
| C07 maintien | PASS | CONTINUE sans nouvelle proposition reste sur Terra medium |
| C08 refus | PASS | Luna high refusé, `generateNoraReply` non appelé, suspension et message sans substitution |
| C09 proposition sans travail restant | PASS | COMPLETE plus Sol n'ouvre pas de second appel |
| C10 plusieurs segments | PASS | Luna medium, Sol high, puis Luna medium dans le même tour |
| C11 reprise après interruption | NON PROUVÉ | le checkpoint conserve l'état ; aucun test d'interruption processus n'a été ajouté |
| C12 Nora et spécialiste | NON PROUVÉ | aucune nouvelle mission spécialisée n'a été exercée dans ce lot |
| C13 qualification indisponible | PASS | page découverte, message technique, aucun travail créé |
| C14 absence de cognitiveWorkId | NON REJOUÉ | le contrat existant est conservé ; pas de nouveau test d'attribution dans ce lot |
| C15 budgets, fences, D6/D7/D9 | PARTIEL | le refus n'émet pas ; la continuation nue reste arrêtée par le conducteur ; la suite d'autorité complète n'a pas été rejouée |

Suites exécutées, 52 tests PASS :

- `tests/unit/ml5-luna-first-allocation.test.ts`
- `tests/unit/ml5-finops-usage-projection.test.ts`
- `tests/unit/ml5-web-initial-qualification-continuity.test.ts`
- `tests/unit/ml5-cognitive-resource-suspend-turn.test.ts`
- `tests/unit/ml5-c16-cognitive-integration.test.ts`

Les trois tests C16 qui tombaient avant l'assertion recevaient un `getCognitiveWork` sans `resources`. Le mock porte maintenant `segmentCalls: 0`. Les oracles de ces tests n'ont pas été modifiés.

`tests/unit/ml5-c2-c4-restitution-conductor.test.ts` échoue déjà sur HEAD : `getCognitiveWork` n'est pas simulé et la base répond introuvable. Ce fichier n'a pas été modifié. Avec un mock, l'oracle de restitution ne passerait pas non plus, parce que les jetons du segment restent un reliquat et ne sont pas encore dans l'enveloppe cumulée au moment du contrôle. Ce point n'a pas été corrigé dans ce lot.

Typecheck global, lint global, suite PostgreSQL complète et build de production n'ont pas été relancés. Le build DEV publié `LAgowTj62v4Q-czFB5ZGl` n'a pas été remplacé.

## 6. UX

Le serveur DEV publié sur le port 3100 était arrêté. Le build `.next` de retour arrière n'a pas été reconstruit. Un `next dev` temporaire a servi le candidat sur le port 3199, répertoire `.next-qa`, puis a été arrêté.

Mesures sur `/settings/consumption`, session API invalide sur ce serveur isolé, donc les quatre cartes et le détail d'un travail n'ont pas reçu de données :

- fenêtre 1680 px : page 1357 px, bord gauche 284 px, `max-width` calculé 1358 px. Cela correspond au rail et à des marges d'environ 38 px.
- fenêtre 1280 px : page 957 px. Le plafond ne force pas 1358 px.
- fenêtre 390 px : page 358 px, bord gauche 16 px, pas de défilement horizontal.

Il n'y a pas de capture avant de l'ancien plafond 1180 px, parce que ce serveur était arrêté. Le détail d'un travail n'a pas été ouvert. La réserve visuelle sur les données et le second écran reste ouverte.

## 7. Qualification naturelle — non lancée

Aucun appel fournisseur, aucun Git write métier, aucun Cursor REAL, aucun Notion, aucun dispatch.

Proposition pour un GO d'émission Morris, au plus quatre tours, sur un projet d'essai contrôlable, hors projet Notion :

- A. Une question simple. Attendu observable : Luna medium, une génération, réponse directe.
- B. Une analyse avec interdépendances et contradictions. Attendu observable : Nora peut proposer Terra ou Sol avant le travail restant. Sol n'est pas obligatoire.
- C. Un travail qui devient plus simple avant la restitution. Attendu observable : possibilité de désescalade.
- D. Une mission spécialisée seulement si le travail la justifie. Pas de mission pour contourner l'allocation.

Enveloppe proposée, non armée : 4 tours, 8 requêtes fournisseur cumulées, 200 000 jetons cumulés, réserve de sortie, plafond 2 USD. Si l'enveloppe s'arrête avant la fin, le rapport devra dire exactement ce qui reste à qualifier.

Si Nora reste sur Luna medium pour un travail qui justifie objectivement une autre ressource, le défaut sera dans le mécanisme de proposition, pas dans un classement lexical à ajouter.

B2 reste OPEN. La présence d'événements `allocation.proposal` ne suffit pas.

## 8. Fichiers lus pendant le cycle

Sources de méthode et de gouvernance demandées par le mandat, lues pour cadrer le lot : guide de routage, template d'exécution, SEF, roadmap, nommage, environnements, versioning, décisions de conduite et de délégation, contrats fonctionnel et technique d'allocation, contrats d'observabilité, dossier et contrats du chantier FinOps, architecture et suivi de la délégation, contrats UX FinOps.

Fichiers de code relus pour la correction : `run-nora-cognitive-turn.ts`, `cognitive-conductor.ts`, `cognitive-policy.ts`, `cognitive-work.ts`, `cognitive-work-attachment.ts`, `nora-adapter.ts`, `usage-projection.ts`, `usage-read-service.ts`, les panneaux et le CSS FinOps, et les tests cités.

## 9. Fichiers modifiés

Aucun fichier créé dans le dépôt projet. Review pack réinitialisé : `.tmp-sfia-review/chatgpt-review.md`.

Fichiers modifiés : voir le diff stat et le diff complet ci-dessous.

## 10. Garde-fous

RECETTE non modifiée. Schéma 033 DEV et 032 RECETTE inchangés. Version `0.0.0-dev`. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Aucune migration. Aucune doctrine, SEF, méthode, politique de ressources ou autorité modifiée. Export PostgreSQL historique non modifié et non recopié. Aucune donnée d'activité utilisateur nouvelle publiée. Projet non poussé.

## 11. Review pack

1. Date et heure : 2026-12-15 09:12 CET
2. Local Git Truth Check : section 1
3. Fichiers lus : section 8
4. Actions réalisées : sections 3 et 4
5. Fichiers créés / modifiés : section 9 et diff
6. Diff stat : 16 fichiers, +224 / -61
7. Validations : section 5
8. Garde-fous : section 10
9. Review pack réinitialisé en début de cycle : oui
10. Review pack mis à jour : oui, mono-cycle
11. Niveau : full
12. Complété avant rapport final, pas de stub : confirmé
13. Cycle courant seulement : confirmé
14. Ouverture review pack : confirmé
15. Réserves : section 12
16. Décisions Morris : section 13
17. Couverture du contenu : modified + diff complet. Aucun fichier source créé. synthesis only : non
18. Review Handoff Git : required ; publish-in-cycle ; push L3 borné oui ; source `.tmp-sfia-review/chatgpt-review.md` ; branche `sfia/review-handoff` ; fichier `sfia-review-handoff/latest-chatgpt-review.md`. Distant avant : `52bf2cbe5e152e9f38b213a41c20438988711c57`. Distant après : le commit créé par cette publication.
19. Verdict : section 14
20. Fake / Real : les tests d'allocation utilisent un `generateReply` substitué. La frontière REAL est l'émission fournisseur, non exercée. DETERMINISTIC PROVEN n'est pas présenté comme READY FOR REAL. BEHAVIOR PROVEN n'est pas revendiqué.

## 12. Réserves

- B2 OPEN. Qualification naturelle non faite.
- C11, C12, C14 et la suite d'autorité C15 ne sont pas prouvés dans ce lot.
- Le filtre SQL `UNVERIFIED` n'a pas de test PostgreSQL nouveau.
- Le plafond 1358 px est mesuré. Les cartes et le détail n'ont pas été rendus : session API invalide sur le serveur isolé. Pas de capture avant.
- Les deux tests de restitution C2/C4 restent rouges sur HEAD pour une raison antérieure.
- Le candidat n'est ni commité, ni servi, ni promu. Le retour arrière DEV reste le build `LAgowTj62v4Q-czFB5ZGl`.
- Les tarifs publics des modèles fournisseur exacts ne sont pas attestés au-delà du catalogue interne.

## 13. Décisions Morris requises

Oui.

- GO Git spécifique pour publier ce candidat sur `feat/next-observability-finops`. Non consommé.
- GO d'émission pour au plus quatre tours naturels, avec l'enveloppe de la section 7. Non consommé.
- Aucune acceptation Morris n'est prononcée.

## 14. Verdict

FINOPS AND ADAPTIVE ALLOCATION — IMPLEMENTED — DETERMINISTIC VALIDATION RESULTS REPORTED — READY FOR INDEPENDENT REVIEW.

BEHAVIOR PROVEN : non. B2 OPEN.

ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. NOT ADOPTED.

Capacité suivante : réception de l'ensemble 3, qualification intégrée TRA-01, puis N08 sous les gates applicables.

> **Instruction ChatGPT obligatoire :**
>
> Avant de répondre à Morris sur ce rapport, ChatGPT doit consulter le fichier Git suivant :
>
> branche : `sfia/review-handoff`
> fichier : `sfia-review-handoff/latest-chatgpt-review.md`
>
> ChatGPT doit relire le handoff, le candidat exact publié si un GO Git a été consommé, les diffs et les preuves. Vérifier indépendamment l'allocation cognitive et la cohérence FinOps. Ne pas prononcer l'acceptation Morris.
>
> ChatGPT doit vérifier la cohérence avec le rapport Cursor, notamment le cycle et le profil, la branche projet, le HEAD initial et final, la base main, les sources consultées, les fichiers créés ou modifiés, les diffs, les validations, le statut Git, les réserves, les décisions Morris, le verdict, puis le commit et la vérification distante du handoff.
>
> Après cette vérification, ChatGPT doit produire une synthèse globale du cycle pour Morris : objectif et périmètre ; actions réellement réalisées ; résultats et validations ; risques et réserves ; distinction entre observations, recommandations et décisions déjà validées ; verdict ChatGPT ; prochaine décision attendue de Morris.
>
> Si le handoff est absent, obsolète, incomplet ou synthesis-only : REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING.
>
> Si le fichier distant reste ancien : REVIEW HANDOFF INCOMPLETE — CANONICAL REMOTE NOT UPDATED.
>
> Le rapport Cursor seul ne remplace pas le handoff Git.

## 15. Diff stat

```
...allocation-cognitive-recherche-web-et-finops.md |  2 +
.../observabilite-et-finops/suivi-construction.md  | 12 +++-
.../construction/delivery-history.md               | 10 +++
.../components/finops/FinOpsConsumptionPanel.tsx   |  4 +-
.../components/finops/FinOpsWorkDetailPanel.tsx    |  3 +-
.../src/components/finops/finops-consumption.css   |  4 +-
.../domains/conversation/cognitive-conductor.ts    | 17 +++--
.../conversation/cognitive-work-attachment.ts      |  5 +-
.../web/src/domains/conversation/nora-adapter.ts   |  2 +-
.../conversation/run-nora-cognitive-turn.ts        | 82 +++++++++++++++-------
.../web/src/domains/finops/usage-projection.ts     | 17 +++++
.../web/src/domains/finops/usage-read-service.ts   | 35 +++++++--
.../unit/ml5-c16-cognitive-integration.test.ts     |  3 +
.../ml5-cognitive-resource-suspend-turn.test.ts    |  5 ++
.../tests/unit/ml5-finops-usage-projection.test.ts | 17 +++++
.../tests/unit/ml5-luna-first-allocation.test.ts   | 67 +++++++++++++-----
16 files changed, 224 insertions(+), 61 deletions(-)
```

## 16. Diff complet

Le diff suivant est celui de l'arbre de travail au moment du rapport. Les espaces de fin de ligne éventuellement présents dans le diff Git sont retirés du handoff pour le contrôle de publication. Le contenu fonctionnel des lignes est inchangé.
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
index b40c8feb3..6dbf5e83e 100644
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
+Implémenté dans l'arbre de travail, base `5cdf5c0d`. Non commité, non poussé, non servi. Le build DEV publié reste `LAgowTj62v4Q-czFB5ZGl`. RECETTE inchangée.
+
+Le défaut v0.2 reste Luna medium. Depuis le commit de délégation `8bd4c59f`, `continueWork` était forcé à faux : une proposition n'ouvrait pas le segment suivant. Le conducteur n'ouvre désormais un segment supplémentaire que si la qualification continue et que Studio admet un couple différent. Une réponse complète ne relance pas. Une proposition d'effort seul est enregistrée. Un refus sans ressource déjà admise suspend, avec le message existant, sans émission. Le catalogue n'est pas élargi. Les usages historiques Terra et Sol ne sont pas une preuve d'escalade.
+
+La carte de couverture affiche la complétude des estimations. Le filtre de modèle ignore `UNVERIFIED`. Les opérations connues ont un libellé. La largeur de page est 1 358 px. Le moteur de tarif n'est pas reconstruit. Les totaux historiques du diagnostic restent des références, pas des valeurs attendues.
+
+52 tests unitaires ciblés PASS. La qualification naturelle LIVE n'a pas été lancée. B2 reste OPEN tant que cette qualification n'est pas faite sous GO d'émission. Prochaine capacité : réception de l'ensemble 3, qualification intégrée TRA-01, puis N08 sous les gates applicables.

 Les sections suivantes sont les snapshots historiques de construction, pas l'identité runtime actuelle.

diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 9354b277b..fea67fa2a 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,13 @@
+## ÉTAT COURANT CANDIDAT — 15/12/2026 — ensemble 3 local, non publié
+
+Candidat local sur `5cdf5c0d7857485fd8df24bb905c8f5d23be4760`, non commité, non poussé, non servi. Le build DEV publié reste `LAgowTj62v4Q-czFB5ZGl`, source `8c04f9b9`. RECETTE non modifiée. Version `0.0.0-dev`. NO RELEASE.
+
+Allocation : un travail nominal v0.2 démarre sur Luna medium. Une qualification qui continue et propose un couple différent est admise avant le segment suivant du même tour. Une réponse complète ne relance pas. Une proposition d'effort seul est tracée et appliquée. Un couple refusé sans maintien suspend le travail, sans appel fournisseur et sans substitution. La cause du Luna observé depuis le 9 décembre est le défaut opérationnel Luna-first déjà en place, plus l'arrêt systématique après un segment (`continueWork` forcé à faux au commit de délégation `8bd4c59f`). Le catalogue v0.2 est inchangé depuis la référence du 8 décembre. Les usages Terra et Sol antérieurs correspondent au défaut `legacy_sol` ou à un autre chemin, pas à une escalade adaptative démontrée.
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
index f4f311e43..c4302625c 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
@@ -581,10 +581,9 @@ export async function runCognitiveConductor(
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
@@ -627,7 +626,15 @@ export async function runCognitiveConductor(
       suspendReason = againNow.reason ?? "GLOBAL_BUDGET_EXHAUSTED";
       break;
     }
-    break;
+    // Only an admitted resource change opens the next segment. A bare CONTINUE
+    // stops here: the Runner already held the tool loop.
+    if (
+      !(segment.resourcesDelta?.limits ?? []).includes(
+        "RESOURCE_CHANGE_CONTINUATION",
+      )
+    ) {
+      break;
+    }
   }

   // C17: only a real global envelope exhaustion poisons sufficiency as BUDGET_EXHAUSTED.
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
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
index 8f56c5503..cca9b4842 100644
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
@@ -1564,6 +1565,32 @@ export async function runNoraCognitiveTurn(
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
+  const seededPolicy =
+    seededFromProbe &&
+    (seededFromProbe.modelRequested !== probeHeld.modelId ||
+      seededFromProbe.effortRequested !== probeHeld.effort) &&
+    !seededFromProbe.reasonCodes.includes(
+      "RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION",
+    )
+      ? seededFromProbe
+      : null;
+
   const runConductorOnce = (workId: string | null | undefined, forceNew: boolean) =>
     runCognitiveConductor({
     pilotId: input.pilotId,
@@ -1618,17 +1645,13 @@ export async function runNoraCognitiveTurn(
         return fallback;
       };
       let base =
-        segmentIndex === 0 && input.policyOverride
-          ? input.policyOverride
+        segmentIndex === 0 && (seededPolicy || input.policyOverride)
+          ? seededPolicy ?? input.policyOverride!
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
@@ -1636,10 +1659,7 @@ export async function runNoraCognitiveTurn(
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
@@ -1647,10 +1667,7 @@ export async function runNoraCognitiveTurn(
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
@@ -1841,7 +1858,10 @@ export async function runNoraCognitiveTurn(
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
@@ -1926,7 +1946,7 @@ export async function runNoraCognitiveTurn(
         !probeConsumed &&
         !hasPriorAcquis &&
         !attachmentProbeUsed &&
-        !attachmentQualProbeRan
+        !seededPolicy
       ) {
         probeConsumed = true;
         reply = probeReply;
@@ -2088,7 +2108,8 @@ export async function runNoraCognitiveTurn(
           reply.usage?.provenance !== "substituted-accounting";
       }
       const observedProposal = reply.qualification?.proposedCognitiveModel ?? null;
-      if (observedProposal && input.conversationId && input.turnCommandId) {
+      const observedEffort = reply.qualification?.proposedCognitiveEffort ?? null;
+      if ((observedProposal || observedEffort) && input.conversationId && input.turnCommandId) {
         try {
           const { appendActivityEvent } = await import("./activity-projection");
           await appendActivityEvent({
@@ -2099,13 +2120,13 @@ export async function runNoraCognitiveTurn(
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
@@ -2185,11 +2206,19 @@ export async function runNoraCognitiveTurn(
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
+      const resourceChange =
+        (proposedModel != null && proposedModel !== policy.modelRequested) ||
+        (proposedEffort != null && proposedEffort !== policy.effortRequested);
+      const continueWork =
+        !technicalFailure &&
+        !technicalBoundary &&
+        reply.qualification?.workDisposition === "CONTINUE" &&
+        resourceChange;
       const usage = usageFromReply(reply);
       const remainder = segmentTokenRemainder({
         replyUsesDurableIncorporation,
@@ -2238,6 +2267,7 @@ export async function runNoraCognitiveTurn(
                   usage.outputTokens,
                 ),
           limits: [
+            ...(continueWork ? ["RESOURCE_CHANGE_CONTINUATION"] : []),
             ...(probeCarry.unknownUnreconciled || probeCarry.partialUnreconciled
               ? ["COGNITIVE_USAGE_UNRECONCILED"]
               : []),
diff --git a/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts b/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
index b399e73c0..d0f8ab1cb 100644
--- a/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
@@ -154,6 +154,23 @@ export function finOpsSliceModelLabel(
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
index b79a358d2..ec88fd7ce 100644
--- a/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
@@ -101,8 +101,18 @@ function baseObservationWhere(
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
@@ -228,18 +238,33 @@ export async function loadFinOpsFilterOptions(pilotId: string) {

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
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts
index 2a87488a2..88f6b90ad 100644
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
@@ -186,6 +187,22 @@ describe("ML5 E06 — FinOps usage projection", () => {
     expect(formatModelBreakdownCost({ costUsd: 1.2, coverage: "PARTIAL" })).toContain("1,20");
   });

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
index aeb597ee1..2dd16576b 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-luna-first-allocation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-luna-first-allocation.test.ts
@@ -82,7 +82,7 @@ describe("DEV Luna-first allocation path", () => {
     process.env.SFIA_COGNITIVE_ADMISSION_MODE = "operational";
     process.env.SFIA_COG_PROVISIONAL_POLICY = "v0.2";
     listCognitiveWorksForPreparation.mockResolvedValue([]);
-    getCognitiveWork.mockResolvedValue(null);
+    getCognitiveWork.mockImplementation(async (input: { workId: string }) => works.get(input.workId) ?? null);
     heartbeatCognitiveWork.mockResolvedValue(true);
     releaseCognitiveWorkLease.mockResolvedValue(undefined);
     const works = new Map<string, Record<string, unknown>>();
@@ -151,30 +151,46 @@ describe("DEV Luna-first allocation path", () => {
     });
   }

-  it("keeps the initial Luna admission when a later model is proposed", async () => {
+  it("finishes a simple request on Luna without a second call", async () => {
     const seen: string[] = [];
     await turn(async (input) => {
-      const policy = input.policyOverride;
-      seen.push(`${policy?.modelRequested}@${policy?.effortRequested}`);
-      if (seen.length === 1) {
-        expect(policy?.reasonCodes).toContain("COG_INITIAL_LUNA_FIRST_DEV");
-        return reply({ model: "gpt-6.1-terra", effort: "medium", disposition: "CONTINUE" });
-      }
+      seen.push(
+        `${input.policyOverride?.modelRequested}@${input.policyOverride?.effortRequested}`,
+      );
       return reply({ disposition: "COMPLETE" });
     });
     expect(seen).toEqual(["gpt-6-luna@medium"]);
+  });

-    seen.length = 0;
+  it("keeps the admitted couple when the reply continues without a new proposal", async () => {
+    const seen: string[] = [];
     await turn(async (input) => {
       seen.push(
         `${input.policyOverride?.modelRequested}@${input.policyOverride?.effortRequested}`,
       );
+      if (seen.length === 1) {
+        return reply({ model: "gpt-6.1-terra", effort: "medium", disposition: "CONTINUE" });
+      }
       return reply({ disposition: "CONTINUE" });
     });
-    expect(seen).toEqual(["gpt-6-luna@medium"]);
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
+      }
+      return reply({ disposition: "COMPLETE" });
+    });
+    expect(seen).toEqual(["gpt-6-luna@medium", "gpt-6.1-terra@medium"]);
   });

-  it("does not start another generation to apply a proposed effort", async () => {
+  it("applies an effort-only proposal on the next segment of the same turn", async () => {
     const seen: string[] = [];
     await turn(async (input) => {
       seen.push(
@@ -185,15 +201,32 @@ describe("DEV Luna-first allocation path", () => {
       }
       return reply({ disposition: "COMPLETE" });
     });
-    expect(seen).toEqual(["gpt-6-luna@medium"]);
+    expect(seen).toEqual(["gpt-6-luna@medium", "gpt-6-luna@low"]);
+  });

-    seen.length = 0;
+  it("does not open a segment when the proposal has no remaining work", async () => {
+    const seen: string[] = [];
     await turn(async (input) => {
-      seen.push(
-        `${input.policyOverride?.modelRequested}@${input.policyOverride?.effortRequested}`,
-      );
-      return reply({ model: "gpt-6-luna", effort: "high", disposition: "CONTINUE" });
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
