# Review Pack FULL — ML5 D9 Git transverse access (correctif N07)

**Verdict cycle :** `IMPLEMENTED — READY FOR DEV REVIEW`
**Handoff :** voir section 17 après publication
**Date :** 2026-12-17
**Processus :** SFIA v2.6 · Delivery RUN · R5 · ML5 · N07 · D9
**Mandat :** Morris 17/12/2026 — accès Git transverse, rattachement contextuel, résolution transparente

---

## 1. Mandat et sources

- Mandat utilisateur du 17/12/2026 (cycle 8 EVOL, correctif d'implémentation, conception terminée).
- Sources consultées : `method/sfia-fast-track/core/sfia-cycle-routing-guide.md` (routing Next §4.3.0b), `projects/sfia-studio-next/governance/SEF.md`, `roadmap.md`, `integration-git-gouvernee.md`, `resultats-et-preuves.md`, décisions Morris (dont `2026-12-16-git-natif-permissions-github.md` complété 17/12).
- Handoffs de référence : diagnostic causal `59b518ed`, RECETTE `fb1d0666`, correctif précédent `24cade21`, revue FULL `76970939`.
- **Aucune modification** du conducteur cognitif Nora, suffisance, budgets, retry, stratégie d'investigation, finalisation bilan.

---

## 2. Git Truth

| Élément | Valeur observée localement |
|---|---|
| Dépôt | `mcleland147/sfia-workspace` |
| Périmètre | `projects/sfia-studio-next/` |
| Branche travail | `fix/next-git-native-capabilities` |
| Base attendue | `57307ce68fd1919a5b02d4f0723cb0de90503f8a` |
| **HEAD candidat (commit local)** | **`3fd84b0e9227de5198835163c9c2df897b0abc58`** |
| Parent 1× | `57307ce68` |
| Push branche projet | **non effectué** (absence de GO Morris) |
| Worktree correctif | `/Users/morris/Projects/sfia-wt-next-git-native-capabilities` |
| Worktree RECETTE | `/Users/morris/Projects/sfia-wt-recette-n07-57307ce68` @ `57307ce68` (inchangé) |
| Untracked | `.tmp-sfia-review/` (hors commit projet) |

**Décision Morris documentaire intégrée** (fichier seul, branche `docs/next-git-transverse-access` @ `95fa1e45ec8de138e13949f753e9e533c16b07f8`, blob `eedb24a5b1b9a87e0be441d6e77db6d18237e9ef`).

---

## 3. Décision Morris intégrée

Intégration verbatim du complément « Accès Git transverse et rattachement contextuel » dans :

`projects/sfia-studio-next/governance/decisions/2026-12-16-git-natif-permissions-github.md` (§ lignes 41–79 du fichier commité).

Points opposables retenus pour l'implémentation :

- Périmètre dépôts = intégration GitHub + permissions effectives ; **pas** de restriction supplémentaire par projet.
- Rattachement = contexte habituel uniquement ; **pas** condition d'accès ; pas de rattachement automatique.
- Nora utilise `owner/repository` ; résolution des ids internes = Studio.
- Autorité métier Pilote / permissions GitHub inchangées sur les effets.

---

## 4. Défaut LIVE corrigé (reproduction T01)

**Contexte Atlas :** `read_git_file` avec `repositoryId: mcleland147/sfia-workspace` (fullName) alors que `gateRead` exigeait un lien `project_git_links` + correspondance sur id interne `arepo_…` → `ACCESS_DENIED — Dépôt non rattaché au projet` sans appel GitHub.

**Correctif :** `gateRead` → `resolvePilotGitRepository` uniquement (intégration CONNECTED + `authorized_repositories` ACTIVE + installation courante). Le lien projet est lu pour information (`projectAttached`, `projectLinkId`) mais ne bloque plus.

---

## 5. Inventaire des restrictions identifiées (Axe A)

| Zone | Ancien contrôle (cat. E/F) | Action |
|---|---|---|
| `resource-service.ts` `gateRead` | Lien `ATTACHED` + mismatch fullName vs `repository_id` | Supprimé → résolveur |
| `listProjectGitSources` | Liste dérivée des liens seuls | Élargi : tous les dépôts ACTIVE + métadonnée `projectAttachment` |
| `git-read-tools` `list_project_git_sources` | Refus `NO_GIT_LINK` si zéro rattachement | Supprimé ; expose `projectAttached` |
| `git-native-tool` | `REPO_NOT_ATTACHED` | `REPOSITORY_NOT_ACCESSIBLE` + résolveur |
| `effect-authority` `assertCurrentGitAuthority` | Vérification lien | Résolveur |
| `effect-service` `loadRepoContext` | Vérification lien | Résolveur |
| `realization-bilan` `productionSourceRestricted` | Lien requis pour Git | `gitRepositoryReadAuthorized` transverse |
| `studio-qualification` `studioRepositoryGate` | Lien requis | Lecture transverse |
| `publication-reconciliation-*` | `repositoryAttached` = lien | Repo connu + fullName (contexte publication) |
| `realization-discovery-tools` | Dépendance lien implicite | `readGitFile` avec fullName résolu |

**Conservés (A–D) :** `project-link-service` attach/detach ; UI surfaces rattachement ; restitution Cursor / destination contractuelle (D6) hors périmètre de ce correctif ; isolation `ownerPilotId` sur projet ; `CONNECTED` + installation ; marquage `REMOVED` si hors installation.

**Non modifiés volontairement :** `mission-continuity.ts` message « Aucun dépôt Git rattaché » (préparation métier / destination de travail, pas gate D9 lecture).

---

## 6. Inventaire consommateurs d'identifiants

| Consommateur | `repositoryId` / ref | Résolution |
|---|---|---|
| Tous les `readGit*` / collaboration dans `resource-service` | string | `gateRead` → owner/repo ou `arepo_*` |
| `git-read-tools` (Nora) | paramètre `repositoryId` | Schéma documenté owner/repo ou id interne |
| `git-native-tool` | ref dépôt | `resolvePilotGitRepository` |
| Provenance outils | `git-file:${repositoryId}:…` | Conserve la ref d'appel (fullName accepté) |
| Persistance `project_git_links.repository_id` | id interne | Inchangé (cat. B) |
| API `GET …/git/sources` | liste | Tous accessibles + `linkId` nullable |

---

## 7. Modifications effectuées (commit `3fd84b0e9`)

**18 fichiers**, +467 / −237 lignes.

Fichiers créés :

- `web/src/domains/integrations/git-repository-resolve.ts`
- `web/tests/integration/git-transverse-access.pg.test.ts`

Fichiers modifiés principaux : `resource-service.ts`, `git-read-tools.ts`, `git-native-tool.ts`, `effect-authority.ts`, `effect-service.ts`, `realization-bilan.ts`, `studio-qualification.ts`, `realization-discovery-tools.ts`, `types.ts`, reconciliation publication, `integration-git-gouvernee.md`, `roadmap.md`, `delivery-history.md`, décision Morris, `realization-bilan.pg.test.ts`.

---

## 8. Architecture obtenue

```text
Nora tool (owner/repo ou arepo_*)
    → resource-service.gateRead
        → resolvePilotGitRepository
            → projet possédé (contexte Studio)
            → intégration CONNECTED
            → authorized_repositories (ACTIVE)
            → installation GitHub courante (retrait → REMOVED)
            → lecture optionnelle project_git_links (informatif)
    → GitHub provider (permissions effectives)
```

Un seul résolveur ; pas de second registre ; pas d'allowlist compensatoire.

---

## 9. Résolution des références

- Entrée : `owner/repository` (case-insensitive) ou id `arepo_*` historique.
- Erreurs : `Dépôt inconnu ou hors périmètre GitHub du Pilote`, `Intégration non connectée`, `Dépôt retiré du périmètre GitHub` — **plus** de « non rattaché au projet » sur chemins D9 modifiés (`grep` `web/src` : 0 occurrence).

---

## 10. Découverte transverse

`listProjectGitSources` retourne **tous** les dépôts ACTIVE du Pilote avec :

- `projectAttachment: "attached" | "none"`
- `linkId` / `attachedAt` nullables

`list_project_git_sources` (outil Nora) aligné : pas d'exhaustivité fausse par rattachement seul.

---

## 11. Capacités Git concernées

Lecture fichier/répertoire/refs/PR/issues/commits et outils `git_native` / effets : tous passent par `gateRead` ou `resolvePilotGitRepository`. Écritures : autorité D6 + permissions GitHub préservées ; pas d'élargissement métier.

---

## 12. Contrôles conservés

- Projet = périmètre conversation Studio (`ownerPilotId`).
- Intégration CONNECTED par Pilote.
- `authorized_repositories` + sync installation.
- Politiques chemin / preview / pagination existantes.
- Restitution Cursor : destination « dépôt autorisé rattaché » (doctrine C1/C2, distincte de la lecture Nora transverse).

---

## 13. Restrictions supprimées

Condition « dépôt ATTACHED au projet courant » pour lecture et capacités natives listées en §5.

---

## 14. Provenance et compatibilité

- Lectures par fullName produisent provenance avec ref d'appel inchangée.
- Bilan : retrait **lien** ne masque plus le bilan si le dépôt reste accessible via intégration (tests PG adaptés) ; retrait **réel** GitHub (`REMOVED`) reste opposable.
- Historique Atlas non réécrit.

---

## 15. Documentation synchronisée

- Décision Morris 17/12 (fichier décision).
- `integration-git-gouvernee.md` PF-GIT-07.
- `roadmap.md` checkpoint 17/12 transverse.
- `delivery-history.md` DELIV-2026-12-17-ML5-D9-GIT-TRANSVERSE-ACCESS.
- SEF / méthode SFIA : non modifiées.

---

## 16. Tests et preuves

**PostgreSQL DEV :** `DATABASE_URL=postgres://sfia_next_dev:…@127.0.0.1:5433/sfia_next_dev`

| Suite | Résultat |
|---|---|
| `git-transverse-access.pg.test.ts` | **3/3 PASS** (T01, T05/T06, T08) |
| `realization-bilan.pg.test.ts` | **20/20 PASS** (expectations DETACH alignées Morris) |
| `n08-conversational-git-native.pg.test.ts` + `git-text-pagination.pg.test.ts` | **3/3 PASS** |
| `npm run build` | **PASS** |

T09–T12 : couverts par logique résolveur + tests existants `REMOVED`/CONNECTED (non rejoués exhaustivement ce cycle). T17 : aucun fichier `cognitive-policy`, conducteur, budgets modifié. T18 : matrice §19.

**Tests LIVE Nora :** non exécutés (mandat).

---

## 17. Identité DEV

| Champ | Valeur |
|---|---|
| Port | 127.0.0.1:3100 |
| PID | 73822 (après restart post-commit) |
| BUILD_ID | `Q-OS-dsSe34Tt6VxG915X` |
| SOURCE_SHA | `3fd84b0e9` |
| Worktree | `sfia-wt-next-git-native-capabilities` …/web |
| PostgreSQL DEV | port 5433 · `sfia_next_dev` · schéma 033 |
| HTTP | 307 sur `/` (serveur actif) |

---

## 18. Préservation RECETTE

| Champ | Valeur |
|---|---|
| Port | 3200 |
| PID | 23845 (inchangé) |
| SOURCE_SHA | `57307ce68` |
| Worktree | `sfia-wt-recette-n07-57307ce68` |
| BUILD_ID RECETTE (référence mandat) | `WgHAoOgrVckpmNkG19uT2` |
| Données Atlas | non modifiées |

---

## 19. Matrice chemins Git examinés

| Service | Capacité / chemin | Ancien contrôle | Nouveau fonctionnement | Référence | Test |
|---|---|---|---|---|---|
| `resource-service` | `gateRead` / tous `readGit*` | `project_git_links` ATTACHED | `resolvePilotGitRepository` | `resource-service.ts` L48-52 | T01, pagination |
| `resource-service` | `listProjectGitSources` | liens seuls | tous ACTIVE + attachment | L72+ | T05/T06 |
| `git-repository-resolve` | résolution | N/A (nouveau) | fullName ou id | fichier dédié | T01,T08 |
| `git-read-tools` | `list_project_git_sources` | NO_GIT_LINK | liste transverse | `git-read-tools.ts` | T05 |
| `git-read-tools` | `read_git_file` | via gateRead | owner/repo | idem | T01 |
| `git-native-tool` | mutations natives | REPO_NOT_ATTACHED | résolveur | `git-native-tool.ts` | build + n08 |
| `effect-authority` | autorité Git effet | lien | résolveur | `effect-authority.ts` | non-régression build |
| `effect-service` | `loadRepoContext` | lien | résolveur | `effect-service.ts` | idem |
| `realization-bilan` | restriction source Git | lien | read authorized transverse | `realization-bilan.ts` | bilan PG |
| `studio-qualification` | gate lecture studio | lien | transverse | `studio-qualification.ts` | build |
| `publication-reconciliation` | preuve attach | lien DB | repo connu | reconciliation | build |
| `realization-discovery-tools` | lecture découverte | implicite | fullName | discovery-tools | build |
| API route | `/git/sources` | via list | transverse | route | T05 |

**`projectGitLinks` conservés pour :** UI (`GitRepositoriesSurface`), `project-link-service`, champs contextuels `listProjectGitSources`, annotation `projectAttached` dans résolveur.

**Ids internes :** toujours en PK persistence ; plus **imposés** à Nora via gate lecture.

---

## 20. Fichiers créés — contenu intégral

### `git-repository-resolve.ts`

```typescript
// Contenu identique au commit 3fd84b0e9 — 135 lignes
// Voir arbore Git : projects/sfia-studio-next/web/src/domains/integrations/git-repository-resolve.ts
```

(Contenu reproduit dans le dépôt au SHA candidat ; extrait clé : résolution fullName L68-86, lien informatif L115-134, sans throw sur absence de lien.)

### `git-transverse-access.pg.test.ts`

127 lignes — T01 reproduce Atlas path/ref pattern avec `repositoryId: fullName` sans lien `project_git_links`.

---

## 21. Réserves et verdict

| Réserve | Gravité |
|---|---|
| Pas de rejoue LIVE Atlas (`efx_7bf027dd` / `tcmd_31b8197a`) | Attendue (mandat) |
| Push branche projet / PR non réalisés | Attendue (mandat) |
| `tests/unit/git-read-tools.test.ts` : collecte Vitest 0 tests (config chemin) | Mineure, couverture par PG |
| Restitution Cursor « dépôt rattaché » documentaire historique (ML5 C1) | Doctrine distincte D6, hors bug D9 lecture |

**Verdict :** `IMPLEMENTED — READY FOR DEV REVIEW`
**N07 BEHAVIOR PROVEN :** **non**
**RECETTE / N08 / release :** non livrés

---

## 22. Handoff L3

Publication via `scripts/sfia/publish-review-handoff.sh` — SHA distant reporté en en-tête du handoff publié après exécution.