# Situations dégradées — cartographie des opérations et effets externes

## 0. Objet et repères

| Élément | Valeur |
| --- | --- |
| **Mission Atlas** | Cartographier les situations où une opération ou une chaîne d’effets est interrompue, échoue partiellement, perd le contact avec un système externe, ou produit un résultat non confirmable — en continuité avec la [chaîne d’autorité et effets externes](../chaine-autorite-effets/01-cartographie-fonctionnelle-technique.md). |
| **Commit applicatif (code)** | `343bd8b60facc84e5d35e05eb527b0008c3196a9` — `mcleland147/sfia-workspace`, périmètre `projects/sfia-studio-next/web/`. |
| **Branche de publication du présent dossier** | `docs/atlas-documentation` (repère distinct du commit applicatif). |
| **Méthode** | Lecture statique au SHA applicatif (`git show` / sources workspace). **Aucun** test, build, migration ni observation runtime. |
| **Documents complémentaires** | [02 — Architecture reprise et réconciliation](./02-architecture-reprise-reconciliation.md) · [03 — Scénarios de qualification](./03-scenarios-qualification-trajectoire.md) |

### 0.1 Légende de preuve (commune au dossier)

| Tag | Signification |
| --- | --- |
| **CODE** | Mécanisme lu au commit `343bd8b60…`. |
| **TEST-ÉCRIT** | Scénario présent dans un fichier de test au même commit ; **non exécuté** ici. |
| **CONCEPTION** | Spec D1–D9 ou décision de gouvernance ; ne prouve pas l’implémentation. |
| **ATLAS** | Synthèse antérieure (autre repère Git) ; référence, pas preuve du snapshot. |
| **DÉDUCTION** | Enchaînement logique à qualifier. |
| **QUESTION** | Non tranché par lecture statique. |

### 0.2 Familles transverses couvertes

Les neuf familles du mandat sont regroupées dans les tableaux §2–§6 : interruption autour de l’effet, incertitude post-envoi, échec partiel, divergence état interne/externe, retry et double effet, idempotence, réconciliation, conditions de reprise humaine vs automatique, conservation de l’identité opérationnelle.

---

## 1. Modèle mental : trois couches d’état

**CONCEPTION** (D7/D8, v2 Atlas) : Studio distingue l’**engagement** (contrat, plan, mandat D6), l’**effet observable** (mutation Git, run Cursor, révision D4), et la **preuve qualifiable** (restitution, commit, qualification D8).

**CODE** : la couche engagement vit surtout dans `effect_attempts`, `technical_contracts`, `human_decisions`, `conversation_turn_commands` ; l’effet partiel ou incertain se projette dans `resultJson` (`CursorLiveProjection`, progression publication Git) ; la preuve métier peut être tardive ou externe (GitHub, SDK).

| Couche | Exemple d’objet | Risque dégradé typique |
| --- | --- | --- |
| Engagement | `efx_*` en `DISPATCHED`, mandat lié | Engagement pris sans terminal connu |
| Observation | `ackReceivedAt`, `agentId`, `commitSha` partiel | Interne ≠ distant |
| Qualification | `realization_qualifications`, bilan D8 | Disponible ≠ conforme ≠ accepté |

---

## 2. Famille A — Interruption avant, pendant ou après effet externe

### 2.1 Avant effet externe (pré-dispatch)

| ID | Situation | Déclencheur / cause | État observable | Impact | Acteur responsable | Risque |
| --- | --- | --- | --- | --- | --- | --- |
| A1 | Refus Pilote (Non) | `authorize` avec `confirmed: false` | `PREPARED` → `CANCELLED` + décision refus | Aucun effet externe | D6 / Pilote | Faible — **CODE** `refuseCursorExecution` / effets Git analogiques |
| A2 | Requalification avant envoi | Contrat non courant, empreinte plan ≠ tentative, gaps restitution | `REQUIRES_REQUALIFICATION` | Dispatch bloqué | D7 | Confusion si UI laisse croire à un envoi imminent — **ATLAS** [02 chaine-autorité §3.2](../chaine-autorite-effets/02-scenarios-invariants-ecarts.md) |
| A3 | Restriction D6 active | `governance_restrictions` | Refus au point d’effet | Pas d’appel fournisseur | D6 | **CODE** `evaluateCurrentAuthority` |
| A4 | STOP demandé avant dispatch | `stopRequestedAt` sur projection live | Refus dispatch LIVE | Pas d’envoi SDK | D7 / Pilote | **CONCEPTION** : STOP ≠ rollback effet déjà parti |
| A5 | Perte propriété tour (D3/D4) | Réconciliation tour / fencing | `TURN_OWNERSHIP_LOST` sur mutations liées au tour | Pas d’effet D4 durable | D3/D4 | **CODE** + **ATLAS** [parcours révision](../systeme-documentaire/parcours-revision-concurrence-interruption.md) § interruption |

### 2.2 Pendant effet externe

| ID | Situation | Déclencheur | État observable | Impact | Responsable | Risque |
| --- | --- | --- | --- | --- | --- | --- |
| B1 | Run Cursor en cours | Dispatch réussi | `DISPATCHED`, `terminalStatus` non terminal | Effet externe possible | Fournisseur Cursor | Arrêt brutal process Studio ≠ arrêt run — **DÉDUCTION** |
| B2 | Publication Git multi-étapes | `CREATE_BRANCH` → `PUBLISH_FILE` → `OPEN_PR` | Progression partielle dans `resultJson` | Branche ou fichier créés sans PR | D7/D9 + GitHub | Échec partiel **CODE** `effect-service.ts` |
| B3 | Révision D4 `SAVING` | Transaction en cours | Révision non `AVAILABLE` | Lecteurs voient tête précédente | D4 | **CODE** `document/service.ts` |
| B4 | Claim / lease actif | `claim` dans `resultJson` | Autre dispatch concurrent refusé | Évite double envoi immédiat | D7 | **CODE** `cursor-claim.ts`, `claimAttempt` Git |

### 2.3 Après effet (terminal ou supposé terminal)

| ID | Situation | État | Impact | Risque |
| --- | --- | --- | --- | --- |
| C1 | Terminal `COMPLETED` / `FAILED` sans qualification D8 | Statut tentative terminal | Pilote peut conclure trop tôt | **CONCEPTION** D8 : disponibilité ≠ acceptation |
| C2 | Pipeline restitution `PARTIAL` / `FAILED` | `restitutionPipelineStatus` | Triple restitution incomplète | Qualification D8 bloquée ou réservée — **CODE** restitution autonome |
| C3 | Document `AVAILABLE` mais effet Git non publié | Deux chaînes indépendantes | État métier partiel | **ATLAS** chaine-autorité § doubles chemins Git |

---

## 3. Famille B — Perte de réponse après effet possible

| ID | Situation | Mécanisme codé | État typique | Risque double effet |
| --- | --- | --- | --- | --- |
| D1 | Crash après claim, avant ACK SDK | `sendRequestedAt` stampé avec claim — **CODE** `priorSendMayHaveOccurred` | `DISPATCHED` ou bascule `AMBIGUOUS` | Redispatch aveugle refusé — **TEST-ÉCRIT** `ml5-c12-ack-drop-fault.test.ts` |
| D2 | Timeout HTTP client après commit serveur | Reconcile par clé (`idempotencyKey`, `correlationKey`, `clientTurnKey`) | Réponse perdue, état durable présent | Retry même clé → rejeu — **CODE** création projet, tours, documents |
| D3 | ACK réseau perdu après mutation GitHub | Reconcile lit état distant | `AMBIGUOUS` si preuve distante illisible | `reconcileAttempt` — **CODE** `effect-service.ts` |
| D4 | Run LIVE sans observation terminal | Supervision + reconcile | `unknown` / limites `NO_SECOND_SEND` | **QUESTION** : comportement fournisseur réel non prouvé ici |

**Limite méthode** : **aucune** lecture statique ne démontre que GitHub ou Cursor n’ont pas appliqué un effet lorsque Studio n’a pas reçu de réponse.

---

## 4. Famille C — Échec partiel et états divergents

| ID | Domaine | Divergence | Comportement **CODE** | Preuve nécessaire pour trancher |
| --- | --- | --- | --- | --- |
| E1 | Publication Git | Étapes locales vs remote | Séquence nominale stricte au snapshot (`publication-steps.ts` au SHA) ; partial → reconcile | Lecture ref/SHA, PR, fichier — `reconcileAttempt` |
| E2 | Cursor SCRIPTED | Run hors mémoire process | `SCRIPTED_RUN_NOT_IN_MEMORY`, pas de second envoi | Magasin local SDK + `observeScriptedRun` |
| E3 | Document | Tête stale | `BASE_STALE` | Comparer `observedHeadRevisionId` vs tête AVAILABLE |
| E4 | Piloteage | Commande `REJECTED` / `AMBIGUOUS` | `reasonCode: AMBIGUOUS` multiples chemins | `reconcileCommandByClientKey` — **CODE** `pilotage/service.ts` |
| E5 | Connaissance (sujets) | Batch partiel + ownership | `ownershipLost: true` | Arrêt cascade, pas de « complete silent » — **CODE** `knowledge/service.ts` |
| E6 | Double Git (agent vs Studio) | Commit workspace Cursor vs `GIT_PUBLICATION` | Chaînes mandat distinctes | **QUESTION** — **ATLAS** [R-P0-1](../chaine-autorite-effets/03-recommandations-trajectoire.md) |

---

## 5. Famille D — Retry, idempotence, conservation de l’identité

### 5.1 Mécanismes d’idempotence observés (**CODE** au snapshot)

| Périmètre | Clé stable | Comportement attendu (codé) |
| --- | --- | --- |
| Création projet D2 | `(pilotId, idempotencyKey)` + advisory lock | Reconcile GET ; pas de double projet — `create-project.ts` |
| Tour conversation D3 | `clientTurnKey` → `conversation_turn_commands` | Lookup read-only ; full-turn idempotent — schéma + `service.ts` |
| Document D4 | `correlationKey` sur révision | Même clé → même révision ; reconcile lecture seule — **ATLAS** parcours révision |
| Effet D7 prepare | `correlationKey` sur `effect_attempts` | Même fingerprint → idempotent prepare ; mismatch → `CONFLICT` ou supersession `PREPARED` au snapshot pour Git publication |
| Observations usage | `idempotency_key` unique provider | Déduplication coûts — table `provider_usage_observations` |
| Pilotage | `clientCommandKey` + empreinte acte | Reconcile avant re-mutation — `command-runner.ts` |

**Aucune garantie « exactly-once »** sur les effets externes : l’idempotence Studio réduit la probabilité de double engagement ; la preuve distante reste nécessaire après incertitude.

### 5.2 Conservation de l’identité à travers reprises

| Artefact | Conservé lors d’une reprise ? | Notes |
| --- | --- | --- |
| `efx_*` / `correlationKey` | Oui — même tentative | Reprise dispatch depuis `AMBIGUOUS` sous conditions |
| Mandat D6 | Lié à `attemptId` / empreinte | Nouveau contrat correctif → **nouveau** mandat — **CODE** continuité |
| `clientTurnKey` | Oui pour retry réseau | **CODE** UI préparation conserve clés |
| Décisions `SUPERSEDED` | Historisées | Pilotage / gouvernance — **CODE** |
| Événements projection | Append / merge verrouillé | `mergeLockedProjection` — pas de réécriture aveugle d’historique |

---

## 6. Famille E — Reprise automatique, blocage, décision humaine

| Cas | Reprise auto possible ? | Condition **CODE** | Décision humaine requise |
| --- | --- | --- | --- |
| Prepare idempotent replay | Oui | Même fingerprint | Non |
| Dispatch depuis `AUTHORIZED` | Oui (1er envoi) | Mandat + contrat courants | Déjà donnée (Oui) |
| Dispatch depuis `AMBIGUOUS` | Conditionnel | `preEffectRefusal` sans effet observé ; pas `priorSendMayHaveOccurred` | Souvent oui (reconcile d’abord) |
| Déjà `DISPATCHED` | Non (redispatch aveugle) | `CONFLICT` — reconcile | Pilote / opérateur via reconcile |
| `REQUIRES_REQUALIFICATION` | Non auto vers effet | Nouveau prepare / mandat | Oui — requalification |
| Contrat correctif | Non — nouvelle version | `correctsContractId` | Oui |
| Publication Git `AMBIGUOUS` | Reconcile puis reclaim | `AUTHORIZED` \| `AMBIGUOUS` → claim | Si preuve distante ambiguë : STOP métier |
| Document reconcile | Lecture seule | API GET reconcile | Action métier = nouvel acte qualifié si `UNKNOWN` |

---

## 7. Acteurs et frontières (situations dégradées)

| Acteur | Rôle en dégradé | Ne doit pas |
| --- | --- | --- |
| **Pilote** | Stop, refus, nouvelle décision, lancement reconcile | Supposer que STOP annule un effet externe possible |
| **Studio D7** | Statuts `AMBIGUOUS`, reconcile, claim, idempotence prepare | Compléter depuis reconcile sans preuve remote (fail-closed Git — **CODE**) |
| **Nora D3** | Propositions, pas de dispatch | Recommandation ≠ mandat |
| **Fournisseur Cursor / GitHub** | Source de vérité distante partielle | Hors contrôle Studio au snapshot |
| **Client UI** | Conserve clés, appelle reconcile | Ne pas inventer nouveau idempotency key après ACK perdu — **CODE** page préparation |

---

## 8. Carte synthétique des statuts `effect_attempts` en dégradé

| Statut | Lecture Pilote (prudente) | Action Studio typique |
| --- | --- | --- |
| `PREPARED` | Engagement inspectable, pas d’effet | Authorize / refus / release |
| `AUTHORIZED` | Mandat posé, effet pas parti | Dispatch |
| `DISPATCHED` | Effet possible en vol | Reconcile / supervision ; pas de second dispatch HTTP simple |
| `AMBIGUOUS` | **Inconnu** si effet réel | Reconcile ; reprise dispatch seulement si eligible |
| `REQUIRES_REQUALIFICATION` | Ancien engagement non exécutable tel quel | Nouvel acte + mandat |
| `COMPLETED` / `FAILED` | Terminal côté Studio | Qualification D8 distincte |

Référence détaillée : **ATLAS** [cycle-vie-contrat-execution](../contrats-execution/cycle-vie-contrat-execution.md) (repère commit `6d1e7f16…` pour historique ; statuts alignés conceptuellement sur `343bd8b60…`).

---

## 9. Risques transverses et limites de cette cartographie

| Risque | Tag |
| --- | --- |
| Lecture statique ≠ comportement LIVE Cursor/GitHub | **Limite méthode** |
| Tests non exécutés — matrice scénarios dans [03](./03-scenarios-qualification-trajectoire.md) | **TEST-ÉCRIT** |
| Delta possible entre branche documentaire et SHA applicatif sur fichiers `execution/` | **DÉDUCTION** — analyse ancrée `343bd8b60…` via `git show` |
| Deux propriétaires Git (agent vs Studio) | **QUESTION** / **CONCEPTION** |

---

## 10. Sources consultées (tracabilité)

| Rôle | Repository | Commit | Chemin / objet |
| --- | --- | --- | --- |
| Code applicatif | `mcleland147/sfia-workspace` | `343bd8b60facc84e5d35e05eb527b0008c3196a9` | `projects/sfia-studio-next/web/` |
| Atlas chaîne autorité | idem | `928d4eedac33b9bfcb309b48834de6e43af7479a` | `atlas/architecture/chaine-autorite-effets/` |
| Parcours révision | idem | `928d4eed…` | `atlas/architecture/systeme-documentaire/parcours-revision-concurrence-interruption.md` |
| Cycle contrat exécution | idem | `928d4eed…` | `atlas/architecture/contrats-execution/cycle-vie-contrat-execution.md` |
| DAF v2 | idem | `928d4eed…` | `atlas/architecture/dossier-architecture-fonctionnelle/v2.md` (orientation) |

Symboles code cités en priorité au SHA applicatif : `cursor-attempt-service.ts`, `cursor-claim.ts`, `effect-service.ts`, `create-project.ts`, `document/service.ts`, `pilotage/service.ts`, `knowledge/service.ts`.