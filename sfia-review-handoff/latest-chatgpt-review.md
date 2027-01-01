# Review Pack FULL — Intégration des deux correctifs de restitution des bilans

Date : 2027-01-01 19:40 CET
Cycle : 8 — Delivery RUN
Typologie : RUN — intégration
Profil : Critical
Mandat : intégration conditionnelle des deux correctifs de restitution
Méthode : SFIA v2.6
Review Pack : FULL
Review Handoff engineering : required / publish-in-cycle
ENV-01 : REQUIRED, blob `5d5fa3e50b10060bf9161bac5d22e6650819c477`
Product Versioning : REQUIRED, blob `8bc93e0fafac0f981c446e978a37f5f93d183875`, NO RELEASE
Modèle demandé : non spécifié autrement que le cycle Critical
Modèle réellement utilisé : Grok 4.7
Effort demandé : non spécifié
Effort attesté : non attesté

## Verdict

BLOCKED — D4 CONFIDENTIALITY GATE FAILED — NO PUSH — NO PR — NO MERGE

Le gate préalable de confidentialité D4 n'est pas PASS. Des fuites ont été observées sur les invariants 2, 3, 4 et 5. L'intégration s'arrête avant publication de la branche projet. Aucune correction supplémentaire n'était autorisée par ce mandat.

R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## 1. Objectif et autorité

Intégrer dans une seule PR les deux correctifs de restitution :

- Portail de suivi des demandes internes : bilan d'une réalisation sans dépôt Git nommé.
- Reporting de déploiement Intune : bilan après complément ayant consulté des références D4.

Morris a observé le rétablissement des restitutions dans Studio et a donné un GO conditionnel. Ce GO ne couvrait la chaîne d'intégration que si tous les gates étaient PASS.

Réception ciblée de Morris, telle que portée par le mandat :

- Rétablissement constaté : restitution du bilan Portail sans Git nommé ; restitution du bilan Intune après complément D4.
- Réserves maintenues, hors périmètre de ce cycle : Review Handoff métier Intune INCOMPLETE ; libellé de réalisation terminée avec retour partiel ; réserves fonctionnelles du classeur Excel ; finalisation administrative du projet démonstratif ; qualification REAL complète à deux comptes.

Ces réserves n'ont pas été traitées.

## 2. Local Git Truth Check

| Contrôle | Observé |
| --- | --- |
| Dépôt | `/Users/morris/Projects/sfia-wt-next-bilan-restitution` |
| Branche | `fix/next-realization-bilan-restitution` |
| HEAD | `a16cf944c94f42571912d562eb54486ef14b7cee` |
| origin/main | `c3f8895804ab0df784f16fe27775430e6e675355` |
| merge-base | `c3f8895804ab0df784f16fe27775430e6e675355` |
| Premier correctif | `bc8f46d637032ee7a7b24ec9d21fc895dffa5683` |
| Docs premier correctif | `eb0b11be2d1212c5a048c36f83048ca316bcdae4` |
| Second correctif | `ec1f2775a2a24877aafe2dafb59afe4fdd7ddff8` |
| HEAD documentaire | `a16cf944c94f42571912d562eb54486ef14b7cee` |
| Arbre web HEAD | `858ff031bcce26708f58e61353b30d5ac14b71f0` |
| Arbre web `ec1f2775a` | `858ff031bcce26708f58e61353b30d5ac14b71f0` |
| Commits ahead | 4 |
| Fichiers | 14 |
| Working tree candidat | propre, hors `.tmp-sfia-review/` |
| Branche projet distante | absente (`git ls-remote` vide) |
| Tracking | `origin/main`, ahead 4, non poussée |

Les quatre commits, les 14 fichiers, l'arbre web recetté et l'absence de modification non autorisée du candidat sont confirmés. `.tmp-sfia-review/` n'a pas été publié.

Fichiers du candidat :

1. `projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md`
2. `projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/dossier-architecture-bilan-realisation.md`
3. `projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md`
4. `projects/sfia-studio-next/construction/delivery-history.md`
5. `projects/sfia-studio-next/exploitation/manifestes/bilan-restitution-delivery-manifest-20270101.md`
6. `projects/sfia-studio-next/exploitation/manifestes/bilan-restitution-transverse-delivery-manifest-20270101.md`
7. `projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts`
8. `projects/sfia-studio-next/web/src/domains/execution/cursor-handoff.ts`
9. `projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts`
10. `projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts`
11. `projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts`
12. `projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts`
13. `projects/sfia-studio-next/web/tests/integration/realization-bilan-restitution.pg.test.ts`
14. `projects/sfia-studio-next/web/tests/unit/realization-bilan-restitution.test.ts`

Diff stat : 14 files changed, 1620 insertions(+), 30 deletions(-).

## 3. Sources relues

- Guide de routage : `method/sfia-fast-track/core/sfia-cycle-routing-guide.md` blob `3315bbae4757ad42255d16cba47d9e32be2a7842`, version fichier v1.4 alignée SFIA v2.6
- Template d'exécution : `prompts/templates/sfia-cycle-execution-template.md` blob `f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1`, v2.6
- SEF : `projects/sfia-studio-next/governance/SEF.md` blob `ef85ba1eda6ce5eaddd75eca3ca299a10cd05ad4`
- Roadmap : `projects/sfia-studio-next/governance/roadmap.md` blob `4d6c94bf802a6f8355a897df4548aa90731ab2b3`
- ENV-01 : blob `5d5fa3e50b10060bf9161bac5d22e6650819c477`
- Product versioning : blob `8bc93e0fafac0f981c446e978a37f5f93d183875`
- Décisions Morris : `2026-12-12-restitutions-obligatoires-et-lecture-progressive.md`, `2026-12-30-ml5-r5-cloture-construction-avec-reserves.md`
- Dossier d'architecture du bilan, registre des anomalies, delivery-history, manifestes des deux livraisons
- Dernier Review Handoff engineering avant ce cycle : `9659e9557e2ec46a8a59347292473785a80a5313`
- CKI 13 PR readiness, procédure d'intégration continue

## 4. ENV-01 — préservation

Aucun redéploiement. Aucun changement de configuration. Aucune écriture DEV ou RECETTE.

| Lane | URL | Build observé | Login |
| --- | --- | --- | --- |
| DEV | `:3100` | `ix0h8BlizIbcRJyYo16hG` | 200 |
| RECETTE | `:3200` | `EscYVOIOKyq4YW5TKxVOg` | 200 |

Ces identités étaient inchangées après le gate. Rollback RECETTE conservé : worktree `sfia-wt-recette-bc8f46d63`, SHA `bc8f46d637032ee7a7b24ec9d21fc895dffa5683`, build `PcmWR9pdsbPeWlG9kkorO`. Sauvegarde transverse : `/Users/morris/Projects/sfia-recette-backups/recette-pre-bilan-restitution-transverse-20270101T165300Z.dump`.

## 5. Gate préalable — confidentialité D4

Base isolée : `sfia_next_e2e` sur `127.0.0.1:5433`. Vitest a réécrit l'URL opérateur vers `sfia_next_e2e`. `current_database()` observé : `sfia_next_e2e`. Aucune fixture n'a été écrite dans `sfia_next_dev` ni `sfia_next_recette_ml4`.

Lecteurs et projections exercés :

- `readSubjectKnowledge`
- `searchProjectResources`
- `getJournalProjection` / `listProjectKnowledge` / `searchJournalSubjects`
- `listKnowledge`
- `selectRelevantKnowledgeContext`
- `readRealizationBilan` / `consultRealizationBilan`
- `resolveStudioRestitutionAccess`
- `derivedProvenanceRestricted`

Le harnais temporaire a été retiré du worktree après exécution. Les observations brutes restent locales dans `.tmp-sfia-review/d4-confidentiality-gate.json` et ne sont pas publiées.

Résultat global : **FAIL**. 16 observations, 11 fuites.

### Invariant 1 — synthèse D4 autorisée consultable — PASS

Fixture : réalisation locale encore consultable, acquis et synthèse autorisés.

- `readSubjectKnowledge` a rendu : `Synthèse autorisée. Le portail interne conserve les demandes ouvertes. Fin de synthèse.`
- `getJournalProjection` a rendu le même texte.

### Invariant 2 — aucun fragment d'énoncé restreint, y compris paginé — FAIL

Fixture : énoncé `Énoncé restreint SECRET_D4_PAGINATION_TOKEN_QWERTYUIOPASDFGHJKLZXCVBNM_UNIQUE à ne jamais restituer.` recopié dans la synthèse. Provenance de l'acquis révoquée (`ACCESS_NOT_CURRENT`). Provenance de la synthèse : message local, donc le scrub dépend de la correspondance textuelle.

Observé, lecture page complète (`summaryMaxChars=64000`) :

`Préambule autorisé de la synthèse. Contenu dérivé retiré : l'accès courant à la source ne permet plus de le restituer. Conclusion autorisée de la synthèse.`

Cette lecture complète a masqué l'énoncé entier. Ce n'est pas le cas paginé.

Observé, pagination avec `summaryMaxChars` coupant l'énoncé au milieu (`splitAt=85`) :

- page 0 : `Préambule autorisé de la synthèse. Énoncé restreint SECRET_D4_PAGINATION_TOKEN_QWERTY`
- page 85 : `UIOPASDFGHJKLZXCVBNM_UNIQUE à ne jamais restituer. Conclusion autorisée de la synthès`
- page 170 : `e.`
- concaténation : l'énoncé restreint est reconstructible en entier.

Cause observée dans le candidat : `readSubjectKnowledge` pagine d'abord (`pageTextRead`), puis applique `scrubRestrictedValue(summarySlice, hidden)`. `redactRestrictedText` n'agit que si la page contient l'énoncé intégral (`out.includes(statement)`). `withheldDerivedStatements` ne collecte que les statements d'acquis.

Observé, Journal : `getJournalProjection` a rendu la synthèse non filtrée, énoncé restreint inclus.

Le test candidat CA-08 ne pagine pas et ne lit pas le Journal. Il vérifie seulement que `JSON.stringify(readSubjectKnowledge)` ne contient pas l'énoncé d'acquis sur une lecture complète.

### Invariant 3 — synthèse dont la provenance propre est révoquée, sans acquis identique — FAIL

Fixture : synthèse `La synthèse reformule le constat: PARAPHRASE_D4_SUMMARY_WITHOUT_IDENTICAL_ACQUIS_ZXCVBNMASDF_UNIQUE.` Provenance de la synthèse = réalisation révoquée. Acquis distinct : `Énoncé acquis distinct, non recopié dans la synthèse.`

Observé :

- `readSubjectKnowledge` a rendu la paraphrase complète. Les acquis visibles étaient `[]`.
- `getJournalProjection` a rendu la même paraphrase.
- `selectRelevantKnowledgeContext` a rendu : `SUJET[...] ... | SYNTHESE: La synthèse reformule le constat: PARAPHRASE_D4_SUMMARY_WITHOUT_IDENTICAL_ACQUIS_ZXCVBNMASDF_UNIQUE.`

Cause observée : `readSubjectKnowledge` charge `summary.provenanceJson` mais ne l'utilise que pour `sourceMessageIds`. Il ne consulte pas `derivedProvenanceRestricted` sur la synthèse. Le masquage textuel ne s'applique pas, faute d'acquis identique. `d4SubjectRestricted` contrôle bien la provenance de la synthèse pour restreindre un bilan, mais ce contrôle n'est pas appliqué par les lecteurs D4.

### Invariant 4 — points ouverts et contenus dérivés protégés — FAIL

Fixture : acquis restreint `ACQUIS_D4_RESTRICTED_STATEMENT_POIUYTREWQ_UNIQUE` et point ouvert restreint `OPENPOINT_D4_RESTRICTED_STATEMENT_HJKLQWERTY_UNIQUE`, tous deux dérivés d'une réalisation révoquée. Synthèse contenant les deux énoncés, provenance de synthèse révoquée.

Observé `readSubjectKnowledge` :

- acquis visibles : `[]`
- points ouverts visibles : `[]` (le filtre de liste fonctionne)
- synthèse rendue : `Synthèse dérivée. Contenu dérivé retiré : l'accès courant à la source ne permet plus de le restituer.. Point: OPENPOINT_D4_RESTRICTED_STATEMENT_HJKLQWERTY_UNIQUE.`

L'énoncé d'acquis a été masqué parce qu'il figurait dans `withheldDerivedStatements`. L'énoncé du point ouvert est resté dans la synthèse, parce que cette fonction ne lit que `knowledgeAcquis`.

Observé, autres projections, toutes avec l'énoncé du point ouvert en clair :

- `searchProjectResources` type `open_point` : preview `OPENPOINT_D4_RESTRICTED_STATEMENT_HJKLQWERTY_UNIQUE`
- `listKnowledge` : openPoints contient cet énoncé ; acquis filtrés
- `listProjectKnowledge` : openPoints et synthèse non filtrés ; la synthèse contient aussi l'énoncé d'acquis restreint
- `searchJournalSubjects` `openPointsOnly` : snippet identique

`listProjectKnowledge` filtre les acquis via `filterAcquisForConsultation`, pas les points ouverts ni les synthèses. `searchProjectResources` filtre les acquis, pas les points ouverts.

### Invariant 5 — réalisation principale accessible, source complémentaire révoquée, pas de contournement D4 — FAIL partiel

Fixture : tentative principale locale `SDK_ONLY`, encore consultable. Tentative complémentaire Git ensuite révoquée (`ACCESS_NOT_CURRENT`). Sujet D4 dérivé de la complémentaire, énoncé `COMPLEMENT_D4_REVOKED_SOURCE_MNBVCXZLKJHGFDSA_UNIQUE`. Bilan de la principale ayant consulté `subject:`.

Observé après révocation :

- accès principal : `reason=SDK_ONLY`, `sdkAuthorized=true`
- accès complémentaire : `reason=ACCESS_NOT_CURRENT`
- `readRealizationBilan` : `restricted=true`
- `consultRealizationBilan` : `restricted=true`
- `readSubjectKnowledge` : acquis masqués ; synthèse scrubée de l'énoncé d'acquis identique

Le contournement par le bilan canonique est fermé. Le patrimoine D4 n'est pas fermé : `getJournalProjection` a rendu `Complément dérivé: COMPLEMENT_D4_REVOKED_SOURCE_MNBVCXZLKJHGFDSA_UNIQUE.`

### Invariant 6 — isolation Pilotes et projets — PASS

- Le propriétaire lit son sujet D4.
- Un autre Pilote obtient `NOT_FOUND` / `SUBJECT_NOT_IN_PREPARATION` sur `readSubjectKnowledge`.
- Le Journal d'un autre Pilote sur le projet étranger lève `Projet introuvable`.
- `readRealizationBilan` d'un autre Pilote : `found=false`.
- Accès tentative sur un autre projet : `sdkAuthorized=false`, `contentAuthorized=false`.

## 6. Chaîne d'intégration

Non exécutée, conformément au STOP :

- PR Readiness d'intégration : non prononcée
- `npm run ci:qualify` de ce cycle : non exécuté, le gate bloquant a échoué avant
- publication de `fix/next-realization-bilan-restitution` : non faite
- PR vers `main` : non créée
- CI pré-merge / merge / CI post-merge : non applicables

## 7. Diff utile complet — sources produit

### `d4-read-tools.ts`

```diff
@@ -18,7 +18,11 @@
-import { filterAcquisForConsultation } from "@/domains/knowledge/derived-consultation";
+import {
+  filterAcquisForConsultation,
+  withheldDerivedStatements,
+  scrubRestrictedValue,
+} from "@/domains/knowledge/derived-consultation";
@@ -1364,6 +1368,9 @@
+  const visibleAcquis = await filterAcquisForConsultation(scope.pilotId, acquisRows);
+  const visibleOpen = await filterAcquisForConsultation(scope.pilotId, openRows);
+  const hidden = await withheldDerivedStatements(scope.pilotId, scope.preparationId);
@@ -1372,6 +1379,7 @@
+      provenanceJson: knowledgeAcquis.provenanceJson,
@@ -1381,10 +1389,16 @@
+  const visibleSubjectAcquis = await filterAcquisForConsultation(scope.pilotId, subjectAcquis);
+  const visibleAcquisIds = new Set(visibleSubjectAcquis.map((row) => row.id));
-    await loadKnowledgeRelationStates(scope.pilotId, [scope.preparationId], subjectAcquis)
-  ).filter((state) => state.subjectId === subject.id);
+    await loadKnowledgeRelationStates(scope.pilotId, [scope.preparationId], visibleSubjectAcquis)
+  ).filter((state) =>
+    state.subjectId === subject.id &&
+    visibleAcquisIds.has(state.leftAcquisId) &&
+    visibleAcquisIds.has(state.rightAcquisId),
+  );
@@ -1408,14 +1422,14 @@
-          markdown: summarySlice,
+          markdown: scrubRestrictedValue(summarySlice, hidden),
-    acquis: acquisRows.map((row) => ({
+    acquis: visibleAcquis.map((row) => ({
-    openPoints: openRows.map((row) => ({
+    openPoints: visibleOpen.map((row) => ({
```

La pagination (`summarySlice = summaryPage.excerpt`) précède toujours ce scrub. Le gate a exercé exactement cet ordre.

### `derived-consultation.ts`

```diff
-import { resolveStudioRestitutionAccess } from "@/domains/proofs/studio-qualification";
+import {
+  derivedRestitutionConsultable,
+  resolveStudioRestitutionAccess,
+} from "@/domains/proofs/studio-qualification";
@@
-  return access.contentAuthorized;
+  return derivedRestitutionConsultable(access);
+}
+
+export async function derivedProvenanceRestricted(
+  pilotId: string,
+  provenanceJson: string,
+): Promise<boolean> {
+  const attemptId = realizationAttemptId(provenanceJson);
+  if (!attemptId) return false;
+  return !(await attemptStillConsultable(pilotId, attemptId));
 }
```

`withheldDerivedStatements` et `redactRestrictedText` ne font pas partie du diff de ce candidat ; ils préexistaient. Le candidat les a branchés dans `readSubjectKnowledge`.

### `realization-bilan.ts`

Le premier correctif cesse de restreindre globalement un bilan consulté lorsque Git est absent ou d'origine indéterminée, si `derivedRestitutionConsultable(access)` est vrai et si `consulted` est enregistré. Les bilans historiques sans `consulted` restent restreints lorsque le contenu Git n'est pas autorisé.

Le second correctif ajoute la résolution propriétaire de `subject:`, `acquis:`, `open_point:` et `imported_source:`. `d4SubjectRestricted` vérifie le propriétaire, la préparation, le projet, les acquis CURRENT, les points OPEN et la dernière synthèse. Une référence D4 inconnue ou étrangère reste restreinte.

### `studio-qualification.ts` et `cursor-handoff.ts`

Une copie `RUNTIME_COLLECTED` identique au rapport SDK n'est plus qualifiée comme Review Handoff Git. `derivedRestitutionConsultable` autorise la restitution dérivée pour `SDK_ONLY`, `ORIGIN_UNDETERMINED` et `MISSING` lorsque le SDK reste autorisé, et refuse `ACCESS_NOT_CURRENT`.

### `realization-analysis.ts`

```diff
-  const analysisVisible = access.contentAuthorized || (access.sdkAuthorized && !gitRevoked);
+  const bilanRestricted = await isCanonicalBilanRestricted({...});
+  const analysisVisible =
+    !bilanRestricted && (access.contentAuthorized || (access.sdkAuthorized && !gitRevoked));
```

### Tests du candidat

- `tests/unit/realization-bilan-restitution.test.ts` : 104 lignes, qualification copie SDK / handoff Git et `derivedRestitutionConsultable`.
- `tests/integration/realization-bilan-restitution.pg.test.ts` : 1045 lignes, S1–S9 et CA-03, CA-04, CA-07 à CA-12.

CA-08 vérifie qu'un sujet consulté dont un acquis dérivé est révoqué restreint le bilan, et que `readSubjectKnowledge` ne contient pas l'énoncé d'acquis. Il n'exerce ni pagination, ni provenance propre de synthèse sans acquis identique, ni points ouverts hors liste `readSubjectKnowledge`, ni Journal.

## 8. Validations de ce cycle

| Contrôle | Résultat |
| --- | --- |
| Git Truth Check | PASS |
| Runtime DEV/RECETTE inchangé | PASS |
| Gate D4 isolé | FAIL |
| Qualification canonique `ci:qualify` | NOT RUN — STOP avant intégration |
| Push branche projet | NOT DONE |
| PR / CI / merge | NOT DONE |

Les qualifications locales des cycles de livraison précédents ne sont pas rejouées ici comme preuve d'intégration. Elles ne ferment pas le gate de confidentialité.

## 9. Fichiers créés ou modifiés dans ce cycle

Aucun fichier du candidat n'a été modifié. Aucun commit projet. `.tmp-sfia-review/chatgpt-review.md` a été réinitialisé puis complété. Le harnais temporaire de gate a été exécuté puis retiré du worktree produit.

## 10. Risques, réserves, décisions

Risque bloquant observé : après révocation d'une source de réalisation, des fragments ou paraphrases dérivés restent lisibles par pagination de synthèse, par provenance propre de synthèse, par points ouverts, et par le Journal / contexte cognitif.

Le rétablissement des restitutions Portail et Intune, observé par Morris, n'est pas remis en cause par ce gate. Il ne suffit pas à autoriser l'intégration.

Décision Morris requise : oui. Un nouveau mandat serait nécessaire pour corriger les fuites D4. Ce cycle n'autorise aucune correction.

Réserves hors périmètre, inchangées :

- Review Handoff métier Intune INCOMPLETE
- Libellé de réalisation terminée avec retour partiel
- Réserves fonctionnelles du classeur Excel
- Finalisation administrative du projet démonstratif
- Qualification REAL complète à deux comptes

## 11. État Git final

- Branche projet : `fix/next-realization-bilan-restitution`
- HEAD : `a16cf944c94f42571912d562eb54486ef14b7cee`
- Base main : `c3f8895804ab0df784f16fe27775430e6e675355`
- Arbre web : `858ff031bcce26708f58e61353b30d5ac14b71f0`
- Branche projet distante : non publiée
- PR : aucune
- main distant : inchangé `c3f8895804ab0df784f16fe27775430e6e675355`

R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
