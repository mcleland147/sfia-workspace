# Chaîne d’autorité et effets externes — recommandations de trajectoire

## 0. Cadre

| Élément | Valeur |
| --- | --- |
| **Base d’analyse** | Commit applicatif `343bd8b60facc84e5d35e05eb527b0008c3196a9` — lecture statique uniquement. |
| **Nature du document** | **Propositions** pour le Pilote et l’équipe ; **aucune** décision d’architecture. Chaque item exige arbitrage, priorisation produit et preuves complémentaires. |
| **Sources** | [01 — Cartographie](./01-cartographie-fonctionnelle-technique.md) · [02 — Scénarios et écarts](./02-scenarios-invariants-ecarts.md) · Atlas connexes (révision documentaire, publication Git, cycle contrat). |

### Légende de priorité (indicative)

| Priorité | Signification |
| --- | --- |
| **P0** | Réduit un risque d’effet non autorisé, d’ambiguïté non réconciliable ou de confusion autorité/preuve. |
| **P1** | Améliore la lisibilité opérationnelle ou la qualité de preuve sans changer le cœur d’autorité. |
| **P2** | Renforce la maintenabilité, la doc ou la couverture sur le moyen terme. |

---

## 1. Recommandations P0 — autorité et effets

### R-P0-1 — Cartographier explicitement les doubles chemins Git (agent Cursor vs effet Studio)

| Champ | Détail |
| --- | --- |
| **Constat** | **CODE** : `CURSOR_EXECUTION` peut porter `gitScope` / options agent ; `GIT_PUBLICATION` est un `kind` séparé avec mandat propre (**01** §4.3). |
| **Risque** | Divergence d’état (commit agent local vs publication Studio), double écriture, ou preuve D8 incompréhensible pour le Pilote. |
| **Proposition** | Rédiger une fiche d’architecture courte (hors duplication des trois dossiers Atlas existants) : pour chaque type d’écriture Git, mandat requis, propriétaire d’exécution, preuve attendue. |
| **Preuves nécessaires** | Scénarios **TEST-ÉCRIT** dédiés ou recette manuelle sur snapshot ; inspection des blocs `sfia-git-piece` en restitution. |
| **Dépendances** | D7, D9, gouvernance contrats Cursor. |
| **Lot cohérent** | Avec clarification mandat dans modèles de contrat Nora. |

### R-P0-2 — Scénarios de réconciliation `AMBIGUOUS` documentés côté Pilote

| Champ | Détail |
| --- | --- |
| **Constat** | **CODE** + **02** §3.4 : reprise dispatch conditionnelle ; stop non rollback. |
| **Risque** | Pilote croit l’effet annulé alors qu’un effet externe reste possible. |
| **Proposition** | UX / copy et critères d’acceptation R3 : états affichés, actions autorisées (reconcile, nouveau contrat), lien vers D8. |
| **Preuves** | Parcours RECETTE instrumenté ; extension **TEST-ÉCRIT** dispatch/supervision. |
| **Bénéfice** | Réduction des effets tardifs non gouvernés. |

### R-P0-3 — Aligner les repères Atlas « contrat d’exécution » sur le SHA de travail courant

| Champ | Détail |
| --- | --- |
| **Constat** | **ÉCART E3** : [cycle-vie-contrat-execution](../contrats-execution/cycle-vie-contrat-execution.md) ancré `6d1e7f16…`, présent dossier sur `343bd8b60…`. |
| **Risque** | Mauvaise lecture de `publication-steps` / restitution transverse. |
| **Proposition** | Note de bas de page ou addendum Atlas avec delta `git diff 6d1e7f16..343bd8b -- projects/sfia-studio-next/web/src/domains/execution/` (lecture seule). |
| **Effort** | Documentaire ; pas de changement code requis pour la proposition elle-même. |

---

## 2. Recommandations P1 — preuves et qualification

### R-P1-1 — Renforcer la couverture TEST-ÉCRIT du mode `STUDIO_GITHUB_PROVIDER=real`

| Champ | Détail |
| --- | --- |
| **Constat** | **CODE** `effect-authority.ts` : branche REAL fail-closed ; couverture **NON VÉRIFIÉE** en profondeur (**02** §3.8). |
| **Proposition** | Tests d’intégration isolés (fixtures token) ou scénarios manuels checklist RECETTE. |
| **Dépendances** | Environnement GitHub, secrets, politique CI. |
| **Bénéfice** | Confiance dans le point d’effet D9 le plus sensible. |

### R-P1-2 — Matrice de restitution PARTIAL/FAILED → actions Pilote

| Champ | Détail |
| --- | --- |
| **Constat** | Pipeline `restitutionPipelineStatus` (**CODE**) ; **ÉCART E4**. |
| **Proposition** | Table « si PARTIAL alors … » dans spec D8 ou guide RECETTE ; lier à `cursor-autonomous-restitution.ts`. |
| **Preuves** | **TEST-ÉCRIT** existants c4/c21 étendus aux échecs forcés. |

### R-P1-3 — Distinction systématique dans les briefs Nora : recommandation vs mandat

| Champ | Détail |
| --- | --- |
| **Constat** | **CONCEPTION** D3/D6 ; **CODE** garde-fous partiels en qualification (`cursor-qualify.ts` textes). |
| **Proposition** | Revue des prompts/outils qui pourraient être lus comme décision ; checklist revue compatibilité R2 (**README** conception). |
| **Risque** | Dérive d’autorité perçue. |

### R-P1-4 — Exploiter `governed-chain.test.ts` comme référence de non-régression documentée

| Champ | Détail |
| --- | --- |
| **Constat** | **TEST-ÉCRIT** unique enchaînant D4 + Cursor + Git publication. |
| **Proposition** | Documenter dans Atlas (une section) le rôle de ce test comme fil rouge CI sans le présenter comme preuve LIVE. |
| **Lot** | Formation équipe + critère avant merge touchant `execution/` ou `document/`. |

---

## 3. Recommandations P1 — documentaire et concurrence

### R-P1-5 — Reconcile API : parcours Pilote type après interruption

| Champ | Détail |
| --- | --- |
| **Constat** | **ATLAS** parcours révision + **CODE** `TURN_OWNERSHIP_LOST`. |
| **Proposition** | Parcours UX « je ne sais pas si la révision a été conservée » → API reconcile + lecture historique. |
| **Preuves** | Scénarios PF documentaires R2 ; tests idempotence. |
| **Bénéfice** | Réduction des doubles mutations manuelles. |

---

## 4. Recommandations P2 — gouvernance et dette de lisibilité

### R-P2-1 — Restrictions D6 : catalogue des `targetKind` avec exemples

| Champ | Détail |
| --- | --- |
| **Constat** | **CODE** multiples kinds (`CURSOR`, `GIT_EFFECT`, `PILOTAGE_EFFECT`, …) ; **ÉCART E1** sur sémantique libre. |
| **Proposition** | Table de référence gouvernance (décision ou doc D6) — hors moteur automatique de contradiction. |

### R-P2-2 — Déprécation visible `QualificationGateRecord`

| Champ | Détail |
| --- | --- |
| **Constat** | **ÉCART E5** — type historique dans `cursor-authority.ts`. |
| **Proposition** | Commentaire Atlas + éventuel renommage / isolation pour éviter réutilisation comme autorité LIVE. |

### R-P2-3 — Synchroniser mentions READY dans les supports hors addendum D7

| Champ | Détail |
| --- | --- |
| **Constat** | **ÉCART E2** résidu documentaire possible. |
| **Proposition** | Audit documentaire ciblé (governance, templates contrat) — lot purement rédactionnel. |

### R-P2-4 — Chaîne d’observation coût / fournisseur (`providerUsageObservations`)

| Champ | Détail |
| --- | --- |
| **Constat** | Présent dans `governed-chain.test.ts` ; lien avec autorité **NON VÉRIFIÉ** en profondeur. |
| **Proposition** | Clarifier si observation coût est preuve D8 ou telemetry produit — éviter qu’elle soit lue comme mandat. |

---

## 5. Lots de travail suggérés (ordre indicatif)

```mermaid
flowchart LR
  L1["Lot 1 — Clarification Git dual-path"]
  L2["Lot 2 — AMBIGUOUS + restitution PARTIAL"]
  L3["Lot 3 — REAL GitHub + doc Atlas delta SHA"]
  L4["Lot 4 — Gouvernance restrictions + dette READY"]

  L1 --> L2
  L2 --> L3
  L3 --> L4
```

| Lot | Items | Jalons de preuve |
| --- | --- | --- |
| **1** | R-P0-1, R-P0-3 | Diff Git documenté ; scénario nominal qualifié |
| **2** | R-P0-2, R-P1-2, R-P1-5 | Tests ou RECETTE sur états terminaux et reconcile |
| **3** | R-P1-1, R-P1-4 | CI ou checklist REAL ; governed-chain maintenu |
| **4** | R-P2-* | Revue doc sans changement code obligatoire |

---

## 6. Ce que ces recommandations ne demandent pas

- Modifier le snapshot `343bd8b60…` ni préjuger d’un merge vers `main`.
- Remplacer les dossiers Atlas [système documentaire](../systeme-documentaire/), [contrats d’exécution](../contrats-execution/), ou le [DAF v2](../dossier-architecture-fonctionnelle/v2.md).
- Inférer qu’une recommandation est **approuvée** par le Pilote : validation explicite requise.

---

## 7. Prochaines vérifications utiles (questions ouvertes)

| ID | Question | Méthode suggérée |
| --- | --- | --- |
| Q1 | Tous les chemins `GIT_MERGE` passent-ils par les mêmes invariants I3 ? | Lecture ciblée `effect-service.ts` + test dédié |
| Q2 | Le conductor « real » du commit `343bd8b60…` change-t-il les frontières Nora/D7 vs `6d1e7f16…` ? | Diff + test `prove realization avis` du message de commit |
| Q3 | Les effets Cursor avec `gitScope` non null déclenchent-ils toujours une triple restitution complète ? | **TEST-ÉCRIT** c4/c21 sur variante gitScope |

Retour à la cartographie : [01](./01-cartographie-fonctionnelle-technique.md).