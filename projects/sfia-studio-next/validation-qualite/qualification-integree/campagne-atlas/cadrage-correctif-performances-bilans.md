# Cadrage et décision — Réactivité applicative et lectures des bilans

**18 décembre 2026 — Morris : trajectoire et contenu de cadrage VALIDATED, GO Git documentaire explicite.** R5 / ML5 — ATLAS-020 et ATLAS-021. Cadrage initial conservé ; correctif IMPLEMENTED et reçu fonctionnellement (voir §9), NOT ADOPTED.

## 1. Contexte et diagnostic

La campagne Atlas reproduit la dégradation observée sur Procura après création et accumulation des bilans canoniques : ouverture et navigation ralenties, démarrage apparent de Nora retardé, puis disparition de la progression LIVE (réponse et historique des activités restitués ensemble en fin de travail). La durée cognitive intrinsèque n'est pas le problème visé.

Le [diagnostic Cursor du 18/12](https://github.com/mcleland147/sfia-workspace/blob/91391c4abfe3132c9582d7659332b6a84fb38b9a/sfia-review-handoff/latest-chatgpt-review.md), sur le runtime 343bd8b60facc84e5d35e05eb527b0008c3196a9, établit la répétition des lectures de bilan et des résolutions de restrictions dans les projections conversationnelles. Le chemin readRealizationBilan → resolveStudioRestitutionAccess → derivedSourcesRestricted parcourt les sources et éventuellement leurs dépendances transitives. listMessages et listTurnProjections répètent ces traitements ; le POST conversationnel lit l'historique avant le conducteur puis à nouveau en fin de traitement. La sélection du contexte récent intervient après la lecture complète.

PERF-01 (53f6b44bb0dbb36623143e549ca088a249ba0c0c) mutualisait les résolutions sur les GET projet/bilan, sans couvrir le POST messages. Le cache existant est borné à la requête ; les droits doivent rester actuels.

| Mesure RECETTE rapportée | Médiane |
|---|---:|
| Atlas listMessages sans cache (3 échantillons) | 60,06 s |
| Atlas listMessages avec cache | 1,23 s |
| Contexte Intervenio (0 bilan, 15 tours) | 151 ms |
| Contexte CampusNova (0 bilan, 26 tours) | 212 ms |
| Contexte Procura (5 bilans, 57 tours) | 1 117 ms |
| Contexte Atlas (4 bilans, 83 tours) | 1 188 ms |

ATLAS-020 : mécanisme causal fortement étayé. ATLAS-021 : retard pré-conducteur compatible avec les observations Morris (~70 s), mais disparition complète du LIVE non causalement démontrée. Les projets comparés ont des historiques différents ; pas de comparaison contrôlée à volumétrie constante ni de chronologie LIVE bout en bout ; scripts de mesure non intégralement reproduits dans le handoff. Ne pas confondre mesure de service et durée totale de réponse.

## 2. Arbitrage d'architecture validé

Un seul macro-lot correctif intégré, sans nouveau moteur ni nouvelle source de vérité.

| Option | Décision Morris |
|---|---|
| O1 | Mutualiser les résolutions conversationnelles via le mécanisme de cache existant, borné aux phases sûres ; pas de cache d'autorisation couvrant aveuglément un long travail cognitif. |
| O2 | Dédupliquer les verdicts de restriction et lectures redondantes, y compris dans les projections et messages dérivés. |
| O3 | Séparer logiquement métadonnées (existence, état, empreintes), contrôle d'accès et lecture détaillée du bilan dans les services propriétaires D8. Ne pas exposer de métadonnée interdite. |
| O4 — index | Étude ciblée uniquement : schéma déclaré vs index réels, plans des requêtes concernées et croissance représentative. Tout ajout/suppression d'index ou migration nécessite preuve et arbitrage Morris distinct. |
| O4 — projection matérialisée | Exclue : aucune nouvelle persistance, invalidation durable ou duplication des verdicts de droits. |
| O5 | Distinguer projection d'affichage et préparation du contexte cognitif ; identifier les messages nécessaires avant les traitements coûteux, conserver la politique de sélection et l'équivalence des restrictions directes/transitives, y compris redaction historique. Historique intégral accessible via les outils existants selon droits. |
| O6 | Mutualiser les résolutions GitHub identiques dans une frontière d'autorisation maîtrisée ; revalider lorsque nécessaire, notamment après changement de droits ou avant effet sensible. |

Le schéma Git déclare déjà des index sur conversations/messages, tours, contrats, réalisations, qualifications, handoffs et activités. Leur efficacité réelle reste à vérifier. Pas d'index préventif.

## 3. Contrat de construction et invariants

IN : O1/O2/O3/O5/O6, étude O4, tests, synchronisation architecture et documentation, qualification comparative et progressive. Corriger d'abord les mécanismes liés aux bilans puis retester le LIVE ; si le défaut subsiste, localiser et corriger sa cause dans le même macro-lot, sans chantier indépendant ni hypothèse de cause unique.

OUT : projection matérialisée, migration non arbitrée, refonte générale, changement de modèle/effort, réduction arbitraire du contexte, FinOps, ATLAS-019, N08 métier.

Préserver D8 canonique, historique, provenance, confidentialité fail-closed, révocation/restauration des droits, isolation, autorité HumanDecision, idempotence, concurrence, continuité et exclusivité cognitive Nora, capacités Git natives transverses. Les contrôles historiques nécessaires à la redaction des contenus retenus restent opposables. Pas de cache durable de droits, pas d'activité fictive. Vérifier l'équivalence fonctionnelle et sécuritaire avant/après, notamment les changements de droits pendant un tour et les dépendances inter-bilans.

## 4. Qualification et objectifs validés

| Indicateur | Baseline Atlas | Objectif nominal |
|---|---:|---:|
| Lecture conversationnelle avant conducteur | 60,06 s | ≤ 2 s |
| Chargement contexte projet | 1,19 s | ≤ 500 ms |
| Lecture messages avec cache | 1,23 s | ≤ 500 ms |
| Projection tours | 1,08 s | ≤ 500 ms |
| Événement persisté → affichage | Non mesuré | ≤ 2 s |

Objectifs de qualification, non SLA ; conditions et mesures comparables à expliciter. Comparer 0/1/2/plusieurs bilans à volumétrie contrôlée, Procura/Atlas représentatifs, puis projet mature (ordre de grandeur 100–150 réalisations/contrats/bilans, 20–30 documents, 25–30 sujets Journal, historique long et portefeuille de 15–20 projets ou davantage). Dimensionnement indicatif, non limite produit. Mesurer durées, dispersion, appels SQL/Git, répétitions, payloads et croissance. Tests de sécurité et non-régression cognitive, preuve navigateur progressive puis réception LIVE Morris. Les tests isolés ne valent pas preuve LIVE.

## 5. Gouvernance et suite

Sources : [campagne Atlas](README.md), [dossier de qualification](../dossier-qualification-integree.md), [Roadmap](../../../governance/roadmap.md), [SEF](../../../governance/SEF.md), décisions exclusivité cognitive et Git natif applicables. Le présent cadrage complète le checkpoint du 18/12 sans modifier les statuts historiques.

ATLAS-020/021 OPEN BLOCKING ; N07 cognitif ACCEPTED WITH RESERVES ; N08 interne SUSPENDUE ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; NOT ADOPTED.

Suite : mandat Cursor SFIA v2.6 distinct, régularisation Git locale (le diagnostic n'avait pas résolu le commit documentaire 19a055627), construction intégrée, publication candidat DEV et handoff FULL, revue ChatGPT, gate Morris avant RECETTE, qualification LIVE et GO Morris avant reprise N08. Le GO documentaire ne vaut ni exécution technique ni promotion/PR/merge. Etat local NON OBSERVÉ par ChatGPT.

## 6. Résultat d'implémentation — 18/12/2026

La décision des sections 1 à 5 est inchangée. Le macro-lot ajoute des frontières de lecture, sans nouvelle persistance ni cache durable de droits.

- O1 : `runWithRequestResolutionCache` borne la préparation du tour et la projection finale. Le conducteur n'est pas inclus dans cette frontière. Un changement de droit pendant le tour, y compris le crochet `beforeRead`, ouvre une nouvelle frontière.
- O2 : un bilan, un instantané de tours et un verdict de dépôt sont réutilisés dans la frontière. Les sources CONSULTED/PARTIAL d'un bilan sont vérifiées en parallèle, avec un ensemble `visited` revendiqué avant le premier await.
- O3 : `readRealizationBilanAvailability` ne renvoie pas le texte. L'absence de bilan s'arrête avant les contrôles de sources. La restriction reste celle de la lecture canonique.
- O5 : `listMessagesForCognitiveContext` applique les mêmes masques et la même rédaction que l'affichage, sans horloge d'activité.
- O6 : `gitRepositoryReadAuthorized` mutualise une référence dans la frontière. L'échec reste fail-closed pour cette frontière et est rejoué à la requête suivante.
- O4 : les lectures de messages, tours, qualifications et activités utilisées ici sont déjà indexées. `EXPLAIN` sur RECETTE montre un Index Scan pour les tours d'une conversation. Aucun index nouveau. Aucune migration.

Mesures RECETTE en lecture seule, après correctif, 3 échantillons, médiane :

| Indicateur | Baseline | Après | Cible | Verdict |
|---|---:|---:|---:|---|
| Pré-conducteur Atlas (`listMessagesForCognitiveContext`, première lecture de la frontière) | 60,06 s | 1,06 s | ≤ 2 s | Tenue |
| Messages suivants dans la même frontière | 1,23 s | 0,06 s | ≤ 500 ms | Tenue |
| Ouverture froide `getOwnedProjectContext` | 1,19 s | 0,96 s | ≤ 500 ms | Non tenue |
| Intervenio, 0 bilan, contexte cognitif | 0,05 s environ | 0,03 s | — | Pas de régression visible |

La part froide restante est la revalidation GitHub exigée à chaque requête. La mutualiser au-delà de la requête conserverait un droit révoqué. Ce n'est pas fait.

ATLAS-020 et ATLAS-021 restent OPEN. Le LIVE progressif n'est pas clos par ces mesures de service. N08 reste suspendue. NO RELEASE. NOT ADOPTED.

## 7. Complétude du 18/12/2026

La décision des sections 1 à 5 reste inchangée. La complétude ajoute trois faits :

- La disponibilité ne passe plus par la fonction qui restitue le texte. L'absence de bilan canonique ne déclenche pas les contrôles de sources. Les empreintes exigent toujours le JSON canonique, car elles n'ont pas de colonne séparée.
- Le contexte transmis à Nora est comparé, taille par taille, au résultat de la sélection appliquée à la projection d'affichage. Les restrictions restent évaluées sur tout l'historique.
- Sur PostgreSQL isolé et GitHub scripté, le contexte cognitif médian va de 23 ms sans bilan à 1 351 ms avec 150 bilans et 150 échanges. La cible de 2 s est tenue dans ces conditions. Elle n'inclut pas la revalidation GitHub réelle, mesurée auparavant sur RECETTE en lecture seule. Aucun index nouveau. Aucune migration.

Les preuves brutes sont dans `evidence/bilan-read-performance/2026-12-18-completion/`.

## 8. Identification du tour — 18/12/2026

Le suivi LIVE et la récupération durable utilisaient la même lecture. Cette lecture reconstitue les effets et évalue les restrictions de bilan et de connaissance, y compris les contrôles GitHub courants, sans frontière de résolution. Le navigateur abandonne cette lecture au bout de 4 s.

Sur la RECETTE du candidat `0621858d8`, le 18/12 entre 12:02 et 12:05 UTC, le tour Atlas `op_495e4dba` a produit 30 lectures réussies dont l'écart médian est 4,74 s. Le premier événement d'activité était déjà persisté à 12:03:13, 19 s après la réservation, et n'a pas été lu par le suivi. Deux tours AtelierFlux du même intervalle ont été identifiés dans le cycle de 800 ms. AtelierFlux n'a pas de bilan canonique.

La correction ajoute `lookupTurnIdentityByClientKey`. Elle vérifie le Pilote, la préparation et la conversation, puis retourne l'identifiant durable et le statut technique. Elle ne lit pas le résultat du tour, ne reconstitue pas les effets et n'appelle pas GitHub. Le paramètre `view=identity` est réservé au follower. La reprise de session conserve la lecture complète.

La copie de la base utilisée pour le détail des phases ne pouvait pas exercer le jeton GitHub sans risquer de le renouveler. Le temps SQL isolé du tour Atlas est de 46 ms. Il ne remplace pas la mesure RECETTE.

ATLAS-020 et ATLAS-021 restent ouverts. Le chronomètre et les tâches pendant un travail réel d'Atlas ou de Procura restent à observer par Morris. RECETTE n'est pas mise à jour dans ce cycle.

## 9. Réception Morris et clôture fonctionnelle — 18/12/2026

**N07 CLOSED BY MORRIS — ACCEPTED WITH CARRIED RESERVES ; ATLAS-020/021 CLOSED au périmètre fonctionnel exercé ; étape interne N08 READY TO RESUME — GO MORRIS donné, non encore exécutée.** Campagne intégrée N08 IN PROGRESS ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

Morris confirme le 18/12/2026 la réactivité et le retour de l'activité progressive pendant la préparation des réponses et la production du bilan en RECETTE. Il accepte le petit délai d'initialisation restant, décide la clôture N07 et des deux anomalies correspondantes, et autorise la reprise N08 après consolidation Git. Aucun seuil technique n'est déclaré atteint par cette décision ; l'objectif d'ouverture froide de 500 ms reste non démontré et n'est plus un blocage de la campagne selon cette réception fonctionnelle.

Candidat reçu : [`d46037e098d6da055d0decf768246dc30fe4ec43`](https://github.com/mcleland147/sfia-workspace/commit/d46037e098d6da055d0decf768246dc30fe4ec43), arbre `e84829118f58bb19aee4e75fee9f386d8850d21c`, RECETTE `:3200`, BUILD_ID `ROlTvDnF_ksiq3gmUVQwK`, schéma 033, Cursor LIVE, GitHub REAL selon le [handoff de livraison du 18/12 à 14h35](https://github.com/mcleland147/sfia-workspace/blob/c01264f51d829357a41805915ed2388df8bd2d3a/sfia-review-handoff/latest-chatgpt-review.md). [Preuves techniques du correctif](https://github.com/mcleland147/sfia-workspace/tree/d46037e098d6da055d0decf768246dc30fe4ec43/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-progressive-activity). Le Git distant et les chemins de code du suivi ont été relus ; runtime, DB et worktree local NON OBSERVÉS directement par ChatGPT.

La décision de clôture ne révise pas les objectifs de qualification du §4. La cible froide de 500 ms n'est pas démontrée ; ni délai exact événement→affichage, ni coût GitHub réel, ni chronomètre complet ne sont remesurés. La fermeture fonctionnelle s'appuie sur le retour Morris et le parcours de bilan représentatif, dont la durée affichée est 1 min 09 s. Les diagnostics et verdicts §§1–8 restent historiques. Tests ciblés 13 PASS rapportés ; échec D8 dépendant de l'ordre préexistant, navigateur automatisé non prouvé. Aucune nouvelle mesure ou modification technique par ChatGPT. Réserves techniques conservées pour bilan de campagne et arbitrage TRA-01, sans rouvrir le correctif accepté.

**Reprise N08 :** continuer dans Atlas depuis le bilan existant, « En discuter avec Nora » ; vérifier le brouillon et la référence jointe sans envoi automatique ; reprendre en nouvelle session si utile ; introduire une contrainte nouvelle, demander la suite/révision ou prochaine mission, vérifier conservation des acquis et décisions, nouvelles versions/filiations et absence de réutilisation d'ancien mandat, dispatch ou effet parasite. Vérifier trajectoire, Journal, fermeture/ouverture du cycle selon le besoin et restitutions LIVE/FinOps. Comparer tâches simples de début/fin, consolider les verdicts, réserves et critères de sortie ; aucune mutation métier supplémentaire sans autorité applicable. N08 clôt le parcours nominal si reçu, pas automatiquement la qualification globale, ML5/R5 ni R6.

Voir le [checkpoint courant de campagne](https://github.com/mcleland147/sfia-workspace/blob/fix/next-git-native-capabilities/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md#checkpoint-n07--clôture-morris-et-reprise-n08--18-décembre-2026). Mandat D1 Morris du 18/12 : synchronisation factuelle des quatre documents de suivi (campagne Atlas, cadrage correctif, dossier de qualification intégrée, checkpoint Roadmap) sur `fix/next-git-native-capabilities`, base vérifiée `d46037e098d6da055d0decf768246dc30fe4ec43`. Main observé `2f075779b77af35524445ef643998c69caa745c5`, base commune `c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4` (48 commits devant / 2 derrière avant consolidation), aucune PR associée retournée. Aucun code, doctrine, runtime, effet Atlas, test, PR, merge, rebase, promotion ni adoption.
