# SFIA Studio Next — Review Pack FULL — Diagnostic publication Atlas LIVE

**Date:** 2026-12-17 11:20 UTC
**Cycle:** 9 — QA / Validation — INC
**Verdict:** READY FOR MORRIS ARBITRATION — DIAGNOSTIC COMPLETE

## Instruction ChatGPT obligatoire

Relire le handoff distant : `sfia/review-handoff` / `sfia-review-handoff/latest-chatgpt-review.md`.

Aucune correction, aucune mutation de base, aucun redémarrage, aucun push de la branche projet.

## Identités vérifiées

| Objet | Attendu | Observé |
|---|---|---|
| Branche | fix/next-git-native-capabilities | identique, ahead 7, seul untracked `.tmp-sfia-review/` |
| HEAD | a9e6d32b040a884d4f87b5ccc40880fef15a8b5a | identique |
| Arbre web | 90bc3057e7ddbb7094efe3d4be4cc92bd5ab27b5 | identique |
| origin/main | 2f075779b77af35524445ef643998c69caa745c5 | identique |
| merge-base | c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4 | identique |
| origin candidat | 2b3c8771a7201fe5e3ee2728ab0fb4c4072ee001 | identique |
| DEV :3100 | build m71ai6r6PL5E8qvcA2QbO | `/login` 200, build fichier identique |
| RECETTE :3200 | build KlLrTHrX4DTNvknYFBOYs, pid 67194 | `/login` 200, même pid, même cwd, SHA worktree a9e6d32b0 |
| Handoff précédent | 6571dd216da4ef2f90023d690b77924bc380d5e2 | identique avant cette publication |

## Chronologie du tour — OBSERVED

Tour RECETTE Atlas, 2026-12-17 11:07:31Z (12:07 CET).

- Message USER `msg_7babcef8-2898-461c-9deb-50fbfb6b0079` : publier la V1 de « Complément d'architecture fonctionnelle — Système documentaire » sur la branche existante `docs/atlas-documentation`, chemin `atlas/architecture/systeme-documentaire/v1.md`, sans nouvelle branche ni pull request. Autorisation explicite.
- Tour `tcmd_0e86f2a2-2e29-4be9-9a0d-5538689d69b5`, clé `turn-e0986f31-fb90-4891-9ce6-f93ecc41cbcc`, statut COMPLETE, mode `openai-agents-sdk-live`, génération `gen_bfc12477-8c64-47d9-a41c-6c5252b06232`.
- Document `doc_3fffd231-59aa-41ad-aaf0-1fdd850faf31`, révision `drev_65879c8a-3748-41fe-822e-f942b268d1b0`.
- Outils observés dans `nora_activity_events` : `read_project_document_revision` (COMPLETED), `list_project_git_sources` (activité UNCERTAIN, source Git tout de même observée), `read_conversation_messages` (COMPLETED), `git_native` (engagé puis réglé UNCERTAIN/UNKNOWN).
- Qualification QUALIFIED, une intention `d7.dispatch_publication` / `REQUEST_EFFECT`, `effectConditionStatus=NONE`, `publicationPath` et `publicationBranch` exacts, `openPullRequest=false`, dépôt `mcleland147/sfia-workspace`.
- Nouvelle tentative créée à 11:08:39Z : `efx_bc671c59-2cdd-4857-93a4-d8f6560d47bd`, statut PREPARED, sans décision. Plan : `targetBranch=docs/atlas-documentation`, `publicationBranch=docs/atlas-documentation`, steps `PUBLISH_FILE` seulement, bon chemin, bon dépôt, bon document, bonne révision. Corrélation `git-native-pub:{ce tour}:doc:{document}:{révision}:{chemin}`. Zéro fait Git observé.
- Résultat du tour : `pendingEffectBlocked=true`, raison `S05_MISSION_BLOCKS_EFFECT:turn-45336cd5-9782-46e6-8414-ed4367472055`. `humanDecisionCreated=false`. La projection de mission renvoyée est l'ancienne mission, pas la nouvelle tentative.
- Message assistant : il cite `publication outcome=NOT_ATTEMPTED` et l'ancienne branche `sfia/pub-2b2f71baa4cc7b92`.

## Première divergence

Nora a qualifié la bonne destination et `git_native` a préparé le bon plan. Le post-tour n'a pas admis le mandat ni dispatché, parce que la mission du matin est encore considérée active.

Mission bloquante : clé `turn-45336cd5-9782-46e6-8414-ed4367472055`, tour `tcmd_b3de4a53-cda2-4ce7-b113-e19498b195a2` (06:44Z). Tentative `efx_83572005-20c1-4324-836c-06223cc05ac1`, statut **AMBIGUOUS** depuis 06:47Z, décision `dec_5ec2283b` encore APPLICABLE. Son plan historique est incohérent avec la demande actuelle : `targetBranch=main`, steps `CREATE_BRANCH → PUBLISH_FILE → OPEN_PR`. La projection conservée dit pourtant ACTIVE / WAITING, « dispatch en cours ».

`isPublicationPathClarificationResume` ne reprend qu'une mission `AWAITING_CLARIFICATION`. Une mission ACTIVE avec une étape WAITING bloque tout effet (`allowOwnerEffects=false`) dans `service.ts`. Le nouveau plan PREPARED n'est donc jamais repris par l'admission conversationnelle.

## Origine de NOT_ATTEMPTED — OBSERVED

La chaîne `publication outcome=NOT_ATTEMPTED` est produite par `applicativeFactsForNora` lorsque `publicationRecognizedWithoutAttempt` est vrai : l'intention de publication est reconnue et `publicationEffectView.attempted` est faux.

Ce n'est pas le résultat de l'exécution GitHub de ce tour. Ce n'est pas non plus l'état de `efx_bc671c59`, qui est PREPARED. Le post-tour, bloqué par S05, n'a pas construit de vue d'effet. Studio a donc dit à Nora qu'aucune publication n'avait été tentée, alors que la préparation venait d'être écrite.

L'activité `git_native` est UNCERTAIN/UNKNOWN pour une seconde raison, indépendante : `settlementStatus` ne traite pas le statut `PREPARED` comme un règlement réussi. Le statut propriétaire en base reste PREPARED.

## Branche sfia/pub-2b2f71baa4cc7b92 — OBSERVED

Elle appartient à `efx_98d610b4-ed4d-4835-9a57-e86412f47e3d`, créée 09:24Z, toujours PREPARED, sans décision. Plan : branche de publication générée `sfia/pub-2b2f71baa4cc7b92`, steps `CREATE_BRANCH, PUBLISH_FILE`. Ce tour ne l'a ni mise à jour ni réutilisée. Nora l'a relue dans les messages précédents (`read_conversation_messages`), où elle avait déjà été restituée.

## GitHub — lecture seule — OBSERVED

- Branche `docs/atlas-documentation` existe. HEAD `755b2bda0d15c08675e8f35b5fe62aec14ac3782`.
- `atlas/architecture/systeme-documentaire/v1.md` sur cette branche : absent (HTTP 404). Aucun commit sur ce chemin.
- Référence `sfia/pub-2b2f71baa4cc7b92` : absente.
- PR ouverte n°712, tête `docs/atlas-documentation`, base `main`, créée 03:57Z, titre « Atlas — Structurer l'index documentaire du projet ». Antérieure à ce tour. Ce n'est pas une PR créée par la publication demandée.
- `document_publication_refs` pour ce document : aucune ligne.

## Pourquoi R01 passe et le LIVE non

`n08-conversational-git-native.pg.test.ts` appelle `executeGitNativePublishDocument` puis laisse `postUserMessageAndNora` admettre et dispatcher. Le monde du test n'a pas de mission ACTIVE antérieure. S05 ne bloque donc pas. La qualification du test est `d7.prepare_publication`, avec les mêmes paramètres de destination. Le LIVE a utilisé `d7.dispatch_publication`, ce qui suffit à `wantsPublish`, mais n'a jamais atteint l'admission. Le test ne couvre pas une mission AMBIGUOUS encore projetée ACTIVE/WAITING. Il masque exactement le contrôle qui a arrêté ce tour.

## Contrôles rencontrés

| Contrôle | Responsabilité | Effet sur ce tour | Conformité Morris |
|---|---|---|---|
| S05 mission ACTIVE/WAITING | éviter un second effet pendant un travail non terminé | a interdit l'admission et le dispatch du plan correct | la protection d'un dispatch en cours est nécessaire ; l'appliquer à une tentative AMBIGUOUS depuis 06:47, au détriment d'une nouvelle destination déjà préparée, est devenu un obstacle |
| Admission D6 post-tour | matérialiser l'autorité du message USER | non atteinte | le message et la qualification étaient suffisants ; aucune confirmation supplémentaire n'était due |
| `git_native` prepare only | ne pas traiter un texte d'outil comme un mandat | préparation correcte, sans dispatch | conforme ; le blocage n'est pas venu de l'outil |
| Faits `NOT_ATTEMPTED` | dire à Nora qu'aucun effet de publication n'a été vu par le post-tour | restitution fausse au regard de `efx_bc671c59` | la restitution doit suivre l'état propriétaire, pas l'absence de vue post-tour |
| Règlement d'activité | classer le retour d'outil | `PREPARED` devient UNKNOWN | bruit de restitution, pas la cause du non-dispatch |

Les contrôles d'identité, de dépôt rattaché, de révision et de permissions GitHub n'ont pas été le point d'arrêt. GitHub n'a pas été appelé pour cette nouvelle tentative.

## Options soumises à Morris

1. **Recommandée.** Ne plus laisser une mission bloquer un nouvel effet lorsque sa tentative n'est plus un dispatch en cours (AMBIGUOUS, FAILED, SUPERSEDED, ou PREPARED d'un autre plan). Le post-tour existant peut alors admettre `efx_bc671c59`, déjà conforme, et le dispatcher. Avant dispatch, réconcilier en lecture la tentative AMBIGUOUS historique pour ne pas rejouer un effet distant incertain. Ici le fichier est absent. Pas de nouveau moteur. Preuve : retest naturel, même phrase, fichier présent sur `docs/atlas-documentation`, référence COMMITTED, aucune branche `sfia/pub-*`, aucune PR nouvelle.

2. **Complément de fidélité, insuffisant seul.** Si une tentative PREPARED du tour existe, les faits doivent la nommer au lieu de `NOT_ATTEMPTED`, et `PREPARED` ne doit pas être réglé UNKNOWN. Cela corrige la restitution, pas l'exécution.

3. **Non recommandée comme solution principale.** Clôturer manuellement la mission du matin ou exiger que Nora emploie un autre outil. La mission ancienne doit rester dans l'historique. Nora a déjà choisi `git_native` et la destination était la bonne.

## Non-modification

Lecture SQL seule. Consultation GitHub en GET. Aucun fichier projet modifié. Aucune base mutée. Aucun redémarrage. Aucun push de `fix/next-git-native-capabilities`.

ATLAS-018 reste ouverte. N08 reste IN PROGRESS. NO RELEASE. NOT ADOPTED.
