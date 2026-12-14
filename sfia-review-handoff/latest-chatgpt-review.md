# Review Pack — dictée, essai Morris après livraison

Cycle 8. Delivery. RUN. Critical. SEF v0.2. SFIA v2.6. FULL. Mono-cycle, suite du même cycle.

Date du rapport : 15/12/2026, 00:45 Europe/Paris.

Verdict :

DICTATION DEV REAL QUALIFICATION FAILED — PROVIDER ERROR NOT RETURNED / FRAME NEVER SENT.

La dictée n'est pas rétablie. Aucune nouvelle session fournisseur n'a été ouverte par Cursor.

## Git et runtime effectivement servis

- Branche `feat/next-observability-finops`
- HEAD local et distant : `51c45be5afd4dfda502d8ca39c0b08968e6748e9`
- Source technique du build : `8c04f9b9cfab7d80ebb3f0902e96fa159750e6bb`
- Arbre web : `29386db30a50f94b6b655f1a815a0ba1cc955ed1`
- BUILD_ID sur disque et dans l'identité : `LAgowTj62v4Q-czFB5ZGl`
- Processus démarré le 14/12/2026 à 23:26:52 UTC, toujours le même
- Écoute pid 28671, port 3100, lane DEV, schéma 033
- RECETTE pid 39419, port 3200, non modifiée
- `SFIA_COMPOSER_DICTATION=1` dans `.env.local`
- `SFIA_DICTATION_PROOF_ENVELOPE` absent de `.env.local` et absent du démarrage `qualify:start` qui a créé ce processus
- L'enveloppe n'était donc pas armée. Aucun redémarrage de clôture n'a été fait, pour conserver le journal.

## Tentative

Projet `SFIA — Synchronisation Notion`, `proj_597aaef0-c38d-49f1-9dbd-46687af9cd31`.

Une seule observation de dictée depuis le démarrage du build :

- created_at `2026-12-14 23:33:29.931+00` (00:33:29 Europe/Paris)
- session `03782954-5952-4765-8b29-3036a253ccf2`
- scope `dict:03782954-5952-4765-8b29-3036a253ccf2`
- operation `audio.composer_dictation`
- granularity `SERVICE_SESSION`
- status failed
- error_category `SESSION_OPEN_TIMEOUT`
- duration_ms 11407
- model_requested `gpt-live-transcribe`
- model_applied vide
- contact `CONFIRMED`
- configuration non acceptée : limite `CONFIG_NOT_ACCEPTED`
- PCM accepté 0, PCM envoyé non attesté : `PCM_ACCEPTED_0`, `PCM_SENT_UNATTESTED`
- coût estimé vide, couverture `UNKNOWN`, limite `COST_NOT_ATTESTED`
- rôle `DETAIL`
- provider_requests vide
- mode LIVE, issue `FAILED`, base audio `PCM_ACCEPTED`

Le journal `.sfia-evidence/qualify-server.log`, fichier créé par ce démarrage, contient une seule ligne de dictée :

```
[composer-dictation] {"step":"open","sessionId":"03782954-5952-4765-8b29-3036a253ccf2","code":"SESSION_OPEN_TIMEOUT","providerCode":null,"errorType":null,"parameter":null,"httpStatus":null,"status":"failed","elapsedMs":11406,"eventType":"open"}
```

Aucun code fournisseur, aucun paramètre, aucun statut HTTP, aucune trame malformée. 11406 ms est l'ouverture du socket plus l'attente de 10 s de `session.updated`. Ce n'est pas le délai de 15 s. La session n'a pas atteint l'écoute.

## Cause confirmée

Le même journal, avant cette ligne, contient une seule exception :

```
TypeError: b.mask is not a function
    at a.exports.mask (.next/server/chunks/329.js:1:15791)
    at s.frame (.next/server/chunks/329.js:1:17096)
    at <unknown> (.next/server/chunks/329.js:1:20308)
```

L'offset 15791 du build servi est l'appel `b.mask(...)` réservé aux trames d'au moins 48 octets. `b` est le module webpack `17729`, défini par `17729:()=>{}` : Next a remplacé le module natif optionnel `bufferutil` par un module vide, sans fonction `mask`.

Cette branche n'est installée que si `WS_NO_BUFFER_UTIL` est absent au moment où le chunk `329` est évalué. Le source pose cette variable dans le module de dictée, mais le bundle l'évalue trop tard si le chunk WebSocket a déjà été chargé. L'exception prouve que la branche vide était installée dans ce processus.

L'envoi est asynchrone : `send()` retourne, puis la file du socket appelle `frame()`, qui masque la trame. L'exception n'entre pas dans l'attente de `session.updated`. L'attente se termine donc par `SESSION_OPEN_TIMEOUT`.

La charge `session.update` de Studio mesure 452 octets, au-dessus du seuil de 48. C'est la première trame de données après l'ouverture HTTP. Elle ne peut pas quitter le processus avec ce masque. Le fournisseur ne reçoit pas la configuration, ne renvoie pas `session.updated`, et ne renvoie pas d'erreur. Le contact `CONFIRMED` atteste seulement l'ouverture du socket, pas l'acceptation de la transcription.

Le message du navigateur reste le texte commun aux deux délais. Il ne décrit pas cette cause.

## Correctif recommandé, non appliqué

Poser `WS_NO_BUFFER_UTIL=1` dans l'environnement du processus avant toute évaluation du chunk WebSocket, puis redémarrer DEV. L'affectation actuelle, à l'intérieur du module de dictée, n'atteint pas le bundle déjà initialisé.

Complément utile, distinct de la cause : attraper l'échec de masquage au moment de l'envoi, afin qu'il ne se déguise plus en absence de `session.updated`.

Ne pas changer de modèle. Ne pas allonger les délais. Ne pas promouvoir la branche vers RECETTE. RECETTE utilise le même client WebSocket et le même seuil, mais son correctif reste un gate séparé, après une transcription DEV réelle.

Arbitrage Morris nécessaire pour appliquer ce correctif et autoriser une nouvelle ouverture réelle. Aucun arbitrage de modèle ou de protocole n'est nécessaire.

## Instruction

Lire ce handoff et le journal servi, pas seulement le texte du navigateur. Vérifier la session `03782954-5952-4765-8b29-3036a253ccf2`, le code `SESSION_OPEN_TIMEOUT`, l'exception `b.mask is not a function`, le module vide `17729`, et l'absence d'enveloppe. Ne pas déclarer la dictée fonctionnelle.
