# Architecture de reprise, réconciliation et conservation des responsabilités

## 0. Objet et repères

| Élément | Valeur |
| --- | --- |
| **Mission** | Proposer une architecture fonctionnelle et technique pour la reprise après incident, la réconciliation état interne/externe, l’idempotence bornée et la conservation des responsabilités — en séparant **mécanismes existants**, **écarts** et **évolutions recommandées**. |
| **Commit applicatif** | `343bd8b60facc84e5d35e05eb527b0008c3196a9` — `projects/sfia-studio-next/web/`. |
| **Navigation** | [01 — Cartographie](./01-cartographie-situations-degradees.md) · [03 — Scénarios qualification](./03-scenarios-qualification-trajectoire.md) |
| **Nature** | Analyse et conception ; **pas** une décision d’architecture approuvée. |

### Légende

| Tag | Usage |
| --- | --- |
| **EXISTANT** | Déjà dans le code au snapshot (équivalent **CODE** du dossier 01). |
| **ÉCART** | Manque ou ambiguïté documentée / UX / couverture. |
| **ÉVOLUTION** | Recommandation conditionnelle — voir aussi [03](./03-scenarios-qualification-trajectoire.md). |

---

## 1. Principes d’architecture (alignement conception + code)

| Principe | **CONCEPTION** | **EXISTANT** au snapshot |
| --- | --- | --- |
| P1 — Pas de redispatch aveugle après effet possible | D7 interruption → `AMBIGUOUS` | `priorSendMayHaveOccurred`, refus si déjà `DISPATCHED` |
| P2 — Reconcile avant conclusion | D8 preuve | Routes `POST/GET reconcile`, `reconcileAttempt`, `reconcileCursorExecution` |
| P3 — Idempotence d’engagement, pas d’exactly-once externe | Specs D2/D4/D7 | Clés corrélation / idempotency + locks |
| P4 — Mandat et empreinte au point d’effet | D6 | `assertCurrentCursorAuthority`, `assertCurrentGitAuthority` |
| P5 — Fail-closed si preuve distante illisible | D9 | `AMBIGUOUS` plutôt que `COMPLETED` inventé — `effect-service.ts` reconcile |
| P6 — Identité opération stable | D7 continuité | `efx_*`, `correlationKey`, `clientTurnKey`, `continuityOperationId` |

---

## 2. Vue d’ensemble — pipeline reprise

```mermaid
flowchart LR
  subgraph detect ["Détection dégradé"]
    T["Timeout / erreur / CONFLICT"]
    S["STOP / ownership lost"]
    P["Partial steps / UNKNOWN revision"]
  end
  subgraph classify ["Classification"]
    A["Terminal connu ?"]
    B["Effet externe possible ?"]
    C["Mandat encore applicable ?"]
  end
  subgraph recover ["Reprise"]
    R["Reconcile lecture"]
    I["Idempotent replay"]
    D["Dispatch eligible"]
    H["Nouvelle décision humaine"]
  end
  T --> A
  S --> B
  P --> B
  A -->|non| R
  B -->|oui| R
  B -->|non eligible| D
  R --> I
  R --> H
  C -->|non| H
```

**DÉDUCTION** : le graphe résume des branches réelles dispersées dans plusieurs domaines ; il n’existe pas un unique « moteur de reprise » central au snapshot.

---

## 3. Mécanismes existants par domaine

### 3.1 Réalisation Cursor (D7)

| Capacité | Implémentation **EXISTANT** | Fichiers / symboles |
| --- | --- | --- |
| Prepare idempotent | Même `correlationKey` + fingerprint → replay prepare | `prepareCursorExecution` |
| Claim atomique dispatch | `AUTHORIZED` \| `AMBIGUOUS` → `DISPATCHED` + `claim` + option `sendRequestedAt` | `cursor-claim.ts` — `claimCursorAttempt` |
| Anti-duplication envoi | `priorSendMayHaveOccurred` bloque reclaim `AMBIGUOUS` | `cursor-claim.ts` |
| Reprise dispatch | `resumeEligible` : `AMBIGUOUS` + `preEffectRefusal` sans observation effet | `cursor-attempt-service.ts` — `dispatchCursorExecution` |
| Reconcile | Observation SCRIPTED/LIVE, merge projection, passage terminal | `reconcileCursorExecution` |
| Stop | `stopRequestedAt` — pas rollback | `requestStopCursorExecution` |
| Supervision | Resume supervisors, lecture fournisseur détachée | `cursor-live-supervisor.ts` |

**Limite** : mode LIVE réel — comportement fournisseur **non prouvé** par cette analyse.

### 3.2 Effets Git Studio (`GIT_PUBLICATION`, `GIT_MERGE`)

| Capacité | **EXISTANT** | Notes snapshot `343bd8b60…` |
| --- | --- | --- |
| Claim avant mutation | `claimAttempt` — même pattern que Cursor | `effect-service.ts` |
| Multi-étapes | `CREATE_BRANCH`, `PUBLISH_FILE`, `OPEN_PR` séquence validée | `publication-steps.ts` au SHA |
| Prepare idempotent + supersession `PREPARED` | Transaction : fingerprint identique → replay ; mismatch sur `PREPARED` → libération corrélation | **EXISTANT** au SHA (diffère de certaines pointes branche doc sans statut `SUPERSEDED` dans types) |
| Reconcile | Lecture GitHub, CAS statut, `AMBIGUOUS` si PR multiples / remote illisible | `reconcileAttempt` |
| Erreurs réseau | `TIMEOUT`, `DEPENDENCY_UNAVAILABLE` → `AMBIGUOUS` | Handler dispatch |

### 3.3 Documentaire (D4)

| Capacité | **EXISTANT** | **ATLAS** complément |
| --- | --- | --- |
| Idempotence révision | `correlationKey` unique par document | [parcours révision](../systeme-documentaire/parcours-revision-concurrence-interruption.md) |
| Concurrence | `FOR UPDATE` + `BASE_STALE` | § concurrence |
| Reconcile sans mutation | `lookupDocumentCorrelationTruth`, `reconcileDocumentCommandFromBinding` | API GET reconcile |
| Statuts révision | `SAVING`, `AVAILABLE`, `FAILED`, `UNKNOWN` | Pas de « reprise automatique » d’écriture depuis reconcile |

### 3.4 Préparation / projet (D2) et tours (D3)

| Capacité | **EXISTANT** |
| --- | --- |
| Create project idempotent | `create_project_commands`, locks, `reconcileCreateProject` |
| Tour durable | `conversation_turn_commands` + `clientTurnKey` |
| Ownership fence | Invalidation reconcile ; `TURN_OWNERSHIP_LOST` sur effets liés |

### 3.5 Pilotage (D5) et conversation métier

| Capacité | **EXISTANT** |
| --- | --- |
| Commandes durables | `reconcileCommand`, `reconcileCommandByClientKey` |
| Intent ambigu | `reasonCode: AMBIGUOUS` — pas de mutation aveugle |
| Qualification initiale | `reconcileInitialQualification` (POST explicite) |

### 3.6 Git natif côté agent Cursor

| Capacité | **EXISTANT** / **CONCEPTION** |
| --- | --- |
| Mandat dans contrat `gitScope` | **CONCEPTION** + outils Nora / transmission |
| Exécution dans workspace local | **EXISTANT** adaptateur SDK |
| Publication Review Handoff scriptée | Script `scripts/sfia/publish-review-handoff.sh` — branche `sfia/review-handoff` — **distinct** des effets `GIT_PUBLICATION` Studio (**ATLAS** chaine-autorité) |

---

## 4. Écarts constatés (snapshot + docs)

| ID | Sujet | Constats | Tag |
| --- | --- | --- | --- |
| G1 | UX `AMBIGUOUS` | Code riche ; lisibilité Pilote **non auditée** | **ÉCART** — aligné [chaine-autorité 02 §3.4](../chaine-autorite-effets/02-scenarios-invariants-ecarts.md) |
| G2 | Doubles chemins Git | Agent Cursor vs `GIT_PUBLICATION` | **ÉCART** / **QUESTION** |
| G3 | Repères Atlas D7 | `cycle-vie-contrat-execution.md` sur `6d1e7f16…` vs analyse `343bd8b60…` | **ÉCART** documentaire |
| G4 | Tests LIVE | Majorité SCRIPTED/PG | **ÉCART** vs RECETTE LIVE |
| G5 | Moteur reprise unifié | Patterns répétés (claim, reconcile, idempotency) sans lib commune métier | **ÉCART** maintenabilité — **DÉDUCTION** |
| G6 | Exactly-once | Non promis ; risque residual si clé client régénérée | **ÉCART** côté client si mauvaise pratique |

---

## 5. Évolutions recommandées (conditionnelles, non décidées)

Les items ci-dessous **complètent** [chaine-autorité 03](../chaine-autorite-effets/03-recommandations-trajectoire.md) en centrant reprise/continuité. Priorisation détaillée : [03](./03-scenarios-qualification-trajectoire.md).

### 5.1 P0 — Réduction risque double effet et ambiguïté non résolue

| ID | Évolution | Bénéfice | Preuve attendue |
| --- | --- | --- | --- |
| E-P0-1 | Fiche « propriétaire d’écriture Git » par type d’effet | Clarifie reprise/reconcile | Scénarios qualification S-GIT-* dans 03 |
| E-P0-2 | Critères UX affichés : `DISPATCHED` vs `AMBIGUOUS` vs `COMPLETED` | Évite décision sur fausse certitude | RECETTE + tests UI |
| E-P0-3 | Checklist reconcile obligatoire avant reclaim `AMBIGUOUS` côté UI | Alignement code | Tests dispatch/reconcile |

### 5.2 P1 — Qualité preuve et réconciliation

| ID | Évolution | Dépendance |
| --- | --- | --- |
| E-P1-1 | Matrice « preuve minimale » par statut terminal Git | D8, `assertPublicationEffectProof` |
| E-P1-2 | Extension tests partial publication steps | `effect-service.ts` reconcile branches |
| E-P1-3 | Documenter delta `6d1e7f16..343bd8b` sur `execution/` | Publication Atlas addendum |

### 5.3 P2 — Factorisation technique (optionnelle)

| ID | Évolution | Risque si fait trop tôt |
| --- | --- | --- |
| E-P2-1 | Extraire module commun « effect lifecycle » (claim + reconcile hooks) | Régression autorité |
| E-P2-2 | Harmoniser vocabulaire limites projection (`limits[]`) entre Cursor et Git | Cosmétique |

---

## 6. Modèle de données — conservation à travers reprises

| Objet | Rôle reprise | Mutabilité en reprise |
| --- | --- | --- |
| `effect_attempts.id` (`efx_*`) | Identité tentative | Immuable |
| `correlationKey` | Idempotence prepare | Immuable sauf supersession `PREPARED` (Git au SHA) |
| `fingerprint` / `effectConditions` | Lien mandat–plan | Immutable pour exécution ; mismatch → requalify |
| `human_decisions` | Mandat | Nouvelle décision si nouveau contrat / refus |
| `resultJson` | Journal projection | Merge verrouillé — observations append |
| `technical_contracts.version` | Nouvelle version matérielle | Nouveau prepare |
| `realization_continuity_operations` | Rejeu même fingerprint | `REPLAYED` |
| `document_revisions.correlationKey` | Idempotence D4 | Immuable par révision logique |

---

## 7. Interfaces de réconciliation (API / services)

| Interface | Type | Mutante ? | Domaine |
| --- | --- | --- | --- |
| `POST .../realization/attempts/[id]/reconcile` | HTTP | Oui (projection/statut) | Cursor |
| `GET/POST reconcile` publication | HTTP | Oui | Git effect |
| `GET .../reconcile?idempotencyKey` | HTTP | Non (create project) | D2 |
| `GET .../reconcile?documentCommandId` | HTTP | Non | D4 |
| `POST .../pilotage/.../reconcile` | HTTP | Non | D5 |
| `reconcileInitialQualification` | Service | Selon op | D5 |
| `lookupDocumentCorrelationTruth` | Service | Non | D4 |

**Règle transverse EXISTANTE** : les endpoints « reconcile » documentaires et création projet sont **lecture de vérité durable** ; Cursor/Git reconcile peuvent **mettre à jour** la tentative quand observation permet une classification fail-closed.

---

## 8. Idempotence — portée réelle (sans promesse exactly-once)

| Frontière | Ce que Studio garantit (codé) | Ce que Studio ne garantit pas |
| --- | --- | --- |
| Prepare même clé + même payload | Une tentative logique | — |
| Retry HTTP après timeout | Reconcile + même clé → pas de doublon **si** clé conservée | Effet externe déjà appliqué avant ACK |
| Dispatch | Un seul claim gagnant par fenêtre | Run continue si process meurt |
| Git multi-step | Progression enregistrée ; reconcile complète | Pas de rollback automatique GitHub |
| D4 même `correlationKey` | Une révision | Contenu différent → autre clé / conflit |

---

## 9. Réconciliation — algorithme fonctionnel (synthèse)

Pour une tentative `effect_attempts` en `DISPATCHED` ou `AMBIGUOUS` (Git ou Cursor) :

1. **Charger** plan figé et mode fournisseur (`effectProviderMode`).
2. **Refuser** `COMPLETED` si preuve remote manquante ou illisible (**EXISTANT** Git).
3. **Observer** fournisseur (API Git, SDK store, scripted memory).
4. **Fusionner** projection sous verrou (`mergeLockedProjection` / équivalent).
5. **CAS** transition statut (`toStatus`) si preuves suffisantes.
6. **Sinon** conserver ou poser `AMBIGUOUS` avec `limits` explicites.
7. **Exposer** au Pilote : statut + limites + action suivante (requalify, nouveau mandat, stop).

**DÉDUCTION** : étape 7 partiellement dispersée entre API et UI — **ÉCART** G1.

---

## 10. Relations avec autres dossiers Atlas

| Dossier | Complémentarité |
| --- | --- |
| [chaine-autorite-effets](../chaine-autorite-effets/) | Autorité au point d’effet — **ne pas dupliquer** ; ce dossier approfondit dégradés/reprises |
| [cycle-vie-contrat-execution](../contrats-execution/cycle-vie-contrat-execution.md) | Transitions nominales Cursor |
| [cycle-publication-git](../systeme-documentaire/cycle-publication-git.md) | Parcours Git documentaire |
| [parcours-revision](../systeme-documentaire/parcours-revision-concurrence-interruption.md) | D4 concurrence / interruption |

---

## 11. Sources consultées

| Rôle | Repository | Commit | Objet |
| --- | --- | --- | --- |
| Code | `mcleland147/sfia-workspace` | `343bd8b60facc84e5d35e05eb527b0008c3196a9` | `web/src/domains/execution/`, `document/`, `preparation/`, `pilotage/`, `conversation/` |
| Atlas | idem | `928d4eedac33b9bfcb309b48834de6e43af7479a` | Dossiers cités §10 |