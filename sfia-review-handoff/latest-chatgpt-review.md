# C5 — Diagnostic authentification SDK et réconciliation

Date : 2026-11-30 18:07 CET
Cycle : 8 — Delivery projet, continuation C5
Profil : Critical
Typologie : INC
SEF : D3
Environnement : DEV
Review Pack : FULL
Review Handoff : required / publish-in-cycle

## 1. GO Morris

Morris autorise le diagnostic opérationnel de la première tentative LIVE, après Oui du Pilote et échec affiché `DISPATCH_SEND_FAILED` / `Invalid User API Key`.

Périmètre : lecture locale et distante, vérification réelle de l'authentification SDK, renouvellement natif avec le même compte, réconciliation sans nouvel envoi, review pack et handoff.

Aucun nouvel engagement. Aucun correctif produit. Aucune modification de la HumanDecision ni du statut.

## 2. Git Truth

Dépôt : mcleland147/sfia-workspace
Worktree produit : /Users/morris/Projects/sfia-wt-next-ml5-20261123
Branche : sfia/next-ml5-integrated-delivery-20261123
HEAD initial et final : 77c2841c2a0e4755cdbdd413a2d8818aa7b18938
Tree initial et final : 9074f3e6018c44c8f4a716ac871e935a4c3c31d9
origin de cette branche : le même SHA
origin/main : 997897fd7cf914771e7d08e8030dc7123fab7d25
Branche documentaire : e5dbdca36f89b42e51c13647076af041dd817df2
Handoff précédent : 73e9444290580ce93b8dd6187cf7ed46ed5cdddc
Blob précédent : a25c1ff80ad11a8ed1f368b455ed1c7b518a9076

Index propre. Aucune modification suivie. Temporaires historiques non suivis conservés. Aucune PR produit. DIFF N/A.

## 3. Sources lues

Routing 3315bbae, template f4fdb488, guardrails 675de2df, operating model 673545f9.
Politique ENV 14b61f0d. Versioning 8bc93e0f.
Conception e5dbdca3, blob c40619ea, §5.11, notamment A2.1, A2.2, A2.3, A2.4, A2.7, A2.8, A2.9, A2.10, A2.11 et A2.12.
Suivi blob 7bf9389b, §7.8.
Review Handoff 73e94442 relu.
SDK @cursor/sdk 1.4.2 installé : `Cursor.me`, `Cursor.auth.login`, `Cursor.auth.status`, `Agent.create` puis `agent.send`.
Propriétaires lus : cursor-sdk-adapter.ts, cursor-attempt-service.ts, cursor-claim.ts, cursor-live-supervisor.ts et les projections d'observation.

## 4. Etat de la tentative

Projet proj_31db2993-dbff-47fb-9f8e-0dc02ac64035. Une seule tentative.

Tentative efx_33074063-69f2-4a12-bbbe-f31074948a46.
Statut avant le Oui : PREPARED. Statut observé : AMBIGUOUS.
Créée : 2026-11-30T15:52:28.238Z. Mise à jour : 2026-11-30T16:57:04.277Z.
Empreinte inchangée : ec8eb2dc5ad7966dfae66dce4537d482d80289028b879ccd576a70309d389ec0.
Mode du plan : LIVE. Modèle : composer-2.5.
Qualification : e5543f404e7b38b3222764829c997d50e66bcefe5354c8d31aff62cf76d31774.

HumanDecision conservée :
dec_62ec7328-94c9-4122-adc4-4f54a603b99d
CURSOR_EXECUTION_MANDATE, APPLICABLE, 2026-11-30T16:57:00.918Z
« Je mandate l'exécution Cursor du contrat inspecté »

Contrat tctr_a2196875-7488-49d6-afb3-479224197300, version 1, READY, même empreinte.

Horodatages persistés :
- claim à 2026-11-30T16:57:02.255Z, génération 1, jeton claim_21ca268d-675d-4c6c-a5ef-8591f161e1e2
- sendRequestedAt identique
- observation de persistance à 2026-11-30T16:57:03.527Z
- providerInvokedAt à 2026-11-30T16:57:03.541Z
- claim libéré à 2026-11-30T16:57:04.277Z

Empreinte de transmission : 6fa354f098f68f815daa211cf9ec34256e46823f3b29bbf111539c4efc3a5cac.

Absent : ackReceivedAt, runObservedAt, agentId, runId.
terminalStatus : unknown.
limits : DISPATCH_SEND_FAILED, Invalid User API Key.
reportStatus : EXPECTED.

Dépôt mcleland147/chantiers360, HEAD local 8c398c494dd918272aab5b2653777c6c21d2e76e, branche qualification/c5-holding, propre.

## 5. Cause établie

La clé du magasin natif `~/.cursor/sdk/auth.json` était expirée.

Identité du magasin : m.cleland@live.fr.
Backend : https://api2.cursor.sh.
Créée : 2026-11-23T05:09:16Z.
Expiration : 2026-11-30T05:09:15Z.
Au moment du Oui, 2026-11-30T16:57:00Z, elle était expirée depuis environ 11 h 48.

`Cursor.auth.status()` répondait `logged-out` pour cette clé expirée.
`Cursor.me()` avec cette même clé, sans `Agent.create` ni `Agent.send`, a répondu :

AuthenticationError, message `Invalid User API Key`, code `error`, HTTP 401.

C'est le message exact persisté par le catch de dispatch. Le message local d'absence de clé est différent : `CURSOR_SDK_UNAVAILABLE`. Une clé a donc été présentée au fournisseur et refusée.

Le processus DEV a été lancé sans `CURSOR_API_KEY`. `resolveCursorApiKey()` prend alors le magasin fichier. L'environnement du processus déjà démarré n'est pas relisible de l'extérieur ; le journal de démarrage reste `cursor=LIVE github=REAL lane=DEV`.

Frontière du rejet, établie dans SDK 1.4.2 :

`Agent.create` local appelle `resolveLocalModelSelection` avant `store.createAgent`. Cette validation interroge le catalogue avec la clé. L'échec 401 intervient donc dans `Agent.create`, avant l'insertion d'un agent et avant `agent.send`.

Le magasin local ouvert pour le workspace de qualification ne contient que le schéma : 0 agent, 0 run, 0 événement. Il a été créé à 16:57:03Z, au moment de l'ouverture du store, puis aucune ligne n'a été engagée.

`providerInvokedAt` est écrit par `commitProviderCall` immédiatement avant l'appel adaptateur. Il date le franchissement de la barrière Studio, pas une acceptation fournisseur.

## 6. Provenance SUBSTITUTE

L'observation « Le contrat intégral est persisté avant l'appel » porte `source: STUDIO` et `mode: SUBSTITUTE`.

Le code fixe ce mode pour tout plan LIVE au moment de la persistance avant appel. Les limites de la tentative ne contiennent pas `LIVE_PATH_SUBSTITUTED`. La frontière de test `liveSdkBoundary` n'est pas armée dans ce processus. L'erreur provient du SDK réel.

SUBSTITUTE est ici une provenance de présentation interne. Ce n'est ni une substitution de test, ni une observation fournisseur, ni la preuve d'un appel accepté.

## 7. Authentification après renouvellement

Renouvellement par `Cursor.auth.login()` du SDK 1.4.2, même compte, navigateur système, clé nommée `sfia-next-dev-sdk`.

Après login :
- `Cursor.auth.status()` : logged-in, m.cleland@live.fr, backend https://api2.cursor.sh
- expiration : 2027-02-28T17:06:44Z
- `Cursor.me()` sans clé passée explicitement : apiKeyName `sfia-next-dev-sdk`, userEmail `m.cleland@live.fr`, createdAt 2026-11-30T17:06:45.178Z

Aucun `Agent.create`. Aucun `Agent.send`. Tentative toujours AMBIGUOUS, sans agent ni run. Magasin local toujours vide. Bac à sable inchangé. DEV PID 11110, build tkoHIOS5mCuJWq9L5AwTu, port 3100. RECETTE PID 68594, port 3200.

Le serveur lit le magasin à chaque résolution. Il n'a pas été redémarré et aucun appel de réalisation n'a été refait pour le prouver.

## 8. Réconciliation et reprise

`reconcileCursorExecution` n'observe un run LIVE que si le statut est DISPATCHED et qu'un runId existe. Cette tentative est AMBIGUOUS, sans runId. Le chemin applicable ne rappelle pas le fournisseur et ne sort pas de l'état incertain. La route n'a pas été appelée.

Un nouvel appel d'autorisation sur cette tentative est refusé par le code : `sendRequestedAt` rend `priorSendMayHaveOccurred` vrai, et le service lève un conflit « pas de redispatch ». `providerInvokedAt` rend aussi l'effet « déjà observable » pour la barrière d'appel.

A2.10 permet une reprise avant envoi seulement si l'absence d'effet est établie et si le mandat reste applicable. Cette absence est établie pour cet échec d'authentification. Le produit ne sait pas l'utiliser : il a horodaté l'intention d'appel avant le refus 401 et bloque ensuite toute reprise.

Proposition, sans l'exécuter :
- conserver la HumanDecision, la tentative et les traces ;
- ne pas créer de seconde tentative ;
- ne pas renvoyer le contrat ;
- un correctif serait nécessaire pour distinguer un refus d'authentification antérieur à tout agent ou run d'un effet fournisseur possible, sans affaiblir le refus de renvoi aveugle.

Ce correctif n'est pas autorisé par le GO actuel.

## 9. Réserves

L'absence d'agent local et le 401 n'équivalent pas à une liste cloud des agents du compte : la clé refusée ne permettait pas cette liste, et le chemin utilisé est local, pas cloud. Aucune ligne locale n'a été créée après l'authentification.
L'idempotence après accusé perdu, l'annulation réelle et la reprise après crash ne sont pas requalifiées.
Le périmètre des credentials GitHub n'est pas rouvert.
GITHUB CREDENTIAL SCOPE RISK ACCEPTED BY MORRIS — BOUNDED C5 QUALIFICATION.

## 10. Review Handoff

required / publish-in-cycle / push L3 borné.
Commit distant avant : 73e9444290580ce93b8dd6187cf7ed46ed5cdddc.
Le commit et le blob de cette publication sont vérifiés après le push.

## 11. Verdict

C5 — SDK AUTHENTICATION RESTORED — RECOVERY DECISION REQUIRED.

C1–C4 ACCEPTED IN DEV WITH DOCUMENTED RESERVES.
LOT 1 NOT ACCEPTED.
LOT 2 IN PROGRESS.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO RELEASE.
NOT ADOPTED.

STOP avant tout nouvel engagement SDK.
STOP avant lot 3.
