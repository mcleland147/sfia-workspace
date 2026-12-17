# Parcours de révision documentaire — concurrence et interruption

## 1. Synthèse d’orientation

Ce document décrit le **parcours de révision** de SFIA Studio Next tel qu’il apparaît dans le dépôt `mcleland147/sfia-workspace` au repère de code consulté pour cette mission (branche `docs/atlas-documentation`, commit de base `0daabe3ceac82c4291a2047ee9f6e79f13041266`). L’implémentation technique ciblée vit sous `projects/sfia-studio-next/web/`.

**Qualification des affirmations**

| Tag | Signification |
|-----|----------------|
| **CODE** | Mécanisme lu dans le code source cité ; pas une preuve de déploiement. |
| **TEST-ÉCRIT** | Scénario présent dans un fichier de test du dépôt ; non exécuté pendant cette mission sauf mention contraire. |
| **TEST-EXÉCUTÉ** | Test lancé localement pendant cette mission, avec résultat rapporté. |
| **ATLAS-CTX** | Contexte fonctionnel (`v1.md`, dossier V2) ; ne prouve pas le runtime. |
| **RECOMMANDATION** | Conduite prudente dérivée des mécanismes CODE, pas une garantie. |

**Fil conducteur**

1. Nora / conversation produit une **proposition** (markdown contractuel ou candidat scellé) — distincte d’une révision persistée D4.
2. Un **candidat inspectable** (`PendingDocumentCandidate`) peut être déposé sur le tour (`conversation_turn_commands.result_json`) avec `sourceRevisionId`, `observedHeadRevisionId` et empreinte `contentSha256`.
3. La **conservation** passe par admission d’une commande documentaire (`admitDocumentCommand`), scellement (`stashDocumentCommandBinding`) et effet D4 (`reviseDocument` ou `savePreparationDocument`) via `sealAndApplyDocumentCommand`.
4. **Concurrence** : à l’écriture, la tête AVAILABLE observée doit encore être la tête courante (`BASE_STALE` sinon) ; la ligne `documents` est verrouillée `FOR UPDATE`.
5. **Rejeu / idempotence** : une `correlationKey` stable par commande qualifiée ; réconciliation en lecture seule via `lookupDocumentCorrelationTruth` / API reconcile.
6. **Interruption** : perte de propriété du tour (`TURN_OWNERSHIP_LOST`) annule l’effet D4 ; l’état durable reste **ambigu** jusqu’à consultation de l’historique ou reconcile — comportement aligné avec ATLAS-CTX `v1.md` §3.4.

Le complément Atlas `atlas/architecture/systeme-documentaire/v1.md` reste la vue fonctionnelle ; il n’est pas traité ici comme preuve d’implémentation.

---

## 2. Carte du parcours et des composants

```mermaid
flowchart TB
  subgraph conversation ["Couche conversation (D3/D4 frontière)"]
    Turn["processTurn / service.ts"]
    Qual["Qualification Nora d4.revise_document"]
    Prop["Proposition markdown / structured"]
    PDC["stashPendingDocumentCandidate"]
  end
  subgraph admission ["Admission commande (O-04)"]
    Admit["admitDocumentCommand"]
    Seal["stashDocumentCommandBinding + sealAndApplyDocumentCommand"]
  end
  subgraph d4 ["D4 — document/service.ts"]
    Revise["reviseDocument"]
    Save["savePreparationDocument"]
    Truth["lookupDocumentCorrelationTruth"]
    Compare["compareDocumentRevisions / getDocumentRevision"]
  end
  subgraph store ["PostgreSQL"]
    Doc["documents"]
    Rev["document_revisions"]
    TurnCmd["conversation_turn_commands"]
  end
  subgraph read ["Lecture / reconcile"]
    APICand["GET …/document-candidates/:id"]
    APIRec["GET …/reconcile?documentCommandId="]
    APIDoc["GET …/documents/:documentId"]
  end

  Turn --> Qual --> Prop
  Prop --> PDC --> TurnCmd
  Turn --> Admit --> Seal
  Seal --> Revise
  Seal --> Save
  Revise --> Doc
  Revise --> Rev
  Save --> Doc
  Save --> Rev
  Truth --> Rev
  APICand --> PDC
  APIRec --> Truth
  APIDoc --> Compare
```

| Responsabilité | Fichier / symbole principal | Rôle |
|----------------|----------------------------|------|
| Candidat scellé (proposition non persistée) | `document-candidate.ts` — `PendingDocumentCandidate`, `stashPendingDocumentCandidate`, `loadPendingDocumentCandidate` | Stocke titre, corps, `contentSha256`, révision source et tête observée sur le tour ; statuts `PENDING` / `CONSUMED` / `SUPERSEDED`. **CODE** |
| Conservation « Conserver la proposition… » | `service.ts` (conversation) — branche `isConserveProposalTransmit` ; `DOC_CONSERVE_PROPOSAL` dans `document-candidate.ts` | Charge le pdoc, vérifie identité et tête, puis `admitDocumentCommand` + `sealAndApplyDocumentCommand`. **CODE** |
| Admission / binding | `document-command.ts` — `admitDocumentCommand`, `DocumentCommandBinding`, `correlationKey` | Canonicalise le contenu, calcule `contentSha256`, `payloadSha256`, `correlationKey`. **CODE** |
| Mutation D4 | `document/service.ts` — `reviseDocument`, `savePreparationDocument` | Seul endroit d’insertion `document_revisions` pour le parcours commandé. **CODE** |
| Réconciliation lecture seule | `document-command.ts` — `reconcileDocumentCommandFromBinding` ; `document/service.ts` — `lookupDocumentCorrelationTruth` | Ne crée ni ne modifie de révision. **CODE** |
| Comparaison | `document/service.ts` — `compareDocumentRevisions`, `diffMarkdown` | Lecture de deux révisions AVAILABLE ; budget LCS explicite. **CODE** |
| Schéma | `db/schema.ts` — `documents`, `documentRevisions` ; migration `003_ml2_knowledge_documents.sql` | Index unique `(document_id, correlation_key)` ; statuts révision `SAVING` \| `AVAILABLE` \| `FAILED` \| `UNKNOWN`. **CODE** |

---

## 3. Points d’entrée vérifiables

### 3.1 Conversation et effet D4

- **Orchestration tour** : `projects/sfia-studio-next/web/src/domains/conversation/service.ts` — recherche `sealAndApplyDocumentCommand`, `loadPendingDocumentCandidate`, `isConserveProposalTransmit` (conservation directe depuis candidat).
- **Intents** : capability `d4.revise_document` (filtrage `effectIntents(qualification)` dans le même fichier).

### 3.2 API HTTP (lecture / reconcile)

| Méthode | Chemin | Handler |
|---------|--------|---------|
| GET | `/api/preparations/[preparationId]/document-candidates/[candidateId]` | `document-candidates/.../route.ts` → `loadPendingDocumentCandidate` |
| GET | `/api/preparations/[preparationId]/reconcile?documentCommandId=` | `reconcile/route.ts` → `loadSealedDocumentBinding` + `reconcileDocumentCommandFromBinding` |
| GET | `/api/preparations/[preparationId]/documents/[documentId]` | liste / comparaison selon query params (`compareDocumentRevisions` dans le route handler) |

### 3.3 Services domaine (appels directs)

| Symbole | Fichier |
|---------|---------|
| `reviseDocument` | `domains/document/service.ts` |
| `sealAndApplyDocumentCommand` | `domains/conversation/document-command.ts` |
| `markPendingCandidateConsumed` | `domains/conversation/document-candidate.ts` |

### 3.4 Tests et scénarios E2E (pistes)

| Fichier | Sujet |
|---------|--------|
| `tests/e2e/document-revision-lifecycle.spec.ts` | Cycle V1→V2 candidat→V3 ; **TEST-ÉCRIT** (nécessite stack E2E `:3101`). |
| `tests/integration/ml4-chat-first-d4-provenance.pg.test.ts` | `BASE_STALE`, rejeu `correlationKey` ; **TEST-ÉCRIT** (PG approuvé). |
| `tests/integration/ml4c-document-reconciliation.pg.test.ts` | `reconcileDocumentCommandFromBinding`, `CORRELATION_PAYLOAD_MISMATCH` ; **TEST-ÉCRIT**. |
| `tests/integration/ml4c-document-command.pg.test.ts` | Courses sur `reviseDocument` ; **TEST-ÉCRIT**. |
| `tests/integration/ml5-documentary-autonomy.pg.test.ts` | Scellement corps exact, stale head ; **TEST-ÉCRIT**. |
| `tests/unit/document-command.test.ts` | Admission CREATE/REVISE ; **TEST-ÉCRIT**. |
| `tests/unit/documents-p0-auth-candidate.test.ts` | `assertHistoricalAuthBoundToCandidate`, `HISTORICAL_HEAD_MOVED` ; **TEST-ÉCRIT**. |

---

## 4. Préparation du candidat (révision)

### 4.1 Structure du candidat **CODE**

`PendingDocumentCandidate` (`document-candidate.ts`) lie :

- `documentId`, `sourceRevisionId`, `observedHeadRevisionId`
- `contentMarkdown`, `title`, `contentSha256` (pair digest : `contentSha256(title, contentMarkdown)` dans `document-command.ts`)
- `historicalAuthorizationId` optionnel pour base historique
- `status` : seul `PENDING` est chargeable par `loadPendingDocumentCandidate`

L’empreinte est **recalculée** à la lecture ; divergence → `CANDIDATE_HASH_MISMATCH` (**CODE**).

### 4.2 Supersession **CODE**

- Sur le même tour : nouvelle proposition pour le même `documentId` marque les pdocs précédents `SUPERSEDED` (`stashPendingDocumentCandidate`).
- Cross-turn : `supersedeOtherPendingCandidates` parcourt les ~40 derniers commandes de la préparation.

### 4.3 Choix de source historique **CODE**

Constantes de transmit exact : `DOC_CONFIRM_HISTORICAL_SOURCE`, `DOC_USE_CURRENT_HEAD` (`isHistoricalSourceChoiceTransmit`).

`assertHistoricalAuthBoundToCandidate` exige que `auth.observedHeadRevisionId === actualHeadRevisionId` à la conservation ; sinon `HISTORICAL_HEAD_MOVED` (**CODE**, couvert **TEST-ÉCRIT** dans `documents-p0-auth-candidate.test.ts`).

---

## 5. Conservation (REVISE) — enchaînement **CODE**

1. **Admission** — `admitDocumentCommand` : REFUSE si `REVISE` sans `documentId` et révision source (`REVISE_TARGET_INCOMPLETE`).
2. **Corrélation** — `deriveDocumentCorrelationKey(commandId, qualifiedIntentId, action, preparationId, documentId)` ; salt client optionnel → `clientCorrelationSalt`.
3. **Scellement** — `stashDocumentCommandBinding` sur le tour (statut `RUNNING`/`ACCEPTED` + `ownerToken`).
4. **Effet** — `reviseDocument` avec `turnFence` (`assertTurnFenceInTx`) :
   - `expectedContentSha256` / titre pour reconcile fingerprint cohérent avec binding.
   - `provenance` via `buildSealedProvenance` (`documentCommandBinding: true`).

Succès `AVAILABLE` : `markPendingCandidateConsumed` si conservation depuis focus candidat (**CODE**, `service.ts` ~4476–4484).

---

## 6. Scénarios concurrence

### 6.1 Protocole de tête (observed head) **CODE**

`reviseDocument` documente (**CODE**, commentaire ~824–833) :

- **Legacy** (`baseRevisionId` seul) : source = tête observée.
- **Historique** : `sourceRevisionId` (lignée contenu) + `observedHeadRevisionId` (verrou concurrence) + `confirmedHistoricalSource` si source ≠ tête.

Après `FOR UPDATE` sur `documents`, le service :

1. Réconcilie d’abord si une révision existe déjà pour `correlationKey` (idempotence).
2. Refuse si révision `SAVING` ou `UNKNOWN` existe → `HEAD_UNCERTAIN` (**CODE**).
3. Compare la dernière révision `AVAILABLE` à `expectedHeadId` ; si différent → **`CONFLICT` / `BASE_STALE`** avec `actualLatestRevisionId` (**CODE**).
4. Si source historique sans confirmation → `HISTORICAL_CONFIRMATION_REQUIRED` (**CODE**).
5. Numéro de révision : `latest.revisionNumber + 1` (monotone au-dessus de la tête AVAILABLE).

Course sur `(document_id, revision_number)` : catch unique → **`CONFLICT` / `BASE_STALE`** (**CODE** ~1086–1098).

### 6.2 Candidat vs tête réelle à la conservation **CODE**

Dans le flux « Conserver la proposition », blocage si :

- `c.observedHeadRevisionId !== observedHeadId` → `CANDIDATE_HEAD_MOVED` (**CODE**).
- `c.documentId` / `c.sourceRevisionId` ≠ cible → `CANDIDATE_IDENTITY_MISMATCH` (**CODE**).

### 6.3 Rejeu même commande, contenu différent **CODE**

`reconcilePriorRevision` / `compareSealedEffectIdentity` : même `correlationKey` mais payload différent → **`CONFLICT` / `CORRELATION_PAYLOAD_MISMATCH`** (**CODE**). Ne pas confondre avec `BASE_STALE` (tête déplacée avant écriture).

### 6.4 Tableau résultats attendus (écriture REVISE)

| Condition | Statut / reason | Effet DB |
|-----------|-----------------|----------|
| Tête AVAILABLE ≠ `observedHeadRevisionId` | `CONFLICT`, `BASE_STALE` | Aucune nouvelle révision |
| Révision in-flight `SAVING`/`UNKNOWN` | `FAILED`, `HEAD_UNCERTAIN` | Aucune nouvelle révision |
| Rejeu même `correlationKey`, même identité scellée | `AVAILABLE` (+ `idempotentReplay`) | Aucun doublon (révision existante) |
| Rejeu même `correlationKey`, contenu différent | `CONFLICT`, `CORRELATION_PAYLOAD_MISMATCH` | Révision antérieure inchangée |
| Course unique revision_number | `CONFLICT`, `BASE_STALE` | Une seule gagnante (autre requête) |
| Pdoc head obsolète vs focus | `NOT_EXECUTED`, `CANDIDATE_HEAD_MOVED` | Aucune écriture D4 |

---

## 7. Scénarios interruption et reprise

### 7.1 Propriété du tour **CODE**

`turnFence` : si le command n’est plus `RUNNING` avec le bon `ownerToken`, `reviseDocument` / `savePreparationDocument` retournent **`FAILED` / `TURN_OWNERSHIP_LOST`** avec `rolledBack: true` — pas d’insertion durable au-delà du rollback TX (**CODE**).

**RECOMMANDATION** (alignée ATLAS-CTX) : ne pas relancer aveuglément ; vérifier historique document ou reconcile.

### 7.2 Réponse client interrompue / effet inconnu

Le code **ne déduit pas** le succès depuis l’absence de réponse. Pistes **CODE** :

1. **GET** `…/reconcile?documentCommandId={commandId}&correlationKey={key}` → verdict `AVAILABLE` \| `UNKNOWN` \| `CONFLICT` \| `NOT_EXECUTED`.
2. **GET** document + liste révisions — comparer tête et `correlationKey` dans `provenanceJson`.
3. `lookupDocumentCorrelationTruth` : `REVISE_CORRELATION_ABSENT` → **UNKNOWN** (pas de preuve de succès) ; `CREATE_REVISION_SAVING` / `REVISE_REVISION_*` → **UNKNOWN** tant que non AVAILABLE.

Réconciliation **lecture seule** : `reconcileDocumentCommandFromBinding` explicitement « never CREATE/REVISE » (**CODE**, `document-command.ts`).

### 7.3 États révision non terminaux **CODE**

`getDocumentRevision` : si `status !== AVAILABLE`, le corps renvoyé est vidé (`contentMarkdown: ""`, `REVISION_NOT_AVAILABLE`) — consultation ne doit pas traiter un brouillon comme source de vérité.

### 7.4 Interruption avec effet possible **ATLAS-CTX / RECOMMANDATION**

ATLAS-CTX qualifie une interruption comme **ambiguë** tant qu’aucune preuve D4 n’est établie. Le code fournit des outils de **réduction d’ambiguïté** (reconcile, historique) mais **ne couvre pas** tous les cas réseau/client documentés ici comme limites.

---

## 8. Consultation, historique, comparaison **CODE**

- `listDocumentRevisions` — ordre `revisionNumber` asc.
- `compareDocumentRevisions` — échoue si l’une des révisions n’est pas AVAILABLE ; `diffMarkdown` peut retourner `DEGRADED` / `DIFF_BUDGET_EXCEEDED` (pas un diff complet).

Distinction fonctionnelle **ATLAS-CTX** : comparer ≠ réviser ; le code respecte cette séparation (compare en lecture seule).

---

## 9. Matrice des preuves

| Sujet | CODE | TEST-ÉCRIT | TEST-EXÉCUTÉ (cette mission) |
|-------|------|------------|------------------------------|
| Admission REVISE / hashes | `document-command.ts`, `document-command.test.ts` | oui | **non** — voir §10 |
| `BASE_STALE` / idempotence revise | `service.ts` `reviseDocument` | `ml4-chat-first-d4-provenance.pg.test.ts` | non |
| Reconcile CORRELATION_* | `lookupDocumentCorrelationTruth` | `ml4c-document-reconciliation.pg.test.ts`, `ml4c-document-identity.pg.test.ts` | non |
| Candidat HEAD_MOVED / hauth | `document-candidate.ts` | `documents-p0-auth-candidate.test.ts`, `documents-surfaces-projection.test.ts` | non |
| Cycle UI V1→V3 | `service.ts` + API candidat | `document-revision-lifecycle.spec.ts` | non |
| Concurrence deux revise | `FOR UPDATE` + unique | `ml4c-document-command.pg.test.ts`, `ml2-corrective-integrity.pg.test.ts` | non |

### 10. Exécution de tests pendant la mission

**Tentative TEST-EXÉCUTÉ** (échouée au démarrage, sans lancer les cas) :

```bash
cd projects/sfia-studio-next/web
NODE_ENV=development npm install
npx vitest run tests/unit/document-command.test.ts \
  tests/unit/documents-p0-auth-candidate.test.ts \
  tests/unit/documents-surfaces-projection.test.ts
```

**Résultat** : échec global du setup Vitest — `E2ePgGateError: port must be 5433 (got 5434)` (`src/lib/e2e-pg-gate.ts`, `tests/setup/vitest-pg-target.ts`). La configuration impose une base PostgreSQL « opérateur » sur le port **5433** ; l’environnement local présentait **5434**. Aucun test individuel n’a donc été collecté ni exécuté.

**Conséquence** : les comportements de concurrence/interruption reposent, dans ce livrable, sur la lecture **CODE** et les scénarios **TEST-ÉCRIT**, pas sur **TEST-EXÉCUTÉ**.

Les tests d’intégration `.pg.test.ts` et E2E n’ont pas été tentés (dépendance PG / serveur E2E, effets hors périmètre sûr sans gate validée).

---

## 11. Limites et inconnues

1. **Runtime production** : non observé ; garanties réelles sous charge multi-instance non établies par cette mission.
2. **Tests** : non exécutés (§10) ; les courses concurrentes réelles entre workers ne sont pas prouvées ici.
3. **Perte réseau mid-TX** : le code distingue `UNKNOWN`, `SAVING`, `CREATION_IN_FLIGHT` ; le comportement exact côté pilote (UI, messages) n’a pas été cartographié fichier par fichier dans ce document.
4. **Publication Git** (D9) : hors périmètre du parcours D4 interne ; voir `v1.md` §6.
5. **Couverture historique legacy** : révisions sans `documentCommandBinding` utilisent fingerprint historique dans `reconcilePriorRevision` (**CODE**) — chemin distinct de l’identité scellée ML4C.

---

## 12. Pistes de vérification complémentaires

1. Exécuter sur environnement opérateur PG **5433** : `ml4-chat-first-d4-provenance.pg.test.ts`, `ml4c-document-reconciliation.pg.test.ts`, `ml4c-document-command.pg.test.ts`.
2. Exécuter `tests/unit/document-command.test.ts` une fois le gate PG satisfait (setup global Vitest).
3. Rejouer manuellement : deux onglets, même document, deux révisions à partir de la même tête — attendre `BASE_STALE` sur le second (**TEST-ÉCRIT** comme oracle, pas exécuté ici).
4. Simuler interruption : coupe après binding scellé, puis GET reconcile avec `documentCommandId` — documenter verdict `AVAILABLE` vs `UNKNOWN`.
5. E2E `document-revision-lifecycle.spec.ts` avec stack `STUDIO_E2E` documentée dans le spec.

---

## 13. Références croisées Atlas (contexte non probant)

| Document | Usage |
|----------|--------|
| `atlas/architecture/systeme-documentaire/v1.md` | Parcours fonctionnel, concurrence, interruption — **ATLAS-CTX** |
| `atlas/architecture/dossier-architecture-fonctionnelle/v2.md` | Frontières D4/D9 — **ATLAS-CTX** |

---

## 14. Repère de mission

| Élément | Valeur |
|---------|--------|
| Dépôt | `mcleland147/sfia-workspace` |
| Branche | `docs/atlas-documentation` |
| Commit de base (lecture + publication) | `0daabe3ceac82c4291a2047ee9f6e79f13041266` |
| Chemin livrable | `atlas/architecture/systeme-documentaire/parcours-revision-concurrence-interruption.md` |

*Document produit par investigation en lecture de code ; distinguer CODE / TEST-ÉCRIT / TEST-EXÉCUTÉ lors de toute exploitation opérationnelle.*