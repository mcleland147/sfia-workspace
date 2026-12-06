# Review pack — diagnostic N04 Procura

Date : 2026-12-06 08:30 CET.
Cycle 9, profil Critical, typologie INC, NO RELEASE.
Lecture seule. Aucun correctif. Aucun commit projet.

Verdict : N04 TECHNICAL DIAGNOSTIC COMPLETE — READY FOR CHATGPT REVIEW.

## Git

Worktree /Users/morris/Projects/sfia-wt-next-structured-output-20261205.
Branche fix/next-structured-output-isolation.
HEAD local et origin : 40b9ad65a4f5dbcccafbbe40b413ad3b54828aa1.
Merge-base et origin/main : c767ec60d52e0dedc6943fc278eb8dc25150f9cb.
Position : 17 ahead / 0 behind.
Arbres : web d2e1b462, web/src 2473bdd5.
Status initial et final : propre, rien de staged.
Main local inchangé : 4b1a0580.
Handoff de départ : d652947b7ae378b2697b2ae3c275c91a9a575f80, blob f095b6e14f19ff769095042ce0f721258540bdac.
Aucun commit projet dans ce cycle.

## Environnements

RECETTE : http://127.0.0.1:3200, PID 58109, CWD worktree sfia-wt-next-recette-40b9ad65, SHA 40b9ad65, build bWwDEsIys_5gXYEYMFHKR.
Base sfia_next_recette_ml4, rôle sfia_next_recette_ml4, port 5434. Lectures BEGIN READ ONLY.
DEV : http://127.0.0.1:3100, PID 73398, build i3-oJCXsVDVuzuIr62h52. Non consulté pour ce diagnostic, non modifié.
Aucun redémarrage, aucune migration, aucun appel OpenAI, GitHub ou Cursor.

## Tours Procura du 06/12

Conversation conv_2ab58e41. Projet proj_5b3c6334-f42a-44cd-b157-17e50ca04256. Préparation prep_3b6c1e37.

| Repère | Tour | UTC | Statut | Opération persistée | Effet |
|---|---|---|---|---|---|
| N04-01 | tcmd_d78b91b1-c27c-4909-9cd8-e8f4db142e0b | 06:42 | COMPLETE | EXPLORE i1 | aucun pilotage, humanDecisionCreated false |
| N04-02 | tcmd_afaf5042-16b5-422f-9547-5194609e88d3 | 06:49 | COMPLETE | PROPOSE_TRAJECTORY APPLIED | trj_8c3749d6, 8 étapes, decisionId null |
| N04-03 | tcmd_6478194b-cf80-4db1-9162-f66cd6f8d773 | 06:54 | COMPLETE | RETAIN_TRAJECTORY APPLIED | dec_2358b341, trj_5cfa9f6d RETAINED |
| Arbitrage | tcmd_54384590-14a0-4c38-9b44-a89eedef156c | 07:07 | COMPLETE | RECORD_DECISION APPLIED | dec_f07f472a |
| N04-04 | tcmd_b13883fc-1bc3-4cbe-8040-38918b1ff052 | 07:16 | COMPLETE | EXPLORE point-procura | aucun effet propriétaire |

L'incident historique tcmd_1a606cd8 reste UNKNOWN. Le tour N04-01 réussi ne contient pas la chaîne documentProposal.

Messages USER : les cinq textes persistés commencent par les formulations de référence Morris. Schéma de qualification : ml4c-sem-qual-v1. Les tentatives fournisseur indiquent structured_non_stream_finalOutput et providerContacted YES. Le JSON brut du fournisseur n'est pas stocké.

## État Procura

Avant N04, relevé à la livraison : trajectoire trj_e27ac923 PROPOSED en 3 étapes, aucune RETAINED, 4 décisions, 15 acquis, 2 questions ouvertes, 2 sujets, 2 documents, 3 révisions.
Après les exercices Morris, toujours en lecture :
- trj_e27ac923 SUPERSEDED, 3 étapes.
- trj_8c3749d6 SUPERSEDED, 8 étapes. objectRef de la rétention.
- trj_5cfa9f6d RETAINED, 8 étapes : CONCEPTION_FONCTIONNELLE, UX_UI, BACKLOG, ARCHITECTURE_TECHNIQUE, INTEGRATION_DEVOPS, DELIVERY, QA_VALIDATION, DEPLOIEMENT_RELEASE.
- Cycle cyc_1bd6d05a toujours ACTIVE, même objectif historique.
- 6 décisions : les 4 historiques, dec_2358b341 RETAIN_TRAJECTORY, dec_f07f472a RECORD_DECISION. Pas de RECORD redondant sur la rétention.
- 1 seule explication, rattachée à dec_f07f472a.
- 16 acquis. Le nouvel acquis acq_37423633 est créé à 07:08:04 UTC, même instant que la décision de suppléance. Sujets toujours 2. Une révision de synthèse ksr_b1879cc9 au même instant. Questions ouvertes toujours 2.
- Documents et révisions historiques inchangés : 2 documents, 3 révisions. Publications 0. effect_attempts du jour 0.

Les deux nouvelles décisions portent une ancre technique non vide. dec_2358b341 contient msg_ffe40e55. dec_f07f472a contient msg_29be3722.

## Cause A01

Premier point observable : la qualification persistée de retain_procura_eight_step_trajectory n'a pas de clé decisionPresentation. Le result_json entier de tcmd_6478194b ne contient ni decisionPresentation ni expressedMotivation.

La qualification de decision-suppleance contient title « Suppléance des approbateurs absents », summary 109 caractères, expressedMotivation 144, contextualAnalysis 91. L'explication révision 1 cite le message, pilot_confirmation et humanAttributed true, et le libellé de lecture Nora.

Le service, conversation/service.ts vers 3344-3401, n'écrit une explication que si decisionId, humanDecisionCreated et au moins un champ éditorial sont vrais. Pour la rétention, decisionId et humanDecisionCreated sont vrais, mais la présentation est absente : le bloc n'est pas atteint. Aucune révision n'existe. editorialNote n'est posée que si une écriture retourne SKIPPED, FAILED, CONFLICT ou lève une exception. L'absence de production ne pose donc pas de note. L'activité du tour ne contient que « L'orientation de trajectoire est retenue. » en COMPLETED.

Le Journal, composeDecisionDisplayTitle, affiche « Arbitrage sans titre éditorial » lorsqu'aucun titre éditorial n'est stocké et que l'objectRef est un identifiant. ProjectJournal.tsx affiche « Explication contextuelle non encore disponible. » lorsqu'il n'y a pas de corps d'explication. La projection est cohérente avec l'absence de révision. Ce n'est pas une révision mal rattachée.

Classification : A — présentation utilisable absente de la qualification persistée. Le JSON fournisseur brut n'étant pas conservé, on ne peut pas exclure qu'un objet entièrement inutilisable ait été retiré par sanitizeDecisionPresentation avant persistance. On peut exclure C, D au sens d'un oubli de binding alors que le champ existe, E et F : le binding recopie decisionPresentation tel qu'il est dans la qualification, et aucune écriture n'a été tentée. Le code ne retire pas la présentation parce que l'opération est RETAIN_TRAJECTORY. L'instruction Nora, nora-adapter.ts, demande déjà une decisionPresentation pour chaque décision humaine, y compris la rétention. Sur ce tour, cette production n'est pas dans la qualification conservée.

## Opérations typées

Le même bloc éditorial sert RETAIN, OPEN, CLOSE, TRANSITION, RECORD et REVISE dès qu'une décision est créée et qu'une présentation est présente. PROPOSE ne crée pas de HumanDecision : pas d'écriture éditoriale, ce qui est conforme. Aucune preuve naturelle LIVE sur ce candidat pour OPEN, CLOSE, TRANSITION ou REVISE. La rétention Procura est le seul cas LIVE typé sans présentation. L'arbitrage RECORD est le cas LIVE avec présentation complète. J03 reste ouvert pour les opérations typées. J05, nouvel objectif de cycle, n'a pas été exercé : le cycle existant n'a pas été rouvert.

## Continuité

Une session github-oauth a été créée le 06/12 à 07:15:23 UTC, ouverte, une minute avant N04-04. Aucune session n'a été révoquée ce jour. Le callback OAuth n'est pas journalisé comme événement distinct. Le logout de la session précédente n'est donc pas prouvé.

Verdict reconnexion : AUTHENTICATED RECONNECTION — NOT TECHNICALLY PROVEN.

Verdict continuité cognitive : le tour N04-04 est COMPLETE sur le même fil, sans nouvel effet métier, avec consultations documentaires. La trajectoire retenue et les décisions, dont la suppléance, étaient déjà en base. La continuité des données est observée. Elle ne prouve pas le logout.

## Réserves

A01. Cause démontrée jusqu'à la qualification persistée, avec la limite du JSON brut. Impact : décision valide sans titre ni motivation au Journal, activité silencieuse. Non bloquant pour le pilotage de la rétention. Bloquant pour clôturer J03. Correctif futur : ne pas fabriquer de titre ; obtenir la présentation de Nora sur les opérations typées, et distinguer dans la restitution une absence de production d'un échec d'écriture. Preuve : qualification injectée RETAIN avec et sans présentation, puis un nouvel essai naturel sur une trajectoire qui n'est pas celle déjà retenue.

A02. L'orientation de trj_8c3749d6 et de la ligne retenue est le summary de l'intention PROPOSE : « Actualiser la proposition de trajectoire de Procura… ». Studio le stocke comme orientation. Ce n'est pas une réécriture lexicale. Nora a produit une formulation d'instruction. Ne pas la reformuler dans Studio.

A03/A04. N04-01 a six lignes de source : deux consultations complètes et quatre partielles, les deux mêmes documents chacun deux fois. Les partielles sont étiquetées LIMITED. La répétition est une réserve d'efficience de ce tour, pas une fausse consultation complète. Le résultat demandé, la proposition, a été livré.

A05. db-migrate.sh et le script e2e qui l'appelle s'arrêtent à 031. Le schéma déclaré est 032. Une installation neuve passant par ce runner n'ajoute pas human_expression_anchor. RECETTE a reçu le SQL directement. Ne pas lancer le runner ici. Correction minimale ultérieure : ajouter 032 au script, avec preuve sur base jetable, dans un commit revu. Dette avant de traiter ce script comme chemin canonique.

A06. Cookies 3100/3200 non isolés. Réserve maintenue. Profils navigateur séparés.

## Non-mutation de fin

HEAD 40b9ad65. Arbres web d2e1b462 et web/src 2473bdd5. Status propre.
Procura : 6 décisions, 1 explication, cycle ACTIVE. Identique au relevé de diagnostic. L'incident tcmd_1a606cd8 est toujours UNKNOWN.
