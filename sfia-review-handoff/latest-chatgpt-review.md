# Review Pack FULL — N07 correction de l'investigation et du bilan

- Date : 17/12/2026
- Cycle : Delivery projet — RUN — Standard
- Capacité : N07 — Résultats et preuves
- Jalon : R5 IN PROGRESS · ML5 OPEN · R6 NOT STARTED
- Produit poussé / PR / RECETTE / LIVE : non
- Verdict : **IMPLEMENTED WITH RESERVES — DEV REVIEW REQUIRED**

Aucun fichier source nouveau. Le diff complet est le commit local `57307ce68fd1919a5b02d4f0723cb0de90503f8a` (23 fichiers, +387 / −487). Les sections ci-dessous reprennent les contrats modifiés.

---

## 1. Mandat et qualification

GO Morris de correction d'implémentation. Pas de nouvelle doctrine, pas de nouvel orchestrateur, pas de séquence de lecture imposée, pas de repli applicatif D8 vers D9. Nora conduit l'investigation. Studio fournit les identités, les capacités déjà construites, l'intégrité et la persistance.

Diagnostic de référence : `sfia/review-handoff` @ `a1c51db1049d53e9cf4faa93db08643b5316e2ab`.

## 2. Git Truth

| Élément | Valeur |
|---|---|
| Dépôt | `mcleland147/sfia-workspace` |
| Worktree de construction | `/Users/morris/Projects/sfia-wt-next-git-native-capabilities` |
| Branche | `fix/next-git-native-capabilities` |
| Base avant correction | `5432b798c3ffeb284bfdacf74bbefba64e9715ef` |
| HEAD local après commit | `57307ce68fd1919a5b02d4f0723cb0de90503f8a` |
| `origin/fix/next-git-native-capabilities` | `2b3c8771a` — branche locale en avance, **non poussée** |
| `origin/main` | `2f075779b` |
| Worktree d'audit | `feat/next-observability-finops` — non utilisé pour la construction |
| RECETTE | inchangée : PID 98699, port 3200, BUILD `Yi74NkfLAGLai9dAFf1TF`, SHA servi `5432b798c` |

Le commit `5432b798c` reste absent de GitHub. Le correctif est local uniquement.

## 3. Sources consultées

Diagnostic FULL du 17/12. Code candidat `5432b798c` puis diff `57307ce68`. Routing SFIA v2.6 déjà appliqué au diagnostic. Documents propriétaires mis à jour : roadmap, delivery-history, registre d'anomalies (note, pas réécriture), tableau des outils Nora. SEF et SFIA v2.6 non modifiés.

## 4. Synthèse du diagnostic de référence

Sur Atlas RECETTE, Nora a appelé `read_held_production` avec le nom de branche `docs/atlas-documentation`. L'inventaire tenait le chemin `atlas/architecture/.../parcours-revision-concurrence-interruption.md` au commit `f5e2145`. L'outil refusait avant Git. Les capacités Git étaient exposées et n'ont été utilisées qu'au tour suivant, sur demande explicite du Pilote. Le bilan canonique n'a pas enregistré cet approfondissement.

## 5. Corrections réalisées

1. Le contexte de continuité ne pré-lit plus les restitutions et ne les présente plus comme déjà consultées. Il transmet des identités structurées : dépôt, branche, chemin de fichier, commit, contrat, rapport SDK, Review Handoff.
2. Une branche est nommée comme branche. Le chemin de production est nommé comme chemin de fichier.
3. La consigne « ne pas réécrire le bilan » est retirée. Un bilan existant peut être relu et actualisé si le Pilote demande de le compléter ou de le corriger. Un message ordinaire n'en crée pas un nouveau.
4. Le brouillon « Demander le bilan » demande une appréciation argumentée. Il ne prescrit plus de s'appuyer sur les restitutions.
5. `read_held_production` est supprimé de l'allowlist, du catalogue D8, du plan substitut et de `conductRealizationAnalysis`.
6. `read_recorded_realization` part `production` lit le fichier au commit enregistré via `readGitFile`, seulement si le chemin est déjà une production de la tentative.
7. La requalification `new_proof` lit le même fichier via Git natif, avec le filtre de contenu existant.
8. Le bilan canonique conserve les couvertures `CONSULTED`, `PARTIAL`, `DENIED`, `NOT_FOUND`, `DISCOVERED` et `STALE`. Une couverture refusée n'est pas une lecture réussie (`matchPieceConsultation` reste limité à CONSULTED/PARTIAL).
9. Les références historiques `d8:read_held_production:` restent affichables et vérifiables à la lecture d'un bilan déjà enregistré.

Aucun repli automatique d'un outil vers un autre. Aucune détection lexicale de la demande.

## 6. Architecture obtenue

Le tour de bilan reste `postUserMessageAndNora` → `runNoraCognitiveTurn` → `generateNoraReply`, avec la politique opérationnelle existante. Quand une tentative est jointe, le contexte ajoute les références structurées. Nora choisit les outils. `submit_realization_bilan` capture create, complement ou rectify. Studio écrit ensuite, s'il possède encore le tour.

## 7. Cheminement du bilan

1. Le Pilote envoie la demande, par le brouillon ou par un message équivalent, avec la réalisation jointe.
2. Studio résout la tentative, le contrat et les références. Il ne consulte pas le contenu à la place de Nora.
3. Nora dispose des outils D3–D9 déjà autorisés, dont `read_git_file`, le contrat, le rapport SDK et le handoff.
4. Elle soumet le bilan. Les sources observées du tour, y compris un échec, sont attachées si leur couverture est dans l'ensemble conservé.
5. Un second message qui demande d'approfondir peut appeler `rectify` ou `complement` avec l'empreinte d'état. Studio ne le fait pas tout seul.

## 8. Composants conservés

- `read_authorized_contract`, `read_sdk_original_report`, `read_realization_handoff_report`, `read_studio_qualification`, `list_realization_evidence`, `read_attempt_workspace_file`, `read_evidence_capture_meta`
- Capacités Git natives (`read_git_file`, `read_git_commit`, compare, PR, checks)
- `submit_realization_bilan` / `read_realization_bilan` et `writeRealizationBilan`
- Affichage historique `d8:read_held_production:` et contrôle `heldProductionRestricted` pour les bilans déjà enregistrés
- Lecture UI Pilote, déjà branchée sur `/api/projects/.../git/file`, renommée `readProductionAtCommit`

## 9. Composants supprimés

- Outil modèle `read_held_production`
- Fonction `readHeldProduction`
- Appels dans le plan substitut D8 et dans `conductRealizationAnalysis`
- Pré-lecture tronquée de `authorizedReaderLines` (contrat, SDK, handoff injectés comme « consultés »)

## 10. Mécanismes spécialisés conservés

Le rapport SDK, le contrat de la tentative et le Review Handoff ne sont pas des fichiers Git interchangeables : leur identité est celle de la tentative. `list_realization_evidence` reste une liste de métadonnées. `read_recorded_realization` part `production` ne lit que un chemin déjà inscrit sur la tentative ; un autre fichier autorisé passe par `read_git_file` et n'est pas ajouté à l'inventaire.

## 11. Contrats

T01–T03 : le tour nominal utilise `buildCognitivePolicy` ; l'allowlist contient `read_git_file` et `submit_realization_bilan`, plus le contrat, et ne contient plus `read_held_production`. Prouvé par `cognitive-policy.test.ts`.

T04–T06 : lecture Git d'une production et d'un fichier hors inventaire, sans modification de `productionRefs`. Prouvé par `ml5-c4-triple-restitution.pg.test.ts` et `studio-realization-analysis-finalization.pg.test.ts`. Après détachement du dépôt, `readGitFile` est refusé.

T07 : la provenance d'une production historique `d8:read_held_production:` reste acceptée à la lecture du bilan. Prouvé par `realization-bilan.pg.test.ts`.

T08–T09 : une consultation `DENIED` est persistée à côté des consultations `CONSULTED` et n'est pas comptée comme pièce consultée par `matchPieceConsultation`.

T10–T11 : la continuation et la rectification existantes sont inchangées dans leur mécanisme. Le contexte ne les interdit plus. Non prouvé en LIVE.

T12 : droits Git et isolation de tentative inchangés. Un dépôt détaché refuse la lecture.

T13 : affichage et validation des bilans historiques conservés.

T14 : pas de second journal. Les sources restent `observedToolSources`.

T15 : plus d'exécution de `readHeldProduction`. Les occurrences restantes sont l'affichage historique, le contrôle de provenance des bilans déjà écrits, et la documentation du constat d'entrée.

T16 : les trois restitutions restent des outils distincts, identifiées dans `realizationReferenceLines`.

## 12. Capacités exposées

Même allowlist opérationnelle qu'un tour ordinaire, moins `read_held_production`. D8 reste attaché quand `attemptId` est présent. Git natif reste attaché quand l'allowlist contient un outil Git. Pas de catalogue parallèle.

## 13. Provenance et persistance

```2613:2621:projects/sfia-studio-next/web/src/domains/conversation/service.ts
        const keptCoverages = new Set(["CONSULTED", "PARTIAL", "DENIED", "NOT_FOUND", "DISCOVERED", "STALE"]);
        const consulted = (reply.observedToolSources ?? [])
          .filter((source) => keptCoverages.has(source.coverage))
          .map((source) => ({
            ref: source.ref,
            kind: source.kind,
            coverage: source.coverage,
            versionOrSha: source.versionOrSha ?? null,
          }));
```

`derivedSourcesRestricted` ne revalide que `CONSULTED` et `PARTIAL`. Un échec enregistré ne bloque pas la relecture du bilan.

## 14. Continuité

```505:514:projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
  const lines = [
    "Continuité de réalisation autorisée. Lorsque le Pilote demande le bilan de cette réalisation, Nora en organise l'investigation et l'analyse avec les capacités autorisées, puis restitue une appréciation argumentée.",
    ...
  ];
  if (context.bilanAvailable) {
    lines.push(
      `Bilan canonique déjà enregistré, empreinte ${context.bilanFingerprint ?? "non établie"}, état ${context.bilanStateFingerprint ?? "non établi"}. Le relire n'empêche pas de l'approfondir. L'actualiser seulement si le Pilote demande de compléter ou de corriger ce bilan. Un message ordinaire n'enregistre pas un nouveau bilan.`,
    );
```

Les références structurées distinguent branche et chemin :

```412:427:projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
  if (input.workBranch) lines.push(`Branche de travail : ${input.workBranch}. Une branche n'est pas un chemin de fichier.`);
  ...
        `Production Git structurée : dépôt ${item.repository ?? "non établi"}, chemin de fichier ${item.path}, commit ${item.commitSha ?? "non établi"}, disponibilité ${item.availability ?? "non établie"}.`,
  ...
    "Le contenu d'un fichier se consulte avec les capacités Git autorisées, en nommant le dépôt, le chemin et le commit. Une ressource absente de ces références peut être consultée si les droits le permettent. Cette consultation ne l'inscrit pas comme production de la tentative.",
```

## 15. Impacts et non-régressions

- API : plus d'outil `read_held_production`. Les routes de bilan et de qualification restent. La requalification lit Git au commit tenu.
- Données : pas de migration. Les bilans historiques ne sont pas réécrits.
- Autorité : lecture seule Git, pas d'effet d'écriture ajouté.
- UX : le bouton de bilan change la phrase proposée. L'UI de lecture d'un fichier au commit est inchangée dans son comportement.
- Observabilité / FinOps : journal de sources existant, pas de second ledger.
- RECETTE : non modifiée.

## 16. Fichiers

Modifiés, aucun créé dans `projects/sfia-studio-next/` :

- `web/src/domains/conversation/realization-continuity-context.ts`
- `web/src/domains/conversation/service.ts`
- `web/src/domains/conversation/cognitive-policy.ts`
- `web/src/domains/conversation/nora-adapter.ts`
- `web/src/domains/conversation/realization-bilan-tool.ts`
- `web/src/domains/conversation/realization-discovery-tools.ts`
- `web/src/domains/proofs/d8-evidence-read.ts` (−322 lignes, fonction retirée)
- `web/src/domains/proofs/d8-evidence-tools-sdk.ts`
- `web/src/domains/proofs/realization-analysis.ts`
- `web/src/domains/proofs/realization-bilan.ts`
- `web/src/components/figma/bilan-draft.ts`
- `web/src/components/figma/CursorRealizationSurface.tsx`
- `web/src/app/api/.../qualification/route.ts`
- tests unitaires et d'intégration listés au diff
- `governance/roadmap.md`, `construction/delivery-history.md`, registre d'anomalies, tableau d'architecture Nora

## 17. Fichiers créés

Aucun.

## 18. Diffs exploitables

Le brouillon :

```
Établis une appréciation argumentée de cette réalisation.
```

à la place de « Appuie-toi sur le contrat autorisé et les restitutions disponibles ».

`read_recorded_realization` décrit désormais : part `production` lit un fichier déjà enregistré sur la tentative, à son commit, via Git. Un chemin absent n'est pas une production de cette tentative.

## 19. Preuve de suppression

`rg readHeldProduction` dans `web/src` ne trouve plus la fonction. Restent :

- `realization-bilan.ts` : validation des bilans historiques dont la référence commence par `d8:read_held_production:`
- `CanonicalBilanReading.tsx` : libellé de ces références historiques

## 20. Tests

Base de test : PostgreSQL port 5433, base réécrite `sfia_next_e2e` par la gate. RECETTE 5434 non utilisée.

| Suite | Résultat |
|---|---|
| `tests/unit/bilan-draft.test.ts` + `cognitive-policy.test.ts` | 16 passed |
| `realization-bilan.pg.test.ts`, `studio-realization-analysis-finalization.pg.test.ts`, `ml5-c4-triple-restitution.pg.test.ts` | passed |
| `studio-c2b-realization-analysis.pg.test.ts` | 5 passed, après alignement des assertions sur les références durables `technical-contract:`, `sdk-report:`, `handoff-report:` |
| Build `next build` | succès, avec warnings lint préexistants |
| `tsc --noEmit` | exit 2, **122 erreurs préexistantes**, aucune dans les fichiers de ce diff |

## 21. Identité DEV

| Élément | Valeur |
|---|---|
| Worktree | `/Users/morris/Projects/sfia-wt-next-git-native-capabilities` |
| Branche / HEAD git | `fix/next-git-native-capabilities` / `57307ce68` |
| Processus | node PID 11655, `npm run start`, cwd `.../web` |
| Port | 3100 |
| BUILD_ID servi | `RH4yoPflDEjQ_fNGkWyJd` (identique à `.next/BUILD_ID`) |
| `/login` | 200 |
| RECETTE | PID 98699, BUILD `Yi74NkfLAGLai9dAFf1TF` |

Le serveur DEV précédent (PID 98999, BUILD `7Q1yatCCK4eQ7Rlx133Iv`) a été arrêté pour servir ce build. La RECETTE n'a pas été redémarrée.

## 22. Réserves

- Le comportement réel de Nora sur un nouveau besoin Atlas n'est pas exécuté. Les tests montrent la disponibilité et la composition des capacités, pas l'autonomie du modèle.
- `tsc` global n'est pas vert. Les erreurs observées sont hors de ce diff (tests d'environnement, délégation, contrats documentaires).
- Le commit n'est pas sur GitHub.
- Le plan substitut `d8-nora` ne lit plus le contenu des productions. Ce n'est pas le parcours Pilote.
- L'actualisation du bilan dépend toujours de l'appel `submit_realization_bilan` par Nora, avec `expectedStateFingerprint` pour une rectification. Studio ne la déclenche pas.

## 23. Verdict

**IMPLEMENTED WITH RESERVES — DEV REVIEW REQUIRED**

N07 n'est pas déclaré BEHAVIOR PROVEN. N08 n'est pas clôturée. RECETTE non autorisée. NOT ADOPTED. NO RELEASE.

## 24. Suite

Revue du candidat `57307ce68` par ChatGPT et Morris. La qualification réelle, après autorisation de livraison RECETTE, rejoue un besoin Atlas, un contrat, une exécution et une demande de bilan sans indiquer à Nora les outils, les fichiers ou l'ordre de lecture.
