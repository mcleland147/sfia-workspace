# SFIA STUDIO NEXT — N07 — Diagnostic causal du second échec LIVE Atlas

**Processus** : SFIA v2.6 · **Cycle** : Audit projet · **Typologie** : EVOL · **Profil** : Standard
**Jalon** : R5 · **Macro-lot** : ML5 · **Capacité** : N07 — Résultats et preuves
**Review Pack** : FULL · **Versioning** : NO RELEASE
**Date du diagnostic** : 2026-12-17

---

## 1. Mandat et qualification

Mandat exclusivement diagnostique après livraison RECETTE du candidat `57307ce68` (autonomie d’investigation Nora : suppression de `read_held_production`, références structurées, lectures Git natives).

**Objectif** : expliquer pourquoi, lors du bilan LIVE sur la tentative Atlas `efx_7bf027dd-7ba2-4700-9395-3390aa698cdf`, `read_git_file` a retourné `DENIED — Dépôt non rattaché au projet` alors que le dépôt est rattaché, et pourquoi le livrable Git n’a pas été lu directement.

**Hors périmètre respecté** : aucune conception, aucune correction de code, aucune mutation métier, aucune nouvelle exécution LIVE, aucun redémarrage d’environnement.

**Déclarations d’exécution** :

| Élément | État |
|--------|------|
| Fichiers projet créés | aucun (hors handoff L3) |
| Fichiers projet modifiés | aucun (hors handoff L3) |
| Données métier modifiées | aucune |
| Runtime DEV / RECETTE modifié | aucun |

---

## 2. Sources consultées

### Gouvernance et conception (lecture)

- `projects/sfia-studio-next/governance/SEF.md`
- `projects/sfia-studio-next/governance/roadmap.md`
- `projects/sfia-studio-next/governance/environnements-recette-et-promotions.md`
- Décisions 2026-12-04, 05, 06, 12, 16 (conduite cognitive, exclusivité Nora, recette, restitutions, Git natif)
- `projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md`
- `projects/sfia-studio-next/conception-fonctionnelle/integration-git-gouvernee.md`
- `method/sfia-fast-track/core/sfia-cycle-routing-guide.md` (routing §4.3.0b — non re-cité intégralement)

### Handoffs de référence (GitHub, non substitués aux traces LIVE)

| Cycle | SHA commit handoff |
|-------|-------------------|
| Diagnostic N07 (1er échec) | `a1c51db1049d53e9cf4faa93db08643b5316e2ab` |
| Construction corrective | `24cade216014c4907b953c50a93e14e639d6630f` |
| Publication DEV / revue | `7697093972cc7a1ee0239f21fa81f6af728c7ebb` |
| Livraison RECETTE `57307ce68` | `fb1d06665a33ac65084867dd44748fef52b3b6a6` |

### Code candidat RECETTE (`57307ce68`, worktree `sfia-wt-recette-n07-57307ce68`)

- `web/src/domains/integrations/resource-service.ts` — `gateRead`, `readGitFile`, `listProjectGitSources`
- `web/src/domains/conversation/git-read-tools.ts` — `read_git_file`, `classifyReadGitFileFailure`
- `web/src/domains/conversation/realization-continuity-context.ts` — `realizationReferenceLines`
- `web/src/domains/conversation/cognitive-policy.ts` — allowlist outils
- `web/src/domains/conversation/nora-adapter.ts` — doctrine consultation Git
- `web/src/domains/proofs/realization-bilan.ts` — persistance bilan, contrôle refs `git-file:`
- `web/tests/unit/bilan-draft.test.ts` — références structurées

### Traces persistées (PostgreSQL RECETTE, transaction lecture)

- `effect_attempts`, `realization_handoffs`, `realization_qualifications`
- `conversation_turn_commands`, `messages`, `nora_activity_events`
- `cognitive_work_checkpoints`, `project_git_links`, `authorized_repositories`

### Git distant (API GitHub, lecture)

- Commit production `08070bc0760e14540a8504ff1d17c4f5d63ef0b4` sur `mcleland147/sfia-workspace`
- Contenu `atlas/architecture/systeme-documentaire/cycle-publication-git.md` @ ce commit

---

## 3. Git Truth

| Référence | SHA |
|-----------|-----|
| Branche candidate | `fix/next-git-native-capabilities` |
| HEAD candidat (distant vérifié) | `57307ce68fd1919a5b02d4f0723cb0de90503f8a` |
| Main (vérifiée mandate) | `2f075779b77af35524445ef643998c69caa745c5` |
| Parent correctif N07 | `5432b798c3ffeb284bfdacf74bbefba64e9715ef` |
| Production Atlas (fichier bilan) | `08070bc0760e14540a8504ff1d17c4f5d63ef0b4` |
| Base documentaire déclarée Cursor | `f5e2145b091d8219ced64aa584c8e9e4a532524c` |

**Commit production vérifié** : un seul fichier `atlas/architecture/systeme-documentaire/cycle-publication-git.md`, parent `f5e2145b091d8219ced64aa584c8e9e4a532524c`, message de commit documentaire Atlas (pas de fichier applicatif modifié dans ce commit).

---

## 4. Identité réelle des environnements (observation locale 2026-12-17)

Observations effectuées **sans redémarrage**, depuis la machine d’exécution du diagnostic. Les valeurs rapportées par Morris sont **confrontées** ; les écarts sont signalés.

| Environnement | Port | PID observé | BUILD_ID observé | SHA worktree / runtime | Mandat |
|---------------|------|-------------|------------------|------------------------|--------|
| RECETTE | 3200 | **23845** | **WgHAoOgrVckpmNkG19uT2** (HTML Next) | **57307ce68** (`sfia-wt-recette-n07-57307ce68`) | aligné |
| DEV | 3100 | **11655** | **RH4yoPflDEjQ_fNGkWyJd** | **57307ce68** (cwd `sfia-wt-next-git-native-capabilities/.../web`) | aligné |
| PostgreSQL RECETTE | 5434 | conteneur `sfia-next-recette-pg` | base `sfia_next_recette_ml4` | — | aligné |

**Schéma DB** : le mandate indique schéma **033** ; la table `__drizzle_migrations` n’est pas présente sous ce nom dans cette base (migration tooling non re-vérifiée par requête nommée). Impact : **négligeable** pour ce diagnostic (tables ML5 interrogées présentes).

**Worktree d’audit code** : le diagnostic code lit le candidat RECETTE `sfia-wt-recette-n07-57307ce68` @ `57307ce68`. Le workspace Cursor courant (`sfia-wt-next-observability-finops` @ `a0b10fb9`) **n’est pas** le runtime RECETTE ; aucune conclusion runtime n’en est tirée.

**Login HTTP** : `127.0.0.1:3100/login` et `:3200/login` → **200** (non authentifié).

---

## 5. Identité exacte de la tentative Atlas

| Champ | Valeur |
|-------|--------|
| Projet | Atlas — `proj_c1cb3e41-24d3-4991-8418-2a6942d0863f` |
| Tentative | `efx_7bf027dd-7ba2-4700-9395-3390aa698cdf` |
| Kind / status | `CURSOR_EXECUTION` / `COMPLETED` |
| Contrat | `tctr_abcd5fd4-7e18-4d6b-bffc-fba87a0fe031` V1, empreinte `74729a1e1bae37651b4a21520f605a1b0b4bbe96a0411a3867f0ce7876ee7993` |
| Review Handoff | `rhf_eb78d657-85df-46c1-9515-9f0e7f59c795` — statut **INCOMPLETE**, limits `C4_GIT_HANDOFF`, `NOT_A_D8_QUALIFICATION` |
| Qualification bilan | `rqual_fb41277d-c168-4309-9c67-6b0c6e99297a` — statut **RECORDED**, verdict Studio **INDETERMINATE** |
| Fin Cursor / handoff (DB UTC) | attempt `updated_at` **2026-12-17 17:09:17Z** · handoff `created_at` **17:09:16Z** |
| Tour bilan (DB UTC) | `tcmd_31b8197a-64d0-4d8e-a93d-34f7a45c7cdf` **17:11:52Z** → **18:11:52** heure locale Paris |

**Distinction** : tentative précédente `efx_efd41b55-8327-4d39-be08-32dc937b11ec` **non** utilisée dans ce diagnostic.

**Rattachement Git réel (SQL)** :

| project_id | repository_id | full_name | link_status | repo_status |
|------------|---------------|-----------|-------------|-------------|
| `proj_c1cb3e41-…` | `arepo_b27e769e-6ec2-471d-b73f-6b32d93ff067` | `mcleland147/sfia-workspace` | ATTACHED | ACTIVE |

---

## 6. Chronologie du tour de bilan

**Tour** : `tcmd_31b8197a-64d0-4d8e-a93d-34f7a45c7cdf`
**Conversation** : `conv_69fe437e-1820-4546-bb72-31e324109a8e`
**Operation** : `op_1562c678-9f03-4650-9369-a5c9d87e130e`
**Travail cognitif** : `cgw_86711114-638c-4f8a-bc1a-e0640558f15a`
**Génération** : `gen_59f0d829-3f36-447e-bf00-1aca50988373`
**Pilote** : `pilot_98a7…b73c` (tronqué)
**Modèle admis** : `gpt-6-luna` / effort `medium` (RECETTE) — `modelApplied` **UNVERIFIED** dans `result_json`

**Demande utilisateur** (`msg_ceae1d75-…`) : bilan argumenté de la réalisation « Investigation technique du cycle de publication documentaire sur Git », contrat V1, sans assistance méthodologique imposée.

| Heure UTC | Événement |
|-----------|-----------|
| 17:12:05 | Objectif annoncé |
| 17:12:11 | Allocation modèle observée |
| 17:12:26 | `read_authorized_contract` — CONSULTED |
| 17:12:32 | `list_realization_evidence` — DISCOVERED (métadonnées) |
| 17:12:36 | `read_realization_handoff_report` — CONSULTED |
| 17:12:42 | `read_sdk_original_report` — CONSULTED |
| 17:12:46 | `read_project_contract` — annoncé ; statut outil **DRAFT** / UNCERTAIN |
| 17:12:50 | **`read_git_file` — DENIED** (« Consultation Git refusée — cycle-publication-git.md ») |
| 17:12:55 | `read_realization_bilan` — BILAN_ABSENT |
| 17:13:21 | Objectif finalisé ; bilan soumis |
| 17:13:22 | Persistance qualification `rqual_fb41277d-…` |

**Segments** : `segmentsRun: 1` — pas de continuation segmentée après le refus.
**`toolCallsObserved`** (agrégat tour) : **5** (compteur Studio ; ne couvre pas exhaustivement chaque annonce d’activité).

---

## 7. Arguments et résultats des outils observés

### 7.1 Persistance des arguments d’outil

Les arguments bruts des appels Agents SDK **ne sont pas stockés** dans `messages` ni `conversation_turn_commands`.

**Preuves disponibles** :

1. **`nora_activity_events.detail_json`** — ref construite côté serveur à partir des arguments.
2. **`cognitive_work_checkpoints.payload_json`** — registre des sources (`sources[]`) après segment.

### 7.2 Appel déterminant : `read_git_file`

**Preuve ref (événement `nact_7019f460-…`)** :

```text
ref: git-file:mcleland147/sfia-workspace:atlas/architecture/systeme-documentaire/cycle-publication-git.md@08070bc0760e14540a8504ff1d17c4f5d63ef0b4
operation: read_git_file
coverage: DENIED
summary: Consultation Git refusée — cycle-publication-git.md
```

Dans `git-read-tools.ts`, la ref est **`git-file:${args.repositoryId}:…`**.

**Conclusion D04** : le champ **`repositoryId` transmis au serveur était la valeur `mcleland147/sfia-workspace`** (fullName GitHub), **pas** `arepo_b27e769e-6ec2-471d-b73f-6b32d93ff067`.

**Arguments reconstitués avec certitude élevée** (ref serveur + production structurée du contexte) :

| Paramètre | Valeur observée / déduite |
|-----------|---------------------------|
| `repositoryId` | `mcleland147/sfia-workspace` |
| `path` | `atlas/architecture/systeme-documentaire/cycle-publication-git.md` |
| `ref` | `08070bc0760e14540a8504ff1d17c4f5d63ef0b4` |

**Résultat outil** : `status: DENIED`, `code: ACCESS_DENIED`, message **« Dépôt non rattaché au projet »**, `coverage: DENIED`, `charsCharged: 0`.

### 7.3 Autres outils du même tour

| Outil | Coverage | Note |
|-------|----------|------|
| `read_authorized_contract` | CONSULTED | Contrat V1 relu |
| `list_realization_evidence` | DISCOVERED | 5 pièces, contenu non consulté |
| `read_realization_handoff_report` | CONSULTED | Handoff INCOMPLETE |
| `read_sdk_original_report` | CONSULTED | — |
| `read_project_contract` | DRAFT / inconclus | Non bloquant pour la suite |
| `read_realization_bilan` | BILAN_ABSENT | Normal avant soumission |
| `list_project_git_sources` | **non appelé** sur ce tour | Voir §9 |

---

## 8. Chaîne causale du refus Git

### 8.1 Chaîne complète

```text
Références structurées (realizationReferenceLines)
  → « Dépôt : mcleland147/sfia-workspace »
  → « Production Git structurée : dépôt mcleland147/sfia-workspace, chemin …, commit 08070bc0… »
  → Nora appelle read_git_file(repositoryId = fullName, path, ref)
  → readGitFile → gateRead(pilotId, projectId, repositoryId)
  → SELECT project_git_links WHERE repository_id = 'mcleland147/sfia-workspace' → aucune ligne
  → StudioError ACCESS_DENIED « Dépôt non rattaché au projet »
  → classifyReadGitFileFailure → DENIED (pas d’appel GitHub)
```

### 8.2 Code déterminant — `gateRead`

```45:104:projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts
async function gateRead(pilotId: string, projectId: string, repositoryId: string) {
  // … projet, intégration CONNECTED …
  const link = (
    await db
      .select()
      .from(projectGitLinks)
      .where(
        and(
          eq(projectGitLinks.projectId, projectId),
          eq(projectGitLinks.repositoryId, repositoryId),
          eq(projectGitLinks.status, "ATTACHED"),
        ),
      )
      .limit(1)
  )[0];
  if (!link) throw new StudioError("ACCESS_DENIED", "Dépôt non rattaché au projet");
  const repo = (
    await db
      .select()
      .from(authorizedRepositories)
      .where(
        and(
          eq(authorizedRepositories.id, repositoryId),
          eq(authorizedRepositories.pilotId, pilotId),
          eq(authorizedRepositories.status, "ACTIVE"),
        ),
      )
      .limit(1)
  )[0];
  if (!repo) throw new StudioError("ACCESS_DENIED", "Dépôt inactif");
  // … périmètre installation GitHub …
  return repo;
}
```

**Aucun appel GitHub** n’a lieu : l’échec est **strictement local** (identité `repositoryId`).

### 8.3 Origine de l’identité fullName dans le contexte

```209:234:projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
        ? realizationReferenceLines({
            // …
            repository:
              plan?.gitScope?.repositoryFullName ??
              live?.tripleRestitution?.productions?.repository ??
              live?.tripleRestitution?.handoff?.repository ??
              null,
            productions: (live?.tripleRestitution?.productionRefs ?? [])
              .map((item) => ({
                path: item.path!.trim(),
                repository: item.repository ?? null,
                commitSha: item.commitSha ?? null,
                availability: item.availability ?? null,
              })),
          })
```

```411:428:projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
  if (input.repository) lines.push(`Dépôt : ${input.repository}.`);
  // …
      lines.push(
        `Production Git structurée : dépôt ${item.repository ?? "non établi"}, chemin de fichier ${item.path}, commit ${item.commitSha ?? "non établi"}, disponibilité ${item.availability ?? "non établie"}.`,
      );
  lines.push(
    "Le contenu d'un fichier se consulte avec les capacités Git autorisées, en nommant le dépôt, le chemin et le commit. …",
  );
```

Le plan d’exécution de la tentative porte bien `gitScope.repositoryFullName: "mcleland147/sfia-workspace"`. **Aucun `repositoryId` interne** (`arepo_…`) n’est injecté dans les lignes de référence.

### 8.4 Classification erreur côté outil

```396:404:projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts
  if (err.code === "ACCESS_DENIED" || err.code === "AUTH_UNAUTHENTICATED" || err.code === "SESSION_INVALID") {
    return {
      status: "DENIED",
      reason: msg,
      code: err.code,
      absenceQualified: false,
      coverage: "DENIED",
      guidance: "Accès refusé — ne pas inférer l'absence du fichier ni proposer CREATE.",
    };
  }
```

### 8.5 Qualification de la cause

| Nature | Verdict |
|--------|---------|
| Dépôt non rattaché à Atlas | **RULED OUT** (lien ATTACHED actif) |
| Permissions GitHub / installation | **NOT OBSERVABLE** sur cet appel (provider non joint) ; **non cause** du refus constaté |
| Mauvaise résolution d’identité fullName → repositoryId | **CAUSE CONFIRMED** |
| Défaut de transmission contexte N07 | **CAUSE CONFIRMED** (références sans `arepo_…`) |
| Contrôle d’isolation projet légitime | **CONTRIBUTING FACTOR** (message exact mais **sémantiquement trompeur** ici) |

**D07** : Cursor et Nora utilisent des chemins d’auth distincts pour l’exécution Cursor ; la publication réussie **ne prouve pas** que Nora aurait dû passer par le même mécanisme, mais **prouve** que le contenu existe sur GitHub. Le blocage Nora est **côté Studio**, pas côté absence de livrable.

---

## 9. Analyse de la poursuite cognitive (Axe D)

### 9.1 Capacités exposées

D’après `buildCognitivePolicy` (`cognitive-policy.ts`), sur un tour opérationnel standard :

- **`list_project_git_sources`** : **disponible**
- **`read_git_commit`**, **`compare_git_refs`**, **`list_git_directory`** : **disponibles**
- **`read_git_file`** : **disponible** après refus (pas de blocage applicatif observé)
- **`request_consultation_extension`** : **disponible**
- **`read_held_production`** : **absent** (suppression volontaire N07)

### 9.2 Usage réel sur le tour bilan

- **`list_project_git_sources` non invoqué** alors qu’un tour antérieur (14:20Z) sur le même projet avait déjà découvert `arepo_b27e769e-…` — la mémoire de tour n’a pas été réutilisée pour corriger l’argument.
- **Aucun second appel Git** (retry avec `arepo_…`, lecture commit, etc.).
- Checkpoint cognitif : `sufficiency: "SUFFICIENT"`, `inventoryDenied: 1`, `segmentsRun: 1`.
- Budget Git : un seul appel `read_git_file` consommé avant arrêt de la branche d’investigation Git.

### 9.3 Restrictions applicatives

**Aucune restriction applicative** n’empêchait techniquement :

1. `list_project_git_sources` puis `read_git_file` avec `repositoryId` retourné ;
2. ou `read_git_commit` sur le même triplet corrigé.

**D08** : possibilités de poursuite **établies** ; **D09** : arrêt principalement **cognitif / stratégie de tour** (segment unique, suffisance déclarée), **amplifié** par le message d’erreur interprété comme absence de rattachement réel.

**Doctrine** (`nora-adapter.ts`) recommande explicitement `list_project_git_sources` en tête du parcours Git READ — **non suivie** sur ce tour.

---

## 10. Comparaison des chemins d’accès Git

| Chemin | Identité attendue | Résolveur | Même contrôle `gateRead` |
|--------|-------------------|-----------|---------------------------|
| `list_project_git_sources` | — | jointure lien → retourne **`repositoryId` + `fullName`** | non (liste) |
| `read_git_file` | **`repositoryId` string** | `gateRead` par **id interne** | oui |
| `git_native` publish | **`repositoryId`** | match `sources.find(repositoryId)` | via liste |
| Contrat Cursor / `plan_json` | **`repositoryFullName`** | pas d’id interne dans plan | — |
| `realizationReferenceLines` | **fullName** | aucune | — |
| `realization-bilan` contrôle ref `git-file:` | segment[1] passé à `gitRepositoryReadAuthorized` | **même bug** si fullName dans ref | oui |

**Divergence injustifiée** : les surfaces métier et le contexte N07 exposent **`owner/repo`**, alors que D9 conversationnel exige **`arepo_…`**. `list_project_git_sources` est le pont documenté, mais **non imposé** et **non compensé** par le contexte structuré.

**Tests N07** : `bilan-draft.test.ts` valide la présence de `mcleland147/sfia-workspace` dans les lignes, **pas** la résolution vers `repositoryId`. Les tests PG `realization-bilan.pg.test.ts` utilisent systématiquement `git-file:${repositoryId}:…` avec id interne — **ils ne reproduisent pas** le scénario LIVE fullName.

---

## 11. Analyse de la référence de code Cursor (Axe E)

### 11.1 Périmètre d’investigation vs runtime RECETTE

- **RECETTE runtime** : `57307ce68`.
- **Repère déclaré dans le livrable** : branche `docs/atlas-documentation`, commit de base **`f5e2145b091d8219ced64aa584c8e9e4a532524c`**, périmètre `projects/sfia-studio-next/web/`.
- **Publication** : commit **`08070bc0…`** (fichier unique Atlas).

Le livrable décrit notamment branches `sfia/pub-*`, séquence `CREATE_BRANCH → PUBLISH_FILE → OPEN_PR`, etc. Ces éléments correspondent à l’**état du code au repère documentaire** `f5e2145…`, pas nécessairement à chaque détail du candidat `57307ce68`.

**D10/D11** : ce n’est **pas** la cause du refus Git Nora ; c’est une **réserve de qualification contenu** (exactitude archi vs HEAD technique RECETTE). Distinction explicite :

- **Erreur de transmission identité Git Nora** → bloque la preuve utilisateur N07 ;
- **Choix Cursor d’étudier la base `f5e2145` sur branche documentaire** → cohérent avec le contrat (investigation + publication sur `docs/atlas-documentation`) ;
- **Défaut de revue Nora** → conséquence du refus, pas cause racine technique.

### 11.2 Commit production

Vérification GitHub : parent `f5e2145…`, un fichier markdown Atlas, pas de modification applicative dans ce commit.

`observed_git_facts` pour cette tentative : **0 ligne** (pas de D8 post-relecture enregistré).

---

## 12. Analyse du bilan enregistré (Axe F)

**Qualification** : `rqual_fb41277d-c168-4309-9c67-6b0c6e99297a`, empreinte contenu `a2342f27ad0be9eea9c7d05647f432801c91a46bfb29e3b2114b7b27122d6c14`.

**Consulted GIT** (persisté) :

```json
{
  "ref": "git-file:mcleland147/sfia-workspace:atlas/architecture/systeme-documentaire/cycle-publication-git.md@08070bc0760e14540a8504ff1d17c4f5d63ef0b4",
  "kind": "GIT",
  "coverage": "DENIED"
}
```

**Points conformes** :

- Le refus est **conservé DENIED**, non promu en CONSULTED.
- La synthèse mentionne l’échec de lecture directe et le handoff INCOMPLETE.
- Limites Studio : `BILAN_CANONICAL_NO_STUDIO_VERDICT`, etc.

**Points de vigilance** :

- La synthèse attribue le refus au fait que « le dépôt n’est pas rattaché au projet » — **formulation littérale du message d’erreur**, **factuellement inexacte** (rattachement présent, identité argument incorrecte). Impact utilisateur : masque la correction attendue (utiliser `arepo_…` ou lister les sources).
- Bilan enregistré malgré `inventoryDenied: 1` et absence de lecture du livrable — **cohérent** avec la conception (Nora peut réserves), mais **insuffisant** pour N07 behavior proven.

**Review Handoff INCOMPLETE** : limits standard C4 (`NOT_A_D8_QUALIFICATION`) — **ne bloque pas** les outils de lecture Git sur ce tour ; ce n’est **pas** la cause du refus.

---

## 13. Causes confirmées et hypothèses restantes

| ID | Symptôme | Preuve LIVE | Cause | Certitude |
|----|----------|-------------|-------|-----------|
| **C-01** | `read_git_file` DENIED | `nact_7019f460`, ref `git-file:mcleland147/…` | `repositoryId` = fullName | **CONFIRMED** |
| **C-02** | Contexte bilan inutilisable tel quel pour D9 | `realizationReferenceLines` + plan `repositoryFullName` | Pas de `repositoryId` interne transmis | **CONFIRMED** |
| **C-03** | Message « non rattaché » | `gateRead` L82 | Lookup par id uniquement | **CONFIRMED** |
| **C-04** | Pas d’appel GitHub | Chaîne §8 | Échec avant provider | **CONFIRMED** |
| **C-05** | Pas de récupération | Pas de `list_project_git_sources` sur tour | **CONTRIBUTING** — capacité disponible non utilisée | **CONFIRMED** |
| **C-06** | Segment unique | `segmentsRun: 1` | **CONTRIBUTING** — arrêt cognitif | **CONFIRMED** |
| **C-07** | Tests N07 non détectants | `bilan-draft.test.ts` vs tests PG | **CONFIRMED** gap couverture | **CONFIRMED** |
| **H-01** | Permissions GitHub Nora si id corrigé | non exercé | Probablement OK (même dépôt que Cursor) | **HYPOTHESIS** |
| **R-01** | Dépôt détaché / révoqué | SQL ATTACHED/ACTIVE | **RULED OUT** |

---

## 14. Blast radius

| Zone | Impact si non corrigé |
|------|------------------------|
| Bilan réalisation avec refs structurées fullName | **Élevé** — lecture production systématiquement refusée |
| Toute conversation où Nora copie fullName depuis contrat/handoff | **Élevé** |
| `list_project_git_sources` seul | **Faible** — fonctionne |
| Lectures avec `arepo_…` correct | **Aucun** — chemin nominal |
| Isolation projet / gateRead | **À préserver** — ne pas contourner l’ATTACHED |
| Contrats Cursor | **Moyen** — continuent d’émettre fullName |
| Persistance refs bilan `git-file:fullName:…` | **Moyen** — revalidation `gitRepositoryReadAuthorized` incohérente |

---

## 15. Correction minimale recommandée (non implémentée)

**Objectif** : supprimer la divergence **fullName ↔ repositoryId** sans réintroduire `read_held_production`, sans orchestrateur cognitif, sans nouveau registre.

### Option A (prioritaire) — Transmission

Lors de la construction de `realizationReferenceLines` (ou du snippet continuity), **résoudre une fois** le dépôt via `listProjectGitSources` / lien projet et ajouter une ligne explicite :

- `Identifiant source Git projet (repositoryId) : arepo_… — à utiliser pour read_git_file et outils D9.`
- Conserver `Dépôt : owner/repo` pour lisibilité Pilote.

**Invariant** : une seule source de vérité (`project_git_links` + `authorized_repositories`).

### Option B (défense en profondeur) — Résolution propriétaire

Dans `gateRead` (ou résolveur partagé appelé par `readGitFile`), si `repositoryId` **ne matche pas** un id interne mais **matche exactement un seul** `fullName` ATTACHED du projet → mapper vers l’id (message existant dans `publication-reconciliation-proof.ts` : divergence repositoryId/fullName).

**Garde-fous** : un seul candidat ; sinon refus explicite `AMBIGUOUS_REPOSITORY_IDENTITY` (pas « non rattaché »).

### Tests nécessaires (lot correctif)

1. Unit : lignes continuity contiennent `repositoryId` quand dépôt attaché.
2. PG : tour bilan simulé — `read_git_file` avec id issu du contexte → AVAILABLE sur fixture GitHub.
3. PG : argument fullName seul → soit résolution B, soit message d’erreur **distinct** de l’absence de lien.

### Limites résiduelles

- Nora peut toujours choisir de ne pas approfondir après une erreur (**politique cognitive** non modifiée).
- Exactitude documentaire Cursor / repère `f5e2145` vs `57307ce68` reste une **réserve métier** distincte.

---

## 16. Preuves nécessaires au prochain lot

1. Tour bilan LIVE ou PG avec **lecture AVAILABLE** du fichier @ `08070bc0…`.
2. Trace `nora_activity_events` avec ref `git-file:arepo_…:…` et coverage CONSULTED.
3. Absence de régression sur refus réel (projet sans lien / dépôt étranger) — cas S06-07.
4. Rapport de test ciblé référencé dans handoff correctif.

---

## 17. Réserves et verdict

### Contrat d’acceptation diagnostic

| ID | Statut |
|----|--------|
| D01 Tentative LIVE identifiée | **OK** |
| D02 Chronologie bilan | **OK** |
| D03 Appel Git refusé | **OK** |
| D04 Arguments observés vs reconstitués | **OK** (repositoryId = fullName déduit de ref serveur) |
| D05 Condition refus | **OK** — `gateRead` L69-82 |
| D06 Rattachement réel | **OK** — ATTACHED |
| D07 Permissions vs identité | **OK** — distinguées |
| D08 Poursuite possible | **OK** |
| D09 Arrêt qualifié | **OK** — facteur cognitif + message trompeur |
| D10 Référence code Cursor | **OK** — `f5e2145` base documentaire |
| D11 Écart code étudié / RECETTE | **OK** — réserve documentaire |
| D12 Bilan vs traces | **OK** — DENIED conservé ; libellé métier imprécis |
| D13 Limites tests N07 | **OK** |
| D14 Correction minimale | **OK** — §15 |
| D15 Aucune mutation hors handoff | **OK** |
| D16 Handoff distant | **à confirmer après publication** |

### Verdict diagnostic

**ROOT CAUSE CONFIRMED — READY FOR CORRECTIVE DELIVERY REVIEW**

Cause racine technique : **divergence d’identité Git** entre le contexte de bilan N07 (`repositoryFullName` / `owner/repo`) et le paramètre `repositoryId` exigé par `gateRead`, produisant un faux « dépôt non rattaché » sans appel GitHub.

### Verdict programme (inchangé)

- **N07 BLOCKED** — CORRECTION REQUIRED
- **N08 IN PROGRESS — BLOCKED ON N07**
- **R5 IN PROGRESS · ML5 OPEN · R6 NOT STARTED**
- **NO RELEASE · STABLE NOT AVAILABLE · NOT ADOPTED**

---

*Fin du Review Pack FULL — cycle Audit N07 second échec LIVE Atlas.*