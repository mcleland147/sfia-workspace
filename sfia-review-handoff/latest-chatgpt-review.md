# SFIA Review Pack — Light — Cycle 09 — AtelierFlux anomalie 04

Profil Standard. Typologie RUN. Périmètre T08 et T08 bis uniquement. Aucun fichier produit modifié.

## Identité

- Branche produit `sfia/next-ml5-integrated-delivery-20261123`
- HEAD et origin `785253fd7003b95af631248da6bdff6279b2e541`
- Tree `6f22ebae5e8a2780ee20d12bf30b747918096997`
- origin/main `997897fd7cf914771e7d08e8030dc7123fab7d25`
- Index propre. Seuls `.tmp-sfia-review/` et `web/.tmp-sfia-review/` sont non suivis.
- RECETTE servie : `127.0.0.1:3200`, PID 28230, BUILD `1vUakgaqdIX7rRYMZIJQE`, SHA `785253fd`, schéma 029, base `sfia_next_recette_ml4`.
- Dossier v0.2 : commit `0d37f2013fe09fce4979eea18e15b50ee7020064`, blob `6baabb08e8494eeee68d408e87a4e6fd34e6524f`, §10.2–10.6. Suivi §42 lu au même commit : il autorise la recette métier, il ne décrit pas encore l'incident.
- Lectures PostgreSQL en `BEGIN READ ONLY`, bornées au projet AtelierFlux.

## Verdict de cause

CAUSE PROVEN — classe d'échec.

Les deux tours ont appelé le fournisseur, reçu une sortie finale, et le SDK l'a rejetée avec le message exact `Invalid output type: final assistant output did not match the expected schema.` L'empreinte observée `d57214a42390491f` est le SHA-256 tronqué de cette phrase après la normalisation du code. Le champ du schéma qui a échoué n'est pas dans les traces.

## 1. Chronologie

Fuseau des heures ci-dessous : UTC. Paris = UTC+1.

Projet `proj_ce565f54-4ea4-487a-81b7-bbb901451e1d` (AtelierFlux). Préparation `prep_29ae2269-6022-42cf-a36d-753998b567b4`. Conversation `conv_16b93ad9-01f5-48ec-9f21-a7d71b6e558a`.

Tour abouti de comparaison, T07, 00:26:00.152Z–00:26:48.168Z.

- Commande `tcmd_90eb004d-e6ed-42d1-b9e7-f7d3e284b00c`, statut COMPLETE, opération `op_3eef88af-c893-4394-9777-5347322bbadf`.
- Génération retenue `gen_9f2404ed-6198-44f6-b40d-94e329a6b750`. Une génération antérieure du même tour, `gen_dcc75375-3d08-4c33-964b-e56eee3d96a0`, a aussi abouti.
- Messages ordinal 10 (Pilote, COMPLETE, 631 car.) et 11 (Nora, COMPLETE, 1521 car.).
- Travail existant `cgw_f3bc2cbb-eda7-4bb1-8783-01109fca6863` réclamé à 00:26:20.604Z, checkpoint SEGMENT_COMPLETE puis AWAIT_PILOT. Il reste OPEN.
- Capitalisation : `d3.turn.knowledge_capitalisation` SUCCESS, 4 écrits. Six événements `nora.source.d4`. Trois effets de connaissance COMPLETED.
- Observations FinOps rattachées à ce travail, modèle demandé `gpt-6.1-terra`, effort demandé medium, modèle et effort appliqués UNVERIFIED.

T08, 00:29:28.407Z–00:29:56.608Z.

- Commande `tcmd_00249c4a-e57e-491c-897a-12277d3f7dc0`, statut UNKNOWN, error_category UNKNOWN.
- Opération `op_b75cd876-49ce-468b-9df3-d56884957084`. Génération `gen_5dcff897-523c-4782-b525-5d300021bb89`. Tentative `att_0fc5224d3695dee1`. Requête d'acceptation `req_3ba90a26-db4f-4507-b74f-aab925d61368`.
- Message Pilote ordinal 12, COMPLETE, 641 car., conservé intégralement. Message Nora ordinal 13, UNKNOWN, 177 car., texte d'échec exact.
- Aucune observation FinOps pour cette génération. Aucun acquis, point ouvert ou effet créé après 00:29:28Z.

T08 bis, 00:37:26.225Z–00:37:51.351Z.

- Commande `tcmd_d0e261cb-2fed-468b-860e-86c8aaf95915`, statut UNKNOWN, error_category UNKNOWN.
- Opération `op_d90d917f-3f33-4443-bd77-43b3a3f3d37f`. Génération `gen_19b707d7-48dd-4bfb-87e2-9213132786ca`. Tentative `att_688b7e1e18d7e407`. Requête `req_0b4587a3-26e7-4ef4-964e-c47679d2445b`.
- Message Pilote ordinal 14, COMPLETE, 222 car. Message Nora ordinal 15, UNKNOWN, 177 car., même texte d'échec.
- Aucune observation FinOps. Même empreinte et même catégorie que T08.

## 2. Comparaison avec T07

T07 et les deux échecs partagent la politique `ml5-cog-policy-v5-provisional-v0.2-20261126`, le profil OPERATIONAL, le modèle demandé `gpt-6.1-terra`, l'effort demandé medium, `maxTurns` 8, schéma de sortie `plain_omit_visual`.

T07 termine en COMPLETE, qualifie, capitalise et écrit des sources D4. T08 et T08 bis s'arrêtent dans le `catch` de `run()` : `error_category` PROVIDER_SCHEMA_OR_OUTPUT, `error_name_stable` ModelBehaviorError, `error_kind` structured_output_invalid_type, `error_phase` non_stream_run, `provider_contacted` UNCERTAIN, `streaming_delivered` false, `http_status` null, `zod_issue_path` null, `tool_calls` 2. Aucun événement `d4.tool.*` entre le début de l'appel et l'erreur.

## 3. Chemin du message affiché

`nora-adapter.ts` produit la phrase à la ligne 1612, uniquement quand le journal de sources n'a ni lecture CONSULTED/VERIFIED/PARTIAL, ni source DISCOVERED, ni production soumise. Les deux décrémentations de budget sont compatibles avec `search_conversation_history` et `read_conversation_messages` (`history-tools-sdk.ts` lignes 81 et 112) : ces outils décrémentent `remainingCalls` et n'émettent pas d'événement D4. Ils n'alimentent pas le journal qui décide la phrase. La phrase « aucun acquis de lecture » décrit ce journal, pas l'absence de tout appel d'outil.

Le rejet se produit dans le traitement de la sortie finale, après émission. `formatFinalOutputTypeError` dans `@openai/agents-core` `turnResolution.js` ne rend la phrase exacte que si l'erreur n'est pas un `ZodError` du SDK et n'est pas une `Error` porteuse d'un message. Le chemin Zod détaillé, qui inclurait le champ, n'a donc pas été emprunté. Le champ fautif reste non établi.

`resolveCognitiveWorkAttachment` (`run-nora-cognitive-turn.ts` lignes 750–786) refuse de rattacher un travail ouvert sans `cognitiveWorkRelation=CONTINUE`. La qualification indisponible n'a pas cette relation. Les deux tours créent donc un travail nouveau, après l'erreur (00:29:56.531Z et 00:37:51.261Z), puis `resolveCognitiveWorkTerminalStatus` le clôt COMPLETE parce qu'une qualification UNAVAILABLE sans disposition n'ouvre pas d'attente Pilote. Le conducteur écrit ensuite `nora.objective` COMPLETED. C'est le « Terminé » de l'historique. Le travail de cadrage n'est pas ce travail-là.

## 4. Politique, plafonds, FinOps

Politique résolue v0.2 sur les trois tours. Terra medium est le modèle et l'effort demandés. Le modèle appliqué n'est pas observé sur les tours échoués : aucune ligne d'usage. Sur T07 il est persisté UNVERIFIED. Aucune catégorie d'entitlement, de rate limit, d'interruption ou de plafond.

Le travail de cadrage `cgw_f3bc2cbb-eda7-4bb1-8783-01109fca6863` reste OPEN, interruption AWAIT_PILOT, révision 15, dernière mise à jour 00:26:48.065Z. Compteurs persistés : 132617 tokens d'entrée, 8172 de sortie, 5 appels de segment. Pas de cause de budget.

Avant T08 bis, le projet totalise 175441 tokens et ce travail 108547. Le dossier annonçait 175466 et 108547. L'écart de 25 tokens est antérieur aux échecs. Les deux tours échoués n'ont ajouté aucune observation. Le détail 140789, les 5 segments et les observations non rattachées décrivent l'état antérieur. Ils ne causent pas l'échec.

## 5. Intégrité et reprise

Les quatre messages sont conservés. Aucun acquis, point ouvert ou effet n'a été créé par les deux échecs. Le cadrage reste OPEN / AWAIT_PILOT et n'a pas été réclamé. Deux travaux frères sont COMPLETE sans parent : `cgw_408aac01-858d-495b-b900-09eb7a5fc2e8` et `cgw_d07ef81d-53e0-4779-b79a-28cad4c6afac`. Leurs objectifs sont les énoncés Pilote. Ils ne portent pas d'acquis.

La reprise n'a pas été refusée par une limite. T08 bis a émis un nouvel appel, qui a échoué de la même façon, puis a ouvert un second travail clos. Une reprise normale du cadrage reste possible seulement si un tour futur produit une qualification valide avec CONTINUE. Rejouer le même chemin sur ce build peut reproduire le rejet de schéma.

## 6. Correction minimale recommandée

Ne pas corriger dans ce mandat.

1. Quand la sortie finale est rejetée, conserver le chemin de champ. Le repli générique du SDK efface aujourd'hui cette preuve.
2. Ne pas créer ni clôturer un travail quand la qualification est UNAVAILABLE. Laisser le travail OPEN existant inchangé.
3. Ne pas projeter `nora.objective` COMPLETED sur un tour UNKNOWN.

La reprise de campagne demande une revue de ce diagnostic, un GO, et un correctif du point 1 avant un nouvel essai si Morris veut éviter une troisième occurrence du même rejet. Aucune reprise automatique.

## Instruction ChatGPT

Avant toute réponse à Morris, consulter depuis Git `sfia/review-handoff` et `sfia-review-handoff/latest-chatgpt-review.md`. Vérifier la cause, la corrélation des preuves, l'état du travail, l'absence de mutation et la recommandation de correction minimale.

Campagne AtelierFlux : SUSPENDED. Aucune reprise automatique. Aucune correction autorisée. R5 IN PROGRESS. ML5 OPEN. Livraison 1 NOT ACCEPTED. NO RELEASE. NOT ADOPTED.
