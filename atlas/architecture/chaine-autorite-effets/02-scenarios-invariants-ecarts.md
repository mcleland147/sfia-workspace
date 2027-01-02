# Chaîne d’autorité et effets externes — scénarios, invariants codés, écarts et couverture de tests

## 0. Objet et repères

| Élément | Valeur |
| --- | --- |
| **Commit applicatif** | `343bd8b60facc84e5d35e05eb527b0008c3196a9` (`projects/sfia-studio-next/web/`) |
| **Méthode** | Lecture statique des parcours et des fichiers `*.test.ts` / `*.pg.test.ts` au même SHA. **Aucun** test exécuté. |
| **Navigation** | [01 — Cartographie](./01-cartographie-fonctionnelle-technique.md) · [03 — Recommandations](./03-recommandations-trajectoire.md) |

### Légende de preuve

| Tag | Usage dans ce document |
| --- | --- |
| **CODE** | Comportement ou branche lue dans le source au snapshot. |
| **TEST-ÉCRIT** | Scénario nommé dans un fichier de test du dépôt ; statut d’exécution inconnu ici. |
| **CONCEPTION** | Attendu des specs R2 / décisions ; peut diverger du code. |
| **ÉCART** | Écart documenté entre conception (ou attente métier) et code ou couverture. |
| **NON VÉRIFIÉ** | Chemin ou combinaison non audité exhaustivement. |

---

## 1. Invariants structurels (tels que codés)

Les invariants suivants reviennent sur plusieurs familles d’effets au commit `343bd8b60…`.

| ID | Invariant | Mécanisme | Tag |
| --- | --- | --- | --- |
| **I1** | Pas d’effet Cursor sans mandat D6 `CURSOR_EXECUTION_MANDATE` applicable lié à la tentative | `assertCurrentCursorAuthority` | **CODE** |
| **I2** | Empreinte mandat = empreinte contrat/plan au dispatch | `parseEffectConditionsFingerprint`, comparaisons dans authorize/dispatch | **CODE** |
| **I3** | Pas d’écriture Git Studio sans mandat `GIT_PUBLICATION_MANDATE` / merge + permissions | `assertCurrentGitAuthority` | **CODE** |
| **I4** | Restrictions D6 actives bloquent `PILOTAGE_EFFECT` et cibles Cursor/Git spécifiques | `evaluateCurrentAuthority` + filtres additionnels Git/Cursor | **CODE** |
| **I5** | Version de contrat historique → requalification, pas d’exécution silencieuse sur ancienne version | `contractVersionIsCurrent`, `assessTechnicalContractMandateApplicable` | **CODE** |
| **I6** | Double dispatch DISPATCHED non aveugle | Refus ou reconcile / `AMBIGUOUS` selon projection | **CODE** `cursor-attempt-service.ts` |
| **I7** | Document : tête stale → pas d’écrasement silencieux | `BASE_STALE` / verrou — voir ATLAS parcours révision, **CODE** `document/service.ts` | **CODE** + **ATLAS** |
| **I8** | Idempotence prepare publication/Cursor via clés de corrélation | `effect_attempts.correlationKey`, continuité contrat | **CODE** |

---

## 2. Scénarios nominaux représentatifs

### 2.1 Chaîne synthétique intégrée (document + Cursor scripté + publication Git)

| Étape | Description | Preuve |
| --- | --- | --- |
| 1 | Seed projet, sujet, acquis, point ouvert | **TEST-ÉCRIT** `tests/continuous-integration/governed-chain.test.ts` |
| 2 | Révision / sauvegarde documentaire | même fichier — appelle `reviseDocument` / `savePreparationDocument` |
| 3 | Contrat technique + `prepareCursorExecution` → authorize → dispatch | adaptateur **scripté** (`cursor-sdk-adapter`, `withScriptedRestitution`) |
| 4 | `preparePublication` → `authorizePublication` → `dispatchPublication` | enchaînement dans le même test |
| 5 | Lecture commit Git comme preuve d’observation | `readGitCommit` |

**Limite** : **TEST-ÉCRIT** en mode fixture/scripté — **ne prouve pas** un run Cursor LIVE ni un provider GitHub REAL (**CONCEPTION** D8 : disponibilité ≠ conformité LIVE).

### 2.2 Contrat Cursor DRAFT → prepare → Oui → restitution

Aligné **CONCEPTION** D7 (parcours récent sans READY obligatoire) et dossier Atlas [cycle-vie-contrat-execution](../contrats-execution/cycle-vie-contrat-execution.md) sur autre commit.

| Étape | Tag |
| --- | --- |
| Nora prépare contrat `DRAFT` | **CODE** `nora-contract-prepare.ts` |
| Pilote inspecte, prepare tentative `PREPARED` | **CODE** |
| Pilote confirme → mandat + dispatch | **CODE** routes `authorize` / `dispatch` |
| Collecte triple restitution | **TEST-ÉCRIT** `ml5-c4-triple-restitution.pg.test.ts`, `ml5-c21-autonomous-restitution.pg.test.ts` |

### 2.3 Publication documentaire gouvernée (hors Cursor)

| Étape | Référence |
| --- | --- |
| Qualification `d4.revise_document` / conserve proposition | **ATLAS** [parcours-revision](../systeme-documentaire/parcours-revision-concurrence-interruption.md) |
| Admission + scellement + `reviseDocument` | **CODE** |
| Reconcile idempotent | **TEST-ÉCRIT** (plusieurs tests documentaires dans CI — **NON VÉRIFIÉ** liste exhaustive) |

### 2.4 Publication Git documentaire (effet Studio)

| Étape | Référence |
| --- | --- |
| Prepare / authorize / dispatch publication | **CODE** `effect-service.ts` |
| Cycle décrit fonctionnellement | **ATLAS** [cycle-publication-git](../systeme-documentaire/cycle-publication-git.md) (repère Git distinct du snapshot code) |

### 2.5 Consultation seule

| Cas | Comportement attendu | Tag |
| --- | --- | --- |
| Lire fichier Git / commit | Pas de `effect_attempts` d’écriture | **CODE** + **CONCEPTION** D9 |
| GET document / compare revisions | Pas de mutation D4 | **CODE** |
| Nora avec outils lecture (`readGitCommit`, contexte knowledge) | Pas de `HumanDecision` mandat | **CODE** / **TEST-ÉCRIT** `consultation-autonomy.pg.test.ts` (présent au snapshot) |

---

## 3. Scénarios non nominaux et continuité

### 3.1 Refus explicite (Non)

| Effet | Transition | **CODE** |
| --- | --- | --- |
| Cursor | `PREPARED` → `CANCELLED` + `CURSOR_EXECUTION_REFUSAL` | `refuseCursorExecution` |
| Git publication | refus analogique via authorize | `effect-service.ts` |

**TEST-ÉCRIT** : `governed-chain.test.ts` (refus Cursor dans la suite).

### 3.2 `REQUIRES_REQUALIFICATION`

Déclenché lorsque (liste non exhaustive au snapshot) :

- fingerprint contrat ou plan ≠ empreinte tentative ;
- contrat plus version courante ;
- mandat D6 obsolète ;
- intervention D7 clôturée ;
- prepare libéré explicitement.

| Couverture | Fichiers **TEST-ÉCRIT** |
| --- | --- |
| Autorité contrat / requalify | `ml5-contract-authority-requalification.pg.test.ts`, `ml5-qualification-requalify.pg.test.ts` |
| Gates qualification | `ml5-c5-qualification-gate.pg.test.ts` |

### 3.3 Stop et interruption

| Cas | Comportement codé | Limite de preuve |
| --- | --- | --- |
| Stop Cursor demandé | `stopRequestedAt` ; qualification de l’arrêt | **CODE** ; **TEST-ÉCRIT** partiel (`live-supervision-progress.pg.test.ts`) |
| Perte propriété tour document | `TURN_OWNERSHIP_LOST` — pas d’effet D4 | **CODE** `document/service.ts` |
| STOP contractuel / tour | **CONCEPTION** D7 — interruption avec effet possible **AMBIGUOUS** | **CODE** statuts `AMBIGUOUS` ; **ÉCART** : lisibilité Pilote non auditée UX |

### 3.4 `AMBIGUOUS` et reprise dispatch

**CODE** (`cursor-attempt-service.ts`) :

- Dispatch autorisé depuis `AUTHORIZED` ou reprise `AMBIGUOUS` sous conditions (`preEffectRefusal`, absence d’observation d’effet établi, pas de stop en cours).
- Message explicite si déjà `DISPATCHED` : reconcile requis.

| Fichier **TEST-ÉCRIT** | Thème |
| --- | --- |
| `ml5-attempt-supervision.pg.test.ts` | Supervision |
| `ml5-cursor-dispatch.pg.test.ts` | Dispatch |
| `ml5-c24-fencing-lease.pg.test.ts` | Fencing / lease |

**NON VÉRIFIÉ** : toutes les combinaisons perte ACK réseau / SDK.

### 3.5 Concurrence documentaire

| Cas | Résultat attendu | Preuve |
| --- | --- | --- |
| Deux écritures sur même tête | Seconde bloquée `BASE_STALE` ou idempotence si même `correlationKey` | **ATLAS** + **CODE** |
| Candidat avec tête observée périmée | Refus à la conservation | **ATLAS** parcours § candidat |

### 3.6 Contrat correctif et continuité

| Cas | **CODE** | **TEST-ÉCRIT** |
| --- | --- | --- |
| Nouvelle version matérielle | `correctsContractId`, nouveau mandat requis | `realization-continuity-corrective.pg.test.ts`, `realization-contract-continuity.pg.test.ts` |
| Rejeu même fingerprint | `REPLAYED` / `UNCHANGED` | `contract-continuity-simplification.pg.test.ts` |

### 3.7 Git : acteur ou installation modifiés

**CODE** : `REQUIRES_REQUALIFICATION` si `accountLogin` ou `installationId` divergent du plan inspecté — `effect-authority.ts`.

**TEST-ÉCRIT** : couverture partielle via chaîne publication dans `governed-chain.test.ts` (mode probablement fixture).

### 3.8 Mode REAL GitHub

**CODE** : `STUDIO_GITHUB_PROVIDER=real` exige `permissions.source === "user_token_observed"` — sinon refus fail-closed.

**NON VÉRIFIÉ** : tests d’intégration contre API GitHub réelle dans cette lecture.

---

## 4. Matrice de couverture des tests écrits (aperçu)

Les fichiers suivants **existent** au commit `343bd8b60…` et touchent la chaîne autorité/effet. **Aucun n’a été exécuté** dans le cadre de cette mission.

| Fichier test | Domaine principal |
| --- | --- |
| `tests/continuous-integration/governed-chain.test.ts` | Enchaînement D4 + Cursor scripté + publication Git |
| `tests/continuous-integration/cognitive-orchestration-boundary.test.ts` | Frontière orchestration cognitive / mutations |
| `tests/continuous-integration/product-integrity.test.ts` | Intégrité produit transverse |
| `tests/integration/ml5-cursor-dispatch.pg.test.ts` | Dispatch Cursor |
| `tests/integration/ml5-contract-authority-requalification.pg.test.ts` | Requalification autorité contrat |
| `tests/integration/ml5-c4-triple-restitution.pg.test.ts` | Triple restitution |
| `tests/integration/ml5-c21-autonomous-restitution.pg.test.ts` | Restitution autonome |
| `tests/integration/ml5-c22-d8-conforming.pg.test.ts` | Qualification D8 conforme |
| `tests/integration/ml5-c22-d8-contradiction.pg.test.ts` | Contradiction D8 |
| `tests/integration/ml5-c24-fencing-lease.pg.test.ts` | Lease / fencing tour |
| `tests/integration/consultation-autonomy.pg.test.ts` | Consultation sans dérive mandat |
| `tests/integration/realization-bilan.pg.test.ts` | Bilan réalisation |
| `tests/unit/realization-authority-completion.test.ts` | Complétion autorité réalisation |

**Lacunes de couverture apparentes** (évaluation statique — **DÉDUCTION**) :

| Zone | Commentaire | Tag |
| --- | --- | --- |
| Effet Cursor LIVE réel | Tests majoritairement scriptés / PG isolés | **ÉCART** vs usage RECETTE décision 06/12 |
| `GIT_MERGE` bout en bout | Moins visible dans l’échantillon CI lu | **NON VÉRIFIÉ** |
| Restrictions D6 `targetKind` exotiques | Matrice partielle | **ÉCART** |
| Review Handoff publisher shell | `scripts/sfia/tests/publish-review-handoff.test.sh` hors `web/` | script test **TEST-ÉCRIT** non exécuté ici |
| Interaction Cursor écriture Git dans workspace vs `GIT_PUBLICATION` Studio | Deux propriétaires — scénarios de divergence d’état | **QUESTION** / **NON VÉRIFIÉ** |

---

## 5. Écarts, risques et contradictions documentées

| # | Sujet | Constat | Tag |
| --- | --- | --- | --- |
| E1 | Détection contradictions libres D6 | `evaluateCurrentAuthority` ne couvre pas la sémantique conversationnelle générale | **ÉCART** (aligné v2 Atlas) |
| E2 | READY vs DRAFT | Conception historique READY obligatoire vs code + addendum D7 | **ÉCART** résolu côté code au snapshot ; docs anciennes peuvent subsister ailleurs |
| E3 | Dossier Atlas contrats sur `6d1e7f16…` | Numéros de ligne / fichiers `publication-steps` peuvent différer de `343bd8b60…` | **ÉCART** de repère — relire sur SHA imposé pour implémentation |
| E4 | Triple restitution vs échec partiel pipeline | Statuts `PARTIAL` / `FAILED` gérés en code | **CODE** ; exhaustivité UX Pilote **NON VÉRIFIÉ** |
| E5 | `QualificationGateRecord` historique | Type présent dans `cursor-authority.ts` ; commentaire : non utilisé pour nouveau LIVE | **CODE** — risque de confusion lecture ancienne projection |
| E6 | Tests ≠ runtime | CI vert non observé | **Limite méthode** |
| E7 | Git Cursor (agent) vs Git Studio | Deux chaînes d’autorité ; risque double effet ou divergence ref si mal qualifié dans le contrat | **CONCEPTION** D9 ; **QUESTION** sur garde-fous inter-effets |

---

## 6. Scénario de référence — table de vérité simplifiée (Cursor dispatch)

| État tentative | Mandat D6 | Contrat courant | Restriction | Action codée attendue |
| --- | --- | --- | --- | --- |
| `PREPARED` | absent | oui | non | Authorize possible |
| `PREPARED` | absent | non | * | `REQUIRES_REQUALIFICATION` |
| `AUTHORIZED` | APPLICABLE | oui | non | Dispatch autorisé |
| `DISPATCHED` | * | * | * | Pas de second dispatch aveugle |
| `AMBIGUOUS` | APPLICABLE | oui | non | Reprise possible si refus pré-effet qualifié |
| `AMBIGUOUS` | * | * | oui | Refus |
| * | révoqué | * | * | Refus `ACCESS_DENIED` |

(Dérivé **CODE** — ne couvre pas toutes les branches internes.)

---

## 7. Limites

- Lecture **ciblée** : parcours rares (merge conflict multi-effet, migrations, routes admin) peuvent manquer.
- **Aucune** exécution de test ni observation RECETTE.
- Les scénarios **TEST-ÉCRIT** scriptés ne généralisent pas au fournisseur réel.

Suite logique : [03 — Recommandations de trajectoire](./03-recommandations-trajectoire.md) pour des propositions priorisées (non décisionnelles).