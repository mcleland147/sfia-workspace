# Suivi — disponibilité et autorité de réalisation

Date : 07/12/2026. Version 0.3. Document opérationnel, non normatif.

## Ressources de restitution — 07/12/2026

La poursuite qui rend les faits à Nora lie le garde d'émission aux compteurs déjà enregistrés sur le travail cognitif. Elle ne rouvre pas d'outils. Si la réserve ou le plafond refuse l'émission, le texte antérieur reste et le bandeau d'incomplétude s'affiche. Les quatre échecs de révision documentaire sont les mêmes sur `085283aa`.

## Voix de Nora — 07/12/2026, complétion

Les compositions Studio ne sont plus ajoutées au corps de Nora : document, pilotage, capitalisation, publication, note d'activité, clôture de mission. Les faits du tour lui sont rendus par un seul appel de la poursuite existante, sans outil, donc sans nouvel effet. Si cet appel n'aboutit pas, son texte antérieur reste et un bandeau dit que la restitution n'a pas intégré le résultat. Une interruption sans texte reste le bandeau « La réponse de Nora a été interrompue. Vous pouvez reprendre votre échange. » Les messages historiques ne sont pas réécrits. Un masquage de confidentialité ou un suivi technique de mission s'affiche comme information système.

## Voix de Nora — 07/12/2026, premier retrait

Les replis à la première personne ne sont plus le texte de la bulle. Une interruption affiche « La réponse de Nora a été interrompue. Vous pouvez reprendre votre échange. » hors de la bulle. Les lectures observées restent dans le journal d'outils. Après un document enregistré, Nora peut encore recevoir les faits par la poursuite existante. Si cette poursuite n'aboutit pas, Studio ne la remplace plus par une restitution rédigée.

## Confirmation Exécuter — 07/12/2026

Le bouton Exécuter du contrat V1 `tctr_9781d6d5-bcb4-4432-8adb-2c2c44955c71` ne montrait pas Oui/Non. Le contrat reste en `DRAFT`, empreinte inchangée, sans tentative Cursor, et ses obligations ne bloquent pas. La préparation échoue parce que `SFIA_CURSOR_WORKSPACE_ROOT` (`/tmp/sfia-c12-cursor-live-ws`) est absent. Dans la conversation, le message était écrit dans un état jamais affiché. Il est maintenant montré à côté du bouton. Le répertoire configuré est rétabli au moment de la livraison DEV. Aucun refus n'a été enregistré sur ce contrat.

## Délégation Cursor — arbitrage Morris du 07/12/2026

Le contrat inspecté et autorisé par le Pilote est la référence de réalisation. Studio ne résout plus un second mandat Git ou local pour Cursor. Le périmètre indiqué par Nora est conservé tel quel : aucun dépôt n'est substitué, et `create_branch`, `commit` ou `push` ne sont plus ajoutés. La préparation, la confirmation et l'envoi ne consultent plus le rattachement D9, l'application GitHub, la branche, l'origine, le SHA de base ni un préflight de workspace. L'écran n'affiche plus « Le mandat Git de cette version n'est plus applicable. »

Le répertoire de démarrage reste celui résolu par `SFIA_CURSOR_WORKSPACE_ROOT`, par Pilote, projet et clé. Le Pilote ne saisit pas un chemin absolu. Une racine absente est une indisponibilité technique.

Restent : la décision Oui ou Non sur le contrat exact, le refus, la révocation, le STOP, l'empreinte, la version, l'idempotence et la disponibilité du SDK. Les lectures Git natives de Nora et de Studio restent soumises au périmètre GitHub du Pilote. Les contrats déjà enregistrés ne sont pas réécrits. L'issue UNKNOWN de la révision du contrat Markdown n'est pas traitée dans ce cycle.

Documents normatifs non modifiés, à aligner par un mandat D2 : la décision du 07/11/2026 sur la trajectoire Git et Cursor, la décision du 04/12/2026 sur la délégation, le cadrage de remédiation, et les sections de conception qui décrivent encore un mandat Git propriétaire.

## Arbitrage R24 — 07/12/2026

Décision Morris : une révision documentaire postérieure ne rend pas un contrat inapplicable. Le Pilote décide, avec le conseil de Nora. Le contrôle résiduel `assessDeterminingD4Dependencies` est retiré. Il n'avait plus d'appelant sur le parcours nominal. Les droits d'accès aux documents, l'empreinte du contrat, sa version courante et les contrôles D6 non documentaires restent. R24 : SUPERSEDED BY MORRIS DECISION. Les décisions normatives et le SEF ne sont pas réécrits dans ce cycle.

## Retrait d'un dépôt — 07/12/2026

`mcleland147/sfia-notion-sync` est un dépôt public. À 16:14 son rattachement au projet SFIA — Synchronisation Notion était encore `ACTIVE`, synchronisé à 15:49, donc avant le retrait de 15:58. Studio autorisait la lecture sur cet ancien statut, et GitHub répond pour un dépôt public sans que cela prouve l'appartenance à l'installation. Le contrôle de lecture d'une autorisation réelle compare désormais le dépôt à la sélection courante de l'installation. S'il en est absent, la ligne devient `REMOVED`, le rattachement reste, et la lecture est refusée. Une actualisation plus ancienne ne réécrit pas ce retrait. Le tour Nora qui ne montrait que `DISCOVERED` n'était pas une nouvelle consultation.

## Continuité d'origine — 07/12/2026

Le journal DEV du candidat `701a6e9e` enregistre `Invalid origin: http://localhost:3100` puis un décalage d'état Better Auth. L'origine configurée est `http://127.0.0.1:3100`. Une demande arrivée sur `localhost` ne porte pas le cookie de session de `127.0.0.1`, donc l'autorisation GitHub App ne démarre pas. Le correctif redirige uniquement l'autre nom loopback vers l'origine configurée, à port égal. Il n'ajoute pas d'origine de confiance.

Les états OAuth de 11:56 et 12:03 ont été consommés. Une autorisation `CONNECTED` a été enregistrée à 12:03:32, juste après la révocation de 12:03:27. Le clic de 12:09 n'a pas créé d'état : la demande n'a pas atteint une session valide. Le message d'interface affiche désormais la cause non sensible renvoyée par Studio ou par le retour OAuth.

## Authentification DEV

Pour la qualification GitHub par Morris, le runtime DEV est démarré avec `STUDIO_DEV_TEST_LOGIN=0` et `STUDIO_DEV_AUTO_SESSION=0`. Le code des sessions de test reste en place. Le retour arrière de configuration est de remettre ces deux valeurs à `1` et de redémarrer DEV. Cela ne constitue pas une preuve du callback OAuth.

Référentiel : `cadrage-remediation-disponibilite-autorite-realisation.md`, ref `d5684df4c72b8ea75f23f1cf2cbe8226bf44f6b9`, blob `02449c9a3c66a7087d0fd92ebce06b5768054432`.

Base de cette complétion : `422b0ff0bbf078c9da3f3a6901b753c38ab5dbf4`. Le SHA du candidat est celui du commit qui contient ce suivi.

## État

N05 ACCEPTED BY MORRIS WITH RESERVES. Macro-lot 1 reçu avec réserves. Macro-lot 2 en complétion intégrée A–D. N06 NOT AUTHORIZED. Axe E : DEFERRED TO N06/N07 QUALIFICATION. D06 : orientation validée, réalisation différée. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## GitHub App RECETTE — 09/12/2026

Le référentiel de permissions DEV du 07/12 (App `sfia-studio-next-dev`, ID 5670639) est la base. Morris confirme l'alignement de `sfia-studio-next-recette` (ID 5677465) : application privée, callback `http://127.0.0.1:3200/api/integrations/github/callback`, lecture Administration / Checks / Commit statuses / Deployments / Metadata, lecture et écriture Actions / Contents / Issues / Pull requests / Workflows, dépôts sélectionnés `chantiers360` et `sfia-notion-sync`. Revue des captures par ChatGPT. Cursor n'a pas contrôlé GitHub.com. Aucune écriture métier qualifiée. Les credentials de lane ne sont pas recopiés.

## Findings

F04 et F05 décrivent la complétion antérieure. Ils ne conditionnent plus la délégation Cursor.

| Finding | Traitement |
| --- | --- |
| F01 Identité Git | Les lectures produit utilisent le jeton utilisateur du Pilote. Un refus 401 ou 403 ne bascule pas vers le jeton d'installation. |
| F02 Inventaire | Les installations accessibles de l'application de la lane sont énumérées. Les dépôts sont paginés. Une liste vide reste vide. L'allowlist de campagne ne filtre plus les lectures. Les écritures restent derrière la liste d'écriture et le drapeau documentaire. |
| F03 Modes | Un mode GitHub ou Cursor absent ou inconnu lève une indisponibilité. Le mode de qualification doit être explicite. Nora sans clé ne produit plus une réponse simulée. |
| F04 Mandat | Une lecture Git ne reçoit plus `create_branch`, `commit` et `push`. Ces opérations restent réservées à une mutation déclarée. |
| F05 Base Git | Le SHA exigé doit être celui de la référence mandatée. Sa présence sur une autre référence ne suffit pas. |
| F06 Refus | L'affichage du refus dépend du fait `CURSOR_EXECUTION_REFUSAL`. Un statut annulé avec une autre décision ne devient pas un refus. |
| F07 Actualiser | Le libellé visible est Actualiser. Il relit ou réconcilie la même tentative. Il ne crée pas d'envoi. |
| F08 Preuves | Les tests unitaires traversent les services concernés avec un transport substitué. Ils ne prouvent pas un OAuth réel multi-utilisateur. |
| F09 Suivi | Ce document décrit le comportement de la complétion, pas seulement la livraison partielle précédente. |

## Axes

| Axe | Réalisation |
| --- | --- |
| A | Inventaire dynamique de l'application de la lane, pagination, identité utilisateur en lecture, écritures encore bornées par la liste d'écriture. L'application n'est pas ouverte au public. |
| B | Modes explicites. La configuration DEV observée est Git `real`, Cursor `LIVE`, Nora avec clé présente. Aucun nouveau tableau de bord. Les credentials Cursor restent hors Studio. |
| C | Mission sans Git non bloquée par un dépôt. Lecture sans opérations de publication. SHA lié à la référence mandatée. Les trois restitutions restent. Les contrats enregistrés ne sont pas réécrits. |
| D | Refus raccordé au fait propriétaire. Actualiser unique côté libellé. STOP demandé et STOP confirmé restent distincts. |
| E / D06 | Non construits. |

## R34

Lecture seule sur la base RECETTE, sans changement de session, de runtime ou de données.

Tentative `efx_6f9363e5-431d-4e09-b837-f9d9b81b3905`, projet `proj_5b3c6334-f42a-44cd-b157-17e50ca04256`, statut `CANCELLED`, décision `dec_7546e240-b731-41e5-b6d2-2a7099bb8d31`, nature `CURSOR_EXECUTION_REFUSAL`. Aucun `runId` et aucun `sendRequestedAt` sur cette tentative. Aucune décision `CURSOR_EXECUTION_MANDATE` n'est rattachée à cette tentative. Une seconde tentative du même projet est aussi un refus enregistré : `efx_2ba4de64-6848-45ae-ba7b-2638fcf1764b`. Aucun clic et aucun dispatch n'ont été faits.

## Limites

R24 reste SUPERSEDED BY MORRIS DECISION. Les conditions d'arrêt textuelles existent. Aucun prédicat de version documentaire n'est contrôlé au point d'effet, et aucun moteur de dépendances n'a été ajouté. L'isolation multi-Pilote de Cursor n'est pas démontrée par les credentials locaux. L'ouverture publique de l'application GitHub reste une action Morris. N06 n'est pas autorisé.

## Sortie

Revue ChatGPT puis réception Morris sur DEV. Le chantier conversationnel Nora / Studio reste distinct.
