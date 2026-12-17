# Review Pack Full — Cycle 9 — Diagnostic liberté opérationnelle Nora (publication Git)

- Date/heure : 2026-12-17 10:50 CET
- Cycle 9 / QA validation / INC / Profil Standard
- Mandat Morris : **investigation lecture seule — aucune correction**

## Confirmation non-modification

- Aucun fichier `projects/sfia-studio-next/web` modifié dans ce cycle.
- Aucune mutation RECETTE/DEV, DB, GitHub, livraison.
- Git branche projet : `fix/next-git-native-capabilities` HEAD doc `cdba501f0` ; candidat servi RECETTE inchangé `45e492382`.

## Git Truth (vérifié local)

| Élément | Valeur |
|---------|--------|
| Candidat RECETTE/DEV servi | 45e4923822eba375cb1fd8eaa99f27a8dbff0c09 |
| BUILD_ID | HhIOg3Pm5yywLGvisBL5M |
| Arbre web | 59767ccf9ec5aa7c99cbd98e7a76c17c68e1dac1 |
| Handoff précédent | d96fcc2d53f0c75498d8a8af63f4148ffac3accd |
| RECETTE /login | 200 (DEV down au moment du check — hors scope) |

---

## 1. Résumé exécutif

Le dernier parcours Atlas du **17/12 ~10:24 CET** (post-livraison `45e492382`) a échoué **sans mutation GitHub** (0 `observed_git_facts`). Nora a appelé **`git_native.publish_document_revision`** au lieu du parcours mission **`d7.prepare_publication`**. L’outil a transmis `branch=docs/atlas-documentation` mais **`head=null`**, ce qui a produit un plan D7 **PREPARED** visant **`sfia/pub-2b2f71baa4cc7b92`** (dérivation déterministe de la `correlationKey`) avec **`CREATE_BRANCH` + `PUBLISH_FILE`**, et **aucun mandat D6** sur la tentative. Nora a correctement refusé d’exécuter ce plan comme non conforme.

**Cause racine confirmée (parcours réel)** : défaut de transmission / résolution des paramètres de branche sur le **chemin `git_native`**, combiné au **choix d’outil** (bridge D7 prepare-only sans admission mandat conversationnelle). Ce n’est pas une restriction GitHub.

---

## 2. Chronologie — tentative `efx_98d610b4` (distincte de `efx_83572005`)

| Heure (UTC) | Fait |
|-------------|------|
| 09:24:15 | Message Pilote `msg_8e7f061e` : publier révision 1 sur `docs/atlas-documentation`, chemin `atlas/.../v1.md`, autorisation explicite, **sans** nouvelle branche ni PR |
| 09:24:25–35 | Nora : `list_project_git_sources`, `read_git_file` sur branche/chemin (absent 404) |
| 09:24:59 | Création `effect_attempt` **`efx_98d610b4`** statut **PREPARED**, corrélation `git-native:doc_3fffd231-...:drev_65879c8a-...:atlas/architecture/systeme-documentaire/v1.md` |
| 09:25:32 | Nora `msg_acb51cc8` : plan incohérent (`sfia/pub-2b2f71baa4cc7b92`), n’a pas publié |
| 09:27:16 | Pilote `msg_5574465c` : insiste branche existante, demande requalification |
| 09:28:06 | Nora `msg_b645e50f` : impasse routage, tour `UNKNOWN` |

### Plan D7 persisté (`efx_98d610b4`)

- `targetBranch` : `docs/atlas-documentation` (inspection base SHA `755b2bda…` ✓)
- `publicationBranch` : **`sfia/pub-2b2f71baa4cc7b92`** (= `publicationBranchFromCorrelationKey(correlationKey)` vérifié par hash)
- `steps` : `["CREATE_BRANCH","PUBLISH_FILE"]`
- `decision_id` : **null** — pas de `HumanDecision` APPLICABLE

### Ancienne tentative `efx_83572005` (référence)

- Corrélation **mission** `pub:mission:turn-45336cd5-…`
- `targetBranch=main`, `publicationBranch=docs/atlas-documentation`, steps avec **OPEN_PR**
- Mandat D6 **APPLICABLE** mais exécution **AMBIGUOUS** (pré-livraison `2b3c8771`)

---

## 3. Premier écart intention / exécution

**Point de rupture 1 (outil)** : Nora sélectionne `git_native` plutôt que `d7.prepare_publication` + admission mandat serveur (`service.ts` / `admitConversationalPublicationMandate`), malgré consigne adaptateur « publication Git reste d7… » (`nora-adapter.ts`).

**Point de rupture 2 (paramètres)** : `git-native-tool.ts` lignes 130–160 — avec `branch=docs/atlas-documentation` et `head=null`, `publicationBranch` passé à `preparePublication` est **null**. `resolvePublicationBinding` (`publication-steps.ts` ~148) applique alors **`publicationBranchFromCorrelationKey`** → branche `sfia/pub-*`, pas la branche existante demandée.

**Point de rupture 3 (autorité)** : `publication-native-bridge.ts` — sans D6 liée, action `PREPARED_AWAITING_PILOT` ; texte Pilote / `mandateStatement` **non** converti en `HumanDecision` (by design). **Aucun dispatch**, 0 fait Git.

---

## 4. Cartographie flux

```
Pilote (USER autorisé)
  → Nora qualification (non persistée intégralement pour git_native)
  → git_native.publish_document_revision(branch, path, doc, rev)  [head souvent absent]
  → publishDocumentRevisionThroughD7 → preparePublication
  → resolvePublicationBinding (head null → sfia/pub-*)
  → PREPARED + pas de D6 → STOP (pas de put_file distant)
```

Parcours **mission** (non emprunté ici) : `preparePublicationForMission` aligne `targetBranch` seulement si **`publicationBranch` qualifié sans `baseBranch`** — si Nora ne qualifie que `baseBranch`, le même piège `sfia/pub-*` subsiste théoriquement (`mission-continuity.ts` 586–603).

---

## 5. Tableau contrôles (extrait)

| Contrôle | Cat. | Indispensable ? | Impact parcours Atlas |
|----------|------|-----------------|------------------------|
| Permissions GitHub App | A | Oui | Non bloquant (non atteint) |
| D6 avant dispatch mutations | C/D | Oui (produit) | Bloquant si `git_native` seul — **proportionné** |
| `mandateStatement` non autorité | D | Oui | Empêche faux dispatch ; exige parcours mission ou D6 préalable |
| Dérivation `sfia/pub-*` sans head | D/E | **Questionnable** sur branche explicite | **Disproportionné** vs intention « branche existante » |
| CREATE_BRANCH planifié vers sfia/pub | D/E | Non demandé | Contredit mandat Pilote |
| Inspection sur `docs/atlas-documentation` | B | Oui | Correct (SHA 755b2bda) |
| Nora refus d’exécuter plan incohérent | — | — | Comportement **conforme** |

---

## 6. Tests déterministes vs RECETTE

| Tests | Ce qu’ils prouvent |
|-------|-------------------|
| T12b, mission avec `publicationBranch` explicite | `PUBLISH_FILE` sur branche existante |
| `preparePublication` direct en tests | Paramètres **complets** fournis par le test |
| **Non couvert** | `git_native` avec `branch` seul, `head=null`, corrélation `git-native:…` |

RECETTE échoue car le **harness cognitif réel** n’aligne pas les paramètres comme les tests PG.

---

## 7. Options (recommandations — sans décision)

1. **Aligner `git_native`** : si `branch` désignée et `head` absent → `publicationBranch = targetBranch` + `PUBLISH_FILE` seul (miroir mission partiel). Faible risque, périmètre étroit.
2. **Aligner mission** : si seul `baseBranch` qualifié pour publication sur branche existante → même résolution.
3. **Routage Nora** : renforcer qualification `d7.prepare_publication` REQUEST_EFFECT + mandat serveur quand le Pilote autorise dans le tour (cognitif + prompts — hors code Studio si mandat interdit modification prompts).
4. **Ne pas assouplir D6** sur `git_native` sans arbitrage : contournerait traçabilité D8.

**Recommandation** : option **1+2** en correctif unique propriétaire `preparePublication` / binding ; option **3** en parallèle qualification Nora. **Maintenir D6**.

---

## 8. Arbitrages Morris attendus

- Faut-il interdire `publish_document_revision` via `git_native` au profit exclusif du parcours mission ?
- Accepte-t-on `head=branch` implicite pour « publier sur cette branche » ?
- Le Pilote doit-il repasser par un nouveau tour après correctif (tentative `efx_98` reste PREPARED avec mauvais fingerprint) ?

---

## Verdict cycle

**READY FOR MORRIS ARBITRATION — DIAGNOSTIC COMPLETE**

## Instruction revue ChatGPT

Relire ce handoff, recouper `efx_98d610b4` et messages `msg_8e7f061e` / `msg_acb51cc8` en RECETTE read-only, vérifier `git-native-tool.ts` et `publication-steps.ts` aux lignes citées, confirmer l’absence de modification projet, puis conseiller arbitrage 1+2 vs 3.
