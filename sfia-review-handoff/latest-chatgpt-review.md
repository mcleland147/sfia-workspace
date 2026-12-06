# Review pack — diagnostic N05, gate READY

Date : 2026-12-06 11:20 CET.
Cycle 9, profil Critical, typologie INC. Lecture seule. Aucun fichier projet modifié.

Verdict : N05 READY GATE — ROOT CAUSE IDENTIFIED — CORRECTIVE SCOPE PROPOSED.

Le livrable est le diagnostic. N05 n'est pas reçu. N06 n'est pas autorisé.

## Git

Dépôt mcleland147/sfia-workspace.
Worktree /Users/morris/Projects/sfia-wt-next-structured-output-20261205.
Branche fix/next-structured-output-isolation, propre au début et à la fin.
HEAD local et origin de cette branche : fd47f4bd8abbc3a9b41a029018ed08a542db91f5.
Origin/main : 48314eb3f66ce4df7d1b7736196da12d78991cce. PR #700 mergée.
Arbre main 02fbb927. Arbres web 007b08a2 et web/src 1fa18faf, identiques au HEAD de la branche et au candidat servi c37b3026.
Main local historique 4b1a0580 non modifié. Aucune synchronisation, aucun changement de branche.
Rapport N05 lu à b49dc05f, parent 48314eb3, non mergé, non traité comme baseline.
Handoff de départ c6feab072ae1e45c0e9a28911cad6f705704a168.
Blobs : routing 3315bbae, template f4fdb488, checklist 5db75dc3, CKC QA 9d9970d6, service READY 2b94881d.

## Runtimes

DEV PID 3696, build ld6No00XZuQl2atvhv3_B, port 3100. Non arrêté.
RECETTE PID 3712, build SOI04SIZu7eLTtxuYaeT2, worktree détaché c37b3026, port 3200. Non arrêté.
Base observée : sfia_next_recette_ml4, lecture seule. Aucun POST READY. Aucun appel OpenAI, GitHub métier ou Cursor.

## Contrat

Projet proj_5b3c6334-f42a-44cd-b157-17e50ca04256.
Préparation prep_3b6c1e37-88b1-4e9f-93a0-a3bea82c72b6.
Conversation conv_2ab58e41-17cd-41fe-9b87-4e7506239cb4.

Nouveau contrat : tctr_d95e2453-ff21-47a6-82b1-5b9a4ffc7ddf.
Version 1, statut DRAFT, empreinte préfixe 86aa7becb7e55989.
Clé rctr_tcmd_6d834822-009b-.
Intervention riv_f592bd8e-e539-4aea-82ac-68b0b88b842d, ouverte, titre du composant d'éligibilité.
Travail cgw_0e0a5d66-5f38-485d-a1fc-71fa19c35c98, révision 10.
Tour source tcmd_6d834822-009b-470d-baf4-58ebdad76df6.
Créé et inchangé le 2026-12-06 09:41:21 UTC.

Ancien contrat de cadrage : tctr_916d77f8-c56c-4881-a074-610afe7e2819, version 1, DRAFT, intervention riv_c191552d, travail cgw_78ceefa2 révision 8, cause AWAIT_PILOT, tour tcmd_c5e340dd, 2026-12-05.
Les deux interventions sont distinctes. L'ancien contrat est toujours DRAFT. Aucune tentative. Six décisions humaines, aucun ajout d'autorisation.

## Tours

tcmd_64e7ebdd, 09:10 UTC. Message msg_0228b612. Capacité d7.prepare_cursor_contract, mode PREPARE, realizationOperation first, condition OPEN. preparedContract null. Activité : « Bridge contrat sans DRAFT — prepared null ». Motif persisté : « Une mission existe déjà — précisez révision, nouvelle mission ou même intervention ». Le code refuse operation first lorsqu'une clé de contrat existe déjà sur la préparation (nora-contract-bridge.ts, operation === "first"). La mission déjà présente est le contrat de cadrage. Cause démontrée, pas une hypothèse sur le seul mot first.

tcmd_6d834822, 09:40 UTC. Message msg_6178d37d. Même capacité, realizationOperation new_mission. preparedContract objet, id tctr_d95e2453, statut DRAFT. Activité : contrat DRAFT v1 préparé. Nouveau travail et nouvelle intervention. L'ancien contrat n'est pas révisé.

tcmd_53df8535, 10:05 UTC, about 11:05 CET. Message msg_62956cb5, la demande de vérification sans lancement. Capacité d3.converse, mode EXPLAIN. preparedContract null. Travail distinct cgw_665dde81, parent vide, OPEN, AWAIT_PILOT, révision 3, sufficiency INSUFFICIENT, contractReady false, motif d'état « Résultat attendu non spécifié ». Ce travail ne contient pas l'identifiant tctr_d95e2453. Il ne met pas à jour cgw_0e0a5d66, dont updated_at reste 09:41:19 UTC.

## Blocage READY

Aucune trace HTTP du clic n'est conservée. Le POST n'a pas été rejoué. Le refus ci-dessous est reconstruit depuis l'état durable et l'ordre du service. Ce n'est pas une réponse HTTP observée.

qualifyTechnicalContractReadyServerSide, technical-contract-server-ready.ts :
- la filiation est présente : cognitive_work_id renseigné ;
- le corps client est ignoré par la route ready/route.ts ;
- preparationId vient du contrat ;
- première condition, lignes 66-73 : openCognitiveWorkAdmitsPreparation.

Le travail lié est OPEN. interrupt_cause est null. La fonction n'admet OPEN que si la cause est exactement AWAIT_PILOT. Sinon : « Attente du Pilote non établie — préparation refusée ». COMPLETE serait admis. Cette condition est évaluée avant l'investigation, le document et Git.

Checkpoints du travail cgw_0e0a5d66 :
- révision 8, 09:41:19.832 UTC, cause CONTINUE, fin du tour qui crée le DRAFT ;
- révision 9, CLAIM ;
- révision 10, INVESTIGATION_SAVE, cause copiée sur le contrat.

claimCognitiveWork écrit interruptCause null (cognitive-work.ts, claim). saveInvestigationState recopie cette cause nulle et laisse le statut OPEN lorsque le statut durable n'est pas COMPLETE (investigation-persistence.ts). CONTINUE était déjà refusé par le même prédicat. La sauvegarde d'investigation ne répare pas l'admissibilité.

Les contrôles suivants ne sont pas atteints par cette reconstruction. Ils restent des bloqueurs possibles, non démontrés comme premier refus : égalité canonique des obligations, empreinte recomputée, restitutionAuthorityGap qui relit GitHub. Les colonnes observées montrent un corps renseigné : engagements et mission non vides, 8 critères, formatVersion v1, texte de format présent, gitEffect mutate, publicationOps create_branch/commit/push, pas de determinantUnknown, pas de authorityGap stocké, pas de branche main. Quatre sources CONSULTED sur le travail du contrat, une PARTIAL, une DISCOVERED, sufficiency UNKNOWN, aucune question. L'admission d'investigation laisse passer UNKNOWN si contractReady reste vrai. Ce n'est pas le premier refus.

## Interface

Le bouton « Vérifier si le contrat est prêt » est dans CursorRealizationSurface.tsx, lignes 1527-1537 et 1989-2000. Il n'est pas dans ContractViewer. Il appelle qualifyReady(selectedContract), POST /api/projects/{projectId}/realization/contracts/{contractId}/ready, corps vide. Le contrat est celui sélectionné dans l'inspection Exécution, pas un contrat implicite.

En cas d'échec, showPilot passe par pilotRealizationMessage. Le message du premier refus ne contient pas READY. Il devient : « Cette action n'a pas pu être menée. Le motif exact reste dans les détails de diagnostic. » Le texte serveur va dans un details fermé « Motif exact », dans la barre en haut de la surface, pas à côté du bouton. Aucune preuve que le clic a atteint le serveur. L'absence d'effet visible rapportée par Morris est compatible avec cette restitution, et la trace HTTP manque.

## Conversation

Aucune capacité de l'enum StudioCapabilityIdSchema n'appelle qualifyTechnicalContractReadyServerSide. d7.prepare_cursor_contract prépare un DRAFT. Le seul appel du service READY est la route POST. Le tour de vérification a qualifié d3.converse EXPLAIN. Nora ne pouvait pas exécuter le gate. Le contexte de projection rattache un contrat au tour qui l'a produit (titre, version, id), pas le corps du contrat au tour suivant. Aucun outil de lecture du contrat persisté n'a été identifié. Le fournisseur n'a donc pas reçu l'instruction, les critères ni le résultat du gate. La phrase selon laquelle elle n'a pas l'artefact complet est cohérente avec cette absence. Le payload fournisseur exact n'est pas stocké.

## READY et autorisation

Le service READY ne demande pas une HumanDecision. Le succès UI dit que le contrat est prêt avant l'autorisation. L'exécution reste un bouton distinct, puis une confirmation. Le tour EXPLAIN a cité l'absence d'autorisation parce qu'il n'a pas appelé le gate. Ce n'est pas le serveur qui confond les deux. C'est une formulation hors du chemin propriétaire. L'autorisation ne doit pas devenir une précondition de READY.

## Sources Git du tour de vérification

Sept sources du travail cgw_665dde81. Documents de cadrage et de risques consultés. Commit 3580257288630c6a29378753efd4d0f1dc1f8388 consulté. Trois fichiers partiels sur la branche historique sfia/c5 : note de qualification, review handoff et manifeste d'une tentative efx_33074063. Ce sont des pièces anciennes du dépôt, pas le contrat tctr_d95e2453. Aucun motif de sélection plus fin que l'activité n'est stocké. Elles ne sont pas la cause du refus READY. Elles n'ont pas autorité sur la nouvelle intervention.

## Matrice

N05-R14. Bouton sans effet visible. Attendu : le refus du serveur à côté du bouton. Réel : handler présent, premier refus reconstruit « Attente du Pilote non établie », restitution générique et motif replié, aucune trace HTTP. Cause établie pour la restitution et pour la précondition. Sévérité haute. Bloque la lecture du gate, pas l'existence du handler. Traitement : afficher le motif serveur sans l'engloutir. Preuve de sortie : un refus de test visible sans POST RECETTE.

N05-R15. Nora sans le contrat courant. Attendu : le contrat inspecté est accessible au tour qui demande sa qualification. Réel : nouveau travail, capacité EXPLAIN, identifiant absent de l'état, pas d'outil de lecture. Cause établie. Sévérité haute pour la voie conversationnelle. N06 peut passer par l'UI si le gate UI devient lisible. La voie Nora est un écart séparé.

N05-R16. Qualification conversationnelle non démontrée. Attendu : soit le service propriétaire est appelé, soit l'absence de capacité est explicite. Réel : aucune capacité READY, le tour ne l'a pas émise. Cause établie : capacité non implémentée. Ne pas la déduire d'une phrase. Ne pas ajouter de détection lexicale.

N05-R17. READY et autorisation mélangés dans la réponse. Attendu : l'autorisation reste après READY. Réel : le serveur et le texte de succès UI les distinguent ; la réponse EXPLAIN les rapproche. Cause : tour hors du gate, pas un défaut d'autorité du service. Réserve non bloquante pour le code du gate. Ne pas exiger l'autorisation pour dire si le contrat est prêt.

N05-R18. Anciennes productions Git. Attendu : elles ne qualifient pas le nouveau contrat. Réel : elles ont été lues comme sources du dépôt pendant l'EXPLAIN. Utiles pour voir le dépôt, non déterminantes pour READY, sans autorité sur la nouvelle intervention. Réserve non bloquante. Le motif fin de sélection n'est pas stocké.

## Traitement minimal

Ne pas écrire READY en base. Ne pas supprimer le prédicat. Ne pas réutiliser le contrat de cadrage. Ne pas autoriser ni dispatcher.

Le refus actuel est légitime au regard de l'état stocké, et cet état n'est pas une attente Pilote opposable. Un nouveau message a ouvert un autre travail au lieu de reprendre cgw_0e0a5d66. Il n'existe donc pas de geste Pilote fiable, sans correctif, pour rendre ce contrat admissible.

Correctif groupé, pas cinq chantiers :

1. À la persistance d'un DRAFT que le Pilote doit ensuite faire qualifier, le travail lié doit rester admissible : COMPLETE, ou OPEN avec AWAIT_PILOT. La sauvegarde d'investigation et le claim ne doivent pas effacer cette cause. CONTINUE et null restent refusés. Le producteur est le couple conductor terminal puis investigation-persistence.
2. La surface Exécution affiche le message serveur à côté du bouton, y compris « Attente du Pilote non établie ».
3. La qualification conversationnelle, si Morris la veut pour N05, est un second pas : une capacité qui appelle le même service, sans lexical, sans déduire l'autorisation. Elle n'est pas nécessaire pour débloquer le clic UI.

Blast radius : état cognitif, route READY, restitution Exécution. Pas de changement D7/D9, pas de schéma, pas de réécriture des contrats existants. Le contrat Procura resterait DRAFT tant que le Pilote n'a pas recliqué après correctif. Les préconditions documentaires et Git restent à observer à ce moment-là, car elles n'ont pas été atteintes.

Tests de sortie : OPEN+CONTINUE refusé ; OPEN+null refusé ; OPEN+AWAIT_PILOT admis jusqu'au contrôle suivant ; la sauvegarde d'investigation ne nullifie pas AWAIT_PILOT ; le message de refus reste visible ; EXPLAIN ne promeut pas READY.

## Fin de lecture

Décisions Procura : 6. Tentatives : 0. Les deux contrats : DRAFT. Aucune mutation de ce cycle.
Branche projet propre. Content coverage des modifications de ce cycle : N/A.
