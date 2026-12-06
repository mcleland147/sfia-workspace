# Review Pack LIGHT — diagnostic DEV-03C — 06/12/2026

Cycle 9 — QA / validation. Profil Standard. Lecture seule. Aucun fichier projet modifié. Aucun diff de code : N/A — READ ONLY.

Verdict : DIAGNOSTIC COMPLETE — ROOT CAUSE PROVEN — READY FOR CHATGPT REVIEW.

## Git Truth Check

Worktree `/Users/morris/Projects/sfia-wt-next-structured-output-20261205`. Remote `mcleland147/sfia-workspace`. Branche `fix/next-structured-output-isolation`. HEAD local et distant `18d4618c34318338e0924c22ae408fd1737993f1`. Parent `76f6095b3f059bc6b54411a007c2542633eb1302`. `origin/main` et merge-base `c767ec60d52e0dedc6943fc278eb8dc25150f9cb`. 12 commits d'avance, 0 de retard. Arbres : dépôt `9db5033b`, Next `3fcdcf7d`, web `1fd5ac1d`, web/src `24dfe60c`. `git status --short` vide avant et après le diagnostic. Aucune synchronisation.

## Runtime

DEV : `http://127.0.0.1:3100`, PID 23237, CWD du worktree candidat, build `coOJKWKxgpMGAyo-X6-Rt`, login HTTP 200. Ce processus a été démarré le 2026-12-05 à 23:59:29 UTC, avant le tour, et il est encore le processus qui écoute. Base `sfia_next_dev`, rôle `sfia_next_dev`. Version technique lue dans `web/src/lib/product-version.ts` : `0.0.0-dev`, NO RELEASE. RECETTE non consultée métier : PID 19349, build `0okhoVe3MrL9ZDTdYWAYr`.

Les lectures PostgreSQL sont des `BEGIN READ ONLY` puis `SELECT`, sur `sfia-next-dev-pg` uniquement.

## Tour exact

Projet Equipéo `proj_f25869b4-bb22-4e67-aa82-73e3c3de5446`. Préparation `prep_d58911ab-bd5c-4ee1-87db-07c0d9485d75`. Conversation `conv_fa0a135d-1bc5-4870-8c70-32c4bf4eb957`.

Le tour diagnostiqué, distinct de l'échec antérieur :

- message USER `msg_727fd171-79db-4888-aba0-5c95555c5026`, ordinal 52, COMPLETE, 2026-12-06 00:13:12.269 UTC ;
- message assistant `msg_c98ddd62-2c50-4c17-8995-5e18f98cf19b`, ordinal 53, COMPLETE, 2026-12-06 00:13:28.769 UTC ;
- le début persisté de la réponse est : « Je retiens votre accord pour la trajectoire étendue jusqu'à la mise en service du MVP… Je propose de la retenir » ;
- turn command `tcmd_64549c4a-80c1-4c54-a63d-216afc6a09ff` ;
- operationId `op_98ac7c4c-2f0c-4711-a414-04f1bcfe9852` ;
- requestId `req_985cceeb-a949-45ae-90ee-e0d811a0ddb6` ;
- generationId `gen_c68daec8-a750-427c-9f47-7884fd656dca` ;
- statut COMPLETE ;
- travail `cgw_ec7240e7-afc1-486c-8627-765670f4f6ca`, révision 6, `segmentsRun` 1, non suspendu.

L'échec antérieur est un autre tour : USER `msg_585b4160-3386-48e7-aab0-4c8e85e2e295` le 2026-12-05 à 21:54:01 UTC, turn `tcmd_a81bb829-33da-452c-8889-ee53f5ffc868`. Sa réponse assistant est formulée autrement. Il n'est pas le tour de la capture. Il présente la même absence de `humanAct`, sur deux intentions `retain_trajectory` et `open_functional_design`.

## Qualification durable

Emplacement réel : `conversation_turn_commands.result_json` → `semanticQualification`, écrit par `stashTurnQualification` avant l'admission. Il n'existe pas de colonne `qualification_json`. La sortie provider brute n'est pas conservée : NON AVAILABLE. Les checkpoints cognitifs 4, 5 et 6 ne contiennent pas la qualification structurée, seulement un résumé d'intention.

Valeur observée, statut QUALIFIED, `workDisposition` COMPLETE, `cognitiveWorkRelation` CONTINUE, `intentAdmissionRefusals` absent :

1. `retain_equipeo_trajectory`, `d5.pilotage_command`, `REQUEST_EFFECT`, `pilotageOperation` RETAIN_TRAJECTORY, `objectRef` `trj_06fb295e-fc60-4eaf-adda-e9930e5a4caf`, `dependsOn` vide. Clés de paramètres : `notes`, `objectRef`, `pilotageOperation`. Clé `humanAct` absente. `statement` absent.
2. `open_functional_design_cycle`, `d5.pilotage_command`, `REQUEST_EFFECT`, `pilotageOperation` OPEN_CYCLE, `cycleType` CONCEPTION_FONCTIONNELLE, `dependsOn` `retain_equipeo_trajectory`. Clés : `notes`, `cycleType`, `pilotageOperation`. Clé `humanAct` absente.

`notes` de la rétention : « Trajectoire proposée version 2 : de la conception fonctionnelle au bilan du pilote, sans figer les cycles futurs. »

## Transmission

| Frontière | Preuve | Observé |
|---|---|---|
| Sortie provider brute | non persistée | NON AVAILABLE |
| Qualification validée et rangée | `result_json.semanticQualification`, horodatée 2026-12-06T00:13:28.717Z | les deux intentions ci-dessus, sans `humanAct` |
| Conducteur | checkpoint SEGMENT_COMPLETE, `segmentsRun` 1 | un seul segment, pas de seconde production |
| Avant admission | le stash précède `refuseUnestablishedHumanActs` | le JSON durable ne contient pas les refus |
| Bindings | dérivés en mémoire par `pilotageBindingFromIntent`, non persistés séparément | `humanAct` recopié tel quel, donc absent |
| Résultat propriétaire | `pilotageEffects` | deux `NOT_EXECUTED`, `HUMAN_ACT_REQUIRED`, `attempted` false, `decisionId` null |
| Restitution | `nora_activity_events` séquences 3 à 8, statut LIMITED | le texte affiché, deux fois |

## Refus et chemin

Les deux effets portent le motif exact `HUMAN_ACT_REQUIRED` et la phrase « La qualification de cet acte est absente. Aucune décision n'a été enregistrée. » La phrase sur les effets dépendants est le texte fixe de restitution d'un `NOT_EXECUTED`, pas un second motif. Aucun refus `ADMISSION_DEPENDENCY_BLOCKED` n'est persisté : les deux intentions sont refusées chacune pour l'absence d'acte, avant qu'une dépendance supplémentaire soit ajoutée.

Chemin :

1. Le schéma live laisse `humanAct` facultatif. `semantic-qualification.ts`, objet `humanAct` vers les lignes 273-291, schéma live vers 582-587.
2. `service.ts` vers 2326-2334 range cette qualification.
3. `service.ts` vers 2635 appelle `refuseUnestablishedHumanActs`.
4. `semantic-qualification.ts` vers 969-998 appelle `assessHumanAct` pour chaque `REQUEST_EFFECT` d'une opération ancrée.
5. `human-act-admission.ts` vers 120-126 retourne `HUMAN_ACT_REQUIRED` lorsque l'objet est absent.
6. `service.ts` vers 219-220 et 2659-2672 produit la phrase affichée.
7. `pilotage-effect-restitution.ts` vers 149-159 ajoute la phrase fixe sur les effets dépendants.

Aucune fonction ne retire `humanAct` avant le stash. Le détachement ne supprime que des fragments à l'intérieur d'un acte déjà présent. Le champ manque donc dès la qualification validée.

Le tour est COMPLETE parce que la réponse conversationnelle est livrée et les effets sont enregistrés comme non exécutés. `workDisposition` COMPLETE est le champ produit par Nora. Ce n'est pas un succès métier. Aucun appel ultérieur ne redemande la qualification manquante. `segmentsRun` vaut 1.

## État durable

Trajectoire `trj_06fb295e-fc60-4eaf-adda-e9930e5a4caf`, révision 2, statut PROPOSED, créée le 2026-12-05 à 21:44:22 UTC. Elle n'est pas RETAINED. L'état de pilotage est en révision 5, sans trajectoire courante, dernière mise à jour à cette même heure, donc avant les deux tours refusés. Aucun cycle. Aucune décision humaine créée pendant le tour de 00:13 UTC. Les trois décisions du projet sont des `RECORD_DECISION` APPLICABLE antérieures, le 5 décembre. Aucun acquis créé pendant le tour. `humanDecisionCreated` false. Capitalisation vide. `reactivatedOpenPoints` 0.

Absence de rétention, absence d'ouverture, absence de décision parasite, absence d'effet partiel : constatées en base, pas seulement dans l'interface.

## humanAct

`REQUEST_EFFECT` dit qu'un effet est demandé. Il ne dit pas si l'acte est établi, conditionnel ou un refus. `pilotageOperation` nomme l'opération. `humanAct.posture` est le seul champ lu pour cette distinction, dans `assessHumanAct`. `referentId` est le seul identifiant lu pour retenir une trajectoire, `service.ts` vers 772-787. L'identifiant que Nora a mis dans `objectRef` n'est pas consulté pour cette rétention. `expressedChoice`, `scope` et `conditions` de `humanAct` n'ont aucun consommateur dans l'admission. `statement` sert à l'énoncé d'une décision, absent ici, non requis pour retenir ou ouvrir.

Ce que `humanAct` ajoute vraiment : la posture, et le référent quand l'opération l'exige. Le reste du sous-objet est une seconde copie non lue. L'omission vient de ce que ce second objet est facultatif dans le schéma et absent des instructions de `nora-adapter.ts`, alors que l'admission le rend obligatoire. Les instructions décrivent `REQUEST_EFFECT`, `RETAIN_TRAJECTORY` et `RECORD_DECISION`. Elles ne nomment pas `humanAct`.

## Options, sans les implémenter

Option A — conserver `humanAct`, mais l'exiger dans le schéma exposé au provider pour une opération ancrée, et l'écrire dans les instructions. Pour la rétention, exiger le référent dans ce même objet, et ne plus laisser `objectRef` comme cible parallèle ignorée. Bénéfice : corrige le refus observé sans changer le sens de la posture. Risque : un schéma conditionnel peut être incompatible avec la contrainte déjà notée, qui interdit un `ZodEffects` sur la sortie live. Blast radius limité au schéma, aux instructions et aux tests d'admission. Les protections sensibles restent. Effort petit si le schéma plat peut porter l'obligation, sinon il faut un arbitrage technique.

Option B — faire de `REQUEST_EFFECT` plus l'opération et la cible déjà qualifiée l'unique qualification d'un acte ordinaire. `humanAct.posture` ne resterait que pour le conditionnel, le refus et le geste sensible. Bénéfice : une seule représentation, et le tour observé serait admissible avec les champs déjà produits. Risque : un `REQUEST_EFFECT` émis à tort pour une hypothèse deviendrait un acte établi. C'est un changement de frontière d'autorité. Effort plus large sur D5 et D6. D7/D9 non concernés directement. Les objets déjà persistés n'ont pas à être migrés.

Option C — aucun autre allègement utile n'est justifié. Retirer seulement les champs non lus (`expressedChoice`, `scope`, `conditions`) ne suffit pas à faire passer le tour observé.

Recommandation, non décidée : l'option A, parce qu'elle répare l'écart prouvé entre un schéma qui accepte l'omission et une admission qui la refuse, tout en gardant la posture comme distinction réelle. Elle doit aussi unifier la cible de rétention : l'identifiant déjà produit dans `objectRef` ne doit pas rester ignoré au profit d'un second champ non demandé. L'option B ne doit pas être prise sans arbitrage Morris, car elle changerait ce qui compte comme un acte établi. Les réserves D7/D9 déjà ouvertes peuvent rejoindre le prochain lot, sans être réinvestigées ici.

## Lacune de validation

Les tests d'actes humains injectent un `humanAct` avec une posture. Ils ne soumettent pas au service une qualification structurellement valide, de la forme réellement produite ici, sans cet objet. Le schéma facultatif rend cette forme acceptable. La campagne ne pouvait donc pas montrer le refus DEV-03C.

Contrôle futur minimal, non créé : une qualification injectée, calquée sur celle de ce tour, avec rétention désignée et ouverture dépendante, sans `humanAct`. Selon la décision retenue, elle doit soit être refusée par le schéma provider, soit produire la rétention de `trj_06fb295e` et un seul cycle de conception fonctionnelle. Ne pas la faire passer par une reconnaissance lexicale.

## Écritures Git DEV

`STUDIO_GITHUB_PROVIDER` vaut `real`. `STUDIO_GITHUB_ALLOW_MUTATIONS` vaut `documentary`. La liste d'écriture contient un dépôt, non nommé ici. Le gate `publicationWriteGate` autorise alors les mutations documentaires. Résultat : WRITES ENABLED. Aucune écriture GitHub n'a été appelée. La configuration n'a pas été modifiée.

## Confirmation

Aucune modification de code, de configuration, de données ou de branche projet. `git status --short` du worktree produit vide. Seul ce pack et le handoff sont écrits.

## Décision Morris

Choisir l'alignement du contrat existant, option A, ou la simplification d'autorité, option B, avant tout correctif. Aucun GO de construction n'est consommé.
