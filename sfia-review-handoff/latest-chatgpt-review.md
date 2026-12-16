# Review Pack FULL — Git natif, trois corrections résiduelles

**Date/heure (Europe/Paris)** : 2026-12-16 22:22:50 CET
**Cycle** : 8 — Delivery / EVOL — Critical
**delivery_id** : GIT-NATIVE-CAPABILITIES-20261216
**Branche** : fix/next-git-native-capabilities
**HEAD** : d55b2aca28a54374dde5f22b5f041e39835e1d2f
**Parent** : e354ff8ad9f88840b0206b97d3ec581a7fb2ca4a
**Base** : bd519c686e979dd443af065a58e191be86b9f1c1
**origin/main** : c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4
**BUILD** : G7KOcrVluT7jVB3EjR8bT
**DEV** : http://127.0.0.1:3100 login 200, worktree sfia-wt-next-git-native-capabilities
**RECETTE** : http://127.0.0.1:3200 login 200, worktree sfia-wt-git-native-recette-d55b2aca2, SHA d55b2aca2
**RECETTE précédente** : a70fcb6c1 / UCNiZ_XNCEfUsNgBIYwdL
**Sauvegarde** : /Users/morris/Projects/sfia-recette-backups/recette-pre-git-native-d55b2aca2-20261216T212216Z.dump
**SHA-256** : 89743c5d192fdfc152e5dacf4ae967469d420793db3863ff2b490b378fb9de7d
**Données** : projects=35, messages=1116 avant et après. Aucune restauration.
**Push projet** : non

## Verdict

**READY FOR MORRIS RECETTE ACCEPTANCE**

## Corrections

1. `createFileContents` envoie le sha du blob quand le fichier existe, donc Nora peut créer et modifier.
2. `createInstallationAccessToken` ne limite plus le jeton au dépôt sandbox ni à un sous-ensemble lecture. `assertSandboxRepoInList` n'est plus appelé par `authorization-service.ts`.
3. `readWorkflowRunLogs` suit la redirection 302/307 et distingue une archive zip d'un texte.

## Validations

Tests unitaires ciblés PASS, dont github-file-update-and-logs, github-app-auth-real-provider, native-git-operations. Build PASS. Lint : warnings hors périmètre. Aucune mutation GitHub métier.

## Instruction ChatGPT obligatoire

> **Instruction ChatGPT obligatoire :**
>
> Consulter `sfia/review-handoff` · `sfia-review-handoff/latest-chatgpt-review.md`.
> Vérifier HEAD `d55b2aca2`, base `bd519c686`, main `c4fdfe4b6`, BUILD `G7KOcrVluT7jVB3EjR8bT` sur DEV :3100 et RECETTE :3200, la sauvegarde, projects=35 et messages=1116, et l'absence de push projet.
> Ne pas déclarer une preuve REAL ni clôturer N08.
> Handoff incomplet : **REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING**.
> Distant non à jour : **REVIEW HANDOFF INCOMPLETE — CANONICAL REMOTE NOT UPDATED**.

## Diff du commit

```diff

```
