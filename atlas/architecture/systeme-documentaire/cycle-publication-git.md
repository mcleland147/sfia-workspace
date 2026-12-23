# Cycle de publication documentaire vers Git

## 1. Synthèse d’orientation

Ce document décrit le **cycle de publication** d’un document interne Studio (révision D4 `AVAILABLE`) vers un dépôt GitHub autorisé, et la façon dont Studio **enregistre** — ou non — le lien révision ↔ artefact Git. Il complète `v1.md` §6 et le parcours D4 interne (`parcours-revision-concurrence-interruption.md`), sans les remplacer.

**Repère de code** : dépôt `mcleland147/sfia-workspace`, branche de travail `docs/atlas-documentation`, commit de base observé au début de la mission : `f5e2145b091d8219ced64aa584c8e9e4a532524c`. L’implémentation vise `projects/sfia-studio-next/web/`.

**Qualification des affirmations**

| Tag | Signification |
|-----|----------------|
| **CODE** | Mécanisme lu dans le code source cité ; pas une preuve de déploiement. |
| **TEST-ÉCRIT** | Scénario présent dans un fichier de test ; **non exécuté** pendant cette mission. |
| **ATLAS-CTX** | Document Atlas / fonctionnel ; ne prouve pas le runtime. |
| **DÉDUCTION** | Enchaînement logique à partir de **CODE** ; à confirmer par tests exécutés ou observation. |

**Fil conducteur**

1. Une **révision documentaire** (`document_revisions`, statut `AVAILABLE`) est distincte d’une **tentative d’effet** Git (`effect_attempts`, `kind = GIT_PUBLICATION`).
2. Le parcours nominal documentaire : **préparation** (`PREPARED`) → **mandat D6** (`AUTHORIZED`) → **exécution** (`DISPATCHED` → `COMPLETED` ou états d’erreur / incertitude) → **référence D8** (`document_publication_refs`) corrélée à la tentative.
3. L’**historique affiché au Pilote** (outil Nora / API) s’appuie sur les lignes `document_publication_refs` et des projections en lecture seule ; l’absence de ligne **n’établit pas** l’absence d’un fichier sur Git (**CODE** dans `listRecordedDocumentPublications`).
4. Après évolution du document, une **nouvelle publication** est une **nouvelle tentative** (nouvelle `correlationKey` en principe) ; les publications antérieures restent en historique tant qu’elles ne sont pas supprimées de la base (**CODE** schéma + `listRecordedDocumentPublications`).
5. Il n’existe pas, dans le code consulté, de parcours d’**enregistrement rétroactif** d’une publication Git déjà observée sans repasser par `preparePublication` (**ATLAS-CTX** `v1.md` §6.2 aligné avec **CODE**).

---

## 2. Carte du parcours et points d’entrée

```mermaid
flowchart TB
  subgraph d4 ["D4 — document interne"]
    Rev["document_revisions (AVAILABLE)"]
    Doc["documents"]
  end
  subgraph prep ["Préparation D7"]
    PP["preparePublication"]
    Insp["buildInspection — diff distant"]
    Plan["PublicationPlan + fingerprint"]
  end
  subgraph d6 ["D6 — mandat"]
    AP["authorizePublication / admitConversationalPublicationMandate"]
    HD["human_decisions (GIT_PUBLICATION_MANDATE)"]
  end
  subgraph exec ["Exécution D7 / D9"]
    DP["dispatchPublication"]
    Steps["CREATE_BRANCH → PUBLISH_FILE → OPEN_PR"]
    Facts["observed_git_facts"]
  end
  subgraph d8 ["Traçabilité Studio"]
    Ref["document_publication_refs"]
    Hist["listRecordedDocumentPublications / listProjectPublications"]
  end
  subgraph api ["HTTP (exemples)"]
    R1["POST …/git/publications/prepare"]
    R2["POST …/…/authorize"]
    R3["POST …/…/dispatch"]
    R4["GET …/git/publications"]
    R5["POST …/git/effects/:id/reconcile"]
  end

  Doc --> Rev
  Rev --> PP
  PP --> Insp --> Plan
  Plan --> AP --> HD
  HD --> DP --> Steps --> Facts
  DP --> Ref
  Ref --> Hist
  R1 --> PP
  R2 --> AP
  R3 --> DP
  R4 --> Hist
  R5 --> DP
```

| Étape | Symbole / route | Rôle |
|-------|-----------------|------|
| Préparation | `effect-service.ts` — `preparePublication` ; `POST …/git/publications/prepare/route.ts` | Verrouille révision, chemin, branche cible, branche de publication, `baseSha`, contenu, inspection (diff), empreintes ; crée `effect_attempts` en `PREPARED`. **CODE** |
| Mandat | `authorizePublication` ; `conversation-publication-authority.ts` — `admitConversationalPublicationMandate` ; `POST …/authorize/route.ts` | Exige concordance `inspectionFingerprint` ; crée décision `GIT_PUBLICATION_MANDATE`. **CODE** |
| Dispatch | `dispatchPublication` ; `POST …/dispatch/route.ts` | Claim exclusif, étapes Git via provider, preuves avant `COMPLETED`. **CODE** |
| Réconciliation | `reconcileAttempt` ; `POST …/git/effects/[attemptId]/reconcile/route.ts` | Relecture distante, reprise / `AMBIGUOUS` ; peut compléter un `COMPLETED` historique sans recréer de PR. **CODE** |
| Historique document | `d4-read-tools.ts` — `listRecordedDocumentPublications` (outil Nora `read_project_document_revision`) | Liste les enregistrements Studio pour un `documentId`, filtre optionnel `revisionId`. **CODE** |
| Historique projet | `publication-projection-service.ts` — `listProjectPublications` ; `GET …/git/publications/route.ts` | Agrège refs + tentatives + faits Git observés. **CODE** |

---

## 3. Identifiants et relations observables

### 3.1 Tables principales (**CODE** — `schema.ts`)

| Entité | Table / colonnes clés | Lien |
|--------|----------------------|------|
| Document | `documents.id` | Porte les révisions. |
| Révision publiée | `document_revisions.id`, `contentMarkdown`, `status` | Référencée par `document_publication_refs.revision_id`. |
| Tentative | `effect_attempts.id`, `kind`, `status`, `correlation_key`, `fingerprint`, `plan_json`, `result_json` | Une publication réussie → `COMPLETED` ; `correlation_key` unique par `(pilot, project, correlation_key)`. |
| Référence publication | `document_publication_refs` : `document_id`, `revision_id`, `repository_id`, `target_path`, `target_branch`, `base_sha`, `head_sha`, `pr_number`, `status`, `effect_attempt_id` | `head_sha` = SHA de **commit** documentaire enregistré, pas blob (**CODE** commentaire `d4-read-tools.ts`). |
| Faits observés | `observed_git_facts` : `fact_kind` (`BRANCH`, `COMMIT`, `PR_OPEN`, …), `sha`, `pr_number` | Liés à `attempt_id`. |

Contrainte notable : index unique partiel `document_publication_refs_effect_attempt_uidx` sur `effect_attempt_id` (non NULL) — **une ref D8 par tentative**, pas de double enregistrement sur la même tentative (**CODE**).

### 3.2 Empreintes et corrélation (**CODE** — `fingerprint.ts`, `preparePublication`)

- `revisionContentFingerprint` : SHA-256 du markdown de la révision.
- `inspectionFingerprint` : fige révision, chemin, `baseSha`, contenus base/proposé et diff unifié.
- `publicationEffectFingerprint` : empreinte du plan (dépôt, branches, étapes, inspection, mode provider éventuel).
- `correlationKey` : idempotence de **prepare** — si une tentative existe déjà pour la même clé, `preparePublication` renvoie la tentative existante **seulement si** le fingerprint est identique ; sinon `PAYLOAD_MISMATCH` (**TEST-ÉCRIT** `git-collaboration.pg.test.ts` « B2: correlationKey payload mismatch »).

Branche de publication : dérivée de `correlationKey` (`sfia/pub-{hash16}`) sauf si le Pilote impose un nom explicite (`resolvePublicationBranchName`). **CODE**

### 3.3 Séquence d’étapes Git (**CODE** — `publication-steps.ts`)

Séquence contractuelle unique : `CREATE_BRANCH` → `PUBLISH_FILE` → `OPEN_PR`. Avant `COMPLETED`, `assertPublicationEffectProof` exige notamment `filePublished`, un `commitSha` distinct de `baseSha` seul, et preuve PR distante si `OPEN_PR` est dans le plan.

---

## 4. Parcours nominal (lecture statique)

### 4.1 Préparation et inspection

1. `preparePublication` vérifie projet, révision `AVAILABLE`, politique de chemin (`classifyPublicationPath` — `domains/integrations/path-policy.ts`), dépôt rattaché.
2. `buildInspection` lit le fichier distant sur la branche **cible** (`targetBranch`) au `baseSha` figé ; classe le diff : `CREATE`, `MODIFY`, `UNCHANGED`, ou états bloquants (`REF_STALE`, `FORBIDDEN`, …). **CODE**
3. Seuls `CREATE`, `MODIFY`, `UNCHANGED` permettent l’autorisation (`inspectionAllowsAuthorization`).

### 4.2 Autorisation et dispatch

1. `authorizePublication` refuse si l’empreinte d’inspection fournie ne correspond pas au plan (relecture Pilote requise).
2. `dispatchPublication` :
   - refuse si révision plus `AVAILABLE` ou contenu ≠ empreinte du plan (**REQUIRES_REQUALIFICATION**) ;
   - refuse si `HEAD` de `targetBranch` ≠ `plan.baseSha` (**REQUIRES_REQUALIFICATION**, **TEST-ÉCRIT** « AT-14: stale HEAD ») ;
   - écrit le fichier sur **`publicationBranch`**, pas directement sur `targetBranch` (**CODE** `putFileContents`) ;
   - ouvre ou retrouve une PR vers `targetBranch` avec marqueur `sfia-publication:{correlationKey}` ;
   - transaction `commitPublicationCompletion` : passage `COMPLETED` + insert/update `document_publication_refs`. **CODE**

### 4.3 Fusion (hors « publication » mais liée)

`prepareMerge` / `dispatchMerge` sont des tentatives `GIT_MERGE` distinctes, corrélées via `publicationAttemptId` et `publicationRefId` dans le plan de merge (**CODE**). La publication enregistrée peut passer à `MERGED` après merge et reconcile (**CODE** `reconcileAttempt` sur tentative `COMPLETED`).

---

## 5. Historique côté Pilote

### 5.1 Par document

`listRecordedDocumentPublications(pilotId, documentId, { revisionId?, limit? })` :

- Retourne jusqu’à 20 lignes, tri `updated_at` décroissant.
- Chaque ligne : `revisionId`, `targetPath`, `targetBranch`, `commitSha` (= `head_sha`), branche de publication lue depuis `detail_json.publicationBranch`, `currentAccess` (`accessible` / `detached` / `unavailable` / `not_established`).
- Messages explicites : enregistrement historique ; présence actuelle du fichier **non vérifiée** ; commit ≠ blob. **CODE**

Exposé à Nora via l’outil `read_project_document_revision` (section `publications` du payload). **CODE**

### 5.2 Par projet

`listProjectPublications` joint refs, dépôts, tentatives et faits (publication + merge corrélé). Ne traite pas une PR ouverte comme merge vérifié (**CODE** commentaire en tête de fichier).

### 5.3 Écart Git ↔ Studio (**ATLAS-CTX** + **CODE**)

`v1.md` §6.1 et §6.2 décrivent le cas V2 : fichier repéré sur Git sans ligne Studio. Le code **ne fournit pas** d’API pour créer une `document_publication_refs` sans effet `GIT_PUBLICATION` associé : `preparePublication` déclencherait une nouvelle publication. **DÉDUCTION** cohérente avec l’échange rapporté dans **ATLAS-CTX**.

---

## 6. Évolution du document après une première publication

### 6.1 Nouvelle révision interne

La conservation D4 produit une nouvelle ligne `document_revisions` ; les anciennes restent (**ATLAS-CTX** / parcours révision). Cela **n’invalide pas** automatiquement les refs de publication ni les branches Git existantes (**DÉDUCTION** : pas de trigger consulté sur `document_revisions` vers `document_publication_refs`).

Nora est instruite qu’« une nouvelle révision interne n’invalide pas à elle seule un contrat » (`nora-adapter.ts`) — portée conversationnelle, pas une garantie Git. **CODE**

### 6.2 Republication vers le même chemin logique

Scénario typique (enchaînement **CODE**, non couvert par un test unique « rev2 même chemin » identifié) :

1. Première publication : `revisionId = R1`, `correlationKey = K1`, PR depuis branche `sfia/pub-…`, fichier à `targetPath`.
2. Le document évolue → révision `R2` `AVAILABLE`.
3. Deuxième publication : nouvel appel `preparePublication` avec `revisionId = R2`, **`correlationKey` nouvelle** `K2` (mission Nora / panel), même `targetPath` et souvent même `targetBranch`.
4. `buildInspection` compare le contenu de `R2` au fichier sur `targetBranch` au `baseSha` courant : en général **`MODIFY`** si la première PR est fusionnée et le chemin existe sur la base ; **`CREATE`** si le chemin n’existe pas encore sur la branche cible au SHA figé. **CODE**
5. Nouvelle branche de publication (hash de `K2`) ; nouveau commit sur cette branche ; nouvelle PR ; **nouvelle ligne** `document_publication_refs` liée à la nouvelle tentative. **CODE**
6. `listRecordedDocumentPublications` peut renvoyer **plusieurs** entrées pour le même `documentId` (éventuellement `revisionId` différents) — **TEST-ÉCRIT** `contract-documentary-foundation.pg.test.ts` (publications multiples, pagination, filtre `revisionId`).

### 6.3 Même corrélation, contenu ou cible changé

Rejouer `preparePublication` avec la même `correlationKey` mais un `targetPath` ou une révision différente → `CONFLICT` / `PAYLOAD_MISMATCH`. **TEST-ÉCRIT**

### 6.4 Republication sans changement de contenu

Si le contenu distant sur la branche cible au `baseSha` est **identique** à la révision, inspection `UNCHANGED` — autorisation possible, mais le dispatch écrit tout de même via `PUBLISH_FILE` sur la branche de publication (sauf requalification pour HEAD périmé). Intérêt métier limité ; risque de PR redondante. **DÉDUCTION**

### 6.5 Ce qui n’est pas garanti par le code consulté

- Pas de règle unique « la publication active » par chemin : plusieurs refs coexistent.
- Pas de mise à jour automatique de `head_sha` sur une ref ancienne quand une publication plus récente fusionne sur `targetBranch` (les refs restent des instantanés de tentative).
- Vérification octet-à-octet post-merge entre révision Studio et blob sur `targetBranch` : hors chemin `commitPublicationCompletion` ; reconcile compare surtout `plan.contentMarkdown` à la branche de **publication**. **CODE** `reconcileAttempt` (lecture sur `publicationBranch`).

---

## 7. Échecs, incertitude et reprise

| Situation | Comportement observé (**CODE**) | Référence test **TEST-ÉCRIT** |
|-----------|----------------------------------|-------------------------------|
| Double dispatch concurrent | Un seul claim ; mutations SCRIPTED bornées | `git-collaboration.pg.test.ts` « B2: concurrent dispatch » |
| `DISPATCHED` sans reprise HTTP directe | `CONFLICT` — reconcile / `AMBIGUOUS` requis | id. « B2 fencing », « B4 » perte ACK |
| PR illisible à distance | `AMBIGUOUS`, pas de `createPR` aveugle | id. « B4/AT-15 », reconcile PR unreadable |
| Provider plan ≠ live | `REQUIRES_REQUALIFICATION` ou préservation `COMPLETED` historique | `reconcileAttempt` ML4-REC-01 |
| Révision modifiée après prepare | `REQUIRES_REQUALIFICATION` au dispatch | logique `dispatchPublication` |
| Mandat révoqué | `ACCESS_DENIED` au dispatch | « B1: revoked decision » |

`reconcileAttempt` sur publication `COMPLETED` peut **mettre à jour** `document_publication_refs.status` / `prCurrentState` sans recréer de PR (**CODE** § refresh COMPLETED historique).

---

## 8. Architecture cible vs implémentation

| Sujet | **ATLAS-CTX** (`v1.md` §5–6) | **CODE** (constat) |
|-------|------------------------------|---------------------|
| Séparation conservation / publication | Distinctes ; pas de preuve croisée automatique | D4 mutation séparée de `GIT_PUBLICATION` |
| SHA commit vs blob | Ne pas confondre | `head_sha` = commit ; reconcile note `contentBlobSha` séparément |
| Historique Studio vs Git | Absence enregistrée ≠ absence Git | Explicité dans `listRecordedDocumentPublications` |
| Cycle exact prepare → Git → PR → enregistrement | Question ouverte §9.6 | Enchaînement implémenté D7/D8 comme ci-dessus |
| Rattachement rétroactif sans republication | Question ouverte §9.7 | **Non trouvé** dans le code consulté |
| Choix explicite de la révision publiée | Question ouverte §9.8 | `revisionId` obligatoire à `prepare` ; cible documentaire Nora : `publication-document-target.ts` |

---

## 9. Couverture des tests (consultés, non exécutés)

| Fichier | Thèmes pertinents |
|---------|-------------------|
| `tests/integration/git-collaboration.pg.test.ts` | Nominal, concurrence, corrélation, stale HEAD, merge lié, reconcile, perte ACK, chemins refusés |
| `tests/integration/contract-documentary-foundation.pg.test.ts` | `listRecordedDocumentPublications`, pagination, accès détaché |
| `tests/integration/documentary-merge-corrections.pg.test.ts` | Cohérence `publicationRefId` après corrections merge |
| `tests/integration/publication-nora-cloture.pg.test.ts` | Chemin conversationnel `d7.prepare_publication`, reconcile |
| `tests/integration/publication-target-post-uat.pg.test.ts` | Résolution document/révision pour publication |
| `tests/unit/publication-steps.test.ts` | Validation séquence d’étapes |
| `tests/unit/path-policy.test.ts` | Politique de chemins publiables |

Aucun de ces tests n’a été exécuté dans le cadre de cette mission.

---

## 10. Risques, limites et questions ouvertes

1. **Lecture statique uniquement** : concurrence réelle multi-instance, interruptions réseau mid-flight et comportement UI ne sont pas établis ici.
2. **Historique partiel** : limite 20 publications par requête ; troncature signalée (`partial`).
3. **Contenu sur branche cible après merge** : la traçabilité Studio pointe vers commit de la tentative de publication ; la continuité sur `targetBranch` dépend du merge et de l’historique Git, non revalidée automatiquement contre la révision dans ce parcours.
4. **Republication même chemin** : absence d’unicité `(document_id, target_path)` en base — risque de multiplicité de PR/branches ; gouvernance Pilote requise (**DÉDUCTION**).
5. **SCRIPTED vs REAL** : reconcile refuse d’attribuer des preuves si le mode provider a divergé (**CODE**).

Questions laissées ouvertes pour décision produit / gouvernance :

- Faut-il un rattachement rétroactif sans effet Git ?
- Quelle présentation Pilote lorsque plusieurs refs pointent vers le même `targetPath` ?
- Faut-il exiger une relecture inspection systématique après merge avant de considérer le contenu « adopté » sur `targetBranch` ?

---

## 11. Références croisées

| Document / symbole | Usage |
|--------------------|--------|
| `atlas/architecture/systeme-documentaire/v1.md` | Frontières fonctionnelles, exemple V2 — **ATLAS-CTX** |
| `atlas/architecture/systeme-documentaire/parcours-revision-concurrence-interruption.md` | Révisions internes D4 — **ATLAS-CTX** |
| `projects/sfia-studio-next/web/src/domains/execution/effect-service.ts` | Cœur prepare / authorize / dispatch / reconcile — **CODE** |
| `projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts` | Historique publications document — **CODE** |
| `projects/sfia-studio-next/web/src/db/schema.ts` | Schéma `document_publication_refs`, `effect_attempts` — **CODE** |

---

## 12. Métadonnées de mission

| Champ | Valeur |
|-------|--------|
| Contrat | `tctr_abcd5fd4-7e18-4d6b-bffc-fba87a0fe031` |
| Tentative | `efx_7bf027dd-7ba2-4700-9395-3390aa698cdf` |
| Commit de base `docs/atlas-documentation` (début) | `f5e2145b091d8219ced64aa584c8e9e4a532524c` |