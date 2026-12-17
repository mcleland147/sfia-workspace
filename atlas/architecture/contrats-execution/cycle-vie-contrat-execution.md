# Cycle de vie des contrats d’exécution technique (D7) — dossier Atlas

## 1. Contexte et périmètre

| Élément | Valeur |
| --- | --- |
| **Objet** | Cycle de vie **implémenté** du contrat technique d’exécution Cursor (`technical_contracts`, clés `tctr_*` / `rctr_*`) et de la tentative associée (`effect_attempts`, `efx_*`), de la préparation à la qualification D8. |
| **Commit applicatif analysé** | `6d1e7f16cb7a3bff21b9cf1f8247f58fb56b4f0e` (`mcleland147/sfia-workspace`) — message court : *fix(studio-next): finish transverse Git for D7 prep and stable restitution*. |
| **Périmètre code** | `projects/sfia-studio-next/web/` (domaine `src/domains/execution/`, routes `src/app/api/projects/.../realization/`, persistance `src/db/schema.ts`, orchestration Nora/D3 liée aux contrats). |
| **Hors périmètre explicite** | Effets `GIT_PUBLICATION` / `GIT_MERGE` (même table `effect_attempts`, autre `kind`) — mentionnés seulement comme parcours parallèles D7/D9. |
| **Méthode** | Lecture statique au repère Git imposé (`git show` / `git grep` sur le SHA). **Aucun** test, build, migration ni exécution produit. |
| **Nature des conclusions** | Faits de code et de schéma ; attentes documentées ; déductions qualifiées ; **aucune** garantie de comportement runtime ou de déploiement. |

### 1.1 Limite de preuve liée à la branche de publication

L’analyse porte sur le **snapshot** `6d1e7f16…`. La publication du présent fichier se fait sur `docs/atlas-documentation` (pointe distincte). Six fichiers du domaine `execution/` diffèrent entre `6d1e7f16…` et la pointe courante de cette branche (`git diff --stat 6d1e7f16..HEAD -- projects/sfia-studio-next/web/src/domains/execution/`) — notamment `publication-steps.ts`, `restitution-obligations.ts`, `types.ts`. Les mécanismes de cycle de vie décrits ci-dessous sont ancrés sur `6d1e7f16…` ; les détails Git de publication transverse peuvent diverger légèrement sur la branche documentaire.

---

## 2. Sources consultées

### 2.1 Références Git (commits complets)

| Rôle | Repository | Commit | Chemin / objet |
| --- | --- | --- | --- |
| **Code applicatif (analyse)** | `mcleland147/sfia-workspace` | `6d1e7f16cb7a3bff21b9cf1f8247f58fb56b4f0e` | Arbre `projects/sfia-studio-next/web/` |
| **Dossier d’architecture fonctionnelle v2** | idem | `58d66a425947859b8c0e9c102dcdf63777e14c00` | `atlas/architecture/dossier-architecture-fonctionnelle/v2.md` |
| **Complément système documentaire v1** | idem | `0daabe3ceac82c4291a2047ee9f6e79f13041266` | `atlas/architecture/systeme-documentaire/v1.md` |

Le fichier `v2.md` présent sur la branche de travail locale a été confronté au contenu au commit `58d66a42…` (en-tête cohérent). Le complément documentaire a été partiellement lu via `git show` au commit `0daabe3c…` (publication Git gouvernée — hors cœur Cursor mais utile pour la triple restitution « productions »).

### 2.2 Règles fonctionnelles (au commit candidat `6d1e7f16…`)

Chemins sous `projects/sfia-studio-next/conception-fonctionnelle/` **lus ou parcourus de façon ciblée** :

| Domaine | Fichier | Usage dans cette analyse |
| --- | --- | --- |
| D7 | `preparation-cognitive-et-realisation-technique-gouvernee.md` | Parcours nominal récent (DRAFT, Oui/Non, pas de READY obligatoire), versioning, mandat, idempotence. |
| D7 R2 | `realisation-operationnelle-gouvernee.md` | RG-REAL, séparation autorisation / tentative / conformité ; en-têtes as-built postérieurs au commit analysé signalés comme contexte historique. |
| D8 R2 | `resultats-et-preuves.md` | Triple restitution, disponibilité ≠ conformité ≠ acceptation. |
| D6 R2 | `decisions-et-gouvernance-du-pilote.md` | Mandats d’effet, `HumanDecision`, restrictions. |
| D3/D4 (transverse) | `contexte-et-conduite-gouvernee-de-nora.md` (extraits via renvois dans le code) | Admission durable, outillage `submit_cursor_contract_production`. |
| D9 | `integration-git-gouvernee.md` | Non lu intégralement ; contrôles Git lus principalement dans `effect-authority.ts` / `git-mandate.ts`. |
| Index | `README.md` | Orientation des neuf specs. |

**Non consulté intégralement** : chaque spec D1–D9 en totalité ; l’ensemble des migrations SQL ; l’intégralité des tests d’intégration PG.

---

## 3. Vocabulaire, identifiants et sources de vérité

### 3.1 Objets persistés (schéma)

| Objet | Table / symbole | Identifiants de liaison |
| --- | --- | --- |
| **Contrat technique (version)** | `technicalContracts` — `src/db/schema.ts` | `id` (`tctr_*`), `contractKey` (`rctr_*`), `version`, `fingerprint`, `interventionId` (`riv_*`), filiation `basedOn` via `supersedesContractId` / `correctsContractId`, `originAttemptId`, `cognitiveWorkId` |
| **Opération de continuité** | `realizationContinuityOperations` | `operationId` → rejoue la même version (`REPLAYED`) |
| **Intervention D7** | `realizationInterventions` | `OPEN` \| `CLOSED` — bloque nouveaux effets si clôturée |
| **Tentative d’effet** | `effectAttempts` | `id` (`efx_*`), `correlationKey` (idempotence prepare), `fingerprint` (= empreinte contrat au prepare), `planJson` (`CursorExecutionPlan`), `resultJson` (`CursorLiveProjection`), `decisionId` (D6) |
| **Handoff réalisation** | `realizationHandoffs` | 1:1 `attemptId`, lie `contractId` + `contractVersion` + `contractFingerprint` |
| **Qualification D8** | `realizationQualifications` | 1:1 `attemptId`, rubriques + `verdict` + analyse Nora |

Types métier : `TechnicalContractBody`, `EffectAttemptStatus`, `CursorExecutionPlan`, `CursorLiveProjection`, `TripleRestitution` — `src/domains/execution/types.ts`.

### 3.2 Statuts contrat (persistés)

| Statut | Rôle observé dans le code au commit analysé |
| --- | --- |
| **`DRAFT`** | État nominal après préparation Nora (`prepareTechnicalContractFromNora` force `markReady: false`). Inspectable et **admissible à l’exécution** (`contractStatusAdmitsExecution`). |
| **`READY`** | Promotion serveur optionnelle (`markTechnicalContractReady`, `qualifyTechnicalContractReadyServerSide`) ; **n’est plus une étape obligatoire** du parcours UI récent (spec D7 addendum 06/12). Reste admissible à l’exécution. |
| **`NEEDS_REVISION`** | Admis par `contractStatusAdmitsExecution` — le Pilote peut encore confirmer selon le code, cohérent avec une revision en cours. |

Fonction d’admission : `contractStatusAdmitsExecution` — `src/domains/execution/contract-execution-admission.ts`.

**Distinction importante** : `qualificationInspectionRef` (hash stable `contractId` + `version` + `fingerprint`) sert de référence « qualification inspectée » pour prepare/authorize ; elle **n’inclut pas** `readinessJson` (voir commentaire dans `mandate-applicability.ts`).

### 3.3 Statuts tentative Cursor (`effect_attempts.status`)

Déclaration TypeScript : `EffectAttemptStatus` dans `types.ts`. Transitions observées dans `cursor-attempt-service.ts` :

| Statut | Signification (telle que codée) |
| --- | --- |
| **`PREPARED`** | Plan figé, pas de décision D6, pas d’appel fournisseur. |
| **`AUTHORIZED`** | `HumanDecision` `CURSOR_EXECUTION_MANDATE` liée ; dispatch autorisé si contrôles OK. |
| **`DISPATCHED`** | Engagement fournisseur commencé (post-claim, pré/post `dispatchCursorRun`). |
| **`COMPLETED`** | Terminal observé (succès fonctionnel côté Studio, pas « conforme »). |
| **`FAILED`** | Échec terminal ou refus pré-effet abouti. |
| **`AMBIGUOUS`** | Effet externe possible non réconcilié (ACK perdu, etc.) — **pas** de redispatch aveugle. |
| **`CONFLICT`** | (type) Conflit de concurrence / invariant. |
| **`REQUIRES_REQUALIFICATION`** | Version, empreinte, qualification ou mandat obsolète ; ou consultation fermée sans décision. |
| **`CANCELLED`** | Refus D6 explicite (`confirmed: false`) depuis `PREPARED`. |

### 3.4 Trois restitutions (D7 → D8)

Le contrat et la transmission distinguent :

1. **Rapport SDK** (`sdkOriginalReport` dans `CursorLiveProjection`) — original adaptateur, empreinte contenu.
2. **Review Handoff** — publication Git dans le mandat (texte imposé dans `projectCursorTransmission`).
3. **Productions Git métier** — livrables projet (blocs `sfia-git-piece` sans `role: review-handoff`).

Agrégat `TripleRestitution` + pipeline `restitutionPipelineStatus` (`IDLE` → `COLLECTING` → `QUALIFYING` → `NORA` → `COMPLETE` \| `PARTIAL` \| `FAILED`) — orchestration principale : `cursor-autonomous-restitution.ts` (lecture statique, non exécutée).

---

## 4. Cartographie des transitions

### 4.1 Contrat (version et contenu)

```mermaid
stateDiagram-v2
  direction LR
  [*] --> DRAFT: Nora prepare / createTechnicalContract
  DRAFT --> DRAFT: Nouvelle version (fingerprint change)
  DRAFT --> READY: markReady + readiness OK (serveur)
  DRAFT --> DRAFT: UNCHANGED (même fingerprint, replay operation)
  note right of DRAFT: NEEDS_REVISION admis exécution (code)
```

| Transition | Déclencheur | Propriétaire | Mécanisme | Préconditions / refus |
| --- | --- | --- | --- | --- |
| **Création V1** | Tour Nora, mission nouvelle | D7 + D3 | `persistRealizationContractVersion` via `createTechnicalContract` | Fence tour (`turnFence`), admission durable, lock projet |
| **Révision Vn+1** | Contenu matériel changé | D7 | `writeVersion` dans `realization-continuity.ts` | `basedOnContractId`, même `contractKey` ; conflit si base stale |
| **Rejeu sans version** | Même `continuityOperationId` + même fingerprint | D7 | `REPLAYED` / `UNCHANGED` | Table `realization_continuity_operations` |
| **Contrat correctif** | Écart post-tentative | D7 | `correctsContractId` + `originAttemptId` | Nouveau contrat, **pas** reprise du mandat précédent |
| **DRAFT → READY** | Acte serveur (hors Nora prepare) | D7 | `markTechnicalContractReady` / `qualifyTechnicalContractReadyServerSide` | `evaluateContractReadiness`, filiation cognitive C16/C17 |
| **Obsolescence d’exécution** | Nouvelle version courante | D7 | `contractVersionIsCurrent`, `assertTechnicalContractMandateApplicable` | Version historique → `REQUIRES_REQUALIFICATION` à authorize/dispatch |

Symboles clés : `lockRealization` (verrou consultatif PostgreSQL par projet), `canonicalContractProduction` / `cursor-contract-production-tool` (admission D3).

### 4.2 Tentative Cursor (aperçu)

| Étape | Entrée HTTP / UI | Service | État avant → après |
| --- | --- | --- | --- |
| **Prepare** | `POST .../realization/attempts/prepare` | `prepareCursorExecution` | — → `PREPARED` |
| **Authorize Oui** | `POST .../attempts/[id]/authorize` `confirmed: true` | `authorizeCursorExecution` puis `dispatchCursorExecution` (C24 même requête) | `PREPARED` → `AUTHORIZED` → (si dispatch OK) `DISPATCHED` → … |
| **Authorize Non** | `confirmed: false` | `refuseCursorExecution` | `PREPARED` → `CANCELLED` + décision refus |
| **Dispatch seul** | `POST .../dispatch` | `dispatchCursorExecution` | `AUTHORIZED` \| `AMBIGUOUS*` → `DISPATCHED` |
| **Stop** | `POST .../stop` | `requestStopCursorExecution` | Marque `stopRequestedAt` ; n’est pas rollback |
| **Reconcile** | `POST .../reconcile` | `reconcileCursorExecution` | Rapproche observation / statut terminal |
| **Restitution refresh** | `POST .../restitution` | (collecte, pas de dispatch) | Met à jour projection |
| **Qualification** | `POST .../qualification` | `studio-qualification` / `qualifyCursorRealization` | Écrit `realizationQualifications` |
| **Release prepare** | (API dédiée) | `releasePreparedCursorAttempt` | `PREPARED` → `REQUIRES_REQUALIFICATION` |

\* Reprise `AMBIGUOUS` uniquement si `preEffectRefusal` qualifié et **pas** d’observation d’effet (`resumeEligible`).

### 4.3 Autorisation D6 (mandat Cursor)

| Élément | Détail code |
| --- | --- |
| **Kind** | `CURSOR_EXECUTION_MANDATE` (`authorizeCursorExecution` → `insertHumanDecision`) |
| **Liaison** | `sourceRef` = `objectRef` = `attemptId` |
| **Empreinte** | `effectConditions` JSON avec `fingerprint` = empreinte contrat au moment du Oui |
| **Contrôle point d’effet** | `assertCurrentCursorAuthority` — `cursor-authority.ts` : décision `APPLICABLE`, empreinte = tentative, `evaluateCurrentAuthority` + restrictions `ACTIVE` |
| **Refus Non** | `CURSOR_EXECUTION_REFUSAL` — pas de mandat d’exécution |

Le verrou d’engagement fournisseur `commitProviderCall` relit décision, restrictions, contrat, intervention, travail cognitif **dans une transaction** avant `providerInvokedAt` — `cursor-attempt-service.ts` (~L213–344).

---

## 5. Phases du cycle de vie (mécanismes)

### 5.1 Préparation et versionnement

1. **Nora** produit un corps `TechnicalContractBody` (engagements D01/D04, six volets D05, instruction, acceptation, exécuteur `CURSOR_SDK_LOCAL`, `gitScope` optionnel).
2. **Admission durable** (tour possédé) via outillage conversationnel — symboles : `readCanonicalContractAdmission`, `canonicalContractOperationFingerprint`.
3. **Écriture** : `prepareTechnicalContractFromNora` → `createTechnicalContract` → **`DRAFT` par défaut** (`nora-contract-prepare.ts`).
4. **Empreinte** : `technicalContractFingerprint` — toute mutation matérielle du corps → nouvelle version (clé `contractKey` stable).
5. **Projection intégrale** (lecture Pilote / transmission) : `projectIntegralContract` — inclut métadonnées d’en-tête (intervention, empreinte, état).
6. **Attente Pilote** (cognitif) : `contract-pilot-wait.ts` aligne le travail D3 sur `AWAIT_PILOT` après production DRAFT ; distinct de READY technique.

**Point d’entrée lecture** : `GET .../realization/contracts`, `GET .../contracts/[contractId]` — complétés par outils Nora `contract-read-tools` (tests unitaires présents).

### 5.2 Inspection et « qualification inspectée »

- Le client doit fournir `inspectedQualificationRef` et `inspectedFingerprint` à prepare et authorize.
- Le serveur recalcule `qualificationInspectionRef` et refuse toute divergence (`REQUIRES_REQUALIFICATION`).
- **READY serveur** (`technical-contract-server-ready.ts`) : contrôle filiation `cognitiveWorkId`, investigation non ambiguë, préparation liée — **chemin parallèle** au nominal DRAFT+Oui/Non ; non requis pour `contractStatusAdmitsExecution`.

### 5.3 Autorisation Pilote (D6) et prepare tentative

**Prepare** (`prepareCursorExecution`) :

- Vérifie contrat exécutable, restitution non bloquante (`restitutionBlockedReasons`), mandat applicable (`assertTechnicalContractMandateApplicable`).
- Résout workspace (`resolveCursorWorkspace`) — jamais chemin client absolu.
- Figé dans `CursorExecutionPlan` : version, empreintes, `qualificationRef`, mode `SCRIPTED` \| `LIVE`.
- Idempotence : `correlationKey` + empreinte + empreinte plan.
- Refuse seconde tentative sur même contrat si posture `PREPARATORY` / `AUTHORIZED` / etc. (`postureBlockingNewAttempt`).
- Refuse si version non courante (« version historique »).

**Authorize** :

- `confirmed` **doit** être booléen (sinon 400, pas de décision).
- Vérifie version courante = plan (`REQUIRES_REQUALIFICATION` si révision entre prepare et Oui).
- Après Oui : enregistre mandat et passe `AUTHORIZED`.

### 5.4 Dispatch et exécution

- **Pas de redispatch aveugle** si `DISPATCHED`, `COMPLETED`, ou `priorSendMayHaveOccurred` — `cursor-claim.ts`.
- **Claim atomique** avant SDK : `claimCursorAttempt` / `claimPreEffectResume`.
- **Transmission** : `projectCursorTransmission` avec `executionConfirmed: true` seulement après autorisation.
- **Adapter** : `dispatchCursorRun` — `cursor-sdk-adapter.ts` ; distinction `sendRequestedAt` / `ackReceivedAt` / `runObservedAt` / `terminalStatus`.
- **Modes** : `SCRIPTED` vs `LIVE` — divergence plan/environnement → refus.
- **MCP** : besoins sur le contrat ; `mcp-capability-check.ts` — pas de « OK » par inventaire seul.

### 5.5 Interruption, reprise, états incertains

| Situation | Ce que le code établit | Ce qui reste inconnu |
| --- | --- | --- |
| STOP demandé | `stopRequestedAt` / `stopObservedAt` | Effets déjà commis côté fournisseur |
| `AMBIGUOUS` | Flags + limites dans `live.limits` | Réalité externe sans reconcile |
| Pré-effet refusé | `preEffectRefusal` avec `effectEstablished: false` | Reprise one-shot si `resumeOpen` |
| Crash post-claim | `priorSendMayHaveOccurred` | Nécessite reconcile / observation |

`reconcileCursorExecution`, `cursor-live-supervisor.ts` (observation sans second dispatch) — lus statiquement.

### 5.6 Restitution et qualification

- **Collecte** : triple restitution, manifeste, pièces Git — `triple-restitution.ts`, handoff `realization-handoffs`.
- **Ingestion handoff** : `cursor-handoff.ts` refuse ingestion sans preuve dispatch selon état tentative.
- **Qualification Studio** : `domains/proofs/studio-qualification.ts`, `qualifyCursorRealization` — alimente `realizationQualifications`.
- **Bilan / Nora** : `realization-bilan.ts` — analyse argumentée D8, distincte du verdict technique.
- **Dossier réalisation** : `realization-dossier.ts` — agrège disponibilité des pièces pour UI.

**Séparation** (alignée D8) : disponibilité des résultats ≠ conformité aux critères ≠ acceptation Pilote (D6).

---

## 6. Confrontation architecture et règles fonctionnelles

### 6.1 Dossier d’architecture fonctionnelle v2 (`58d66a42…`)

| Thème v2 | Accord avec le code `6d1e7f16…` | Écart / tension |
| --- | --- | --- |
| D7 porte contrat + tentative | Tables et services dédiés `domains/execution` | Orchestration partagée avec gros `cursor-attempt-service` et conversation — nuance v2 §4 déjà signalée |
| D6 contrôle au point d’effet | `assertCurrentCursorAuthority`, `commitProviderCall`, restrictions | Détection sémantique limitée des contradictions D6 (v2 §3.3) — non contredite par cette lecture |
| D8 distingue déclaration / observation / acceptation | `TripleRestitution`, qualifications, limites | Pipeline riche ; exhaustivité des parcours UI non prouvée |
| Git distinct (D9) | Mandats `GIT_*` séparés dans `effect-authority.ts` | `gitScope` sur contrat Cursor mêle lecture mission et publication — clarifier côté spec |

### 6.2 Complément système documentaire v1 (`0daabe3c…`)

Utile pour la **publication** des Review Handoffs et productions documentaires ; le cycle Cursor **référence** ces obligations via `commonObligations` et la section transmission, mais l’effet documentaire Studio (`GIT_PUBLICATION`) reste un autre `kind` dans `effect_attempts`. Cohérent avec la séparation D7/D9, mais la **lisibilité pour une nouvelle équipe** exige de ne pas fusionner les deux pipelines.

### 6.3 Règles fonctionnelles D7 (`preparation-cognitive-et-realisation-technique-gouvernee.md`)

| Attente documentée | Code `6d1e7f16…` | Qualification |
| --- | --- | --- |
| Parcours nominal DRAFT + Oui/Non, READY non obligatoire | `contractStatusAdmitsExecution` inclut DRAFT ; Nora force DRAFT | **Accord** |
| Version exacte opposable | `inspectedFingerprint`, `qualificationInspectionRef`, verrou version à authorize | **Accord** |
| Autorisation ne se reporte pas sur nouvelle version | Contrôle `maxVersion` à authorize/prepare | **Accord** |
| Pas de dispatch sans décision | `confirmed` booléen ; `refuseCursorExecution` | **Accord** |
| Idempotence / pas d’envoi double | `correlationKey`, claim, `AMBIGUOUS` | **Accord** (reconcile reste charge opérateur) |
| Retrait contrôle fraîcheur D4 (07/12) | `mandate-applicability` : révision cognitive ne retire pas contrat inchangé | **Accord** avec addendum doc |
| Anomalies UI N05 (libellés après refus) | Non vérifié runtime | **Non établi** (spec seulement) |

### 6.4 R2 D7/D6/D8 (specs validées contenu 2026-11)

Les specs R2 déclarent **NON IMPLÉMENTÉ** à leur base Git historique ; au commit analysé, une **implémentation substantielle** existe. L’écart est **documentaire/temporel**, pas une contradiction de code : les RG-REAL et RG-GOV cités dans les specs trouvent des correspondants (mandat, version, point d’effet, refus, restitution), avec plus de détails techniques (claims, `AMBIGUOUS`, pipeline C21) que les interfaces réservées R2.

---

## 7. Tests et fixtures (lus, non exécutés)

| Fichier | Objet couvert (d’après lecture) |
| --- | --- |
| `tests/unit/ml5-technical-contract.test.ts` | Empreinte, statut DRAFT |
| `tests/unit/ml5-contract-readiness.test.ts` | Confirmation / applicability |
| `tests/unit/ml5-nora-contract-bridge.test.ts` | Pont Nora → contrat |
| `tests/unit/ml5-restitution-obligations.test.ts` | Obligations communes et empreinte |
| `tests/unit/contract-read-tools.test.ts` | Lecture contractuelle, conflits ref |
| `tests/unit/contract-pilot-wait.test.ts` | Attente Pilote |
| `tests/unit/contract-admission-composition.test.ts` | Admission |
| `tests/integration/realization-contract-continuity.pg.test.ts` | Continuité versions |
| `tests/integration/ml5-contract-authority-requalification.pg.test.ts` | Requalification autorité |
| `tests/integration/native-contract-production.pg.test.ts` | Production native |
| `tests/integration/contract-continuity-simplification.pg.test.ts` | Simplification parcours |
| `tests/qualify/c24-director-two-realizations.spec.ts` | Scénario qualify (SCRIPTED) |

**Observation** : la présence de ces tests **ne prouve pas** qu’ils passent au commit analysé ni en CI actuelle.

---

## 8. Risques et zones d’attention

1. **Snapshot commit** : le produit déployé peut différer de `6d1e7f16…`.
2. **SCRIPTED vs LIVE** : nombreux tests et qualify utilisent SCRIPTED — ne pas inférer le comportement LIVE sans preuve d’exécution.
3. **Concurrence** : verrous projet + claim réduisent les doubles envois ; scénarios multi-onglets / perte réseau restent partiellement délégués à `AMBIGUOUS` + reconcile.
4. **Complexité `cursor-attempt-service.ts`** : point unique de transitions — risque de régression lors de futures simplifications (candidat architecture V0.2 cité dans specs).
5. **READY historique** : encore admis à l’exécution — confusion possible avec le parcours nominal DRAFT documenté.
6. **Restitution Git** : obligations dans le corps du contrat ; absence de `commonObligations` sur versions historiques change les refus dispatch (`restitutionBlockedReasons`) — comportement lu, non observé en run.

---

## 9. Pistes d’amélioration conditionnelles (non décision Atlas)

1. **Si** l’objectif est d’aligner strictement UI et spec N05/N06 : cartographier les libellés de suivi après refus D6 vers `CANCELLED` (anomalie signalée en spec seulement).
2. **Si** READY n’est plus produit nominalement : documenter dans l’UI que READY est statut legacy et éviter les chemins `qualifyTechnicalContractReadyServerSide` pour les nouveaux parcours — **après** mesure de l’usage réel en base.
3. **Si** la charge cognitive des équipes reste élevée : extraire une table de transitions testée depuis `cursor-attempt-service.ts` vers ce dossier Atlas à chaque changement majeur D7 (maintenance du présent fichier).
4. **Si** reconcile devient rare en opération : renforcer les messages `AMBIGUOUS` côté API avec prochaines actions autorisées (lecture seule du code d’erreurs existant).

---

## 10. Synthèse

Au commit **`6d1e7f16cb7a3bff21b9cf1f8247f58fb56b4f0e`**, SFIA Studio Next matérialise un **contrat technique versionné** (`technical_contracts`) rattaché à une **intervention** et à un **travail cognitif**, puis une **tentative** `CURSOR_EXECUTION` (`effect_attempts`) préparée sur empreinte et version courantes. L’**autorisation** est un mandat D6 (`CURSOR_EXECUTION_MANDATE`) lié à la tentative ; le **dispatch** Cursor est sérialisé par verrous, claims et relectures d’autorité, avec états **`AMBIGUOUS`** pour les effets non réconciliés. Les **restitutions** (SDK, handoff Git, productions) et la **qualification D8** sont des phases distinctes, en ligne avec le dossier d’architecture v2 et les specs D7/D8, avec un parcours nominal récent centré sur **DRAFT inspectable + confirmation Oui/Non** plutôt que sur READY obligatoire.

---

## 11. Méta-investigation

| Champ | Valeur |
| --- | --- |
| Type d’analyse | Statique, commit fixé |
| Tests exécutés | Aucun |
| Build / migration | Aucun |
| Fichiers modifiés hors livrable | Aucun (publication Atlas uniquement) |