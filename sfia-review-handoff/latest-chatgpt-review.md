# Review Pack FULL — droits courants et cohérence du dossier

Cycle 8. Profil Critical. 2026-12-12, 16:23 Europe/Paris.

GO Morris : fermer les écarts résiduels de la revue de `24db0933`. Pas de nouvelle architecture. Pas de promotion RECETTE.

Verdict :

**N05 N06 GOVERNED REALIZATION ACCESS CLOSURE COMPLETED — CURRENT GIT ACCESS VERIFIED — HISTORICAL CONTENT PROTECTION VERIFIED — FACTUAL DOSSIER CONSISTENCY VERIFIED — INTEGRATED NON-REGRESSION VERIFIED AT TESTED SCOPE — DEV SOURCE TREE PUBLISHED — READY FOR CHATGPT REVIEW**

Ce verdict n'est pas une réception N05–N06, ni une promotion RECETTE, ni une preuve LIVE.

## Git

| Repère | Valeur |
|---|---|
| Branche | `fix/next-governed-realization` |
| HEAD initial | `24db093330692e886310cf3f57aa116ce57482a9` |
| HEAD final local et distant | `d7ee47c50eaa0afa68ae907fcf4ba34ec06bf31f` |
| Arbre web | `498edf90919d6144ff8eb0fa4159a5bbae50c6d2` |
| origin/main | `c2fd6f0551ae396d07a6e1d108a7b906b1702a43` |
| Diff | 15 fichiers, +238 / −20 |
| RECETTE | `85835e4f`, BUILD_ID `DT6oOOjTFvMJi3tN12JjD`, PID 64202, port 3200 |
| DEV | PID 64071, `next dev`, port 3100, non redémarré |

Source : https://github.com/mcleland147/sfia-workspace/commit/d7ee47c50eaa0afa68ae907fcf4ba34ec06bf31f

**DEV SOURCE TREE PUBLISHED — REMOTE VERIFIED.**

Aucun fichier produit nouveau. `listProjectGitSources` continue de retourner les dépôts `withdrawn`.

## Droit courant

`repositoryReadCurrentlyAllowed` :

```ts
return sources.some(
  (item) => item.fullName === input.repositoryFullName && item.access === "current",
);
```

`presentLiveForConsultation` applique la même condition à `handoffSource`, `source` et `itemSource`. Une source retirée ne reçoit pas `currentAccess: "authorized"` et son fichier n'est pas relu.

`studioRepositoryGate`, lorsque les états locaux sont attachés, actifs et connectés, confirme encore le droit par `listProjectGitSources`. Si `access` n'est pas `current`, le gate répond `not_current`. La provenance scriptée ne court-circuite pas ce retrait.

## Payloads

`readStudioQualification`, sans droit Git :

```ts
verdict: null
coverage: "FOUND"
consulted: false
content: "Qualification enregistrée. Le verdict et les limites dérivées ne sont pas consultables."
```

Le texte et le champ structuré sont tous les deux vides du verdict.

`readAttemptWorkspaceFile` conserve le refus binaire et le refus de clé privée, puis applique `restrictIncomingContent` avant `trimText`. Un secret reconnu n'est pas tronqué vers Nora.

## Dossier

`productionGap` inclut désormais `received`. Un fichier identifié mais non consultable, à côté d'un fichier accessible, laisse le dossier partiel lorsque la production est attendue. Le suivi traitait déjà `received` comme incomplet.

## Preuve intégrée

`ml5-c4-triple-restitution.pg.test.ts`, « does not treat a withdrawn repository as a current read right ».

Le test prépare un contrat sans publication, reçoit un rapport Markdown, pose un handoff historique marqué, puis :

1. `listProjectGitSources` renvoie `access: "current"` et le handoff est visible.
2. Un fichier workspace `api_key=syntheticmarker123` est refusé ; le marqueur est absent du JSON de l'outil.
3. Le statut du dépôt passe à `REMOVED`, le lien du projet reste. `listProjectGitSources` renvoie `access: "withdrawn"`.
4. POST dispatch, sur la tentative déjà terminée, passe par `presentCursorResultForPilot`. Le JSON ne contient pas le marqueur du handoff et contient encore « Rapport autorisé ».
5. `readStudioQualification` a `verdict: null`. Le marqueur du verdict est absent du JSON.
6. `readSdkOriginalReport` reste `CONSULTED`.
7. La base conserve le marqueur du handoff.

## Campagne

25 suites du contrat V0.2 §12. **199 PASS**. Build PASS. Navigateur authentifié : **BROWSER NOT RUN**.

Suites PostgreSQL : ml5-cursor-dispatch, ml5-contract-authority-requalification, contract-continuity-simplification, contract-readiness-continuity, ml5-c1-restitution-destination, ml5-c4-triple-restitution, ml5-c21-autonomous-restitution, ml5-c22-restitution-cas, live-supervision-progress, studio-c2b-realization-analysis, studio-realization-analysis-finalization, studio-qualification-rights, ml5-qualification-requalify, ml5-c5-qualification-gate.

Suites unitaires : ml5-integral-transmission, ml5-technical-contract, ml5-contract-readiness, mandate-documentary-freshness-removed, ml5-restitution-obligations, contract-admission-composition, governed-realization-remediation, ml5-cursor-claim-anti-duplicat, ml5-c13-live-supervisor, realization-dossier, realization-followup.

## Registre

Section 7 ajoutée. E1, E3, E4, E5, E10, R1 et E2 sont COVERAGE VERIFIED sur cette preuve. E6, E7, E8, E9, E12, R2, R4 et R5 restent couverts par les suites non rouvertes, toujours vertes.

## Réserves

Le retrait exercé est le statut REMOVED que le service classe `withdrawn`. Un OAuth GitHub réel n'a pas été appelé. Le filtre de secret n'est pas exhaustif. Nora LIVE, Git réel, navigateur, CA07 et la réception N05–N06 restent hors de ce cycle.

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

Vérifier le candidat `d7ee47c50eaa0afa68ae907fcf4ba34ec06bf31f`, le handoff et le registre section 7. Priorité : le test qui obtient réellement `access: "withdrawn"`, l'absence du verdict dans le payload, le rapport SDK conservé, le filtre workspace avant troncature, et la cohérence `received` / dossier. Compléter par Git. Un test de fonction isolée ne remplace pas cette preuve.
