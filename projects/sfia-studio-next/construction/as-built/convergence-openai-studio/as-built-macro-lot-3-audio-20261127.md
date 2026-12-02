# As-built — Macro-lot 3 — Interaction audio (dictée compositeur)

Complément 28/11/2026, base `87a25c5e`. Travail et le sas partagent désormais le même rendu de compositeur. Le contrôle micro, le transport et la dictée ne sont pas modifiés. L6 reste différé.

# As-built — Macro-lot 3 — Interaction audio (dictée compositeur)

| Champ | Valeur |
|---|---|
| Date | 2026-11-27 |
| Modèle | `gpt-live-transcribe` |
| Transport | **Studio-controlled** Realtime WebSocket (`intent=transcription`) |
| Client | PCM 24 kHz mono → HTTP append ordonné (`seq` **0-based**) + SSE |
| Flag | `SFIA_COMPOSER_DICTATION=1` (défaut OFF) |
| Admission | `admitDictationProviderEmission` · lane guard live · fixture fail-closed (jamais fallback LIVE) |
| UI | mic uniquement si `dictationEnabled === true` (capability produit) |
| LIVE fournisseur | **non déclenché** |

## Complément 2026-11-28 — contrat GA

Le socket d'ouverture n'envoie plus le header `OpenAI-Beta`. L'URL reste `wss://api.openai.com/v1/realtime?intent=transcription`. `session.update` reste une session `transcription`, PCM 24 kHz, `gpt-live-transcribe`, `languages: ["fr"]`, `turn_detection: null`. L'ouverture n'est acquittée que par `session.updated`.

Une erreur fournisseur objet expose un code distinct (authentification, permission, modèle, paramètre, transcription, timeout, rupture). Le message renvoyé au Pilote reste une phrase courte. Le journal technique porte l'étape, la session Studio, le code fournisseur, le paramètre et le statut HTTP, sans clé, audio ni transcription.

## Complément 2026-12-02 — cadrage du build

Le build de production Next remplace la dépendance optionnelle `bufferutil` par un module vide. `ws` appelle alors `mask` pour toute trame d'au moins 48 octets et lève `mask is not a function` avant l'envoi de `session.update`. Le module de session pose `WS_NO_BUFFER_UTIL=1` avant le chargement de `ws`, ce qui retient le masque JavaScript déjà prévu par la bibliothèque. Le protocole, le modèle et les dépendances ne changent pas. Une sonde locale, sans fournisseur et sans secret, a fait passer une trame de 150 octets. Le micro physique et l'appel fournisseur restent non exécutés.

`SFIA_DICTATION_PROOF_ENVELOPE=bounded` resserre une session à 60 secondes et 1 440 000 octets PCM. Ces deux plafonds s'appliquent après un éventuel override appelant. Le processus n'ouvre le fournisseur qu'une fois : une seconde ouverture est refusée, y compris après la fin de la première. À 60 secondes, un délai ferme ferme la socket et expire la session. L'ouverture n'a pas de retry. Sans cette variable, les limites produit restent celles par défaut.

## Complément 2026-12-02 — édition pendant l'écoute

Le texte du shell est éditable. Le brouillon initial reste affiché à part et n'est pas réécrit pendant l'écoute. La réconciliation est déterministe : le texte du Pilote prime sur une révision du même passage, et les fragments nouveaux continuent de s'ajouter. Aucun appel de modèle ne fusionne les textes. La finalisation écrit le texte réconcilié, pas le `draft` assemblé par le serveur. L'annulation restaure le brouillon initial. L'enveloppe d'essai reste dans le code et n'est pas la configuration normale du DEV.

## Complément 2026-12-02 — erreur visible

L'échec de `getUserMedia` ou de l'ouverture de session fermait le shell et posait `.fig-dictation-error` en `position: absolute` au-dessus du compositeur. La pile du compositeur a `overflow-x: hidden`, donc l'axe vertical devient défilant et le message sort du cadre. Le message est maintenant dans le flux de la rangée, sur toute la largeur, avec les mêmes couleurs. `NotAllowedError`, `NotFoundError`, `NotReadableError`, `SecurityError`, `AbortError` et `OverconstrainedError` ont chacun une phrase. Les autres exceptions gardent leur nom. Le brouillon n'est pas réécrit. Aucune relance automatique. Le clavier redevient utilisable dès que le shell se ferme. Aucun appel fournisseur dans ce complément.

Un timeout d'upgrade ferme la socket avant de la retourner. Une fermeture après ouverture termine la session et n'est pas rouverte. L'onde reste celle de l'analyseur, démarrée seulement en écoute. La cause historique du premier `PROVIDER_ERROR` en recette n'est pas rejouée : aucun appel fournisseur dans ce complément.

## Flux

Pilote → capability → micro → `POST …/sessions` (admission) → `session.updated` → PCM `seq=0,1,…` → auto-commit → SSE deltas/items → Arrêter → drain → finalize (attend **commitsAwaitingAck** + items + provisionals) → brouillon → Envoyer USER.

Aucun D3 pendant transcription. Cancel restaure baseline. Terminaux stables. Timeout finalize → résultat **partial** (jamais succès tronqué).

## Correctifs nominaux (handoff 5bd6bb28)

### A — Finalisation
- Distingue commits envoyés (`commitsAwaitingAck`) et acquittés
- `sendAudioCommit` / skip commit final vide
- `maybeCompleteFinalization` attend acks + completions
- Erreurs de commit / timeout → partial explicite

### B — Protections fournisseur communes
- `composer-dictation-admission.ts` consomme `assertOpenAiKeyForLane`
- Fixture : VITEST ou `SFIA_DICTATION_SUBSTITUTED=1` + lane DEV uniquement
- FinOps substitué : `EFFECT_SUBSTITUTED`, `costCoverage: UNKNOWN`, pas de coût LIVE
- `GET …/dictation/capability` pour aligner disponibilité affichée

### C — Parcours utilisateur réel
- Preuve Playwright sur `/projects/{id}?surface=travail` (NoraConversation)
- C01 nominal · C02 successives/cancel · C03 refuse + ack différé + late event
- Harness `/dev/dictation-harness` conservé, non compté comme preuve nominale

## Modules

- `composer-dictation-{admission,types,reducer,session,transport-fixture}.ts`
- `ComposerDictationControl` / `NoraConversation` / `page.tsx` (capability)
- API `dictation/sessions/**` · `dictation/capability` · `fixture-push` (DEV substitué)
- Tests : unit + integrated PG + `ml3-dictation-nominal-path.spec.ts`

## Preuves

- Unit/pg dictation : **28 PASS**
- Playwright C01–C03 : **3 PASS** (captures `c01-during-dictation.png` / `c01-after-draft.png`)
- BUILD `dRmFP_CKHNL8g6MOXuA1q` · digest `0a64a261…`
- Flags restaurés OFF après qualify

## Reporté RECETTE (arbitrage Morris)

- Microphone réel · qualité FR · vocabulaire technique · latence perçue
- Dictées longues · Figma mobile/visionneuse · UX FinOps
- Pas de report d’un défaut fonctionnel nominal

## E4 intégration (2026-11-27 — C.1–C.5)

| Champ | Valeur |
|---|---|
| Base | `5f2ecad1` → candidat intégré E4 + reliquats E2/E3 |
| BUILD DEV | `NfeXL_KgIuqKGCdf0k4gh` |
| Transport | fixture substitué (`SFIA_DICTATION_TRANSPORT=fixture` + `SFIA_DICTATION_SUBSTITUTED=1`) — **aucun LIVE** |
| UI | `NoraSharedComposer` interactions partagées (IME/growth/lock/send) ; chrome prep≠travail préservé |
| MP-06 DET | erreurs explicites (`SESSION_OPEN_TIMEOUT` / handshake) ; onde analyseur **après** `listening` seulement |
| Brouillons | clés isolées `sfia.travail.draft` / `sfia.prep.draft` ; sas branché sessionStorage |
| Preuves | unit dictation+composer **31+** ; PW C01–C03+harness **4 PASS** ; evidence `construction/evidence/ml5-e4-20261127/` |
| Verdict construction | E4 READY WITH RESERVES — MP-06 LIVE / qualité FR / latence → E5+recette sous GO Morris |
