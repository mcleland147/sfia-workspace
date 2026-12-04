# SFIA Studio Next — Délégation cognitive adaptative

Cycle 08 — Delivery / Critical — EVOL
Date : 2026-12-04 09:43 CET
HEAD produit : be1faaaa39576468d0f937d38c80ebb9b687c902
Main : d0544f44d8d9676dbe04682948f6daf90ec3a6a7
Snapshot : 2805dbe7333612576ea43db8a181fd789531dfa7
Parent : cc6076e09359048a40f20591e7083d85cb0850fd
Arbre : c34d52a43d9365719744bcaf8d8b7fbcfeb57cc7
Arbre web : 00a7bee8f565e23d398ba28bdabee8d1848e1e93
Build isolé : gkIDoRC_vNf7ERNwPtTJb
SDK installé : @openai/agents 0.21.0, primitive Agent.asTool
Version : 0.0.0-dev — NO RELEASE — NOT ADOPTED

Verdict proposé : READY WITH RESERVES

Pas de qualification intégrée. Pas d'ADOPTED. Pas d'appel facturable dans ce cycle.

## Ce qui est construit

Nora peut appeler `consulter_specialiste_lecture`. C'est un agent du SDK exposé par `asTool`, pas un second conducteur. Studio ne choisit pas à sa place : l'outil est disponible, il n'est pas imposé par un routeur.

Le spécialiste lit des documents ou du Git, dans le périmètre reçu. Il ne reçoit pas la recherche web, il ne se délègue pas, et il ne peut pas modifier. Une référence de document hors liste est refusée avant lecture. Le modèle proposé n'est appliqué que s'il est dans le catalogue ; sinon l'appel enfant n'est pas émis. Sans proposition, il hérite de Luna Medium. Plafond de l'enfant : 4 tours. Le parent conserve ses plafonds historiques. Les 32 tours ne sont pas activés.

Le garde cognitif de l'invocation imbriquée est le même objet que celui du parent. Les compteurs ne sont pas remis à zéro par la délégation.

Un runtime isolé (`SFIA_DIST_DIR`) lit désormais le fichier BUILD_ID de son dist et n'hérite plus d'un SHA de shell. Le build de ce cycle est gkIDoRC_vNf7ERNwPtTJb. Il n'a pas été démarré.

## Preuves

Transport substitué, SDK réel.

- Le parent appelle le spécialiste. L'enfant part en gpt-6.1-terra, medium. Nora restitue la synthèse. Les deux modèles apparaissent dans les requêtes.
- Un modèle `gpt-nope` ne part pas. Nora peut encore répondre après le refus.
- Le filtre de périmètre retire le web et refuse un document non autorisé.
- L'invocation imbriquée voit le même garde cognitif.

Huit tests de ces fichiers passent. Le build Next du candidat compile.

## Ce qui reste

La délégation n'a pas été observée en LIVE. L'ouverture de page web échouée le 04/12 n'a pas reçu de cause nouvelle et n'a pas été masquée. Aucun mécanisme historique n'a été retiré : l'équivalence n'est pas démontrée. L'allocation du parent en cours de Runner n'est pas changée. D7 intégré, la synthèse sous contrainte et FinOps CT-10/11 restent ouverts.

## Instruction ChatGPT

Lire sfia/review-handoff, fichier sfia-review-handoff/latest-chatgpt-review.md, et sfia/next-dev-review au commit 2805dbe7333612576ea43db8a181fd789531dfa7. Le fichier nouveau est projects/sfia-studio-next/web/src/domains/conversation/cognitive-delegation.ts. Ne pas déclarer la qualification intégrée ni l'adoption. La suite est d'achever la convergence, puis de la qualifier quand la cible sera assez complète.
