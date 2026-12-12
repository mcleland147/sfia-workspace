# Review Pack FULL — convergence des consommateurs du dossier

Cycle 8. Profil Critical. 2026-12-12, 13:54 Europe/Paris.

GO Morris : faire converger les consommateurs du dossier de réalisation, sans nouvel arbitrage et sans promotion RECETTE.

Verdict :

**N05 N06 FACTUAL DOSSIER CONSUMER CONVERGENCE COMPLETED — SDK AND GIT ACCESS BOUNDARIES PRESERVED — INTEGRATED REALIZATION PATHS VERIFIED — NON-REGRESSION VERIFIED AT TESTED SCOPE — DEV SOURCE TREE PUBLISHED — READY FOR CHATGPT REVIEW**

Ce verdict n'implique pas RECETTE PROMOTED, RECETTE ACCEPTED, N05 FINAL RECEPTION, N06 RECEPTION GRANTED, NORA LIVE QUALITY PROVEN, GIT REAL PUBLICATION PROVEN, CA07 LIVE PASS, N07 STARTED, RELEASE, STABLE, ADOPTED.

## Git

| Repère | Valeur |
|---|---|
| Branche | `fix/next-governed-realization` |
| HEAD initial | `8ef01c94985e676001a1783a8108335445f90875` |
| HEAD final local et distant | `ef53e9811a055669b1a1921117a1f151d38fef3e` |
| Arbre web | `3963fbd50728b4044efade4351856a4854ad3c5e` |
| origin/main | `c2fd6f0551ae396d07a6e1d108a7b906b1702a43` |
| Diff | 25 fichiers, +805 / −89 |
| Worktree | `/Users/morris/Projects/sfia-wt-next-governed-realization` |
| Untracked | `.tmp-sfia-review/` seulement |
| RECETTE | SHA `85835e4f`, BUILD_ID `DT6oOOjTFvMJi3tN12JjD`, PID 64202, port 3200, non modifié |
| DEV | PID 64071, `next dev`, port 3100, non redémarré. Le `next build` n'est pas ce processus. |

Source : https://github.com/mcleland147/sfia-workspace/commit/ef53e9811a055669b1a1921117a1f151d38fef3e

**DEV SOURCE TREE PUBLISHED — REMOTE VERIFIED.**

## Matrice

| Mécanisme | Consommateur | Écart | Correction | Garantie |
|---|---|---|---|---|
| Attentes | pipeline, API GET/POST, interface, suivi | gitScope seul, ou aucune attente | `contractRestitutionExpectations` sur le contrat de la tentative et de sa version | obligation historique conservée ; `unknown` non satisfait |
| Rapport | dossier | `format_incomplete` hors USABLE | `sdkOriginalReportUsable` si texte, empreinte, non rejeté | rejet et secret restent inutilisables |
| Conclusion | pipeline | `!== expected` assimilait `unknown` à satisfait | `COMPLETE` seulement si `assessRealizationDossier` vaut `available` | collecte conclue sans rejeu d'une attente inconnue ; pièce `inaccessible` reprise |
| Accès | `readSdkOriginalReport`, continuité | handoff et Git bloquaient le rapport | `sdkAuthorized` distinct de `contentAuthorized` | Git révoqué retire fichier et analyse ; mauvais pilote refusé |
| Identité | fusion et lecture | clé `SHA+chemin` | dépôt canonique + SHA + chemin ; dépôt vide non inventé | pièce rejetée non fusionnée avec une pièce accessible |

Aucun fichier produit nouveau. Aucune table. Aucune migration.

## Attentes et rapport — code

`realization-dossier.ts` :

```ts
export function sdkOriginalReportUsable(live: DossierLive): boolean {
  const text = live.sdkOriginalReport?.originalText?.trim() ?? "";
  const storedFp = live.sdkOriginalReport?.contentFingerprint?.trim() ?? "";
  const triple = live.tripleRestitution?.sdk;
  const tripleFp = triple?.contentFingerprint?.trim() ?? "";
  const availability = triple?.availability ?? "";
  if (!text || !storedFp) return false;
  if (tripleFp && tripleFp !== storedFp) return false;
  if (SDK_REJECTED.has(availability)) return false;
  if (availability && !SDK_ORIGINAL_USABLE.has(availability)) return false;
  if (BLOCKED_ACCESS.has(triple?.currentAccess ?? "")) return false;
  return true;
}

function expectationAxis(expectation, usable) {
  if (expectation == null) return "legacy";
  if (expectation === "not_planned") return "satisfied";
  if (expectation === "unknown") return "unknown";
  return usable ? "satisfied" : "missing";
}

const restitutionsComplete = bothLegacy
  ? handoffUsable && productionUsable
  : !missing && !unknown && axisSatisfied(handoffAxis, handoffUsable) && axisSatisfied(productionsAxis, productionUsable);
// available seulement si sdkUsable && restitutionsComplete
// sinon, tentative établie → partial
// limits : EXPECTATION_NOT_ESTABLISHED, EXPECTED_RESTITUTION_ABSENT, SDK_FORMAT_INCOMPLETE
```

`SDK_ORIGINAL_USABLE` contient `format_incomplete`. `SDK_REJECTED` contient `rejected` et `incoherent`.

Le pipeline charge le contrat par identifiant, pilote et projet. Si la version persistée n'est pas `plan.contractVersion`, les deux attentes restent `unknown`. La conclusion est :

```ts
const pipelineStatus = concluded.availability === "available" ? "COMPLETE" : "PARTIAL";
```

`restitutionCompletedAt` est toujours posé. Une attente inconnue ne relance donc pas la collecte. Une pièce `inaccessible` reste reprise : `restitutionGitPiecesRetryNeeded` autorise un nouveau claim, et le boot reprend cette lecture. Une pièce `not_observed` ne provoque pas un rejeu à chaque démarrage.

L'API qualification GET et POST appellent `expectationsForAttempt` puis passent les deux attentes à `assessRealizationDossier`. L'interface le faisait déjà via `contractRestitutionExpectations(contract.body)`. Le suivi traite `unknown` comme incomplet, avec le rappel « Une attente n'est pas établie », et non comme un handoff manquant.

## Accès SDK et Git — code

`studio-qualification.ts` :

```ts
function sdkReportAuthorized(live): boolean {
  const text = live?.sdkOriginalReport?.originalText?.trim() ?? "";
  if (!text) return false;
  if (report.secretRestricted || report.parseStatus === "too_large" || report.parseStatus === "rejected") return false;
  if (sdk?.availability === "rejected" || sdk?.availability === "incoherent") return false;
  if (access === "inaccessible" || access === "unidentified" || access === "not_collected") return false;
  if (stored && held && stored !== held) return false;
  return true;
}
```

Sans ligne `realizationHandoffs`, l'accès Git est calculé à part. `sdkAuthorized` peut être vrai. `readSdkOriginalReport` lit le rapport sur `sdkAuthorized`, pas sur `contentAuthorized`. `readHeldProduction` reste refusé si `contentAuthorized` est faux. Deux références accessibles du même chemin dans des dépôts différents sont refusées (`AMBIGUOUS_PRODUCTION_IDENTITY`). Une référence sans dépôt n'hérite du dépôt du mandat que s'il n'existe aucune référence explicite concurrente.

`loadRealizationAnalysisForContinuity` : si le dépôt n'est plus autorisé, `contentAccess` est `restricted` et l'analyse n'est pas rendue. Le rapport SDK reste lisible par son outil. Une nouvelle analyse n'est pas attachée tant que l'accès Git de cette réalisation est `ACCESS_NOT_CURRENT`.

La continuité de conversation est `authorized` dès que le rapport ou le Git est autorisé. Elle ne crée pas de qualification.

## Identité

```ts
export function productionRefIdentity(item) {
  return [
    (item.repository ?? "").trim().toLowerCase(),
    (item.commitSha ?? "").trim().toLowerCase(),
    item.path ?? "",
  ].join("\n");
}
```

Une référence `rejected` ou `incoherent` n'est pas remplacée par une autre disponibilité de la même identité. Le collecteur compare les pièces minimales avec cette clé, dépôt compris.

## Parcours intégrés

PostgreSQL e2e, Cursor SCRIPTED, GitHub SCRIPTED, Nora simulée. Services, API `GET /qualification`, projection `projectRealizationFollowup`, `resolveRealizationContinuityContext`, `authorizedReaderLines`, `readSdkOriginalReport`, `readHeldProduction`.

**Parcours A.** Contrat `gitNeed: not_required`, `publicationOps: []`. Rapport Markdown sans JSON, sans manifeste. Attentes `not_planned` / `not_planned`. Aucune qualification. Le handoff Git du triple reste `not_received`. La ligne interne éventuelle est supprimée avant la lecture. L'API répond `qualification: null`, `availability: available`, `qualificationState: pending`, rapport utilisable. Le suivi est `finished_available`. La continuité est `authorized`, `qualificationId` null, contrat et version de la tentative. `authorizedReaderLines` contient « Rapport Cursor consulté ». `readSdkOriginalReport` renvoie le texte. Un autre pilote est `DENIED`.

**Lecture sans publication.** `gitEffect: read` et `publicationOps: []`. Les deux attentes sont `not_planned`. Le dossier API est `available`.

**Parcours B.** Contrat de publication et fence `sfia-git-piece`. Aucune qualification. L'API voit le rapport utilisable, la production utilisable, la limite `EXPECTATION_NOT_ESTABLISHED` (le handoff n'est pas déclaré, donc pas satisfait), disponibilité `partial`. `readHeldProduction` lit `docs/note.md` au commit. Après `detachProjectLink`, le rapport SDK reste `CONSULTED` et le fichier est `DENIED`. Aucun nouvel envoi Cursor.

## Non-régression

25 suites, **196 PASS**. Build `next build` PASS, avertissements préexistants, typecheck passé. Navigateur authentifié : **BROWSER NOT RUN**. Le harness Playwright utiliserait un login de test, non activé sur DEV ni RECETTE.

Oracle remplacé : le suivi ne traite plus `unknown` comme une restitution complète. Ancienne règle : absence de pièce non `expected` = satisfaite. Arbitrage : `unknown` est une attente non établie. Garantie : le dossier reste listé ; une pièce `expected` absente reste un écart.

## Réserves

Qualité Nora LIVE. Publication et collecte Git réelles. Parcours navigateur. CA07. Réception N05–N06. N07 non développé. Le support interne `realizationHandoffs` peut encore exister pour porter un texte ; il n'est pas un Review Handoff Git de Cursor. Le contenu accessible d'un fichier n'établit pas que Cursor l'a créé.

## Dette

| Propriétaire | Impact | Sortie |
|---|---|---|
| `realizationHandoffs` interne | une ligne technique peut exister sans publication Git | ne pas la présenter comme un handoff Cursor ; déjà distinguée dans le triple |
| Boot | une pièce `not_observed` n'est pas rejouée à chaque démarrage | reprise explicite ou pièce `inaccessible` |
| DEV 3100 | le processus n'a pas été redémarré | ne pas confondre avec le build |

---

> **Instruction ChatGPT obligatoire :**
>
> Avant de répondre à Morris sur ce rapport, ChatGPT doit consulter le fichier Git suivant :
>
> branche : `sfia/review-handoff`
> fichier : `sfia-review-handoff/latest-chatgpt-review.md`
>
> ChatGPT doit vérifier sa cohérence avec le rapport Cursor, notamment :
> - le cycle et le profil ;
> - la branche projet ;
> - le HEAD initial et final ;
> - la base main ;
> - les sources consultées ;
> - les fichiers créés ou modifiés ;
> - le contenu complet des fichiers créés ;
> - les sections complètes modifiées ou le diff utile ;
> - l'identité du contenu avant et après synchronisation, si applicable ;
> - les validations réalisées ;
> - la mergeabilité ou le statut Git attendu ;
> - les risques, réserves et écarts ;
> - les décisions Morris ;
> - le verdict du review pack ;
> - le commit et la vérification distante du handoff.
>
> **Après cette vérification**, ChatGPT doit produire une **synthèse globale du cycle** à destination de Morris comprenant **au minimum** :
> 1. l'objectif et le périmètre du cycle ;
> 2. les actions et changements réellement réalisés ;
> 3. les principaux résultats et validations ;
> 4. les risques, réserves, écarts ou éléments non couverts ;
> 5. la distinction entre observations, recommandations et décisions déjà validées ;
> 6. le verdict ChatGPT ;
> 7. la prochaine décision ou action attendue de Morris.
>
> La synthèse doit être compréhensible sans devoir relire l'intégralité du rapport Cursor ou du review pack, tout en restant fidèle au contenu du handoff Git.
>
> Elle ne doit **pas** transformer une recommandation, une hypothèse ou un résultat technique en décision validée sans GO Morris.
>
> Si le handoff est absent, obsolète, incohérent, incomplet ou synthesis-only, ChatGPT doit répondre :
>
> **REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING**
>
> Si Cursor annonce un handoff publié mais que le fichier distant reste ancien, absent ou incomplet, ChatGPT doit répondre :
>
> **REVIEW HANDOFF INCOMPLETE — CANONICAL REMOTE NOT UPDATED**
>
> **Le rapport Cursor seul ne remplace pas le handoff Git.** ChatGPT doit lire depuis Git :
> branche `sfia/review-handoff` · fichier `sfia-review-handoff/latest-chatgpt-review.md`

### PUBLICATION DEV — INSTRUCTION COMPLÉMENTAIRE MORRIS

Vérifier le handoff et le source `ef53e9811a055669b1a1921117a1f151d38fef3e`.

Priorités : convergence des attentes ; rapport Markdown issu du collecteur ; séparation des droits SDK et Git ; identité dépôt/SHA/chemin ; dossier sans verdict ; continuité Nora ; non-régression. Compléter par Git.
