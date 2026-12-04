# SFIA Studio Next — Corrections de sortie cognitive

Cycle 08 — Delivery / Critical — INC
Date : 2026-12-04 12:32 CET
Delivery : DELIV-2026-12-04-STUDIO-NEXT-COGNITIVE-EXIT-CORRECTIONS

HEAD produit : be1faaaa39576468d0f937d38c80ebb9b687c902
Branche : fix/next-cognitive-investigation-efficiency
Main : d0544f44d8d9676dbe04682948f6daf90ec3a6a7
Snapshot précédent : 51ba079c649d774c06ec6eefeba62d12796b4b12
Build final compilé et servi : JTBFYlTgivYZDuWk206k5
Runtime 127.0.0.1:3196, arrêté. DEV 6952 et RECETTE 96312 inchangés.
Version : 0.0.0-dev — NO RELEASE — NOT ADOPTED

GO Morris de cette session : rejouer l'analyse documentaire et la recherche web, arrêt à 1 USD enregistré, sans Git. Le précédent GO de 2 USD n'a pas été reconduit.

Verdict proposé : READY FOR RECEPTION WITH RESERVES

Morris décide. N03 n'est pas repris. Rien n'est adopté.

## Causes, établies sur les observations

- `gen_74815e9c`, erreur `PROVIDER_SCHEMA_OR_OUTPUT`. Ce n'était pas maxTurns. Le message ne gardait que les titres des trois documents lus.
- L'interruption CONTINUE venait du code : toute ouverture était nommée CONTINUE, y compris quand la suffisance était SUFFICIENT et que les questions restantes étaient des arbitrages du Pilote. Le bail était libre.
- 10 des 25 recherches portent `Connection error.` Le tour web du matin a eu deux générations d'investigation, 10 recherches puis 5, parce que le probe refaisait le travail.
- Au rejeu, les quatre ouvertures ont joint les pages (`EGRESS_DNS_CHECKED`, `EGRESS_PINNED_CONNECT`, `WEB_LIVE_FETCH`). Le texte a été écarté parce que la session exige un projet, et la préparation n'en a pas. Limite enregistrée : `SESSION_SCOPE_MISSING`.

## Corrections

Restitution sous limite : les extraits déjà lus sont repris. La qualification reste indisponible.

Terminaison : réponse suffisante qui n'attend que le Pilote → OPEN et AWAIT_PILOT, pas CONTINUE.

Probe : s'il existe déjà un travail ouvert, le probe n'a pas d'outils et n'est pas la réponse. S'il échoue, le segment d'investigation a lieu.

Web : une requête identique n'est pas renvoyée dans le même tour. Les paramètres `utm_` sont ignorés pour rapprocher les URL. Une redirection vers le même site est suivie une fois. Le texte d'une page lue est rendu même sans projet.

## Preuves

Tests substitués, 83 passés : frontières de conduite, URL, web, qualification initiale.

Rejeu, préparation `prep_982b5582-a905-456a-b907-56a470fd025c`, travail `cgw_3b430c6e-d66e-4c89-9a0b-4ace32373509`, coût 0,0885 USD.

| Situation | Build | Résultat |
|---|---|---|
| Documents | K0cMl9JuWsWxYPYQ0YpeS | 29,3 s, quatre lectures, analyse utile des trois documents |
| Web, premier appel réel | YqtUCsWscmwab7Zu-CrgM | 111 s, 0,0664 USD, 4 recherches dont 1 erreur de connexion, 4 ouvertures jointes, texte non rendu |
| Web, tour suivant | JTBFYlTgivYZDuWk206k5 | 57,5 s, 0,0166 USD, 0 nouvelle recherche, réutilisation des synthèses |

État final : OPEN, révision 9, SUFFICIENT, AWAIT_PILOT, bail libre. Le navigateur affiche les arbitrages ouverts.

Les textes complets du matin et du rejeu sont dans :

- `projects/sfia-studio-next/validation-qualite/qualification-integree/reponses-qualification-cognitive-20261204.md`
- `projects/sfia-studio-next/validation-qualite/qualification-integree/reponses-requalification-cognitive-20261204.md`

## AC

| Critère | Résultat |
|---|---|
| AC-01 causes | PASS — schéma, terminaison, probe double, scope de session |
| AC-02 web | PARTIAL — 4 recherches au lieu de 25, pages jointes, texte rendu par le code mais non revu dans une réponse |
| AC-03 restitution | PASS — l'analyse documentaire du rejeu est utile |
| AC-04 terminaison | PASS — AWAIT_PILOT, bail libre, suffisance SUFFICIENT |
| AC-05 efficience | PARTIAL — le probe outil est retiré sur un travail ouvert ; une erreur de connexion fournisseur demeure |
| AC-06 ressources | PASS — garde et annulation déjà prouvés ; coût du rejeu 0,0885 USD, couverture incomplète |
| AC-07 continuité | PASS — le dernier tour réutilise les synthèses |
| AC-08 git et délégation | NOT RUN / NOT OBSERVED |
| AC-09 autorités | PASS — aucun effet, décisions laissées au Pilote |
| AC-10 preuves | PASS — réponses intégrales versionnées |
| AC-11 non-régression | PASS — 83 tests ciblés |
| AC-12 documentation | PASS — suivi, roadmap, dossier, historique |

Git reste non joué : aucun dépôt autorisé. Le modèle appliqué reste UNVERIFIED. La réception n'est pas prononcée.

## Instruction ChatGPT

Lire ce handoff et `sfia/next-dev-review` au commit `9d93652a9b5feb081b38844409125f2156c71a21`, arbre web `ecff1c5887c7a6cdb5ebf8fc8ed3db8db5239285`. Comparer à `51ba079c`. Lire les deux fichiers de réponses intégrales cités. Ne pas prononcer la réception à la place de Morris. Ne pas reprendre N03.
