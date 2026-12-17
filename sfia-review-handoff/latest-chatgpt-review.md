# Review Handoff — Investigation cycle publication documentaire Git

**Tentative** : `efx_7bf027dd-7ba2-4700-9395-3390aa698cdf`
**Contrat** : `tctr_abcd5fd4-7e18-4d6b-bffc-fba87a0fe031`
**Empreinte contrat** : `74729a1e1bae37651b4a21520f605a1b0b4bbe96a0411a3867f0ce7876ee7993`
**Date** : 2026-12-17

## Résultat opérationnel

Mission **terminée** : investigation en lecture seule du cycle D4 → D7/D8/D9, production du dossier Atlas complémentaire, commit et push sur `docs/atlas-documentation`. Aucun code applicatif, test ou document préexistant modifié. Aucun test exécuté.

### Git — base et publication

| Élément | Valeur |
|---------|--------|
| SHA de base `docs/atlas-documentation` (début) | `f5e2145b091d8219ced64aa584c8e9e4a532524c` |
| SHA après push | `08070bc0760e14540a8504ff1d17c4f5d63ef0b4` |
| Fichiers dans le commit | `atlas/architecture/systeme-documentaire/cycle-publication-git.md` uniquement (+275 lignes) |
| Push | `f5e2145b0..08070bc07` → `origin/docs/atlas-documentation` (succès) |

### STOP conditions

Aucune : chemin livrable absent au départ ; branche accessible et inchangée pendant le travail ; analyse soutenable à partir des sources consultées.

## Synthèse technique (pour le Pilote)

Le cycle documentaire de publication passe par `preparePublication` (inspection Git distante, plan figé), mandat `GIT_PUBLICATION_MANDATE`, `dispatchPublication` (branche `sfia/pub-*`, fichier, PR), puis enregistrement `document_publication_refs` atomique avec `COMPLETED`. L’historique Pilote (`listRecordedDocumentPublications`) est **enregistrement Studio** : plusieurs lignes par document sont possibles ; absence de ligne ≠ absence sur Git.

Après évolution du document, une republication est une **nouvelle tentative** (nouvelle `correlationKey` / branche de publication) pointant vers la nouvelle `revisionId` ; le schéma ne force pas l’unicité par chemin. Aucun parcours code pour rattacher rétroactivement une publication Git sans repasser par prepare/dispatch.

## Sources consultées (commit `f5e2145b091d8219ced64aa584c8e9e4a532524c`)

**Implémentation** : `effect-service.ts` (`preparePublication`, `authorizePublication`, `dispatchPublication`, `commitPublicationCompletion`, `reconcileAttempt`, `buildInspection`) ; `publication-steps.ts` ; `fingerprint.ts` ; `schema.ts` (`document_publication_refs`, `effect_attempts`, `observed_git_facts`) ; `d4-read-tools.ts` (`listRecordedDocumentPublications`) ; `publication-projection-service.ts` ; `conversation-publication-authority.ts` ; `publication-document-target.ts` ; routes API `git/publications/*` et `git/effects/[attemptId]/reconcile`.

**Atlas** : `v1.md` §5–6 ; `parcours-revision-concurrence-interruption.md` (contexte D4, renvoi D9).

**Tests lus (non exécutés)** : `git-collaboration.pg.test.ts` ; `contract-documentary-foundation.pg.test.ts` ; `documentary-merge-corrections.pg.test.ts` ; `publication-nora-cloture.pg.test.ts` ; `publication-target-post-uat.pg.test.ts` ; `publication-steps.test.ts` ; `path-policy.test.ts`.

## Publications mandatées

```sfia-git-piece
repository: mcleland147/sfia-workspace
commit: 08070bc0760e14540a8504ff1d17c4f5d63ef0b4
path: atlas/architecture/systeme-documentaire/cycle-publication-git.md
```

*(Référence review-handoff distante : voir commit `sfia/review-handoff` après publication du présent fichier.)*