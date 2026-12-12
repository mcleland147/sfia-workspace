# Review Pack FULL — N05 N06 — correction régression D1/D2

Date : 12/12/2026 · Profil Standard · cycle mono-fichier t27u.

## 1. Objectif

Rétablir D1/D2 après réintroduction de `applyCommonRestitution` au commit `639a643a`. Conserver les acquis des cycles `2cd9486b` et `cf9280a0`.

## 2. Git Truth Check

| | |
|--|--|
| Worktree | `/Users/morris/Projects/sfia-wt-next-governed-realization` |
| Branche | `fix/next-governed-realization` |
| HEAD initial | `cf9280a05dd96a585e3071ac23816d932008def1` |
| HEAD final | `43135ad4edc03ff4942e829e4846e478b114087c` |
| `origin/main` | `c2fd6f0551ae396d07a6e1d108a7b906b1702a43` |
| Arbre web | `9e24561d8fd58b41057ca76f8d14a4ff5e4da3e2` |

## 3. Diagnostic régression D1

**Fautif :** `nora-contract-prepare.ts` (`applyCommonRestitution` sur `input.body`) ; `POST …/realization/contracts` (création manuelle).

**Conservé (historique / fixtures) :** `restitution-obligations.ts` (`applyCommonRestitution`, `withScriptedRestitution`) ; tests et `createTechnicalContract` avec corps v1 explicite ; `reviewHandoffExpectation` lit `commonObligations.reviewHandoff` seulement si enregistré.

**Supprimé (production nouvelle préparation) :** injection systématique sdkReport / reviewHandoff / gitProductions / restitutionFormatText.

## 4. Corrections

- `nora-contract-prepare.ts` : `const body = input.body`
- `route.ts` : persistance directe de `body.body` (commentaire D1)

## 5. Preuves D1/D2

Nouveau bloc **D1 nominal Nora preparation chain** dans `contract-continuity-simplification.pg.test.ts` :

1. Lecture seule : bridge → PG → READY → dispatch → Markdown consultable ; pas de `commonObligations` ; handoff `not_planned` ; pas de texte « trois restitutions ».
2. Publication : mandat Git conservé ; transmission sans boilerplate Review Handoff v1.
3. Historique v1 : `withScriptedRestitution` + empreinte stable ; handoff `expected`.

Oracles C1 réalignés : plus d’exigence d’obligations communes après bridge ; transmission = contrat intégral mission, pas texte SDK v1 injecté.

## 6. Tests

| Suite | Résultat |
|-------|----------|
| 9 fichiers mandatés, séquentiel | **112 PASS** |
| Build | **PASS** |
| Navigateur authentifié | **DEFERRED TO RECETTE** |

## 7. Identité DEV

PID **64071** · `127.0.0.1:3100` · `next dev`. BUILD_ID build local `q5Te-Mnboi5r-hTeR_01V` ≠ processus dev.

## 8. Publication

https://github.com/mcleland147/sfia-workspace/commit/43135ad4edc03ff4942e829e4846e478b114087c

**DEV SOURCE TREE PUBLISHED — REMOTE VERIFIED**

## 9. Verdict

**N05 N06 D1 REGRESSION CLOSED — PROPORTIONATE RESTITUTION PROVEN — DEV QUALIFIED AT TESTED SCOPE — SOURCE TREE PUBLISHED — READY FOR CHATGPT REVIEW**

---

## Instruction ChatGPT obligatoire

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
> (jamais le fichier racine historique comme canonique).

### PUBLICATION DEV — INSTRUCTION COMPLÉMENTAIRE MORRIS

Vérifier en priorité l’absence d’`applyCommonRestitution` sur tous les chemins de **nouvelle** préparation (`nora-contract-prepare`, bridge, API). Confronter SHA `43135ad4` et tests D1 nominal PostgreSQL.