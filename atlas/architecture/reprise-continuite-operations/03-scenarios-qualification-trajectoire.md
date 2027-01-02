# Scénarios de qualification et trajectoire priorisée

## 0. Objet et repères

| Élément | Valeur |
| --- | --- |
| **Mission** | Fournir une **matrice de scénarios à qualifier** (pas des tests exécutés dans cette mission) : préconditions, injection ou événement, résultat attendu, preuves observables, responsabilité. |
| **Commit applicatif** | `343bd8b60facc84e5d35e05eb527b0008c3196a9` |
| **Méthode** | Scénarios dérivés de **CODE** et **TEST-ÉCRIT** lus statiquement. **Aucune** exécution ici. |
| **Navigation** | [01 — Cartographie](./01-cartographie-situations-degradees.md) · [02 — Architecture](./02-architecture-reprise-reconciliation.md) |

### Légende matrice

| Colonne | Signification |
| --- | --- |
| **Exec** | `NON` = scénario décrit pour qualification future ; ne pas confondre avec un run effectué dans cette mission. |
| **Preuve** | Artefact attendu pour conclure (DB, API, Git, logs) — pas garanti disponible sans test. |
| **Resp.** | Domaine propriétaire du comportement attendu. |

---

## 1. Matrice — Cursor (D7)

| ID | Préconditions | Injection / événement | Résultat attendu (codé) | Preuves observables | Resp. | Exec |
| --- | --- | --- | --- | --- | --- | --- |
| S-C-01 | `PREPARED`, mandat absent | Pilote Oui authorize + dispatch | `AUTHORIZED` → `DISPATCHED` → terminal | `effect_attempts.status`, `resultJson` ACK/run | D7 | NON |
| S-C-02 | `AUTHORIZED` | Crash après claim, avant ACK | `sendRequestedAt` set ; pas second dispatch aveugle | `priorSendMayHaveOccurred` true ; statut `DISPATCHED`/`AMBIGUOUS` | D7 | NON |
| S-C-03 | S-C-02 | Reconcile | Projection enrichie ; terminal si observation OK | Route reconcile response | D7 | NON |
| S-C-04 | `DISPATCHED` | Client rappelle dispatch | `CONFLICT` message reconcile | HTTP 409 + code | D7 | NON |
| S-C-05 | `AMBIGUOUS`, `preEffectRefusal`, pas d’agent/run | Dispatch retry | Reprise eligible → `DISPATCHED` | Logs claim ; single winner | D7 | NON |
| S-C-06 | `AMBIGUOUS`, `agentId` présent | Dispatch retry | Refus — pas reclaim | Message « pas de redispatch » | D7 | NON |
| S-C-07 | `PREPARED` | Contrat fingerprint changé | `REQUIRES_REQUALIFICATION` | Statut + raison | D7 | NON |
| S-C-08 | Run SCRIPTED | Process restart mid-run | Reconcile `SCRIPTED_RUN_NOT_IN_MEMORY` ou reprise mémoire | limits[] | D7 | NON |
| S-C-09 | LIVE | Stop demandé avant dispatch | Dispatch refusé | `stopRequestedAt` | D7 | NON |
| S-C-10 | Terminal `COMPLETED` | Qualification D8 sans restitution | Verdict D8 distinct | `realization_qualifications` | D8 | NON |

**Couverture TEST-ÉCRIT indicative** : `ml5-cursor-dispatch.pg.test.ts`, `ml5-c12-ack-drop-fault.test.ts`, `ml5-cursor-claim-anti-duplicat.test.ts`, `ml5-attempt-supervision.pg.test.ts` — **non exécutés** ici.

---

## 2. Matrice — Git publication / merge (D7/D9)

| ID | Préconditions | Injection / événement | Résultat attendu | Preuves | Resp. | Exec |
| --- | --- | --- | --- | --- | --- | --- |
| S-G-01 | `PREPARED` publication | Dispatch nominal | Steps progressent ; terminal `COMPLETED` si preuve | `commitSha`, PR url dans projection | D7/D9 | NON |
| S-G-02 | After `PUBLISH_FILE` | Timeout GitHub | `AMBIGUOUS` ou retry reconcile | Remote file SHA vs plan | D9 | NON |
| S-G-03 | `DISPATCHED` | Second dispatch HTTP | `CONFLICT` | API | D7 | NON |
| S-G-04 | Remote PR illisible | Reconcile | Reste `AMBIGUOUS`, pas `COMPLETED` inventé | Statut + note reconcile | D9 | NON |
| S-G-05 | Plusieurs PR candidates | Reconcile | `AMBIGUOUS`, pas createPR | Note « plusieurs PR » | D9 | NON |
| S-G-06 | Même `correlationKey`, même fingerprint | prepare | Idempotent replay | Même `efx_*` | D7 | NON |
| S-G-07 | Même key, fingerprint différent, `PREPARED` | prepare | Supersession `PREPARED` au SHA applicatif | Nouvelle ligne ou key superseded | D7 | NON |
| S-G-08 | Merge `AUTHORIZED` | Timeout merge | `AMBIGUOUS` | `reconcileAttempt` merge branch | D9 | NON |
| S-G-09 | Plan REAL, pas `user_token_observed` | dispatch | Refus fail-closed | Erreur autorité | D6/D9 | NON |

**TEST-ÉCRIT** : `governed-chain.test.ts` (enchaînement), tests reconcile publication — liste non exhaustive, **NON VÉRIFIÉ**.

---

## 3. Matrice — Documentaire (D4)

| ID | Préconditions | Événement | Résultat attendu | Preuves | Resp. | Exec |
| --- | --- | --- | --- | --- | --- | --- |
| S-D-01 | Tête connue | `reviseDocument` même `correlationKey` | Idempotence — une révision | `document_revisions` | D4 | NON |
| S-D-02 | Tête changée entre candidat et apply | Conserver proposition | Refus stale | `BASE_STALE` ou équivalent | D4 | NON |
| S-D-03 | ACK perdu après apply | GET reconcile | AVAILABLE + idempotent replay flag | API reconcile | D4 | NON |
| S-D-04 | Ownership tour perdu mid-batch | Apply document | `TURN_OWNERSHIP_LOST` | Pas nouvelle révision | D3/D4 | NON |
| S-D-05 | Révision `UNKNOWN` | Reconcile read | Pas mutation depuis reconcile | Truth lookup only | D4 | NON |
| S-D-06 | Compare diff budget dépassé | GET compare | DEGRADED / raison budget | API compare | D4 | NON |

**ATLAS** : [parcours-revision](../systeme-documentaire/parcours-revision-concurrence-interruption.md). **TEST-ÉCRIT** : `journal-d4-revisions.pg.test.ts`, `ml2-three-blocker.pg.test.ts` — non exécutés.

---

## 4. Matrice — Préparation / création projet (D2)

| ID | Préconditions | Événement | Résultat attendu | Preuves | Resp. | Exec |
| --- | --- | --- | --- | --- | --- | --- |
| S-P-01 | Nouvelle intention create | Timeout après commit | Reconcile même `idempotencyKey` | `create_project_commands` | D2 | NON |
| S-P-02 | Key réutilisée autre preparation | create | Refus fingerprint/preparation | Erreur métier | D2 | NON |
| S-P-03 | UI ACK perdu | `reconcileCreateAfterAckLoss` | Navigation projet si créé | GET reconcile | D2/UI | NON |

**TEST-ÉCRIT** : tests create-project / ml2 — **NON VÉRIFIÉ** liste complète.

---

## 5. Matrice — Pilotage et tours (D3/D5)

| ID | Préconditions | Événement | Résultat attendu | Preuves | Resp. | Exec |
| --- | --- | --- | --- | --- | --- | --- |
| S-PL-01 | Commande durable pending | Retry même acte, nouvelle `clientCommandKey` | Reconcile, pas double mutation | `command-runner` | D5 | NON |
| S-PL-02 | Intent AMBIGUOUS | Send command | `REJECTED` / `AMBIGUOUS` | reasonCode | D5 | NON |
| S-PL-03 | Tour sibling mission | Correlation keys | Pas orphelin clé | thread-recovery | D5 | NON |
| S-PL-04 | Qualif initiale pending | POST reconcile | État durable aligné | API qualification | D5 | NON |

---

## 6. Matrice — Chaîne intégrée et effets multiples

| ID | Préconditions | Événement | Résultat attendu | Preuves | Resp. | Exec |
| --- | --- | --- | --- | --- | --- | --- |
| S-X-01 | Projet seed | D4 → Cursor scripté → Git publication | Trois familles idempotentes indépendantes | CI chain test assertions | Transverse | NON |
| S-X-02 | Cursor `COMPLETED` | Publication Git échoue mid-steps | D4/Cursor OK ; Git `AMBIGUOUS` | Deux `efx_*` ou kinds | D7 | NON |
| S-X-03 | Cursor écrit Git dans workspace | Studio `GIT_PUBLICATION` même chemin | **QUESTION** — état non tranché statiquement | Commits divergents ? | D7/D9 | NON |
| S-X-04 | Restitution PARTIAL | Qualification D8 | Verdict conditionné | pipeline status | D8 | NON |

**TEST-ÉCRIT** : `governed-chain.test.ts`, `ml5-c4-triple-restitution.pg.test.ts` — non exécutés.

---

## 7. Trajectoire priorisée (recommandations conditionnelles)

### 7.1 Phase T0 — Clarification sans changement code (documentaire / RECETTE)

| Lot | Contenu | Dépendances | Critère de passage |
| --- | --- | --- | --- |
| T0-a | Valider manuellement S-C-02→03, S-G-04, S-D-03 sur environnement RECETTE | Environnement piloté | Fiches preuve remplies |
| T0-b | Publier addendum delta `execution/` entre commits Atlas | Lecture `git diff` | Addendum revu Pilote |
| T0-c | Former Pilote : table statuts §8 du [01](./01-cartographie-situations-degradees.md) | — | Checklist signée |

### 7.2 Phase T1 — Qualification automatisée ciblée (futur)

| Lot | Scénarios | Risque adressé | Preuve de passage |
| --- | --- | --- | --- |
| T1-a | S-C-02, S-C-04, S-C-06 | Double effet Cursor | Tests PG verts en CI |
| T1-b | S-G-02, S-G-05 | Fausse complétion Git | Tests reconcile publication |
| T1-c | S-D-04 | Effet D4 sans ownership | `ml2-three-blocker` exécuté |

### 7.3 Phase T2 — Évolutions produit (si arbitrage)

| Lot | Réf. architecture | Bénéfice |
| --- | --- | --- |
| T2-a | E-P0-1 [02](./02-architecture-reprise-reconciliation.md) | Clarifie S-X-03 |
| T2-b | E-P0-2, E-P0-3 | Réduit erreur humaine post-`AMBIGUOUS` |
| T2-c | E-P1-1 | Preuves D8 homogènes |

**Aucune phase ci-dessus n’est approuvée** par ce document.

---

## 8. Dépendances entre lots

```mermaid
flowchart TD
  T0a["T0 RECETTE manuelle"] --> T1a["T1 tests Cursor ack/claim"]
  T0a --> T1b["T1 tests Git reconcile"]
  T0b["T0 delta doc Atlas"] --> T2a["T2 fiche double Git"]
  T1a --> T2b["T2 UX AMBIGUOUS"]
  T1b --> T2c["T2 preuves D8"]
  G1["G1 écart UX existant"] --> T2b
```

---

## 9. Inconnues nécessitant qualification ultérieure

| ID | Question | Scénario关联 |
| --- | --- | --- |
| Q-1 | Comportement SDK LIVE après kill -9 serveur | S-C-02 LIVE variant |
| Q-2 | Collisions Git agent vs Studio même path | S-X-03 |
| Q-3 | Exhaustivité reconcile tous statuts `provider_usage_observations` | Hors effets métier |
| Q-4 | Stop Cursor avec effet partiel côté fournisseur | S-C-09 extension |

---

## 10. Synthèse — familles de mandat ↔ sections

| Famille mandat | Sections couvertes |
| --- | --- |
| Interruption avant/pendant/après effet | Matrices §1–§4, [01](./01-cartographie-situations-degradees.md) §2 |
| Perte réponse post-effet possible | S-C-02, S-G-02, S-P-01, S-D-03 |
| Échec partiel / chaîne | S-G-02, S-X-02, S-X-04 |
| Divergence interne/externe | S-G-04, S-D-05, S-C-08 |
| Retry / dédup / double effet | S-C-04–06, S-G-03, S-PL-01 |
| Idempotence (portée) | S-G-06–07, S-D-01, [02](./02-architecture-reprise-reconciliation.md) §8 |
| Réconciliation / preuves | Toutes matrices, [02](./02-architecture-reprise-reconciliation.md) §9 |
| Auto vs humain | S-C-07, S-C-05, [01](./01-cartographie-situations-degradees.md) §6 |
| Conservation identité | [02](./02-architecture-reprise-reconciliation.md) §6 |

---

## 11. Sources consultées

| Repository | Commit | Objet |
| --- | --- | --- |
| `mcleland147/sfia-workspace` | `343bd8b60facc84e5d35e05eb527b0008c3196a9` | Tests et domaines cités |
| `mcleland147/sfia-workspace` | `928d4eedac33b9bfcb309b48834de6e43af7479a` | Atlas [01](../chaine-autorite-effets/01-cartographie-fonctionnelle-technique.md), [02](../chaine-autorite-effets/02-scenarios-invariants-ecarts.md) |

**Rappel** : la colonne **Exec = NON** sur tous les scénarios reflète l’absence d’exécution dans la mission `efx_d4c8dbdb-7f64-467d-bd6c-a72d09355fce`.