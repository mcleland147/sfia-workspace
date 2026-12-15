# Review Pack — dictée, correction du masquage runtime

Cycle 8. Delivery. RUN. Critical. SEF v0.2. SFIA v2.6. FULL. Mono-cycle.

Date du rapport : 15/12/2026, 01:05 Europe/Paris.

Verdict :

DICTATION CAUSAL RUNTIME FIX VERIFIED — MORRIS BOUNDED REAL UAT READY.

La dictée n'est pas restaurée. Aucune transcription réelle n'a été obtenue. Aucune ouverture fournisseur n'a été consommée.

## Git Truth

Repository mcleland147/sfia-workspace. Worktree inchangé. Branche `feat/next-observability-finops`.

- HEAD local et distant : `51c45be5afd4dfda502d8ca39c0b08968e6748e9`
- Base main : `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d`
- Arbre web : `29386db30a50f94b6b655f1a815a0ba1cc955ed1`
- Aucune modification de source. Aucun commit. Aucun push projet.
- Blobs de méthode et de gouvernance relus : routing `3315bbae`, template `f4fdb488`, environnements `5d5fa3e5`, versioning `8bc93e0f`.

## Cause déjà établie

Session `03782954-5952-4765-8b29-3036a253ccf2`, 14/12/2026 23:33:29 UTC, `SESSION_OPEN_TIMEOUT`, 11 407 ms, PCM 0, configuration non acceptée. Le journal conservé avant redémarrage montre `TypeError: b.mask is not a function` dans `.next/server/chunks/329.js`. Le module webpack `17729` est vide. `session.update` mesure 452 octets, au-dessus du seuil de 48. La copie du journal est `.sfia-evidence/qualify-server.before-mask-restart-20261215.log`.

## Configuration

`WS_NO_BUFFER_UTIL=1` a été ajouté à `.env.local`. L'exporteur `export-dev-env-for-live.mjs` ne l'exclut pas et l'émet. `qualify-dev.sh` évalue cet exporteur avant `next start`. `qualify-session.env` n'existait pas ; il contient maintenant uniquement `SFIA_DICTATION_PROOF_ENVELOPE=bounded`, chargé après `.env.local`. `SFIA_COMPOSER_DICTATION=1` est conservé. Aucun de ces fichiers n'est versionné.

Le processus précédent a été arrêté (pid 28632, écoute 28671). Le redémarrage a réutilisé le build, sans recompilation.

Un processus Node lancé par le même `npx` après les mêmes exports voit, avant tout chargement de module :

- `WS_NO_BUFFER_UTIL=1`
- `SFIA_COMPOSER_DICTATION=1`
- `SFIA_DICTATION_PROOF_ENVELOPE=bounded`
- `STUDIO_LANE=DEV`

La lecture directe de la mémoire du processus servi a été refusée (`launchctl procinfo` exige root, `lldb` n'a pas abouti). Le serveur répond, et il a été créé par ce script après ces exports. L'affectation tardive dans `composer-dictation-session.ts` n'est pas le mécanisme retenu.

## Preuve sur le bundle compilé

Le client et le serveur WebSocket sont ceux du chunk `329.js` du build `LAgowTj62v4Q-czFB5ZGl`, avec le module vide `17729` réellement chargé. Aucun credential, aucun appel OpenAI. Serveur local sur 127.0.0.1.

Avec la variable posée avant le chargement du chunk : trames de 20, 48, 49, 452 et 3200 octets reçues intactes, dans l'ordre, aucune exception `mask`.

Sans la variable : la trame de 20 octets est reçue ; les quatre trames d'au moins 48 octets ne le sont pas ; quatre exceptions `b.mask is not a function` au même offset `329.js:1:15791`.

Node ne fournit pas `http.websocketMask`. Sans la variable, le bundle tombe donc sur le module vide.

## Runtime servi

- BUILD_ID inchangé : `LAgowTj62v4Q-czFB5ZGl`
- Source et arbre web inchangés
- Démarrage : 15/12/2026 00:01:29 UTC
- Qualif pid 46111, écoute pid 46158, port 3100
- RECETTE pid 39419, port 3200, inchangée
- Version `0.0.0-dev`, schéma 033, NO RELEASE
- Aucune observation `audio.composer_dictation` créée depuis ce démarrage
- Le bouton « Dicter un message » est actif sur le projet ouvert. La capacité répond `enabled: true`. Le bouton n'a pas été actionné.

L'enveloppe est armée pour cette unique ouverture : 60 secondes, 1 440 000 octets, une ouverture par processus. Le code servi contient le garde `bounded` et `PROOF_PROVIDER_OPEN_EXHAUSTED`.

## Envoi et observation

`send()` retourne vrai quand la trame est mise en file. Le masquage peut échouer ensuite, de façon synchrone ou dans la file. Un `try/catch` autour de `send()` ne couvre pas le cas asynchrone observé dans le journal Morris. Aucun gestionnaire global n'a été ajouté. Avec le masquage JavaScript installé, cette exception ne se produit plus : la trame quitte le processus. La réception fournisseur reste attestée seulement par `session.updated` ou une erreur fournisseur, pas par le retour de `send()`.

`audioBasis: PCM_SENT` n'est posé que si `send()` a retourné vrai. Les limites gardent séparément le volume accepté et le volume dont l'envoi a retourné vrai. Le coût nul n'est pas inventé. Les lignes historiques n'ont pas été recalculées. Aucune modification de source n'a été déployée pour distinguer la file d'attente de la réception fournisseur.

## Ce que Morris fait, une seule fois

Phrase : « Ceci est une phrase de test pour la dictée de Studio. » Dix à quinze secondes. Ne pas envoyer le message à Nora. Ne pas recommencer si l'ouverture échoue.

Après cet essai, retirer `.sfia-evidence/qualify-session.env` et redémarrer le même build. Conserver `WS_NO_BUFFER_UTIL=1` et `SFIA_COMPOSER_DICTATION=1`.

## Gate RECETTE

Même client WebSocket compilé, même seuil de 48 octets. Le correctif minimal est la variable d'environnement avant le démarrage du processus RECETTE, pas la promotion de la branche. Gate Morris distinct. Retour arrière RECETTE : ne pas ajouter la variable, ou retirer la ligne et redémarrer le build `3gfTFBfm5MbMCKmnkIlks`.

## Instruction

Lire ce handoff. Vérifier que la source servie est toujours `8c04f9b9cfab7d80ebb3f0902e96fa159750e6bb`, build `LAgowTj62v4Q-czFB5ZGl`, et que la preuve locale oppose les deux états de `WS_NO_BUFFER_UTIL` sur le chunk compilé. Ne pas déclarer la dictée restaurée avant une transcription réelle.
