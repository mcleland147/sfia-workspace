# Review Handoff — Investigation parcours révision documentaire (concurrence / interruption)

**Contrat** : `tctr_927fa599-13fa-454f-9f32-13f7e316276d` · **Tentative** : `efx_efd41b55-8327-4d39-be08-32dc937b11ec` · **2026-12-17**

## Mandat et périmètre

- Investigation en lecture du code SFIA Studio Next (`projects/sfia-studio-next/web`) sur le parcours de **révision documentaire** : candidat → conservation D4 → reconcile / consultation.
- Focus : concurrence (`observedHeadRevisionId`, `BASE_STALE`, verrou `FOR UPDATE`) et interruptions (`TURN_OWNERSHIP_LOST`, reconcile lecture seule).
- **Aucun** changement de code métier ni de document Atlas préexistant (dont `v1.md`).

## Git — livrable projet

| Élément | Valeur |
|---------|--------|
| Dépôt | `mcleland147/sfia-workspace` |
| Branche | `docs/atlas-documentation` |
| Commit de base vérifié (avant écriture et avant push) | `0daabe3ceac82c4291a2047ee9f6e79f13041266` |
| Commit publié (livre seul) | `f5e2145b091d8219ced64aa584c8e9e4a532524c` |
| Fichier | `atlas/architecture/systeme-documentaire/parcours-revision-concurrence-interruption.md` |
| Diff commit | 1 fichier, +313 lignes (aucun autre fichier dans le commit) |

Vérification : `package.json` / `package-lock.json` modifiés localement par tentative `npm install` ont été **restaurés** avant commit ; non inclus dans le push.

## Sources consultées (code)

Principaux chemins établis :

- `projects/sfia-studio-next/web/src/domains/conversation/document-candidate.ts`
- `projects/sfia-studio-next/web/src/domains/conversation/document-command.ts`
- `projects/sfia-studio-next/web/src/domains/conversation/service.ts` (flux conserve / `sealAndApplyDocumentCommand`)
- `projects/sfia-studio-next/web/src/domains/document/service.ts` (`reviseDocument`, `lookupDocumentCorrelationTruth`, reconcile)
- API : `document-candidates/[candidateId]/route.ts`, `reconcile/route.ts`, `documents/[documentId]/route.ts`
- Schéma : `src/db/schema.ts`, migrations `003_ml2_knowledge_documents.sql`

Contexte Atlas lu, non probant : `atlas/architecture/systeme-documentaire/v1.md`, `atlas/architecture/dossier-architecture-fonctionnelle/v2.md`.

## Tests

**Commande tentée** :

```text
cd projects/sfia-studio-next/web && npx vitest run \
  tests/unit/document-command.test.ts \
  tests/unit/documents-p0-auth-candidate.test.ts \
  tests/unit/documents-surfaces-projection.test.ts
```

**Résultat** : échec au setup — `E2ePgGateError: port must be 5433 (got 5434)` (`e2e-pg-gate.ts`). Aucun test exécuté. Intégration PG et E2E non tentés.

## Limites déclarées

- Pas d’observation runtime production.
- Concurrence multi-instance non prouvée sans tests PG exécutés.
- Review Handoff ne remplace pas le livrable Atlas ; il trace l’opération Studio.

## STOP / conformité

- Branche alignée sur commit de base au moment de l’écriture et du push : **oui**.
- Élargissement hors périmètre (code métier, autre fichier) : **non**.
- PR / merge / nouvelle branche projet : **non** (conforme contrat).