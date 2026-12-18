# Chaîne d’autorité et effets externes — cartographie fonctionnelle et technique

## 0. Objet et repères

| Élément | Valeur |
| --- | --- |
| **Mission Atlas** | Cartographier comment l’intention, l’autorité D6, la préparation D7/D9 et les effets externes (Cursor, Git Studio, mutations D4) se succèdent au snapshot applicatif imposé. |
| **Commit applicatif (code)** | `343bd8b60facc84e5d35e05eb527b0008c3196a9` — `mcleland147/sfia-workspace`, message : *test(next): prove realization avis through the real conductor*. |
| **Périmètre code** | `projects/sfia-studio-next/web/` (domaines `execution/`, `decisions/`, `pilotage/`, `conversation/`, `document/`, `knowledge/`, `integrations/`, `proofs/`). |
| **Branche de publication du présent dossier** | `docs/atlas-documentation` (pointe distincte du commit applicatif). |
| **Atlas connexe (ne pas confondre avec preuve du snapshot)** | [Dossier d’architecture fonctionnelle v2](../dossier-architecture-fonctionnelle/v2.md), [système documentaire](../systeme-documentaire/v1.md), [parcours révision](../systeme-documentaire/parcours-revision-concurrence-interruption.md), [cycle publication Git](../systeme-documentaire/cycle-publication-git.md), [cycle de vie contrat d’exécution](../contrats-execution/cycle-vie-contrat-execution.md). |
| **Méthode** | Lecture statique (`git show` au SHA applicatif). **Aucun** test, build, migration ni observation runtime. |
| **Documents complémentaires** | [02 — Scénarios, invariants et écarts](./02-scenarios-invariants-ecarts.md) · [03 — Recommandations de trajectoire](./03-recommandations-trajectoire.md) |

### 0.1 Qualification des constats

| Tag | Signification |
| --- | --- |
| **CONCEPTION** | Spécification D1–D9 ou décision de gouvernance ; ne prouve pas l’implémentation au snapshot. |
| **CODE** | Mécanisme lu dans le dépôt au commit `343bd8b60…`. |
| **TEST-ÉCRIT** | Fichier de test présent au même commit ; **non exécuté** dans cette mission. |
| **ATLAS** | Synthèse antérieure sur autre repère Git ; utile pour relier, pas preuve du snapshot. |
| **DÉDUCTION** | Enchaînement logique à qualifier ; à vérifier par test ou observation. |
| **QUESTION** | Point non tranché par la lecture statique. |

---

## 1. Principe directeur : proposition ≠ autorité ≠ effet ≠ preuve

**CONCEPTION** (D6, D7, D8, v2 Atlas) : Studio sépare explicitement la proposition cognitive (Nora), la décision ou le mandat humain (D6), l’engagement technique (préparation D7/D9), l’effet externe ou la mutation persistée, et la qualification des résultats (D8).

**CODE** : trois familles d’effets partagent la table `effect_attempts` avec des `kind` distincts (`CURSOR_EXECUTION`, `GIT_PUBLICATION`, `GIT_MERGE`) — `projects/sfia-studio-next/web/src/domains/execution/types.ts` au commit `343bd8b60…`. Les contrôles au point d’effet réutilisent un même socle D6 (`human_decisions`, `governance_restrictions`, `evaluateCurrentAuthority`) plutôt qu’un second moteur d’autorité — voir `effect-authority.ts` et `cursor-authority.ts`.

**ATLAS** : le dossier [cycle-vie-contrat-execution](../contrats-execution/cycle-vie-contrat-execution.md) détaille le cycle Cursor sur un **autre** commit applicatif (`6d1e7f16…`) ; le présent dossier **réancre** les mécanismes communs sur `343bd8b60…` sans reproduire ce dossier.

---

## 2. Acteurs et frontières de responsabilité

| Rôle | Responsabilité dans la chaîne | Ce qu’il ne fait pas (frontière) |
| --- | --- | --- |
| **Pilote** | Décision explicite (création projet, mandat Oui/Non, acceptation D8), inspection du contrat et des plans d’effet. | Ne déclenche pas seul un effet sans passage par les contrôles serveur (**CONCEPTION** D6/D7). |
| **Nora (D3)** | Qualification, proposition, préparation de contrat (`nora-contract-prepare`), outils documentaires et réalisation ; fixation de contenu inspectable. | Ne crée pas `HumanDecision` ni n’autorise Cursor/Git (**CODE** : mandats via API dédiées / `insertHumanDecision` côté services propriétaires). |
| **Studio — D4 document** | Persistance révisions, comparaison, idempotence par `correlationKey`, verrouillage concurrence (**ATLAS** + **CODE** `document/service.ts`). | La proposition scellée sur le tour n’est pas une révision durable tant que `sealAndApplyDocumentCommand` n’a pas réussi. |
| **Studio — D5 pilotage** | Commandes typées (cycles, trajectoire), effets pilotage avec autorité D6 (**CODE** `pilotage/service.ts`, `conversation-authority.ts`). | Une étape prévisionnelle n’autorise pas un effet externe (**CONCEPTION** D5). |
| **Studio — D6** | `HumanDecision` (`CURSOR_EXECUTION_MANDATE`, `GIT_PUBLICATION_MANDATE`, refus, décisions conversationnelles), restrictions actives, `evaluateCurrentAuthority` au point d’effet. | Recommandation Nora ≠ décision (**CONCEPTION** ; **CODE** garde-fous dans qualification D8/Nora). |
| **Studio — D7** | Contrat technique versionné (`technical_contracts`), tentative (`effect_attempts`), prepare/authorize/dispatch/stop/reconcile, triple restitution. | `COMPLETED` ≠ conforme ≠ accepté Pilote (**CONCEPTION** D8 ; **CODE** statuts terminaux distincts de `realization_qualifications`). |
| **Studio — D9** | Rattachement dépôt, résolution permissions, mandat Git dans le plan d’effet, `assertCurrentGitAuthority`. | Lecture Git (consultation) n’emporte pas écriture (**CONCEPTION** D9 ; **CODE** chemins séparés dans `integrations/`). |
| **Fournisseur Cursor** | Exécution SDK après dispatch ; rapport SDK brut conservé. | Hors périmètre de vérification runtime ici. |
| **GitHub (via intégration)** | Mutations demandées par effets `GIT_*` ou par l’agent Cursor dans son workspace ; preuves commit/ref. | Studio ne fusionne pas automatiquement l’autorité Git Cursor et Git Studio sans contrôles distincts (**CODE** : `gitScope` contrat vs `GIT_PUBLICATION`). |

---

## 3. Objets persistés et références stables

### 3.1 Autorité et gouvernance (D6)

| Objet | Table / symbole | Rôle dans la chaîne |
| --- | --- | --- |
| Décision humaine | `human_decisions` — kinds mandat/refus Cursor et Git | Source d’autorité au dispatch ; liée à `attemptId` via `sourceRef` / `objectRef` (**CODE** `cursor-authority.ts`, `effect-authority.ts`). |
| Restriction | `governance_restrictions` — `ACTIVE` | Peut bloquer `PILOTAGE_EFFECT`, cibles `CURSOR`, `GIT_EFFECT`, `EXTERNAL_EFFECT`, etc. |
| Conditions d’effet | `effect_conditions` JSON (empreinte mandat) | Comparées au fingerprint du plan/contrat ; absence → fail-closed (**CODE**). |

### 3.2 Réalisation Cursor (D7)

| Objet | Identifiants | Lien autorité / effet |
| --- | --- | --- |
| Contrat technique | `tctr_*`, `rctr_*`, `version`, `fingerprint` | `qualificationInspectionRef` (hash stable sans `readinessJson`) — `mandate-applicability.ts`. |
| Tentative | `efx_*`, `correlationKey`, `fingerprint` | Plan figé au prepare ; mandat D6 doit matcher empreinte à authorize/dispatch. |
| Projection live | `resultJson` / `CursorLiveProjection` | Stop, refus pré-effet, pipeline restitution — `cursor-attempt-service.ts`. |
| Qualification | `realization_qualifications` | Couche D8 post-effet ; distincte de `HumanDecision`. |

### 3.3 Effets Git pilotés par Studio (D7/D9)

| Objet | Contrôle clé |
| --- | --- |
| Plan publication / merge | `effect-service.ts` — prepare fige acteur, dépôt, permissions attendues. |
| Point d’effet | `assertCurrentGitAuthority` — mandat D6, installation GitHub, permissions (`permission-level.ts`), mode REAL exige `user_token_observed` (**CODE**). |

### 3.4 Documentaire (D4) et tour (D3)

| Objet | Rôle |
| --- | --- |
| `PendingDocumentCandidate` | Proposition inspectable sur le tour ; pas encore révision AVAILABLE. |
| `DocumentCommandBinding` | `correlationKey`, empreintes contenu ; admission O-04 (**ATLAS** parcours révision). |
| Révision | `document_revisions` ; concurrence `BASE_STALE`, lock `FOR UPDATE` (**CODE** cité dans ATLAS parcours). |

---

## 4. Flux d’information et points de contrôle

```mermaid
flowchart TB
  subgraph intent ["Intention et inspection"]
    Pilote["Pilote"]
    Nora["Nora D3"]
    Inspect["Contrat / plan / candidat documentaire"]
  end
  subgraph prep ["Préparation figée"]
    PrepC["prepareCursorExecution"]
    PrepG["preparePublication"]
    PrepDoc["admitDocumentCommand + seal…"]
  end
  subgraph auth ["Autorité D6"]
    HD["HumanDecision APPLICABLE"]
    Rest["governance_restrictions"]
    Eval["evaluateCurrentAuthority"]
  end
  subgraph effect ["Effet"]
    DispC["dispatchCursorExecution"]
    DispG["dispatchPublication"]
    D4w["reviseDocument / savePreparationDocument"]
  end
  subgraph proof ["Preuve D8"]
    SDK["Rapport SDK"]
    HO["Review Handoff Git"]
    Prod["Productions métier Git"]
    Qual["realization_qualifications / bilan"]
  end

  Pilote --> Nora --> Inspect
  Inspect --> PrepC
  Inspect --> PrepG
  Inspect --> PrepDoc
  PrepC --> HD
  PrepG --> HD
  HD --> Rest --> Eval
  Eval --> DispC
  Eval --> DispG
  PrepDoc --> D4w
  DispC --> SDK
  DispC --> HO
  DispC --> Prod
  SDK --> Qual
  HO --> Qual
  Prod --> Qual
```

### 4.1 Consultation (sans mutation autorisée)

- **Git lecture** : services `integrations/resource-service.ts` (`readGitCommit`, etc.) sous droits d’intégration — **CODE** au snapshot ; ne crée pas de mandat d’écriture (**CONCEPTION** D9).
- **Comparaison documentaire / reconcile** : lectures API et `lookupDocumentCorrelationTruth` — traçabilité sans effet D4 (**ATLAS** parcours révision).
- **Charge cognitive / journal** : D4 expose le contexte ; `filterApplicableHumanDecisions` alimente la projection sans substituer D6 (**CODE** `preparation/project-context.ts`).

### 4.2 Mutation Git « native » Studio (`GIT_PUBLICATION` / `GIT_MERGE`)

1. Prepare fige fingerprint et acteur attendu.
2. Authorize crée `GIT_PUBLICATION_MANDATE` (ou merge) lié à la tentative.
3. Dispatch appelle `assertCurrentGitAuthority` puis étapes `publication-steps.ts`.

**CODE** : requalification si installation, acteur ou empreinte mandat divergent (`REQUIRES_REQUALIFICATION`).

### 4.3 Exécution Cursor (`CURSOR_EXECUTION`)

1. Nora / outillage produit contrat `DRAFT` (souvent sans `READY` obligatoire — aligné addendum D7 **CONCEPTION** ; **CODE** `contractStatusAdmitsExecution`).
2. `prepareCursorExecution` → `PREPARED` + plan + fingerprint contrat.
3. Authorize Oui → `CURSOR_EXECUTION_MANDATE` + souvent dispatch enchaîné (C24 **TEST-ÉCRIT** / **CODE** routes).
4. `assertCurrentCursorAuthority` + `assessTechnicalContractMandateApplicable` au engagement.
5. Restitution autonome / qualification — `cursor-autonomous-restitution.ts`, `proofs/`.

**Distinction Cursor Git vs Studio Git** : le contrat peut porter `gitScope` et options (`cursor-git-option-a.ts`) pour l’agent ; les effets `GIT_PUBLICATION` Studio restent un autre `kind` avec leur propre mandat (**CODE** ; **CONCEPTION** D9).

### 4.4 Mutation documentaire D4 (depuis conversation)

Parcours résumé **ATLAS** + **CODE** : qualification → candidat → admission → scellement → `reviseDocument` avec contrôle de tête et idempotence. **TURN_OWNERSHIP_LOST** annule l’effet durable côté service document (`document/service.ts` lignes signalées au snapshot).

### 4.5 Décision conversationnelle (hors effet externe immédiat)

**CODE** : `conversation-authority.ts` — `reconstituteConversationalAuthority`, `applyConversationalAuthority` ; clés d’idempotence par tour/intention. Produit `HumanDecision` seulement lorsque le flux l’exige ; distinct des mandats d’effet D7.

---

## 5. Autorité au point d’effet — mécanismes codés

| Mécanisme | Fichier (commit `343bd8b60…`) | Fonction |
| --- | --- | --- |
| Applicabilité contrat | `mandate-applicability.ts` | Version courante, empreinte cohérente, statut exécutable. |
| Mandat Cursor | `cursor-authority.ts` | `assertCurrentCursorAuthority` — kind, liaisons tentative, fingerprint, restrictions Cursor. |
| Mandat Git Studio | `effect-authority.ts` | `assertCurrentGitAuthority` — dépôt, permissions, acteur figé, mode REAL. |
| Autorité pilotage | `decisions/authority.ts` | Cycles, méthodes, effets pilotage — restrictions ciblées ou `*`. |
| Admission exécution contrat | `contract-execution-admission.ts` | `DRAFT` / `READY` / `NEEDS_REVISION` admis selon règles snapshot. |

**Fail-closed récurrent** : mandat absent, `effect_conditions` vide, permissions illisibles, décision non `APPLICABLE` → refus (**CODE**).

---

## 6. Effet, interruption, reprise et idempotence

| Situation | Comportement codé (aperçu) | Preuve attendue |
| --- | --- | --- |
| Refus Pilote (Non) | `CANCELLED` + décision refus — `refuseCursorExecution` | **CODE** |
| Stop demandé | `stopRequestedAt` ; pas rollback automatique fournisseur | **CODE** `cursor-attempt-service.ts` |
| Ambiguïté ACK / effet possible | Statut `AMBIGUOUS` ; reprise dispatch contrôlée si refus pré-effet qualifié | **CODE** ; détails en [02](./02-scenarios-invariants-ecarts.md) |
| Obsolescence prepare | `REQUIRES_REQUALIFICATION` — nouveau contrat / nouvelle décision | **CODE** |
| Rejeu prepare | `correlationKey` / continuité contrat — `realization-continuity.ts` | **CODE** + **TEST-ÉCRIT** |
| Document : rejeu commande | `correlationKey` + reconcile lecture seule | **ATLAS** + **CODE** |

---

## 7. Preuves et restitutions (lien D7 → D8)

**CONCEPTION** (décision 12/12 **ATLAS** v2) : trois restitutions obligatoires pour Cursor — rapport SDK, Review Handoff Git (`sfia-review-handoff/latest-chatgpt-review.md` côté dépôt workspace), productions métier conditionnelles.

**CODE** :

- Agrégat `TripleRestitution`, statuts pipeline — `triple-restitution.ts`, `restitution-obligations.ts`.
- Analyse et qualification — `proofs/cursor-qualify.ts`, `realization-bilan.ts` ; garde-fous « pas une HumanDecision » dans les textes de consigne Nora.

**Distinction** : publication du Review Handoff (script `scripts/sfia/publish-review-handoff.sh`, branche `sfia/review-handoff`) est un **effet Git gouverné distinct** des livrables projet sur branche métier — **CODE** script + **CONCEPTION** D7/D9.

---

## 8. Confrontation synthétique conception ↔ snapshot

| Thème | Conception (R2 / Atlas) | Snapshot `343bd8b60…` |
| --- | --- | --- |
| Séparation proposition / mandat | D3/D6 | **CODE** : mandats créés via services D7, pas par l’adaptateur Nora seul. |
| READY obligatoire | D7 addendum : plus obligatoire UI | **CODE** : `DRAFT` admis à l’exécution. |
| Triple restitution | D8 / décision 12/12 | **CODE** : pipeline présent ; **QUESTION** : couverture exhaustive de tous les chemins d’échec partielle. |
| Git facultatif par projet | D9 | **CODE** : contrôles fail-closed si écriture sans authz/permissions. |
| Contradictions sémantiques D6 | Partielles (v2 Atlas) | **CODE** : pas de détecteur général dans `evaluateCurrentAuthority` — restrictions typées uniquement. |

---

## 9. Limites de cette cartographie

1. **Snapshot unique** : `343bd8b60…` peut différer de la branche `docs/atlas-documentation` et du runtime RECETTE/LIVE.
2. **Investigation non exhaustive** : tous les chemins d’erreur, migrations et adapters ne sont pas ligne à ligne.
3. **Tests non exécutés** : la présence de **TEST-ÉCRIT** n’infère pas un vert CI actuel.
4. **Dossiers Atlas antérieurs** : utiles comme fil conducteur ; leurs commits applicatifs propres ne suffisent pas à qualifier `343bd8b60…`.

Pour les scénarios détaillés, écarts et matrice de tests, voir [02 — Scénarios, invariants et écarts](./02-scenarios-invariants-ecarts.md). Pour les propositions de trajectoire, voir [03](./03-recommandations-trajectoire.md).