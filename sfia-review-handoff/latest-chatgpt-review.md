# Review Pack FULL — N07 Investigation et bilan de réalisation (parcours Nora)

- **Date** : 17/12/2026 (Europe/Paris)
- **Cycle** : Audit projet — Standard — EVOL
- **Capacité** : N07 — Investigation et bilan de réalisation
- **Jalon** : R5 IN PROGRESS · ML5 OPEN · R6 NOT STARTED
- **Mode** : diagnostic architectural et fonctionnel **lecture seule**
- **Produit modifié** : non (exception : publication Review Handoff)
- **Verdict** : **AUDIT COMPLETE — READY FOR FUNCTIONAL AND ARCHITECTURAL DESIGN REVIEW**

---

## 1. Qualification du cycle et mandat

| Élément | Valeur |
|--------|--------|
| Processus | SFIA v2.6 |
| Autorité | GO Morris — diagnostic uniquement |
| Périmètre code | `projects/sfia-studio-next/` |
| Review Handoff | required / publish-in-cycle |
| Construction / livraison | **interdites** dans ce cycle |

Principe directeur rappelé par le mandat : Nora conduit l’investigation ; Studio fournit capacités, intégrité et traçabilité sans imposer une stratégie de lecture prédéterminée ; le dossier de réalisation est un point de départ, pas une frontière cognitive.

---

## 2. Git Truth et identité runtime (P01)

### 2.1 Worktrees et branches observés

| Rôle | Chemin | HEAD / branche | Note |
|------|--------|----------------|------|
| Workspace d’audit (Cursor) | `/Users/morris/Projects/sfia-wt-next-observability-finops` | `a0b10fb9b` · `feat/next-observability-finops` | Non servi en RECETTE |
| Candidat construction / DEV servi | `/Users/morris/Projects/sfia-wt-next-git-native-capabilities` | `5432b798c` · `fix/next-git-native-capabilities` | CWD process DEV |
| RECETTE servie Atlas | `/Users/morris/Projects/sfia-wt-git-native-recette-d55b2aca2` | `5432b798c` (detached) | CWD process RECETTE |
| `origin/main` (fetch 17/12) | — | `2f075779b` | Référence distante |
| Candidat `5432b798c` sur GitHub | — | **NON OBSERVÉ** | API `422 No commit found` |

**Écart code présent vs exécuté** : l’audit s’appuie sur **`5432b798c`**, identité du runtime RECETTE/DEV observé (ci-dessous), pas sur `a0b10fb9b` du worktree d’audit.

### 2.2 Runtime RECETTE et DEV (observé)

| Lane | Port | PID | BUILD_ID (page HTML) | `cwd` processus |
|------|------|-----|----------------------|-----------------|
| RECETTE | 3200 | 98699 | `Yi74NkfLAGLai9dAFf1TF` | `…/sfia-wt-git-native-recette-d55b2aca2/.../web` |
| DEV | 3100 | 98999 | `7Q1yatCCK4eQ7Rlx133Iv` | `…/sfia-wt-next-git-native-capabilities/.../web` |

Commit applicatif servi (worktrees ci-dessus) : **`5432b798c3ffeb284bfdacf74bbefba64e9715ef`**.

Fichier `~/.config/sfia-studio-next/recette/.env.local` : `SFIA_SOURCE_SHA=d265611b…` — **obsolé par rapport au runtime** (non utilisé comme vérité d’identité).

### 2.3 Base RECETTE

| Élément | Valeur |
|--------|--------|
| Conteneur | `sfia-next-recette-pg` |
| DSN | port **5434** · base `sfia_next_recette_ml4` |
| Projet Atlas | `proj_c1cb3e41-24d3-4991-8418-2a6942d0863f` |

Consultations DB : transactions **READ ONLY** via `docker exec … psql`.

### 2.4 Contrôle non-modification produit (§21)

- Aucun fichier sous `projects/sfia-studio-next/` modifié dans le worktree d’audit.
- Aucun redémarrage, build, migration, invocation Nora nouvelle, dispatch Cursor.
- Seule mutation autorisée : Review Handoff (post-rédaction).

---

## 3. Sources consultées et versions

| Source | Version / emplacement |
|--------|------------------------|
| SFIA cycle routing guide | `method/sfia-fast-track/core/sfia-cycle-routing-guide.md` v1.4 |
| Template cycle v2.6 | `prompts/templates/sfia-cycle-execution-template.md` |
| Code candidat RECETTE | SHA **`5432b798c`** (`fix/next-git-native-capabilities`) |
| Gouvernance Next | `projects/sfia-studio-next/governance/` (index Git ; pas de relecture exhaustive des décisions datées dans ce pack) |
| Conception D8 / Nora | `architecture-technique/nora/…`, `domains/proofs/*`, `domains/conversation/*` |
| Traces comportementales Atlas | `nora_activity_events`, `realization_qualifications`, `effect_attempts` RECETTE |

Distinction : comportements **BEHAVIOR PROVEN** lorsque issus de traces DB / activité ; **déduit du code** sinon.

---

## 4. Synthèse exécutive

1. **Le parcours « Demander le bilan » est fonctionnel** : UI → message avec pièce jointe de réalisation → tour Nora → `submit_realization_bilan` → persistance dans `realization_qualifications.nora_analysis_markdown` → projection UI.

2. **Les capacités transverses (D4, D9) sont déclarées et exposées** sur le tour bilan via la même `toolAllowlist` opérationnelle ; **elles ne sont pas réservées** à un second tour. En pratique Atlas, le **premier tour bilan n’a mobilisé que des outils D8** ; le Pilote a dû demander explicitement une lecture Git au tour suivant.

3. **`PRODUCTION_NOT_IN_ATTEMPT` sur Atlas (17/12 RECETTE) est établi** : Nora a appelé `read_held_production` avec le chemin **`docs/atlas-documentation`** (branche déclarée dans le handoff), alors que l’inventaire de la tentative ne contient que **`atlas/architecture/systeme-documentaire/parcours-revision-concurrence-interruption.md`**. L’erreur intervient **avant toute lecture Git** — comportement conforme au contrôle d’inventaire.

4. **La lecture Git native aurait permis** d’accéder au fichier au commit `f5e2145…` — **prouvé** au tour `tcmd_a2893053` (même session) via `read_git_file` et `read_git_commit`.

5. **Écarts architecturaux principaux** : confusion branche/chemin dans les restitutions et côté modèle ; absence de récupération autonome vers D9 après échec D8 ; traçabilité du bilan canonique limitée aux sources `CONSULTED`/`PARTIAL` (échecs et Git exclus du tableau `consulted` du premier bilan) ; guidage textuel (brouillon + continuité) orienté « restitutions » sans carte explicite inventaire → Git.

6. **Recommandation d’audit** : ne pas traiter la suppression de `read_held_production` comme solution suffisante ; arbitrer séparation **consultation** / **rattachement tentative** / **provenance**, enrichissement inventaire et politique de repli cognitif, sans nouvel orchestrateur par défaut.

---

## 5. Architecture AS-IS (Axe A)

### 5.1 Composants propriétaires

| Étape | Composant | Fichier(s) clé(s) |
|-------|-----------|-------------------|
| Action UI | `RealizationFollowup`, `CanonicalBilanReading`, `page.tsx` | `openTravailWithRealization`, `realizationBilanDraft` |
| API envoi | `POST …/preparations/{id}/messages` | `messages/route.ts` → `postUserMessageAndNora` |
| Continuité dossier | `resolveRealizationContinuityContext` | `realization-continuity-context.ts` |
| Politique outils | `buildCognitivePolicy` | `cognitive-policy.ts` L521–560 |
| Tour cognitif | `runNoraCognitiveTurn` → `generateNoraReply` | `run-nora-cognitive-turn.ts`, `nora-adapter.ts` |
| Outils D8 | `buildNoraD8EvidenceTools` | `d8-evidence-tools-sdk.ts` → `d8-evidence-read.ts` |
| Outils D9 | `buildNoraGitReadTools` | `git-read-tools.ts` |
| Bilan outil | `submit_realization_bilan` | `realization-bilan-tool.ts` |
| Persistance | `writeRealizationBilan` | `realization-bilan.ts` ; filtre `consulted` dans `service.ts` L2624–2631 |
| Lecture API | `consultRealizationBilan` | `…/attempts/[attemptId]/bilan/route.ts` |

**Il n’existe pas** de type de politique `REALIZATION_BILAN` distinct : le tour bilan partage la politique opérationnelle, avec **câblage conditionnel** (`toolScope.attemptId` pour D8, allowlist pour D9).

### 5.2 Chemins alternatifs (P03)

| Chemin | Implémenté | Preuve |
|--------|------------|--------|
| UI « Demander le bilan à Nora » | oui | `followup-ask-bilan`, brouillon sans envoi auto |
| Demande naturelle dans le chat | oui | même pipeline si `realizationAttachment` / dossier parsé |
| Reprise bilan (`read_realization_bilan`) | oui | continuité + outil lecture paginé |
| Continuation / approfondissement | oui | segments continuation ; règles `continuation-access.ts` |
| Substitut D8-only (`d8-nora*`, hors LIVE) | oui | `nora-adapter.ts` L2935–2960 — **distinct** du parcours Pilote Atlas |
| Second tour conversationnel sans ré-écriture bilan | oui | Atlas T2 — pas de nouveau `nora_analysis_at` |

---

## 6. Diagrammes de séquence (P02)

### 6.1 Nominal — demande bilan (AS-IS)

```mermaid
sequenceDiagram
  participant P as Pilote
  participant UI as Project UI
  participant API as preparations/messages
  participant S as postUserMessageAndNora
  participant C as resolveRealizationContinuityContext
  participant N as runNoraCognitiveTurn
  participant A as generateNoraReply
  participant D8 as read_* D8 tools
  participant T as submit_realization_bilan
  participant W as writeRealizationBilan

  P->>UI: Demander le bilan
  UI->>UI: realizationBilanDraft + dossierAttachment
  P->>API: envoi message
  API->>S: realizationAttachment
  S->>C: attemptId, snapshot
  C-->>S: continuityContextSnippets
  S->>N: toolScope.attemptId
  N->>A: policy + context
  A->>D8: consultations (si choix modèle)
  A->>T: bilan structuré (journal)
  A-->>S: realizationBilan + observedToolSources
  S->>W: consulted filtré CONSULTED/PARTIAL
  W-->>UI: qualification.nora_analysis_markdown
```

### 6.2 Atlas — échec puis récupération (BEHAVIOR PROVEN)

```mermaid
sequenceDiagram
  participant N as Nora T1 bilan
  participant D8 as read_held_production
  participant Inv as productionRefs
  participant N2 as Nora T2 Pilote
  participant G as read_git_file

  N->>D8: path docs/atlas-documentation
  D8->>Inv: match path
  Inv-->>D8: aucune entrée
  D8-->>N: NOT_FOUND PRODUCTION_NOT_IN_ATTEMPT
  Note over N: Pas d appel read_git_file T1
  N2->>G: parcours-revision…md @ f5e2145
  G-->>N2: CONSULTED
```

---

## 7. Constitution du contexte Nora (Axe B — P04)

### 7.1 Injections automatiques (tour avec pièce réalisation)

- Snippets `continuityContextSnippets` : statut dossier, contrat, tentative, critères, bilan déjà présent ou non (`realization-continuity-context.ts` L419–451).
- Message brouillon UI : contrat version + « restitutions disponibles » (`bilan-draft.ts` L32).
- `toolScope.attemptId` → attache bundle D8 (`nora-adapter.ts` L1666–1690).
- Instructions système Nora : budget Git séparé, D8 historique ≠ Git live (`nora-adapter.ts` ~L297).

### 7.2 Instructions susceptibles d’orienter vers les restitutions

| Source | Texte / effet |
|--------|----------------|
| `bilan-draft.ts` | « Appuie-toi sur le contrat autorisé et les restitutions disponibles » |
| `continuityContextSnippets` | « Ne pas demander de recopier les pièces déjà détenues » ; si bilan existe → `read_realization_bilan` uniquement |
| `read_held_production` description | « production déjà détenue par cette tentative » |
| `REALIZATION_ANALYSIS_TOOL_INSTRUCTION` | Liste **D8 uniquement** (chemin substitut `d8-nora`) |
| `submit_realization_bilan` description | Confronter contrat et restitutions consultées |

**Aucune instruction observée** qui **interdit** D9 sur le tour bilan. L’orientation est **sémantique**, pas un blocage technique.

### 7.3 Contexte modèle exact du tour Atlas T1

**NON OBSERVÉ** — le prompt complet envoyé au fournisseur n’est pas persisté en RECETTE ; reconstruction limitée aux messages utilisateur/assistant et `nora_activity_events`.

---

## 8. Matrice des capacités transverses (Axe C — P05)

Légende : **D** déclaré allowlist · **E** exposé (attaché) · **I** invoqué (Atlas T1 bilan) · **I2** invoqué (Atlas T2)

| Capacité / outil | D | E (bilan+attempt) | I T1 | I2 | Conditions |
|------------------|---|-------------------|------|-----|------------|
| read_authorized_contract | ✓ | ✓ | ✓ | — | attemptId |
| read_sdk_original_report | ✓ | ✓ | ✓ | — | attemptId |
| read_realization_handoff_report | ✓ | ✓ | ✓ | — | attemptId |
| read_held_production | ✓ | ✓ | ✓ (échec) | — | path ∈ inventaire |
| list_realization_evidence | ✓ | ✓ | ✓ | — | métadonnées |
| read_studio_qualification | ✓ | ✓ | ✓ | — | attemptId |
| read_attempt_workspace_file | ✓ | ✓ | — | — | workspace |
| list_project_git_sources | ✓ | ✓ | — | ✓ | projet |
| read_git_file | ✓ | ✓ | — | ✓ | repo autorisé |
| read_git_commit | ✓ | ✓ | — | ✓ | idem |
| read_project_document_revision | ✓ | ✓ | — | ✓ | D4 |
| read_subject_knowledge | ✓ | ✓ | — | ✓ | D4 |
| submit_realization_bilan | ✓ | ✓* | ✓ | — | `recordContract` |
| read_realization_bilan | ✓ | ✓ | — | — | reprise |
| public_web_search | ✓ | ✓ | — | — | allowlist |

\* `continuation-access.ts` : pas de `submit` en `finalizationOnly` / `continuationReadOnly`.

**Constat** : catalogue ≠ stratégie ; **l’écart Atlas est comportemental** (ordre et choix d’outils), pas d’absence d’exposition D9.

---

## 9. Mécanismes de consultation des preuves (Axe D — P06)

### 9.1 `read_held_production` — logique établie (code `5432b798c`)

Fichier : `domains/proofs/d8-evidence-read.ts` — fonction `readHeldProduction` L947+.

1. Valide le chemin (rejette `..`, absolu).
2. Budget D8.
3. `refuseDivergentSnapshot` si snapshot sélectionné ≠ courant.
4. Charge la tentative `CURSOR_EXECUTION`.
5. `resolveStudioRestitutionAccess` (autorité dépôt).
6. Filtre `live.tripleRestitution.productionRefs` où `ref.path === relativePath`.
7. Si aucune entrée lisible → **`NOT_FOUND` / `PRODUCTION_NOT_IN_ATTEMPT`** (L1025–1035) **sans appel Git**.

Inventaire Atlas (`efx_efd41b55`) — **1** entrée :

- path : `atlas/architecture/systeme-documentaire/parcours-revision-concurrence-interruption.md`
- repository : `mcleland147/sfia-workspace`
- commitSha : `f5e2145b091d8219ced64aa584c8e9e4a532524c`
- availability : `accessible`

Handoff (extrait DB) juxtapose :

- Branche : `docs/atlas-documentation`
- Fichier : `atlas/architecture/…/parcours-revision-concurrence-interruption.md`

**Cause établie du paramètre erroné** : confusion **nom de branche** vs **chemin fichier** dans la lecture du modèle (handoff + synthèse SDK), pas une absence du fichier sur Git.

### 9.2 Distinction A / B / C / D (mandat)

| Notion | Mécanisme actuel |
|--------|------------------|
| A Consultation contenu | `read_git_file`, `read_held_production`, handoff, SDK |
| B Rattachement tentative | `productionRefs`, contrôle path strict pour `read_held_production` |
| C Valeur probante | bilan + qualification Studio (distincte avis Nora) |
| D Provenance | empreintes contrat/SDK/handoff ; `d8:read_held_production:…` refs |

**Conflation observée** : `read_held_production` **fusionne A+B** ; échec d’inventaire est présenté comme indisponibilité de contenu, alors que D9 peut consulter A sans B.

### 9.3 `list_realization_evidence`

Expose pièces `GIT_PRODUCTION` avec `path`, `commitSha`, `contentHeld` (`identifiedRestitutions` L802–810) — **métadonnées seulement**. Sur Atlas T1, appelé **après** l’échec `read_held_production` (séquences 4 puis 5) — choix modèle, non imposé par Studio.

### 9.4 Doublons

- Lecture fichier commit : `read_held_production` vs `read_git_file` (même blob possible, provenance différente).
- Rapport : SDK, handoff, workspace file — rôles partiellement chevauchants mais bornés.

---

## 10. Orchestration cognitive (Axe E — P07)

| Mécanisme | Effet autonomie |
|-----------|-----------------|
| Allowlist large + budgets | favorable |
| Pas de plan Studio obligatoire sur tour Pilote | favorable |
| `executeRealizationToolPlan` (substitut) | impose séquence D8 — **hors** parcours Atlas bilan |
| Pas de repli automatique D8→D9 | défavorable |
| `request_consultation_extension` | disponible (non vu Atlas T1) |
| Continuation segments | disponible |
| Échec `PRODUCTION_NOT_IN_ATTEMPT` | récupérable ; Nora a produit bilan avec réserves |

**Terminaison T1** : tour `COMPLETE` ; bilan persisté malgré échec de lecture production.

---

## 11. Persistance et continuité du bilan (Axe F — P08)

- **Contrat** : préfixe `nora-realization-bilan/v1` + JSON (`realization-bilan.ts`).
- **Écriture** : admission `canonicalBilanOperation` + `writeRealizationBilan` avec garde fence (`service.ts` L2611–2644).
- **Consulted persisté** : uniquement `observedToolSources` avec `coverage ∈ {CONSULTED, PARTIAL}` — **exclut** `NOT_FOUND`/`DISCOVERED` (échec `read_held_production` absent du tableau `consulted` du bilan Atlas, bien que mentionné dans le texte d’analyse).
- **T2 Atlas** : pas de ré-écriture (`nora_analysis_at` reste `2026-12-17 14:09:11Z`) — consultations Git **non** attachées au bilan canonique.

Impacts potentiels d’évolution : enrichir `consulted` (tentatives, Git transverse), ou outil de « complément de bilan » sans réécriture complète — **arbitrage Morris**.

---

## 12. Reconstitution factuelle Atlas (Axe G — P09) — OBLIGATOIRE

| Identifiant | Valeur |
|-------------|--------|
| Projet | Atlas · `proj_c1cb3e41-24d3-4991-8418-2a6942d0863f` |
| Tentative | `efx_efd41b55-8327-4d39-be08-32dc937b11ec` · CURSOR_EXECUTION · COMPLETED |
| Contrat | `tctr_927fa599-13fa-454f-9f32-13f7e316276d` v1 |
| Handoff | `rhf_efaa642f-9eff-4833-b6f7-e44f0f01c0c3` |
| Qualification | `rqual_27682f26-d3e7-4a03-ac89-7f43030b6d7d` |
| Runtime | `5432b798c` · BUILD `Yi74NkfLAGLai9dAFf1TF` · port 3200 |

### Tour T1 — bilan initial

| Champ | Valeur |
|-------|--------|
| `turn_command_id` | `tcmd_d84af14c-a4a6-4c6e-9ab8-c2d6a8929b04` |
| `operation_id` | `op_88f633e1-fe51-461c-9d73-b3d37fbc1b32` |
| Modèle admis | `gpt-6-luna` · effort `medium` |
| Travail cognitif | `cgw_b12f644f-327d-42d1-abe6-c00bc4ac9d36` |
| Statut | COMPLETE |

**Chronologie outils (activity)** :

| seq | outil | coverage | détail |
|-----|-------|----------|--------|
| 3 | read_authorized_contract | CONSULTED | contrat |
| 4 | read_held_production | DISCOVERED | ref `d8:read_held_production:docs/atlas-documentation` · op « not a production of this attempt » |
| 5 | list_realization_evidence | DISCOVERED | pieces=5 |
| 6–8 | sdk / handoff / qualification | CONSULTED / DISCOVERED | — |

**Non invoqué T1** : `read_git_file`, `read_git_commit`, `read_attempt_workspace_file`.

**Bilan** : enregistré 14:09:11Z · empreinte contenu `f5218266…` · `consulted` = 3 refs (contrat, SDK, handoff) seulement.

### Tour T2 — complément Pilote (Git)

| Champ | Valeur |
|-------|--------|
| `turn_command_id` | `tcmd_a2893053-d2be-4b3b-b3d3-e2b0ba540b43` |
| Demande Pilote | consultation Git document + commit |
| Outils | `list_project_git_sources`, `read_git_file` (parcours…md@f5e2145), `read_git_commit`, D4 documents, `read_subject_knowledge` |
| Bilan canonique | **inchangé** |

---

## 13. Analyse causale (Axe G / P10)

| # | Question mandat | Réponse établie |
|---|-----------------|----------------|
| 1 | Ressource visée | Fichier production Git (contenu livrable) |
| 2 | Paramètres | `path: "docs/atlas-documentation"` |
| 3 | Inventaire | `productionRefs[0].path` = chemin Atlas sous `atlas/architecture/…` |
| 4 | Contrôle échoué | Égalité stricte `path` dans `readHeldProduction` |
| 5 | Existe sur Git | **oui** — lu au T2 sur `f5e2145` |
| 6 | Autre capacité | **oui** — `read_git_file` |
| 7 | Exposée T1 | **oui** (allowlist + attach) |
| 8 | Mobilisiée T1 | **non** |
| 9 | Restriction observable | guidage « restitutions » ; pas d’interdiction technique ; confusion handoff branche/fichier |
| 10 | Impact bilan | réserves explicites ; conformité « non établie » ; Pilote a dû relancer |

**Hypothèses non prouvées** : raisonnement interne exact du modèle ; ordre optimal des outils sans coaching.

---

## 14. Matrice des écarts (Axe H — P11)

| ID | Actuel | Attendu (vision / mandat) | Cause | Criticité |
|----|--------|---------------------------|-------|-----------|
| E-01 | `read_held_production` refuse sans proposer chemin inventaire | Nora peut investiguer le livrable pertinent | contrôle path strict + pas de hint | **Haute** (UX Atlas) |
| E-02 | Branche `docs/atlas-documentation` dans handoff vs chemin fichier | Restitutions sans ambiguïté lecture | saisie restitution Cursor / handoff | Moyenne |
| E-03 | D9 non utilisé au bilan initial malgré exposition | Autonomie investigation transverse | guidage + choix modèle | **Haute** |
| E-04 | `consulted` bilan ignore échecs et Git T2 | Traçabilité complète consultations | filtre `service.ts` L2624–2625 | Moyenne |
| E-05 | Substitut `d8-nora` D8-only | Ne pas généraliser à tour Pilote | chemin spécialisé | Faible (périmètre) |
| E-06 | Continuité « ne pas recopier pièces » | Ne pas bloquer Git vérification | sémantique | Moyenne |

---

## 15. Matrice rationalisation composants (P12)

| Composant | Recommandation audit |
|-----------|----------------------|
| `read_held_production` | **À repositionner** — provenance + lecture inventaire, pas seul chemin |
| `read_git_file` / D9 | **À conserver** — consultation primaire post-D16 |
| `list_realization_evidence` | **À enrichir** — prioriser paths/SHA avant lecture |
| `bilan-draft` + continuité | **À simplifier/clarifier** — inventaire → Git si besoin |
| `submit_realization_bilan` | **À conserver** |
| `REALIZATION_ANALYSIS_TOOL_INSTRUCTION` | **À approfondir** — élargir ou séparer substitut vs bilan Pilote |
| Substitut `executeRealizationToolPlan` | **À conserver** pour chemin batch interne |

**Pas candidat suppression unique** de `read_held_production` sans transfert provenance.

---

## 16. Analyse d’impact transverse (P13)

| Zone | Impact évolution probable |
|------|---------------------------|
| API bilan | champ `consulted` / tentatives / refs Git |
| UI activité | libellés échec → action suggérée |
| D8 inventory | alignement handoff branche vs `productionRefs.path` |
| Tests PG | `realization-bilan.pg.test.ts`, parcours Atlas |
| Observabilité / FinOps | pas de duplication ledger si journal unique |
| Historique bilans | compatibilité empreintes |

---

## 17. Options de reconception (P14) — non décisionnelles

### Option O1 — Hint sur `PRODUCTION_NOT_IN_ATTEMPT`

Retourner chemins inventaire (`productionRefs[].path`) + message distinct branche/chemin. **Faible complexité** · risque bruit si multiples paths.

### Option O2 — Guide cognitif minimal (sans orchestrateur)

Enrichir `list_realization_evidence` + snippet continuité : « chemins tenus : … ; lecture contenu : `read_held_production` ou `read_git_file` au SHA indiqué ». **Respect autonomie Nora**.

### Option O3 — Séparer provenance et lecture

`read_git_file` + annotation provenance tentative lorsque SHA/path matchent inventaire ; `read_held_production` devient attestation. **Contrat bilan** à faire évoluer.

### Option O4 — Normalisation restitutions Cursor

À la capture tentative : ne pas mélanger branche et chemin fichier dans tableaux consultés par Nora. **Amont D7/D8**.

### Option O5 — Traçabilité bilan élargie

Persister `ATTEMPTED` / `NOT_FOUND` dans `consulted` ou annexe `investigationLog`. **UI lecture progressive**.

---

## 18. Arbitrages à soumettre à Morris

1. **Périmètre d’investigation** : inventaire tentative seulement, ou Git projet autorisé dès le premier tour bilan ?
2. **Rôle de `read_held_production`** : outil de lecture principal, ou sceau de provenance ?
3. **Traçabilité** : les consultations Git et les échecs doivent-ils figurer dans le bilan canonique ?
4. **Handoff** : correction format branche vs chemin — produit ou discipline Cursor ?
5. **Reprise** : un approfondissement conversationnel doit-il pouvoir **compléter** le bilan sans le réécrire ?

---

## 19. Contrat d’acceptation proposé — futur macro-lot (P15)

Critères qualitatifs (non chiffrés en nombre d’outils) :

1. Demande bilan Atlas-like : Nora identifie le **chemin fichier** tenu ou lit via Git au SHA établi **sans** intervention Pilote pour erreur `docs/*` branche.
2. Confrontation contrat / handoff / **contenu** fichier.
3. Gestion explicite contradiction branche vs chemin.
4. Bilan avec réserves honnêtes si ressource indisponible.
5. Traçabilité : sources consultées incluent Git quand utilisé.
6. Non-régression autorité (pas d’effet Git écriture).
7. Non-régression bilans historiques (lecture).
8. Preuves futures : intégration PG + scénario LIVE Atlas reproduit T1 sans T2 Pilote.

---

## 20. Preuves, réserves et inconnues

| ID | Statut |
|----|--------|
| P01 Git/runtime | **PROUVÉ** (worktrees, PID, BUILD_ID) |
| P02–P03 séquences | **PROUVÉ** code + diagrammes |
| P04 contexte | **PARTIEL** — prompt fournisseur NON OBSERVÉ |
| P05 capacités | **PROUVÉ** code ; invocation **PROUVÉ** Atlas DB |
| P06 consultation | **PROUVÉ** `d8-evidence-read.ts` + DB |
| P07 orchestration | **MIXTE** code + Atlas |
| P08 persistance | **PROUVÉ** JSON bilan + `service.ts` |
| P09–P10 Atlas | **PROUVÉ** DB RECETTE |
| P11–P15 | audit structuré |
| SHA `5432b798c` GitHub | **NON OBSERVÉ** |
| `~/.config/…/SFIA_SOURCE_SHA` | **NON FIABLE** vs runtime |

---

## 21. Verdict et prochaine étape

**AUDIT COMPLETE — READY FOR FUNCTIONAL AND ARCHITECTURAL DESIGN REVIEW**

- **Causes établies** : paramètre `path` erroné ; inventaire correct mais non utilisé ; D9 disponible mais non choisi au T1 ; traçabilité `consulted` partielle.
- **Réserves** : prompt Nora T1 non conservé ; commit candidat absent de GitHub public.
- **Prochaine étape** : conception ChatGPT + Morris (options O1–O5, arbitrages §18) — **pas de construction dans ce cycle**.

R5 IN PROGRESS · ML5 OPEN · NO RELEASE · NOT ADOPTED.

---

## Annexe — extraits code (candidat `5432b798c`)

### `PRODUCTION_NOT_IN_ATTEMPT` (avant Git)

```1025:1035:projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
  const held = readableChosen[0] ?? chosenPool[0] ?? null;
  if (!held) {
    const out = { coverage: "NOT_FOUND" as const, reason: "PRODUCTION_NOT_IN_ATTEMPT", content: null };
    journalD8(scope, {
      tool: "read_held_production",
      ref: relativePath,
      coverage: "NOT_FOUND",
      notes: "not a production of this attempt",
    });
```

### Filtre `consulted` bilan

```2624:2631:projects/sfia-studio-next/web/src/domains/conversation/service.ts
        const consulted = (reply.observedToolSources ?? [])
          .filter((source) => source.coverage === "CONSULTED" || source.coverage === "PARTIAL")
          .map((source) => ({
            ref: source.ref,
            kind: source.kind,
            coverage: source.coverage,
            versionOrSha: source.versionOrSha ?? null,
          }));
```

### Brouillon bilan UI

```24:33:projects/sfia-studio-next/web/src/components/figma/bilan-draft.ts
  return [
    "Bonjour Nora,",
    "",
    `Peux-tu établir le bilan de la réalisation « ${title} » ?`,
    "",
    version,
    status,
    "",
    "Appuie-toi sur le contrat autorisé et les restitutions disponibles pour analyser les résultats de cette réalisation.",
  ].join("\n");
```

*(Chemins relatifs au dépôt `sfia-workspace` ; contenu identique sur worktree `5432b798c`.)*