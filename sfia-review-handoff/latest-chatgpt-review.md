# Review Pack — dictée, clôture DEV et correctif RECETTE

Cycle 8. Delivery. RUN. Critical. SEF v0.2. SFIA v2.6. FULL. Mono-cycle.

Date du rapport : 15/12/2026, 01:20 Europe/Paris.

Verdict :

DICTATION DEV REAL BEHAVIOR PROVEN — RECETTE CONFIGURATION FIX DELIVERED — MORRIS RECETTE UAT PENDING.

Aucune nouvelle ouverture fournisseur n'a été déclenchée par Cursor. La dictée RECETTE n'est pas encore prouvée par une transcription réelle.

## Git Truth

- Branche projet `feat/next-observability-finops`
- HEAD local et distant : `51c45be5afd4dfda502d8ca39c0b08968e6748e9`
- Base main : `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d`
- Arbre web DEV : `29386db30a50f94b6b655f1a815a0ba1cc955ed1`
- Aucune modification de code. Aucun push projet. TRA-01 non promu.

## Preuve réelle DEV

Une seule observation depuis le redémarrage masquage, projet `proj_597aaef0-c38d-49f1-9dbd-46687af9cd31` (SFIA — Synchronisation Notion).

- session `aabe0e7c-414d-4c59-b272-8d3bf992aa70`
- created_at `2026-12-15 00:08:20 UTC` (01:08:20 Europe/Paris)
- scope `dict:aabe0e7c-414d-4c59-b272-8d3bf992aa70`
- operation `audio.composer_dictation`, granularity `SERVICE_SESSION`, une seule ligne
- contact `CONFIRMED`
- limite `CONFIG_ACCEPTED`
- model_requested et model_applied : `gpt-live-transcribe`
- PCM accepté = PCM dont l'envoi a retourné vrai : 1 437 696 octets
- durée audio dérivée de ce PCM : 29 952 ms
- durée de session : 31 933 ms
- statut terminal enregistré : `cancelled`, observation `failed` sans error_category
- coût estimé 0,008486 USD, couverture `PARTIAL`, limites `COST_ESTIMATE_NOT_INVOICE` et `PROVIDER_USAGE_UNREPORTED`
- attribution EXACT au projet

La capture de 01:08:18 montre le compositeur du même projet avec une phrase transcrite, le chronomètre à 00:28 et l'indicateur audio actif. Le chronomètre n'est pas la durée PCM. Le texte n'est pas recopié ici.

Aucun message et aucun tour de conversation n'ont été créés sur ce projet après 00:07 UTC. Nora n'a pas été lancée.

La clôture enregistrée est une annulation, pas un succès de finalisation. La transcription était déjà dans le compositeur. Le coût n'est pas une facture.

## Configuration nominale DEV

L'enveloppe `SFIA_DICTATION_PROOF_ENVELOPE=bounded` a été retirée. Le même build a été redémarré.

- BUILD_ID `LAgowTj62v4Q-czFB5ZGl`
- démarrage `2026-12-15 00:16:40 UTC`
- qualif pid 55646, écoute pid 55699, port 3100, login HTTP 200
- variables au lancement : `WS_NO_BUFFER_UTIL=1`, `SFIA_COMPOSER_DICTATION=1`, enveloppe absente, lane DEV
- aucune observation de dictée créée après 00:16 UTC

## RECETTE

Le bundle servi `3gfTFBfm5MbMCKmnkIlks`, chunk `329.js`, a le même défaut : sans la variable, la trame de 20 octets passe et celles de 48, 49, 452 et 3 200 octets lèvent `b.mask is not a function`. Avec la variable avant le chargement du chunk, les cinq trames sont reçues intactes. Aucun appel fournisseur.

`WS_NO_BUFFER_UTIL=1` a été ajouté au fichier d'environnement propre à RECETTE, `~/.config/sfia-studio-next/recette/.env.local`, chargé par `start-recette-ml5.sh` avant `next start`. La configuration DEV n'a pas été copiée. `SFIA_COMPOSER_DICTATION=1` était déjà présent. Aucune enveloppe de campagne. La base reste sur le port 5434, nom contenant recette, pas le port 5433.

Sauvegarde de retour arrière : `.env.local.pre-mask-20261215T001610Z.bak` dans le même dossier. Restaurer ce fichier et relancer l'agent `com.sfia.studio.next.recette.ml4d-ux004` redémarre le même build, sans toucher aux données.

Processus relancé :

- source `31c982319230c38560a4b65e46d7a6f1978c0ec6`
- BUILD_ID `3gfTFBfm5MbMCKmnkIlks`
- schéma 032, aucune migration
- port 3200, login HTTP 200
- agent pid 52507, écoute pid 52675
- cwd du worktree RECETTE
- lancement simulé : lane RECETTE, port 3200, masquage 1, dictée 1, enveloppe absente

Le micro RECETTE se vérifie dans la session déjà ouverte de Morris. Cursor n'a pas ouvert de dictée.

## Essai Morris restant

Une dictée courte en RECETTE, sans envoyer le texte à Nora. Un seul essai. Pas de limite de campagne ajoutée.

## Instruction

Lire ce handoff. Vérifier la session DEV `aabe0e7c-414d-4c59-b272-8d3bf992aa70`, l'absence d'enveloppe sur les deux lanes, le build RECETTE `3gfTFBfm5MbMCKmnkIlks` et la preuve de masquage du chunk RECETTE. Ne pas déclarer l'incident clos avant la transcription RECETTE.
