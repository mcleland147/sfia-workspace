# Guide — socle opérationnel minimal avant une première intervention Atlas

## 0. Objet et limites

Ce guide aide une **nouvelle équipe technique** à **préparer** une première intervention **bornée et accompagnée** dans l’écosystème SFIA Studio Next / Atlas. Il **synthétise** des livrables Atlas déjà produits ; il ne remplace pas les sources, ne choisit **pas** le changement concret à réaliser, et ne **garantit** aucun comportement runtime.

| Élément | Valeur |
| --- | --- |
| **Repère documentaire** | Dépôt `mcleland147/sfia-workspace`, branche `docs/atlas-documentation`, commit **`159d201a9d6fc83a34d60090b5004a1ea9675214`** (sources listées en §1). |
| **Repères code cités dans Atlas** | Souvent **`343bd8b60facc84e5d35e05eb527b0008c3196a9`** (chaîne autorité, reprise) ou **`6d1e7f16cb7a3bff21b9cf1f8247f58fb56b4f0e`** (cycle contrat D7) — **distincts** du commit documentaire ci-dessus. Toujours noter le SHA consulté avant de conclure sur le code. |
| **Méthode de ce guide** | Synthèse documentaire ; **aucun** test, build ou essai exécuté pour le rédiger. |

### Légende utilisée

| Qualification | Signification pour l’équipe |
| --- | --- |
| **Constat documenté** | Affirmation tirée d’un dossier Atlas ou d’une spec au repère indiqué ; pas une preuve LIVE. |
| **Limite / inconnue** | Point non démontré par exécution ou observation en recette/production. |
| **Recommandation opérationnelle** | Conduite prudente dérivée des constats ; **pas** une autorisation ni une décision Pilote. |

---

## 1. Sources de référence (à ouvrir avant d’intervenir)

Chemins relatifs à la racine du dépôt, au commit **`159d201a9…`** :

| Thème | Chemin | Rôle pour la préparation |
| --- | --- | --- |
| Vue fonctionnelle D1–D9 | [`atlas/architecture/dossier-architecture-fonctionnelle/v2.md`](../architecture/dossier-architecture-fonctionnelle/v2.md) | Responsabilités, frontières proposition / décision / effet / preuve. |
| Chaîne d’autorité (carte) | [`atlas/architecture/chaine-autorite-effets/01-cartographie-fonctionnelle-technique.md`](../architecture/chaine-autorite-effets/01-cartographie-fonctionnelle-technique.md) | Enchaînement D3→D6→D7/D9→D8 ; doubles chemins Git. |
| Invariants et écarts | [`atlas/architecture/chaine-autorite-effets/02-scenarios-invariants-ecarts.md`](../architecture/chaine-autorite-effets/02-scenarios-invariants-ecarts.md) | Ce que le code **dit** qu’il fait (lecture statique) ; tests **écrits** ≠ exécutés. |
| Pistes d’évolution (non décision) | [`atlas/architecture/chaine-autorite-effets/03-recommandations-trajectoire.md`](../architecture/chaine-autorite-effets/03-recommandations-trajectoire.md) | Propositions P0–P2 pour arbitrage ultérieur. |
| Cycle contrat Cursor (D7) | [`atlas/architecture/contrats-execution/cycle-vie-contrat-execution.md`](../architecture/contrats-execution/cycle-vie-contrat-execution.md) | Statuts contrat/tentative, triple restitution, repère code **`6d1e7f16…`**. |
| Révision documentaire D4 | [`atlas/architecture/systeme-documentaire/parcours-revision-concurrence-interruption.md`](../architecture/systeme-documentaire/parcours-revision-concurrence-interruption.md) | Proposition vs révision persistée ; concurrence ; interruption tour. |
| Publication Git documentaire | [`atlas/architecture/systeme-documentaire/cycle-publication-git.md`](../architecture/systeme-documentaire/cycle-publication-git.md) | `GIT_PUBLICATION` : prepare → mandat → dispatch → refs D8. |
| Situations dégradées | [`atlas/architecture/reprise-continuite-operations/01-cartographie-situations-degradees.md`](../architecture/reprise-continuite-operations/01-cartographie-situations-degradees.md) | Familles d’interruption, `AMBIGUOUS`, échecs partiels. |
| Reprise / reconcile | [`atlas/architecture/reprise-continuite-operations/02-architecture-reprise-reconciliation.md`](../architecture/reprise-continuite-operations/02-architecture-reprise-reconciliation.md) | Principes P1–P6 ; reconcile avant conclusion. |
| Qualification future | [`atlas/architecture/reprise-continuite-operations/03-scenarios-qualification-trajectoire.md`](../architecture/reprise-continuite-operations/03-scenarios-qualification-trajectoire.md) | Matrices S-* avec **Exec=NON** (plans, pas runs). |

**Constat documenté** : Atlas sépare le patrimoine détaillé (specs, code, tests) de ces synthèses ; réutiliser les liens plutôt que recopier le dépôt.

---

## 2. Ce qu’il faut avoir en tête : responsabilités et frontières

### 2.1 Proposition, décision, mandat, effet, constat

**Constat documenté** (dossier fonctionnel v2, chaîne autorité §1) :

- **Nora (D3)** qualifie, propose, prépare des artefacts inspectables ; elle **ne crée pas** l’autorité du Pilote.
- **D6** porte les décisions humaines et mandats (`CURSOR_EXECUTION_MANDATE`, `GIT_PUBLICATION_MANDATE`, refus). Une **recommandation** ou une **préparation** n’est **pas** un mandat.
- **D7 / D9** figent un plan (contrat technique, plan publication) puis, **après** mandat, engagent dispatch vers Cursor ou Git.
- **D8** qualifie déclarations, observations et preuves ; **`COMPLETED`** sur une tentative **≠** conforme **≠** accepté par le Pilote.

### 2.2 Trois familles d’effets externes (engagement commun)

**Constat documenté** (chaîne autorité, cycle contrat) : la table `effect_attempts` porte notamment :

| `kind` (indicatif) | Propriétaire d’exécution typique | Point sensible |
| --- | --- | --- |
| `CURSOR_EXECUTION` | Fournisseur Cursor (+ agent dans workspace) | Peut inclure `gitScope` / écritures Git **côté agent** |
| `GIT_PUBLICATION` / `GIT_MERGE` | Intégration Studio (D9) | Mandat et permissions distincts de Cursor |
| Document D4 | `reviseDocument` / `savePreparationDocument` | Proposition sur tour **≠** révision `AVAILABLE` |

**Limite / inconnue** : la cohérence entre commit **agent Cursor** et publication **Studio** n’est pas tranchée sans qualification dédiée (cf. recommandation R-P0-1 dans le dossier chaîne autorité).

### 2.3 Triple restitution (tentative Cursor gouvernée)

**Constat documenté** (cycle contrat §3.4, v2 §5.4) : pour une réalisation Cursor, distinguer systématiquement :

1. **Rapport SDK** — texte original de l’exécuteur ;
2. **Review Handoff** — publication Git sur branche `sfia/review-handoff` (effet gouverné **distinct** des livrables métier) ;
3. **Productions Git métier** — commits sur branche métier du mandat (ex. livrables projet).

Ne pas confondre le handoff avec un livrable métier ni avec une acceptation Pilote.

---

## 3. Séquence de préparation réutilisable (avant toute intervention)

Utiliser cette checklist **dans l’ordre** ; cocher ce qui est **vérifié** pour *cette* intervention, avec repère Git et niveau de preuve.

### Étape A — Cadrage avec le Pilote (hors choix technique du guide)

| # | Question | Si la réponse manque ou dérive |
| --- | --- | --- |
| A1 | Objectif en une phrase et **périmètre explicite** (fichiers, domaines, effets autorisés) ? | **Arrêt** — ne pas élargir seul |
| A2 | **Exclusions** contractuelles (pas de PR, pas de runtime, pas de branche, etc.) ? | **Arrêt** si l’intervention les contredit |
| A3 | Qui décide Oui/Non sur mandats et acceptation D8 ? | Escalade Pilote |

*Ce guide ne fixe pas le contenu du changement ; l’équipe le définit avec le Pilote sur un périmètre étroit.*

### Étape B — Repères code et documentation

| # | Action | Preuve à noter |
| --- | --- | --- |
| B1 | SHA **cible** du code à modifier ou à lire (`git rev-parse` sur la branche convenue) | Constater documenté |
| B2 | Ouvrir les specs D* concernées sous `projects/sfia-studio-next/conception-fonctionnelle/` | Liens dans v2 §9 |
| B3 | Identifier domaine(s) D1–D9 touchés (table v2 §2) | Constater documenté |
| B4 | Si le sujet touche autorité/effets : relire invariants **I1–I8** (chaîne autorité §1) | Constater documenté |

### Étape C — Effets envisagés et accès

| # | Vérification | Condition d’arrêt / escalade |
| --- | --- | --- |
| C1 | Liste des **effets** : mutation D4 ? `CURSOR_EXECUTION` ? `GIT_PUBLICATION` ? commit agent seul ? | **Arrêt** si effet non couvert par mandat prévu |
| C2 | Dépôt Git, branche, chemins ; collision avec fichier existant | **Arrêt** si remplacement non explicitement autorisé |
| C3 | Permissions Git (lecture vs écriture) — **lecture n’autorise pas** l’écriture (D9) | Escalade si token / installation incertains |
| C4 | Environnement autorisé (DEV, RECETTE, mode REAL vs scripté) | **Arrêt** si REAL et politique non validée |

### Étape D — Validations et preuves *réellement* recueillies

| Type | Ce que c’est | Ce que ce **n’est pas** |
| --- | --- | --- |
| Analyse statique | Lecture code/spec au SHA noté | Comportement déployé |
| **TEST-ÉCRIT** | Scénario présent dans le dépôt | Test **exécuté** et vert |
| **TEST-EXÉCUTÉ** | Run local/CI avec sortie conservée | Preuve automatique en production |
| Observation RECETTE/LIVE | Capture d’écran, id tentatives, SHA commit | Déclaration de l’agent seule |
| Blocs `sfia-git-piece` | Référence commit 40 car. + path publiés | Fichier seulement local |

**Recommandation opérationnelle** : pour la première intervention, privilégier un périmètre où les preuves attendues sont **observables sans ambiguïté** (ex. un seul nouveau fichier, commit vérifiable) et documenter les **limites** laissées ouvertes.

### Étape E — Parcours nominal si contrat Cursor (rappel)

**Constat documenté** (cycle contrat, chaîne autorité §2.2) :

1. Contrat `DRAFT` (empreinte `fingerprint`) — `READY` **non** obligatoire au parcours récent ;
2. `prepare` → tentative `PREPARED` ;
3. Pilote **Oui** → mandat D6 → `AUTHORIZED` ;
4. `dispatch` → `DISPATCHED` → terminal (`COMPLETED`, `FAILED`, `AMBIGUOUS`, …) ;
5. Collecte triple restitution → qualification D8.

Toute divergence fingerprint / version → `REQUIRES_REQUALIFICATION` (**pas** de contournement).

### Étape F — Conditions d’arrêt, STOP et escalade

**Arrêter et restituer un constat** (sans effet supplémentaire) lorsque :

| Signal | Interprétation prudente (constats Atlas) |
| --- | --- |
| STOP demandé par le Pilote ou clause contrat | Pas d’effet tardif après perte de propriété du tour |
| Chemin cible **existe** et le mandat interdit l’écrasement | Ne pas remplacer silencieusement |
| Source déterminante **inaccessible** ou **contradictoire** au SHA promis | Synthèse honnête impossible |
| `REQUIRES_REQUALIFICATION` / mandat obsolète | Nouveau cycle prepare + décision Pilote |
| `AMBIGUOUS` sur tentative | **Effet externe possible** — reconcile avant conclusion ; **pas** de redispatch aveugle |
| `TURN_OWNERSHIP_LOST` (document / tour) | Pas d’effet D4 durable ; vérifier historique ou reconcile |
| `BASE_STALE` (document) | Pas d’écrasement ; rebase métier ou nouvelle révision |
| Pipeline restitution `PARTIAL` / `FAILED` | Ne pas présenter D8 comme complet |
| Divergence interne / GitHub illisible | Rester en incertitude qualifiée ; escalade Pilote |

**Recommandation opérationnelle** : en cas de doute sur un effet **déjà possible** (réseau, SDK, GitHub), traiter comme **Famille B** (reprise §3) — **reconcile d’abord**, décision humaine ensuite.

### Étape G — Clôture de préparation

| # | Livrable de préparation | Statut attendu |
| --- | --- | --- |
| G1 | Fiche courte : objectif, périmètre, SHA, effets, exclusions | Validée Pilote |
| G2 | Liste des preuves **prévues** vs **effectivement** recueillies | À jour après intervention |
| G3 | Points ouverts / inconnues explicites | Documentés |
| G4 | Références Atlas + specs citées avec SHA | Traçables |

---

## 4. Rappels par type d’intervention (sans prescrire le choix)

| Si l’intervention implique… | Lire en priorité | Piège fréquent |
| --- | --- | --- |
| Édition document interne Studio | Parcours révision D4 | Confondre proposition et révision `AVAILABLE` |
| Publication Git via Studio | Cycle publication Git | Absence de ligne `document_publication_refs` **n’établit pas** l’absence du fichier sur Git |
| Réalisation Cursor / SDK | Cycle contrat + chaîne autorité | Confondre rapport SDK, handoff et livrable métier |
| Reprise après erreur | Reprise 01–02 + matrices 03 | Croire que `COMPLETED` = mission acceptée |
| Seulement lecture du dépôt | D9, v2 D1 | Lecture Git **≠** mandat d’écriture |

---

## 5. Limites qui restent à éprouver (non résolues par ce guide)

Les éléments suivants sont **documentés** mais **non démontrés** par l’exécution de ce guide :

- Comportement **LIVE** Cursor, fournisseur réel, timeouts réseau (**Limite** — reprise §3, matrices Exec=NON).
- Couverture complète `STUDIO_GITHUB_PROVIDER=real` (**Limite** — chaîne autorité R-P1-1).
- Détection générale des contradictions entre formulations libres D6 (**Limite** — v2 §3.3, §6).
- Alignement parfait entre tous les dossiers Atlas et la tête code courante (**Limite** — deltas SHA signalés dans cycle contrat et R-P0-3).
- Parcours UX Pilote pour tous les états `AMBIGUOUS` (**Écart** — chaîne autorité R-P0-2).

**Recommandation opérationnelle** : traiter la première intervention comme **qualification terrain** : noter ce qui a été observé vs ce qui restait prévu dans les matrices S-* (reprise 03).

---

## 6. Provenance de ce guide

| Champ | Valeur |
| --- | --- |
| Rôle | Complément opérationnel annoncé dans le dossier fonctionnel v2 §8 |
| Synthèse depuis | Commit documentaire `159d201a9d6fc83a34d60090b5004a1ea9675214` — sources §1 |
| Vérifications nouvelles pour ce fichier | État branche `docs/atlas-documentation` = ce commit ; chemin `atlas/operations/guide-socle-operationnel-minimal.md` absent avant création ; pas d’exécution de tests |
| Nature | Recommandations et constats documentés uniquement — **aucune** décision produit ni autorisation d’intervention |