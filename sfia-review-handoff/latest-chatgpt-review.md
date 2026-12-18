# SFIA Studio Next — Macro-lot réactivité des lectures de bilans

| Champ | Valeur |
| --- | --- |
| Date | 2026-12-18, Europe/Paris |
| Cycle | Delivery projet, EVOL, Critical, R5 / ML5 |
| Branche | fix/next-git-native-capabilities |
| HEAD publié | 80aa36971547737699405677067c29937129bd08 |
| Arbre | 884f728cd96931c763996c8a1d0087ce754dd864 |
| Base documentaire | c6156b89193ac78b7fe4ec1caf6ccaef87cfabb5 |
| Runtime diagnostic | 343bd8b60facc84e5d35e05eb527b0008c3196a9 |
| Classe | NO RELEASE |

## 1. Objectif

Restaurer la réactivité applicative quand un projet accumule des bilans, sans changer le raisonnement de Nora ni ses modèles.

## 2. Git Truth

Workspace `/Users/morris/Projects/sfia-wt-next-git-native-capabilities`. Remote `mcleland147/sfia-workspace`. HEAD initial `343bd8b60` était ancêtre de `c6156b891`. Fast-forward documentaire uniquement : `19a055627` puis `c6156b891`. Aucun rebase, aucun reset. Commit technique `80aa36971` poussé en fast-forward sur `fix/next-git-native-capabilities`. Fichiers non suivis restants : `.tmp-sfia-review/` uniquement.

## 3. Architecture avant / après

Avant : `listMessages` et `listTurnProjections` relisaient chaque tour, puis `readRealizationBilan` enchaînait accès Studio et sources dérivées. Le POST appelait cette lecture avant le conducteur, sans frontière de cache. La même résolution GitHub était rejouée pour chaque source.

Après :

- O1. Deux frontières courtes : préparation du tour, puis projection finale des messages. Le conducteur est dehors. `beforeRead` ouvre une frontière neuve après la mutation de test.
- O2. Dans une frontière, un bilan, les tours d'une conversation et un dépôt Git ne sont résolus qu'une fois. Les sources CONSULTED et PARTIAL sont vérifiées en parallèle. `visited` est revendiqué avant le premier await.
- O3. `readRealizationBilanAvailability` ne renvoie pas le texte. Un bilan absent s'arrête avant les contrôles de sources.
- O5. `listMessagesForCognitiveContext` applique les mêmes masques et la même rédaction, sans horloge d'activité. `selectRecentMessagesForContext` est inchangé.
- O6. `gitRepositoryReadAuthorized` est mutualisé dans la frontière. Un échec reste fail-closed jusqu'à la requête suivante.
- O4. Aucune migration. Index existants utilisés. Voir section 6.

## 4. Mesures

Environnement : lecture seule de la base RECETTE `sfia_next_recette_ml4` via le code `80aa36971`, processus de bench isolé, pas le serveur :3200. Trois échantillons. GitHub réel sur la première lecture de chaque frontière.

Ouverture froide, une frontière par appel (`bench-project-context.mts`) :

| Projet | Bilans | Contexte projet ms | Messages ms | Tours ms |
| --- | ---: | ---: | ---: | ---: |
| Intervenio | 0 | 151 (baseline) | 47 | 28 |
| Atlas avant | 4 | 1188 | 1227 | 1076 |
| Atlas après | 4 | 963 | 804 | 794 |

Frontière unique, première lecture puis réutilisation (`bench-phase.mts`) :

| Projet | Cognitif première lecture | Messages réutilisés | Tours dans la frontière | Contexte après la première lecture |
| --- | ---: | ---: | ---: | ---: |
| Atlas | 1055 | 59 | 44 | 151 |
| Procura | 838 | 66 | 41 | 145 |
| Intervenio | 27 | 26 | 16 | 93 |

Atlas, compteurs de la frontière : 20 loads, 153 reuses. Intervenio : 1 load, 9 reuses.

| Indicateur | Baseline | Après | Cible | Verdict |
| --- | ---: | ---: | ---: | --- |
| Pré-conducteur | 60,06 s | 1,06 s | ≤ 2 s | Tenue |
| Messages dans la même frontière | 1,23 s | 0,06 s | ≤ 500 ms | Tenue |
| Ouverture froide | 1,19 s | 0,96 s | ≤ 500 ms | Non tenue |
| Tours froids | 1,08 s | 0,79 s | ≤ 500 ms | Non tenue |
| Événement vers affichage | non mesuré | non mesuré navigateur | ≤ 2 s | Non prouvé LIVE |

La part froide restante est la revalidation GitHub de la requête. Elle n'est pas mise en cache au-delà de la frontière.

## 5. Activité progressive

`appendActivityEvent` de l'objectif provisoire reste après la préparation et avant `runNoraCognitiveTurn`. Le client interroge déjà l'activité pendant le POST (`followTurnActivity`, 800 ms). Le goulot de 60 s est ramené vers 1 s, donc le premier événement peut être persisté pendant que Nora travaille. Aucune activité fictive n'a été ajoutée. Aucun parcours navigateur authentifié n'a envoyé de message. `/login` DEV répond 200. ATLAS-021 n'est pas clos.

## 6. Index PostgreSQL

Index présents sur RECETTE, alignés sur `schema.ts` : messages `(conversation_id)`, `(conversation_id, ordinal)` ; tours `(conversation_id, client_turn_key)`, `(conversation_id, status)` ; qualifications `(attempt_id)` unique et `(project_id)` ; activités `(turn_command_id)`, `(turn_command_id, sequence)`.

`EXPLAIN` d'une lecture de tours par conversation : Index Scan sur `conversation_turn_commands_conv_status_idx`. `EXPLAIN ANALYZE` n'a pas été exécuté sur RECETTE. Aucun index proposé. INDEX STRATEGY SUFFICIENT FOR TESTED SCOPE.

## 7. Tests

- `tests/unit/request-resolution-phase.test.ts` : 3 PASS. Une phase ne réutilise pas la précédente.
- `tests/unit/activity-purpose.test.ts` et `bilan-draft.test.ts` : PASS dans le même run (20 tests, 3 fichiers).
- `realization-bilan.pg.test.ts` ciblé : partage de résolution, 12 lectures d'un même bilan, équivalence du contexte cognitif. 3 PASS. Le fichier complet : 22 PASS au premier run de non-régression du fichier bilan.
- `studio-c3-finalization.pg.test.ts` : T3, S1, R02 et la fin de T2 échouent aussi sur `c6156b891` sans ce correctif. Échecs préexistants, non introduits ici.
- Typecheck : aucune erreur dans les fichiers du lot. Des erreurs historiques restent dans d'autres tests d'intégration.
- Build production : PASS. Durée environ 106 s.

## 8. Runtime

| Env | URL | SHA | BUILD_ID | Processus | Base |
| --- | --- | --- | --- | --- | --- |
| DEV | http://127.0.0.1:3100 | 80aa36971547737699405677067c29937129bd08 | zCbnkZ3ap_YeLyaP6E8bK | PID 8634 | 127.0.0.1:5433 / sfia_next_dev |
| RECETTE | http://127.0.0.1:3200 | 343bd8b60facc84e5d35e05eb527b0008c3196a9 | O3TNWOhvwAjpvpjtNyILW | PID 5159, inchangé | 127.0.0.1:5434 / sfia_next_recette_ml4 |

`/login` DEV 200 en 0,11 s. `/login` RECETTE 200 et contient encore `O3TNWOhvwAjpvpjtNyILW`, pas le nouveau build. Aucune écriture RECETTE, aucun redémarrage RECETTE, aucun message Nora.

Le `.env.local` du worktree de construction pointe DEV. Le bench a utilisé l'environnement RECETTE dans un processus séparé, en lecture.

## 9. Gates

| Gate | État |
| --- | --- |
| G1 Git et ENV-01 | Tenue. RECETTE non servie par le nouveau code. |
| G2 O1 | Tenue. Frontières courtes. |
| G3 O2 | Tenue. 153 réutilisations pour 20 charges sur Atlas. |
| G4 O3 | Tenue. Pas de second stockage. |
| G5 O5 | Tenue sur le test d'équivalence de texte. |
| G6 O6 | Tenue dans la requête. Pas de cache durable. |
| G7 Performances | Partiel. 2 s tenu. 500 ms froid non tenu. |
| G8 Scalabilité | Partiel. Le coût suit les dépendances uniques, pas le nombre de tours. Jeu 100–150 bilans non construit. |
| G9 O4 | Tenue. Aucune migration. |
| G10 Activité | Partiel. Chaîne applicative corrigée. LIVE non observé. |
| G11–G13 | Contrôles inchangés dans leur règle. Documentation du cadrage complétée sans réécrire la décision Morris. |
| G14 | Candidat `80aa36971` sur la branche et DEV :3100. |
| G15 | Handoff publié dans ce cycle. |
| G16 | RECETTE préservée. |
| G17 | Réserves ci-dessous. |

## 10. Réserves

- Ouverture froide Atlas 963 ms, au-dessus de 500 ms, à cause de la revalidation GitHub.
- Pas de fixture de 100 à 150 bilans.
- ATLAS-020 et ATLAS-021 restent ouverts jusqu'à une requalification Morris, idéalement en usage.
- Échecs préexistants de `studio-c3-finalization.pg.test.ts`.
- Navigateur : page de login seulement.

## 11. Décisions Morris

1. Accepter le candidat DEV pour revue, ou demander un autre traitement de la revalidation GitHub sans cache durable.
2. Maintenir, assouplir ou confirmer la cible froide de 500 ms.
3. Ne pas reprendre N08 tant que le LIVE progressif n'est pas revu.
4. RECETTE seulement après un GO distinct.

## 12. Verdict Cursor

READY FOR REVIEW WITH RESERVES

Le pré-conducteur n'est plus le goulot de 60 s. Les cibles froides de 500 ms ne sont pas tenues. ATLAS-020 et ATLAS-021 ne sont pas clos. N08 n'est pas prête. ML5, R5, R6 et l'adoption ne sont pas prononcés. NO RELEASE.

## 13. Diff du lot

```
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index d7d9b0f3b..54b5816c5 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 18/12/2026 — Conformité orchestration cognitive Nora (DEV local)
+## ÉTAT COURANT — 18/12/2026 — Réactivité des lectures de bilans (DEV)
+
+delivery_id ATLAS-BILAN-READ-PERFORMANCE-20261218. Macro-lot O1/O2/O3/O5/O6 sur `fix/next-git-native-capabilities`. Les résolutions de bilan, de tours et de dépôt Git sont mutualisées dans une frontière de requête qui se ferme avant le conducteur. Le contexte cognitif reprend la même rédaction que l'affichage, sans horloge d'activité. Étude d'index : plans déjà indexés, aucune migration. RECETTE non livrée et non mutée. ATLAS-020/021 restent ouverts : la cible froide de 500 ms n'est pas tenue à cause de la revalidation GitHub par requête ; le pré-conducteur Atlas passe d'environ 60 s à environ 1,1 s. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT HISTORIQUE — 18/12/2026 — Conformité orchestration cognitive Nora (DEV local)

 delivery_id N07-NORA-ORCHESTRATION-20261218. Sur `fix/next-git-native-capabilities` : suppression de `executeRealizationToolPlan`, des prélectures `conductRealizationAnalysis`, du parcours `d8-nora-*` et de l'injection de checklist D8 ; convergence de `analyzePersistedRealization` vers le conducteur commun avec indisponibilité explicite hors fournisseur LIVE ; correction projection activité `read_held_production` vs `git-file`. Chaîne gouvernée exécutée sur PostgreSQL synthétique :5436. L'avis passe par le conducteur réel avec le fournisseur simulé au bord du test. RECETTE non basculée dans ce cycle : le bilan navigateur a été composé, pas envoyé. N07 LIVE REQUALIFICATION PENDING. NO RELEASE.

diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 3ae44270a..3d0477c32 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -9,8 +9,8 @@
 | Sujet | État | Dépendance / prochain gate |
 |---|---|---|
 | ATLAS-019 — inventaire incomplet | OPEN, non bloquant pour N07 cognitif | Qualification propriétaire distincte ; exactitude cognitive ne vaut pas complétude d'inventaire. |
-| ATLAS-020 — latence après création de bilans | OPEN BLOCKING | Mesures et cause à établir avant contrat correctif. |
-| ATLAS-021 — absence de progression visible en cours de travail | OPEN BLOCKING | Localisation du délai et preuve LIVE progressive. |
+| ATLAS-020 — latence après création de bilans | OPEN BLOCKING — correctif candidat, non clos | Macro-lot O1/O2/O3/O5/O6 implémenté. Pré-conducteur Atlas ~1,1 s (cible 2 s). Ouverture froide encore au-dessus de 500 ms à cause de la revalidation GitHub par requête. |
+| ATLAS-021 — absence de progression visible en cours de travail | OPEN BLOCKING — goulot pré-conducteur traité, LIVE non clos | L'annonce d'activité est persistée après la préparation et avant le conducteur. Preuve navigateur LIVE réservée à Morris. |
 | Bilan / cognition | ACCEPTED WITH RESERVES, scénario exercé | Profondeur/initiative, activité historique `tcmd_8a2d6b9d` et statut INCOMPLETE des handoffs non résolus ; pas d'acceptation générale. |

 PERF-01 historique Procura accepté en usage seulement, métriques non mesurées ; le constat Atlas ne retire pas rétroactivement cette réception étroite. Le volet performances TRA-01 reste à instruire, notamment la question des requêtes/cache si les mesures l'identifient. Ne pas traiter les symptômes comme preuve de cause.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
index e43d0af3d..1e7ada301 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
@@ -165,8 +165,8 @@ Statuts OPEN / INVESTIGATING / FIX CANDIDATE / RETEST / CLOSED / ACCEPTED WITH R
 | ATLAS-018-OBS-01 | 17/12 — retest 5432b798, commit ba704c73 | V2 architecture générale publiée par erreur au chemin prévu pour le complément V1 ; l'effet Git est réel et la mauvaise sélection reconnue par Nora. La cause cognitive/contextuelle est plausible, non établie. Après consultation explicite de la V1 puis accord, remplacement au même chemin par 0daabe3ce (V1 avec préambule). | Intégrité de sélection : majeure, non bloquante pour continuation sous vigilance Pilote ; contenu exact D4 non prouvé | Réserve ouverte ; vérifier identité, révision et contenu avant publication importante, contrôler le fichier distant ; diagnostiquer si récurrence. | OPEN — correction du contenu distant observée, pas de correction code ni preuve d'équivalence octet à octet D4. |
 | ATLAS-018-OBS-02 | 17/12 — retest 5432b798, commit 0daabe3ce | Interface : « La restitution de Nora n'a pas intégré le résultat de l'opération. Vous pouvez reprendre votre échange. » malgré commit réel et référence Publications Studio visible. | Restitution dégradée, effet réalisé ; non bloquante pour continuation | Vérifier le résultat propriétaire avant toute relance ; rapprocher ATLAS-005 sans présumer une cause commune. Exit : restitution fidèle du résultat et des limites, sans double publication. | OPEN — cause inconnue, aucune correction demandée à ce stade. |
 | ATLAS-019 | 18/12 — N07 LIVE, bilan Atlas | Inventaire Studio de productions : deux sur trois alors que le commit contient les trois ; Nora les retrouve indépendamment. | Majeure, non bloquante pour la réception cognitive N07 au périmètre exercé | Comparer inventaire propriétaire et productions au SHA exact ; établir la cause, réconcilier la restitution si nécessaire, sans créer de production implicite. | OPEN — cause inconnue ; complétude propriétaire non prouvée. |
-| ATLAS-020 | 18/12 — après création de bilans, RECETTE | Dégradation de la réactivité applicative constatée par Morris ; durée et attribution non mesurées. | BLOCKING pour la poursuite N08 | Diagnostic causal distinct ; baseline et mesures par parcours, croissance des données, régression ou préexistant ; exit : réactivité démontrée sous charge représentative sans régression fonctionnelle/cognitive. | OPEN BLOCKING — aucune cause établie. |
-| ATLAS-021 | 18/12 — activité LIVE, RECETTE | Activités non visibles progressivement pendant le travail de Nora ; restitution de progression dégradée constatée par Morris. | BLOCKING pour la poursuite N08 | Instrumenter l'émission, transport, projection et rendu ; exit : visibilité progressive démontrée pendant un travail réel, sans duplication ni perte de traces. | OPEN BLOCKING — aucune cause établie. |
+| ATLAS-020 | 18/12 — après création de bilans, RECETTE | Dégradation de la réactivité applicative constatée par Morris. Cause : lectures répétées de bilan et résolutions GitHub hors frontière de requête. Correctif candidat : mutualisation par phase. Pré-conducteur Atlas ~1,1 s. Ouverture froide ~1,0 s, au-dessus de 500 ms. | BLOCKING pour la poursuite N08 | Exit : réactivité démontrée en usage, y compris ouverture froide si Morris maintient 500 ms, sans régression. | OPEN BLOCKING — correctif candidat, non clos. |
+| ATLAS-021 | 18/12 — activité LIVE, RECETTE | Activités non visibles progressivement. Le délai pré-conducteur (~60 s sans cache) empêchait la persistance du premier événement. Ce goulot est traité. Le LIVE pendant le travail n'est pas rejoué. | BLOCKING pour la poursuite N08 | Exit : visibilité progressive pendant un travail réel, sans activité fictive. | OPEN BLOCKING — goulot applicatif traité, preuve LIVE absente. |
 | ATLAS-011-OBS-01 | 17/12 — Publications Studio, fiches Infos | Deux publications au même nom v1.md, commits/blobs distincts et vérifiés ; les fiches ne montrent pas clairement le titre interne et l'identité de la révision D4. | UX/traçabilité — réserve non bloquante | Amélioration ultérieure si utile : distinguer document interne, révision et chemin Git sans altérer l'historique. | OPEN — la présence des références ne suffit pas à attester le rattachement D4 en base. |

 Identifiants ATLAS-001, ATLAS-002… à attribuer au constat, sans réutiliser les IDs historiques. Détail en sous-section si nécessaire. Préserver la chronologie, distinguer fait/hypothèse ; un FAIL suivi d'un PASS ne supprime pas le FAIL historique.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/cadrage-correctif-performances-bilans.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/cadrage-correctif-performances-bilans.md
index 5772524c4..f337549ee 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/cadrage-correctif-performances-bilans.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/cadrage-correctif-performances-bilans.md
@@ -64,3 +64,27 @@ Sources : [campagne Atlas](README.md), [dossier de qualification](../dossier-qua
 ATLAS-020/021 OPEN BLOCKING ; N07 cognitif ACCEPTED WITH RESERVES ; N08 interne SUSPENDUE ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; NOT ADOPTED.

 Suite : mandat Cursor SFIA v2.6 distinct, régularisation Git locale (le diagnostic n'avait pas résolu le commit documentaire 19a055627), construction intégrée, publication candidat DEV et handoff FULL, revue ChatGPT, gate Morris avant RECETTE, qualification LIVE et GO Morris avant reprise N08. Le GO documentaire ne vaut ni exécution technique ni promotion/PR/merge. Etat local NON OBSERVÉ par ChatGPT.
+
+## 6. Résultat d'implémentation — 18/12/2026
+
+La décision des sections 1 à 5 est inchangée. Le macro-lot ajoute des frontières de lecture, sans nouvelle persistance ni cache durable de droits.
+
+- O1 : `runWithRequestResolutionCache` borne la préparation du tour et la projection finale. Le conducteur n'est pas inclus dans cette frontière. Un changement de droit pendant le tour, y compris le crochet `beforeRead`, ouvre une nouvelle frontière.
+- O2 : un bilan, un instantané de tours et un verdict de dépôt sont réutilisés dans la frontière. Les sources CONSULTED/PARTIAL d'un bilan sont vérifiées en parallèle, avec un ensemble `visited` revendiqué avant le premier await.
+- O3 : `readRealizationBilanAvailability` ne renvoie pas le texte. L'absence de bilan s'arrête avant les contrôles de sources. La restriction reste celle de la lecture canonique.
+- O5 : `listMessagesForCognitiveContext` applique les mêmes masques et la même rédaction que l'affichage, sans horloge d'activité.
+- O6 : `gitRepositoryReadAuthorized` mutualise une référence dans la frontière. L'échec reste fail-closed pour cette frontière et est rejoué à la requête suivante.
+- O4 : les lectures de messages, tours, qualifications et activités utilisées ici sont déjà indexées. `EXPLAIN` sur RECETTE montre un Index Scan pour les tours d'une conversation. Aucun index nouveau. Aucune migration.
+
+Mesures RECETTE en lecture seule, après correctif, 3 échantillons, médiane :
+
+| Indicateur | Baseline | Après | Cible | Verdict |
+|---|---:|---:|---:|---|
+| Pré-conducteur Atlas (`listMessagesForCognitiveContext`, première lecture de la frontière) | 60,06 s | 1,06 s | ≤ 2 s | Tenue |
+| Messages suivants dans la même frontière | 1,23 s | 0,06 s | ≤ 500 ms | Tenue |
+| Ouverture froide `getOwnedProjectContext` | 1,19 s | 0,96 s | ≤ 500 ms | Non tenue |
+| Intervenio, 0 bilan, contexte cognitif | 0,05 s environ | 0,03 s | — | Pas de régression visible |
+
+La part froide restante est la revalidation GitHub exigée à chaque requête. La mutualiser au-delà de la requête conserverait un droit révoqué. Ce n'est pas fait.
+
+ATLAS-020 et ATLAS-021 restent OPEN. Le LIVE progressif n'est pas clos par ces mesures de service. N08 reste suspendue. NO RELEASE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index 0d1ea7949..c9a707aab 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -13,8 +13,8 @@ Candidat runtime reçu : `343bd8b60facc84e5d35e05eb527b0008c3196a9`, arbre `ec77
 | Réserve / anomalie | État au 18/12 | Sortie attendue |
 |---|---|---|
 | ATLAS-019 — inventaire de productions | OPEN, non bloquante pour N07 cognitif | Inventaire confronté aux trois fichiers exacts ; cause et restitution qualifiées. |
-| ATLAS-020 — latence applicative après bilans | OPEN BLOCKING | Diagnostic causal et mesures reproductibles ; réactivité requalifiée sans régression. |
-| ATLAS-021 — activité non visible progressivement | OPEN BLOCKING | Progression démontrée pendant un travail réel, sans perte ni duplication. |
+| ATLAS-020 — latence applicative après bilans | OPEN BLOCKING — correctif candidat | Lectures mutualisées par phase de requête. Cible 2 s du pré-conducteur tenue sur Atlas RECETTE en lecture seule. Cible 500 ms d'ouverture froide non tenue : revalidation GitHub par requête. |
+| ATLAS-021 — activité non visible progressivement | OPEN BLOCKING — cause pré-conducteur traitée | Chaîne réelle d'événement conservée. Affichage pendant un travail LIVE non requalifié par Morris. |

 **Réserves conservées.** Cause de l'activité historique `read_held_production` sur `tcmd_8a2d6b9d` non établie ; statut contractuel INCOMPLETE des handoffs métier non recalculé ; profondeur et initiative cognitive encore perfectibles. B1 : progrès prouvé sur le seul scénario exercé ; B2 : étude comparative allocation Luna/Terra/Sol distincte, non réalisée ici. Les réserves N01–N06, Git ATLAS-011/018 et la réconciliation historique Atlas V2 (#710) restent selon leur statut propre.

diff --git a/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/messages/route.ts b/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/messages/route.ts
index afe2c2f56..fbe58d940 100644
--- a/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/messages/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/messages/route.ts
@@ -1,6 +1,7 @@
 import { NextResponse } from "next/server";
 import { requireStudioSession } from "@/domains/identity/session";
 import { listMessages, postUserMessageAndNora } from "@/domains/conversation/service";
+import { runWithRequestResolutionCache } from "@/domains/integrations/request-resolution-cache";
 import { studioErrorResponse } from "@/lib/http-errors";
 import { emitObs, newRequestId } from "@/lib/observability";

@@ -9,7 +10,9 @@ export async function GET(_: Request, ctx: { params: Promise<{ preparationId: st
   try {
     const session = await requireStudioSession();
     const { preparationId } = await ctx.params;
-    const messages = await listMessages(session.pilotId, preparationId);
+    const messages = await runWithRequestResolutionCache(() =>
+      listMessages(session.pilotId, preparationId),
+    );
     return NextResponse.json({ messages, requestId });
   } catch (e) {
     const mapped = studioErrorResponse(e);
@@ -83,7 +86,9 @@ export async function POST(req: Request, ctx: { params: Promise<{ preparationId:
         requestId,
       },
     );
-    const messages = await listMessages(session.pilotId, preparationId);
+    const messages = await runWithRequestResolutionCache(() =>
+      listMessages(session.pilotId, preparationId),
+    );
     // Pass through factual flags from the turn — never force humanDecisionCreated=false.
     return NextResponse.json({
       ...result,
diff --git a/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/route.ts b/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/route.ts
index 55fafa6d7..fb5ee1bcd 100644
--- a/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/route.ts
@@ -6,6 +6,7 @@ import {
 } from "@/domains/preparation/service";
 import { classifyPilotPatchWrite } from "@/domains/preparation/projection";
 import { listMessages } from "@/domains/conversation/service";
+import { runWithRequestResolutionCache } from "@/domains/integrations/request-resolution-cache";
 import { getAwaitingMissionForPreparation } from "@/domains/conversation/intent-conduction";
 import { listDocuments } from "@/domains/document/service";
 import { listKnowledge } from "@/domains/knowledge/service";
@@ -15,14 +16,21 @@ export async function GET(_: Request, ctx: { params: Promise<{ preparationId: st
   try {
     const session = await requireStudioSession();
     const { preparationId } = await ctx.params;
-    const data = await getPreparationContext(session.pilotId, preparationId);
-    const msgs = await listMessages(session.pilotId, preparationId);
-    const docs = await listDocuments(session.pilotId, preparationId);
-    const knowledge = await listKnowledge(session.pilotId, preparationId);
-    // Structured awaiting mission — never parse Nora message text for binding.
-    const awaitingMission = await getAwaitingMissionForPreparation(
-      session.pilotId,
-      preparationId,
+    const { data, msgs, docs, knowledge, awaitingMission } = await runWithRequestResolutionCache(
+      async () => {
+        const loaded = await getPreparationContext(session.pilotId, preparationId);
+        const messages = await listMessages(session.pilotId, preparationId);
+        const documents = await listDocuments(session.pilotId, preparationId);
+        const knowledgeRows = await listKnowledge(session.pilotId, preparationId);
+        const mission = await getAwaitingMissionForPreparation(session.pilotId, preparationId);
+        return {
+          data: loaded,
+          msgs: messages,
+          docs: documents,
+          knowledge: knowledgeRows,
+          awaitingMission: mission,
+        };
+      },
     );
     return NextResponse.json({
       ...data,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
index f37f3f158..66190c02b 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
@@ -434,20 +434,8 @@ async function canonicalBilanAvailability(input: {
   projectId: string;
   attemptId: string;
 }): Promise<{ bilanAvailable: boolean; bilanFingerprint: string | null; bilanStateFingerprint: string | null }> {
-  const { readRealizationBilan } = await import("@/domains/proofs/realization-bilan");
-  const read = await readRealizationBilan(input);
-  if (!read.found || read.restricted || !("bilan" in read)) {
-    return {
-      bilanAvailable: false,
-      bilanFingerprint: read.found && read.restricted ? read.contentFingerprint : null,
-      bilanStateFingerprint: null,
-    };
-  }
-  return {
-    bilanAvailable: true,
-    bilanFingerprint: read.bilan.contentFingerprint,
-    bilanStateFingerprint: read.bilan.stateFingerprint,
-  };
+  const { readRealizationBilanAvailability } = await import("@/domains/proofs/realization-bilan");
+  return readRealizationBilanAvailability(input);
 }

 function empty(
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 17f0a3d5d..3c45fc935 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -47,6 +47,7 @@ import {
 import {
   dependentSelectionRestricted,
   attemptIdsIntroducedByStoredTurn,
+  loadConversationTurnSnapshots,
   maskDependentTurn,
   mergeMobilizedAttemptIds,
   redactRestrictedText,
@@ -55,6 +56,7 @@ import {
   withheldAssistantMessageIds,
   withheldDerivedStatements,
 } from "@/domains/knowledge/derived-consultation";
+import { runWithRequestResolutionCache } from "@/domains/integrations/request-resolution-cache";
 import { getDocumentRevision, listDocuments } from "@/domains/document/service";
 import {
   admitDocumentCommand,
@@ -524,7 +526,11 @@ export async function probeSiblingOwnerEffects(input: {
   }
 }

-export async function listMessages(pilotId: string, preparationId: string) {
+async function projectConversationMessages(
+  pilotId: string,
+  preparationId: string,
+  options: { activityClocks: boolean },
+) {
   // READ ≠ COMMAND: listing must not dispatch Git or mutate effects.
   const ctx = await getPreparationContext(pilotId, preparationId);
   if (!ctx.conversation) return [];
@@ -533,35 +539,19 @@ export async function listMessages(pilotId: string, preparationId: string) {
     .from(messages)
     .where(eq(messages.conversationId, ctx.conversation.id))
     .orderBy(asc(messages.ordinal));
-  const turns = await db
-    .select({
-      id: conversationTurnCommands.id,
-      assistantMessageId: conversationTurnCommands.assistantMessageId,
-      status: conversationTurnCommands.status,
-      createdAt: conversationTurnCommands.createdAt,
-    })
-    .from(conversationTurnCommands)
-    .where(eq(conversationTurnCommands.conversationId, ctx.conversation.id));
+  const turns = await loadConversationTurnSnapshots(ctx.conversation.id);
   const turnByAssistant = new Map(
     turns
       .filter((turn) => turn.assistantMessageId)
       .map((turn) => [turn.assistantMessageId as string, turn]),
   );
   let messageCloses = new Map<string, string>();
-  const messageTurnIds = [...turnByAssistant.values()].map((turn) => turn.id);
-  if (messageTurnIds.length > 0) {
+  if (options.activityClocks && turnByAssistant.size > 0) {
     try {
       const { readStampedActivityClock } = await import("./activity-projection");
-      const stamped = await db
-        .select({
-          id: conversationTurnCommands.id,
-          resultJson: conversationTurnCommands.resultJson,
-        })
-        .from(conversationTurnCommands)
-        .where(inArray(conversationTurnCommands.id, messageTurnIds));
-      for (const row of stamped) {
-        const clock = readStampedActivityClock(row.resultJson);
-        if (clock.closedAt) messageCloses.set(row.id, clock.closedAt);
+      for (const turn of turnByAssistant.values()) {
+        const clock = readStampedActivityClock(turn.resultJson);
+        if (clock.closedAt) messageCloses.set(turn.id, clock.closedAt);
       }
     } catch {
       messageCloses = new Map();
@@ -622,6 +612,19 @@ export async function listMessages(pilotId: string, preparationId: string) {
   });
 }

+/** Display projection: messages, restriction masking and activity clocks. */
+export async function listMessages(pilotId: string, preparationId: string) {
+  return projectConversationMessages(pilotId, preparationId, { activityClocks: true });
+}
+
+/**
+ * Cognitive context only. Same redaction and withheld replies as the display projection.
+ * Activity clocks are a display concern and are not loaded here.
+ */
+export async function listMessagesForCognitiveContext(pilotId: string, preparationId: string) {
+  return projectConversationMessages(pilotId, preparationId, { activityClocks: false });
+}
+
 /**
  * R05 — READ-ONLY durable turn lookup by clientTurnKey.
  * Never reserves, never calls Nora, never mutates. Used by cognitive recovery
@@ -760,21 +763,9 @@ export async function lookupDurableTurnByClientKey(
 export async function listTurnProjections(pilotId: string, preparationId: string) {
   const ctx = await getPreparationContext(pilotId, preparationId);
   if (!ctx.conversation) return [];
-  const rows = await db
-    .select({
-      id: conversationTurnCommands.id,
-      assistantMessageId: conversationTurnCommands.assistantMessageId,
-      status: conversationTurnCommands.status,
-      createdAt: conversationTurnCommands.createdAt,
-      resultJson: conversationTurnCommands.resultJson,
-    })
-    .from(conversationTurnCommands)
-    .where(
-      and(
-        eq(conversationTurnCommands.conversationId, ctx.conversation.id),
-        eq(conversationTurnCommands.ownerPilotId, pilotId),
-      ),
-    );
+  const rows = (await loadConversationTurnSnapshots(ctx.conversation.id)).filter(
+    (row) => row.ownerPilotId === pilotId,
+  );
   const out = [];
   for (const row of rows) {
     if (!row.assistantMessageId || !row.resultJson) continue;
@@ -1640,13 +1631,16 @@ export async function postUserMessageAndNora(
     parseStructuredDossierComposerAttachment(content)?.attemptId ||
     null;
   if (hintedAttempt && ctx.project?.id) {
-    continuity = await resolveRealizationContinuityContext({
-      pilotId,
-      projectId: ctx.project.id,
-      attemptId: hintedAttempt,
-      observedSnapshotRef: opts?.realizationAttachment?.observedSnapshotRef ?? null,
-      observedQualificationId: opts?.realizationAttachment?.observedQualificationId ?? null,
-    });
+    const projectId = ctx.project.id;
+    continuity = await runWithRequestResolutionCache(() =>
+      resolveRealizationContinuityContext({
+        pilotId,
+        projectId,
+        attemptId: hintedAttempt,
+        observedSnapshotRef: opts?.realizationAttachment?.observedSnapshotRef ?? null,
+        observedQualificationId: opts?.realizationAttachment?.observedQualificationId ?? null,
+      }),
+    );
   }
   const clientTurnKey =
     opts?.clientTurnKey?.trim() ||
@@ -1857,25 +1851,30 @@ export async function postUserMessageAndNora(
   const pilotageEffectRecords: TurnPilotageEffect[] = [];
   let conversationalHumanDecisionCreated = false;

-  const existing = await listMessages(pilotId, preparationId);
-  if (hintedAttempt && ctx.project?.id) {
-    continuity = await resolveRealizationContinuityContext({
+  const refreshContinuity = async () =>
+    resolveRealizationContinuityContext({
       pilotId,
-      projectId: ctx.project.id,
-      attemptId: hintedAttempt,
+      projectId: ctx.project!.id,
+      attemptId: hintedAttempt!,
       observedSnapshotRef: opts?.realizationAttachment?.observedSnapshotRef ?? null,
       observedQualificationId: opts?.realizationAttachment?.observedQualificationId ?? null,
     });
-    if (continuityMutationHook.beforeRead) {
-      await continuityMutationHook.beforeRead();
-      continuity = await resolveRealizationContinuityContext({
-        pilotId,
-        projectId: ctx.project.id,
-        attemptId: hintedAttempt,
-        observedSnapshotRef: opts?.realizationAttachment?.observedSnapshotRef ?? null,
-        observedQualificationId: opts?.realizationAttachment?.observedQualificationId ?? null,
-      });
+  // Preparation boundary only. It closes before the conductor, so a long cognitive
+  // turn does not keep a stale authorization map.
+  const prep = await runWithRequestResolutionCache(async () => {
+    const loaded = await listMessagesForCognitiveContext(pilotId, preparationId);
+    if (!hintedAttempt || !ctx.project?.id || continuityMutationHook.beforeRead) {
+      return { loaded, continuity };
     }
+    return { loaded, continuity: await refreshContinuity() };
+  });
+  const existing = prep.loaded;
+  if (hintedAttempt && ctx.project?.id && continuityMutationHook.beforeRead) {
+    continuity = await runWithRequestResolutionCache(() => refreshContinuity());
+    await continuityMutationHook.beforeRead();
+    continuity = await runWithRequestResolutionCache(() => refreshContinuity());
+  } else {
+    continuity = prep.continuity;
   }
   const recentContext = selectRecentMessagesForContext(existing, reserved.userMessageId);
   const contextMessages = recentContext.included;
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/request-resolution-cache.ts b/projects/sfia-studio-next/web/src/domains/integrations/request-resolution-cache.ts
index edc80a509..ae895bd2e 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/request-resolution-cache.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/request-resolution-cache.ts
@@ -7,8 +7,11 @@ type ResolutionStore = {
 };

 /**
- * One map for the current request. A later request starts empty, so a revoked
- * right is seen again. This is not a durable permission cache.
+ * One map for the current request phase. A later request, or a new phase after a
+ * relevant change, starts empty, so a revoked right is seen again.
+ * Do not wrap a multi-minute cognitive turn in one boundary: open a boundary for
+ * the preparation reads, close it before the conductor, and open another for the
+ * final conversation projection. This is not a durable permission cache.
  */
 const store = new AsyncLocalStorage<ResolutionStore>();

diff --git a/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts b/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts
index 0521d9ac4..51712a04f 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts
@@ -51,18 +51,28 @@ async function gateRead(pilotId: string, projectId: string, repositoryRef: strin
   return resolved.repo;
 }

-/** Local read right for a repository ref (owner/repo or internal id). Does not download file content. */
+/**
+ * Local read right for a repository ref (owner/repo or internal id). Does not download file content.
+ * Repeated checks of the same ref share one resolution inside the current request boundary only.
+ * A provider failure stays fail-closed for that boundary and is retried on the next request.
+ */
 export async function gitRepositoryReadAuthorized(input: {
   pilotId: string;
   projectId: string;
   repositoryId: string;
 }): Promise<boolean> {
-  try {
-    await gateRead(input.pilotId, input.projectId, input.repositoryId);
-    return true;
-  } catch {
-    return false;
-  }
+  const { cachedResolution } = await import("./request-resolution-cache");
+  return cachedResolution(
+    `git-read:${input.pilotId}:${input.projectId}:${input.repositoryId}`,
+    async () => {
+      try {
+        await gateRead(input.pilotId, input.projectId, input.repositoryId);
+        return true;
+      } catch {
+        return false;
+      }
+    },
+  );
 }

 /**
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts b/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
index a330f9821..45fcfd5f5 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
@@ -225,6 +225,27 @@ async function recordedBilanRestrictedNow(pilotId: string, attemptId: string): P
   return isCanonicalBilanRestricted({ pilotId, projectId: attempt.projectId, attemptId });
 }

+/**
+ * Turn rows for one conversation, shared by message projection, turn projection and restriction walks
+ * inside the current request-resolution boundary. Outside a boundary each call reads again.
+ */
+export async function loadConversationTurnSnapshots(conversationId: string) {
+  const { cachedResolution } = await import("@/domains/integrations/request-resolution-cache");
+  return cachedResolution(`conv-turn-snapshots:${conversationId}`, () =>
+    db
+      .select({
+        id: conversationTurnCommands.id,
+        assistantMessageId: conversationTurnCommands.assistantMessageId,
+        status: conversationTurnCommands.status,
+        createdAt: conversationTurnCommands.createdAt,
+        ownerPilotId: conversationTurnCommands.ownerPilotId,
+        resultJson: conversationTurnCommands.resultJson,
+      })
+      .from(conversationTurnCommands)
+      .where(eq(conversationTurnCommands.conversationId, conversationId)),
+  );
+}
+
 /** A turn whose own binding, an introduced source, or its recorded bilan can no longer be restituted. */
 export async function dependentSelectionRestricted(
   pilotId: string,
@@ -245,13 +266,7 @@ export async function withheldAssistantMessageIds(
   pilotId: string,
   conversationId: string,
 ): Promise<Set<string>> {
-  const turns = await db
-    .select({
-      assistantMessageId: conversationTurnCommands.assistantMessageId,
-      resultJson: conversationTurnCommands.resultJson,
-    })
-    .from(conversationTurnCommands)
-    .where(eq(conversationTurnCommands.conversationId, conversationId));
+  const turns = await loadConversationTurnSnapshots(conversationId);
   const verdict = new Map<string, boolean>();
   const masked = new Set<string>();
   for (const turn of turns) {
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
index b48b1045b..9a4f84b8d 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
@@ -239,7 +239,7 @@ function planContract(planJson: string): { contractId: string | null; contractVe
   }
 }

-export async function readRealizationBilan(input: { pilotId: string; projectId: string; attemptId: string }) {
+async function readRealizationBilanUncached(input: { pilotId: string; projectId: string; attemptId: string }) {
   const row = (
     await db
       .select()
@@ -277,6 +277,43 @@ export async function readRealizationBilan(input: { pilotId: string; projectId:
   };
 }

+/**
+ * Canonical read. Within one request-resolution boundary the same attempt is assessed once.
+ * A later request starts empty, so a revoked right is seen again. This is not a durable cache.
+ */
+export async function readRealizationBilan(input: { pilotId: string; projectId: string; attemptId: string }) {
+  const { cachedResolution } = await import("@/domains/integrations/request-resolution-cache");
+  return cachedResolution(
+    `bilan-read:${input.pilotId}:${input.projectId}:${input.attemptId}`,
+    () => readRealizationBilanUncached(input),
+  );
+}
+
+/**
+ * Metadata for continuity: existence, restriction and fingerprints.
+ * Does not return the canonical text. A missing bilan stops before access and source walks.
+ * Fingerprints of a restricted bilan stay those already returned by the canonical read.
+ */
+export async function readRealizationBilanAvailability(input: {
+  pilotId: string;
+  projectId: string;
+  attemptId: string;
+}): Promise<{ bilanAvailable: boolean; bilanFingerprint: string | null; bilanStateFingerprint: string | null }> {
+  const read = await readRealizationBilan(input);
+  if (!read.found || read.restricted || !("bilan" in read)) {
+    return {
+      bilanAvailable: false,
+      bilanFingerprint: read.found && read.restricted ? read.contentFingerprint : null,
+      bilanStateFingerprint: null,
+    };
+  }
+  return {
+    bilanAvailable: true,
+    bilanFingerprint: read.bilan.contentFingerprint,
+    bilanStateFingerprint: read.bilan.stateFingerprint,
+  };
+}
+
 /** True when the canonical bilan exists and its text must not be restituted. The row stays. */
 export async function isCanonicalBilanRestricted(input: {
   pilotId: string;
@@ -761,6 +798,7 @@ async function sourceRefRestricted(
   if (attemptId) {
     if (attemptId === targetAttemptId) return false;
     if (visited.has(attemptId)) return false;
+    visited.add(attemptId);
     const { resolveStudioRestitutionAccess } = await import("./studio-qualification");
     const access = await resolveStudioRestitutionAccess({ pilotId, projectId, attemptId });
     const sdkPiece = /:(?:sdk)(?:$|[:@])/.test(trimmed);
@@ -777,7 +815,7 @@ async function sourceRefRestricted(
         .limit(1)
     )[0];
     const nested = other ? parseBilan(other.markdown) : null;
-    if (nested && await derivedSourcesRestricted(nested, pilotId, projectId, attemptId, visited)) return true;
+    if (nested && await consultedSourcesRestricted(nested, pilotId, projectId, attemptId, visited, true)) return true;
     return false;
   }
   const git = /^git-(?:file|pdf|pr|pr-files|commit|repo):([^:@]+)/.exec(trimmed);
@@ -810,21 +848,46 @@ async function sourceRefRestricted(
   return true;
 }

-async function derivedSourcesRestricted(
+async function consultedSourcesRestricted(
   bilan: RealizationBilan,
   pilotId: string,
   projectId: string,
   targetAttemptId: string,
-  visited: Set<string> = new Set(),
+  visited: Set<string>,
+  alreadyClaimed: boolean,
 ): Promise<boolean> {
   if (bilan.consulted == null) return false;
-  if (visited.has(targetAttemptId)) return false;
-  visited.add(targetAttemptId);
-  for (const source of bilan.consulted) {
-    if (source.coverage !== "CONSULTED" && source.coverage !== "PARTIAL") continue;
-    if (await sourceRefRestricted(source.ref, pilotId, projectId, targetAttemptId, visited, source.versionOrSha)) return true;
+  if (!alreadyClaimed) {
+    if (visited.has(targetAttemptId)) return false;
+    visited.add(targetAttemptId);
   }
-  return false;
+  const sources = bilan.consulted.filter(
+    (source) => source.coverage === "CONSULTED" || source.coverage === "PARTIAL",
+  );
+  if (sources.length === 0) return false;
+  const verdicts = await Promise.all(
+    sources.map((source) =>
+      sourceRefRestricted(
+        source.ref,
+        pilotId,
+        projectId,
+        targetAttemptId,
+        visited,
+        source.versionOrSha,
+      ),
+    ),
+  );
+  return verdicts.some(Boolean);
+}
+
+async function derivedSourcesRestricted(
+  bilan: RealizationBilan,
+  pilotId: string,
+  projectId: string,
+  targetAttemptId: string,
+  visited: Set<string> = new Set(),
+): Promise<boolean> {
+  return consultedSourcesRestricted(bilan, pilotId, projectId, targetAttemptId, visited, false);
 }

 export function heldSdkContentFingerprint(live: Record<string, unknown> | null | undefined): string | null {
diff --git a/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
index f21c1f736..3a156c1b2 100644
--- a/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
@@ -36,12 +36,13 @@ import {
   consultRealizationBilan,
   fingerprintBilanAdmission,
   readRealizationBilan,
+  readRealizationBilanAvailability,
   recoverPersistedBilan,
   writeRealizationBilan,
 } from "@/domains/proofs/realization-bilan";
 import { admitConsultationExtension } from "@/domains/conversation/consultation-budget";
 import { readRecordedRealization } from "@/domains/conversation/realization-discovery-tools";
-import { listMessages, listTurnProjections, postUserMessageAndNora } from "@/domains/conversation/service";
+import { listMessages, listMessagesForCognitiveContext, listTurnProjections, postUserMessageAndNora } from "@/domains/conversation/service";
 import { registerScriptedRealizationBilan, clearScriptedRealizationBilans, readRealizationBilanPage } from "@/domains/conversation/realization-bilan-tool";
 import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
 import { resolutionStats, runWithRequestResolutionCache } from "@/domains/integrations/request-resolution-cache";
@@ -1474,4 +1475,59 @@ describe("canonical realization bilan", () => {
     });
     expect(again?.loads ?? 0).toBeGreaterThan(0);
   });
+
+  it("reuses one canonical bilan assessment across repeated readers in the same boundary", async () => {
+    const world = await seed();
+    const created = await recordBilan({
+      ...world,
+      write: { operation: "create", ...body },
+      turnFence: await fenceFor(world),
+    });
+    expect(created.result).toBe("created");
+    const stats = await runWithRequestResolutionCache(async () => {
+      for (let index = 0; index < 12; index += 1) {
+        const view = await readRealizationBilan(world);
+        expect(view.found && !view.restricted).toBe(true);
+      }
+      const availability = await readRealizationBilanAvailability(world);
+      expect(availability.bilanAvailable).toBe(true);
+      expect(availability.bilanStateFingerprint).toEqual(expect.any(String));
+      expect(availability).not.toHaveProperty("synthesis");
+      return resolutionStats();
+    });
+    expect(stats?.reuses ?? 0).toBeGreaterThanOrEqual(12);
+    const fresh = await runWithRequestResolutionCache(async () => {
+      await readRealizationBilan(world);
+      return resolutionStats();
+    });
+    expect(fresh?.reuses ?? 0).toBe(0);
+  });
+
+  it("aligns cognitive context text with the display projection without activity clocks", async () => {
+    const world = await seed();
+    await db.insert(messages).values([
+      {
+        id: newId("msg"),
+        conversationId: world.conversationId,
+        role: "user",
+        content: "Question de continuité.",
+        status: "COMPLETE",
+        ordinal: 1,
+      },
+      {
+        id: newId("msg"),
+        conversationId: world.conversationId,
+        role: "assistant",
+        content: "Réponse conservée.",
+        status: "COMPLETE",
+        ordinal: 2,
+      },
+    ]);
+    const display = await listMessages(world.pilotId, world.preparationId);
+    const cognitive = await listMessagesForCognitiveContext(world.pilotId, world.preparationId);
+    expect(cognitive.map((message) => ({ id: message.id, content: message.content, status: message.status }))).toEqual(
+      display.map((message) => ({ id: message.id, content: message.content, status: message.status })),
+    );
+    expect(cognitive.every((message) => message.activityClosedAt == null)).toBe(true);
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/request-resolution-phase.test.ts b/projects/sfia-studio-next/web/tests/unit/request-resolution-phase.test.ts
new file mode 100644
index 000000000..b803fd508
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/request-resolution-phase.test.ts
@@ -0,0 +1,55 @@
+import { describe, expect, it } from "vitest";
+import {
+  cachedResolution,
+  resolutionStats,
+  runWithRequestResolutionCache,
+} from "@/domains/integrations/request-resolution-cache";
+
+describe("request resolution phases", () => {
+  it("does not reuse a verdict from a previous phase", async () => {
+    let loads = 0;
+    const first = await runWithRequestResolutionCache(async () => {
+      await cachedResolution("right", async () => {
+        loads += 1;
+        return "allowed";
+      });
+      return resolutionStats();
+    });
+    const second = await runWithRequestResolutionCache(async () => {
+      const value = await cachedResolution("right", async () => {
+        loads += 1;
+        return "revoked";
+      });
+      return { value, stats: resolutionStats() };
+    });
+    expect(first?.loads).toBe(1);
+    expect(first?.reuses).toBe(0);
+    expect(second.value).toBe("revoked");
+    expect(second.stats?.reuses).toBe(0);
+    expect(loads).toBe(2);
+  });
+
+  it("reuses a verdict only inside the active phase", async () => {
+    const stats = await runWithRequestResolutionCache(async () => {
+      await cachedResolution("repo", async () => "authorized");
+      await cachedResolution("repo", async () => "authorized");
+      await cachedResolution("repo", async () => "authorized");
+      return resolutionStats();
+    });
+    expect(stats).toEqual({ loads: 1, reuses: 2 });
+  });
+
+  it("keeps a nested phase from seeing the outer map", async () => {
+    const result = await runWithRequestResolutionCache(async () => {
+      await cachedResolution("outer", async () => "a");
+      const nested = await runWithRequestResolutionCache(async () => {
+        const value = await cachedResolution("outer", async () => "b");
+        return { value, stats: resolutionStats() };
+      });
+      return { nested, outer: resolutionStats() };
+    });
+    expect(result.nested.value).toBe("b");
+    expect(result.nested.stats).toEqual({ loads: 1, reuses: 0 });
+    expect(result.outer).toEqual({ loads: 1, reuses: 0 });
+  });
+});
```

## 14. Script de mesure `bench-phase.mts`

```
/**
 * Read-only. One request boundary: first read pays GitHub revalidation,
 * second read shows the local cost once resolutions are shared.
 */
import { performance } from "node:perf_hooks";
import { listMessages, listMessagesForCognitiveContext, listTurnProjections } from "@/domains/conversation/service";
import { getOwnedProjectContext } from "@/domains/preparation/project-context";
import { runWithRequestResolutionCache, resolutionStats } from "@/domains/integrations/request-resolution-cache";
import { db } from "@/db/client";
import { preparationProjectLinks } from "@/db/schema";
import { eq } from "drizzle-orm";

const pilotId = process.env.BENCH_PILOT_ID!;
const projectId = process.env.BENCH_PROJECT_ID!;
const prep = (
  await db
    .select({ preparationId: preparationProjectLinks.preparationId })
    .from(preparationProjectLinks)
    .where(eq(preparationProjectLinks.projectId, projectId))
    .limit(1)
)[0];
if (!prep) throw new Error("no preparation");

const samples = [];
for (let i = 0; i < 3; i += 1) {
  const started = performance.now();
  const measured = await runWithRequestResolutionCache(async () => {
    const t0 = performance.now();
    await listMessagesForCognitiveContext(pilotId, prep.preparationId);
    const cognitive = Math.round(performance.now() - t0);
    const t1 = performance.now();
    await listMessages(pilotId, prep.preparationId);
    const messages = Math.round(performance.now() - t1);
    const t2 = performance.now();
    await listMessages(pilotId, prep.preparationId);
    const messagesReuse = Math.round(performance.now() - t2);
    const t3 = performance.now();
    await listTurnProjections(pilotId, prep.preparationId);
    const turns = Math.round(performance.now() - t3);
    const t4 = performance.now();
    await getOwnedProjectContext(pilotId, projectId);
    const project = Math.round(performance.now() - t4);
    return { cognitive, messages, messagesReuse, turns, project, stats: resolutionStats() };
  });
  samples.push({ ...measured, boundaryMs: Math.round(performance.now() - started) });
}

function median(values: number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)]!;
}

console.log(
  JSON.stringify(
    {
      projectId,
      preparationId: prep.preparationId,
      samples,
      median: {
        cognitive: median(samples.map((sample) => sample.cognitive)),
        messages: median(samples.map((sample) => sample.messages)),
        messagesReuse: median(samples.map((sample) => sample.messagesReuse)),
        turns: median(samples.map((sample) => sample.turns)),
        project: median(samples.map((sample) => sample.project)),
      },
    },
    null,
    2,
  ),
);
process.exit(0);
```

## 15. Instruction ChatGPT

Avant de répondre à Morris, lire `sfia/review-handoff` : `sfia-review-handoff/latest-chatgpt-review.md`. Vérifier le SHA `80aa36971547737699405677067c29937129bd08`, le build DEV `zCbnkZ3ap_YeLyaP6E8bK`, l'absence de changement RECETTE, les mesures, et le fait que 500 ms froid n'est pas tenu. Produire une revue indépendante. Ne pas déduire une réception de ce rapport seul.
