# Review Pack FULL — Diagnostic restitution du bilan en contexte local

Date : 2027-01-01 13:40 CET
Cycle : 9 — QA / Validation
Typologie : RUN
Profil : Standard
Mandat : diagnostic lecture seule
Méthode : SFIA v2.6
Review Pack : FULL
Review Handoff engineering : required / publish-in-cycle
ENV-01 : consulté, blob `5d5fa3e50b10060bf9161bac5d22e6650819c477`
Product Versioning : N/A — READ ONLY
Modèle du diagnostic : Grok 4.7
Modèle des tours incident : `gpt-6-luna` demandé et appliqué ; effort demandé `medium`, effort appliqué `UNVERIFIED`

## Verdict

DIAGNOSTIC COMPLETE — ROOT CAUSE CONFIRMED — READY FOR CORRECTIVE SCOPE REVIEW

Aucune correction n'a été réalisée. L'anomalie n'est pas résolue. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## 1. Synthèse exécutive

Le 01/01/2027, sur RECETTE, Nora a bien produit et persisté deux bilans de la réalisation locale. Studio a ensuite masqué ces réponses à la projection, avec le message « Réponse retirée : elle dépend d'une source dont l'accès courant ne permet plus la restitution. »

Cause confirmée : pour une tentative LIVE sans dépôt Git nommé, Studio classe l'accès contenu en `ORIGIN_UNDETERMINED` (`contentAuthorized=false`) alors que le rapport SDK reste autorisé (`sdkAuthorized=true`). Plusieurs consommateurs, dont `attemptStillConsultableNow` et `assessBilanRestriction`, traitent `contentAuthorized=false` comme une restriction globale de consultation de la réalisation.

Le Review Handoff Git produit n'a pas été collecté. Une ligne `realization_handoffs` existe néanmoins : Studio a ingéré atomiquement une copie runtime du rapport SDK. Cette copie n'est pas un Review Handoff Git publié. L'obligation du Review Handoff produit n'est pas remise en cause.

Corriger seulement le filtre conversationnel laisserait le bilan canonique restreint.

## 2. Git Truth Check et identités runtime

| Élément | Valeur observée |
| --- | --- |
| Worktree diagnostic | `/Users/morris/Projects/sfia-wt-next-ml5-e4` |
| Branche active | `fix/next-ml5-consolidation-e4` |
| HEAD local | `cd0238454354316328f8677ca0a56f4dfa580d71` |
| `origin/main` | `c3f8895804ab0df784f16fe27775430e6e675355` |
| Merge-base | `cd0238454354316328f8677ca0a56f4dfa580d71` |
| Ahead/behind vs main | 1 / 0 — le commit local est le parent du merge |
| Arbre web local et main | `89ab86b4bb8148d92920ced530abf705157002fa` identique |
| Working tree | propre hors `.tmp-sfia-review/` |
| CI post-merge | run `52739761826` SUCCESS sur `c3f88958` |

La divergence de SHA n'affecte pas le diagnostic : l'arbre web lu est celui de `main`. Aucun changement de branche, aucune synchronisation.

Roadmap du 30/12 : checkpoint documentaire antérieur à l'attestation post-merge. Le merge et la CI post-merge sont observés sur Git. Ce diagnostic ne clôt ni n'ouvre de jalon.

### Runtime

| Lane | Processus | SHA servi | Build | Base |
| --- | --- | --- | --- | --- |
| DEV `:3100` | non en écoute au moment du diagnostic | dernier build local `mBzLbR4SlQD7vR6dlCub-` | non servi | `sfia_next_dev` `:5433` joignable, projet incident absent |
| RECETTE `:3200` | pid `67452`, worktree `sfia-wt-recette-34245c95a` | `34245c95ab17191d905aad7fa16697aef9cca7d7` | `07DjrE49_JJ7dGhEulDjb` | `sfia_next_recette_ml4` `:5434`, schéma 037 |

DEV arrêté n'empêche pas le diagnostic : l'incident est persisté en RECETTE. Aucun redémarrage.

## 3. Chronologie de l'incident réel

Faits observés en lecture seule dans `sfia_next_recette_ml4`.

| Instant UTC | Fait |
| --- | --- |
| 11:00:24 | Projet `proj_5a4a16c7-acf2-48ea-8d66-681e4ddd584c` créé, Pilote `mcleland147` |
| 11:06:52 | Contrat V1 `tctr_b947f4de-fe15-4041-a60c-b6aa2ab80e1e` « Application locale du portail de suivi des demandes internes », statut persisté `DRAFT`, `gitScope.repositoryFullName=null`, `publicationOps=[]`, `excludedPublicationOps=["push"]` |
| 11:14:17 | Tentative `efx_c604fd45-5d7f-40ba-967f-450f054d2069` démarrée, mode `LIVE` |
| 11:28:38 | Tentative `COMPLETED`, `providerDurationMs=857355` soit 14 min 17 s, run `run-1fe98b21-ea07-4f9f-b0b2-1fe2946c85bb` |
| 11:55:09–11:55:49 | Premier bilan `tcmd_d60dbe33-9a0f-4bd0-90b5-10650323d85e` / `op_0421a0f8-a2b0-4369-8ad4-88e05ae0dea5`, bilan canonique `created` |
| 11:58:08–11:58:37 | Second bilan `tcmd_b283fbab-9d06-4d42-b2f4-a18ce1d1d4da` / `op_a530b842-cedb-4230-bc36-e30ebad5229e`, `BILAN_ALREADY_PRESENT` |

Les deux tours sont `COMPLETE`. Les messages assistant sont persistés, non vides, et ne contiennent pas le texte de retrait. Le masquage est une projection de lecture (`service.ts` L573–592), pas un échec de production ni un rejet de persistance.

Outils observés :
- `read_authorized_contract` COMPLETED
- `list_realization_evidence` COMPLETED
- `read_sdk_original_report` COMPLETED
- `read_realization_handoff_report` FAILED / DENIED sur `rhf_5c30fea5-f394-470e-b2cf-43c9353cb2f7`

Logs RECETTE : `source_sha=34245c95…`, `build_id=07DjrE49_JJ7dGhEulDjb`.

## 4. Absence du Review Handoff produit

Distinction observée :

1. Review Handoff Git : `tripleRestitution.handoff.availability=not_received`, provenance `GIT`, `handoffMarkdown` absent. Productions `not_observed`. Aucun lien Git projet. Dépôt non nommé.
2. Rapport SDK : présent, 2674 caractères, `availability=format_incomplete`, raison `SDK_REPORT_NOT_JSON`. Consultable.
3. Ligne Studio `rhf_5c30fea5-…` : statut `RECEIVED`, rapport 2674 caractères, **identique** au rapport SDK (même SHA-256 `d619430e…`). Manifeste `_provenance.acquisition=RUNTIME_COLLECTED`. Limites : `REPORT_FROM_ATTEMPT_RESULT`, `AUTONOMOUS_HANDOFF_INGESTED_ATOMIC`, `EXPECTED_RESTITUTION_ABSENT`, `REPORT_FILE_NOT_FOUND_OR_UNBOUND`.

Collecte : `cursor-autonomous-restitution.ts` n'a pas trouvé de rapport lié au workspace (`REPORT_FILE_NOT_FOUND_OR_UNBOUND`), a repris le texte du résultat de tentative, puis a ingéré ce texte comme handoff runtime. Ce n'est pas une publication Git.

Pourquoi le handoff Git manque :
- aucun dépôt nommé dans le contrat ;
- push exclu ;
- `D9_LOCAL_OBSERVE_FAILED` sur le workspace RECETTE ;
- aucune destination Git inventée ici.

Le mandat d'exécution locale n'a pas rendu la publication Git possible. L'arbitrage du 12/12 maintient le Review Handoff produit obligatoire. Une pièce attendue absente doit être constatée, pas inventée. Ce diagnostic ne rend pas le handoff facultatif.

`Non collecté` dans l'UI correspond à l'absence Git. Il ne faut pas en déduire l'absence de toute ligne `realization_handoffs`.

## 5. Cause racine

**Confirmée.**

Chaîne :

1. `repositoryReadCurrentlyAllowed` retourne `false` si `repositoryFullName` est nul (`cursor-handoff.ts` L282).
2. `getRealizationHandoff` expose alors `currentAccess=inaccessible` même si une ligne existe.
3. `resolveStudioRestitutionAccessNow` voit une ligne handoff, aucun dépôt, mode LIVE donc pas `LOCAL_PROVENANCE` (réservé à `SCRIPTED`), et retourne `contentAuthorized=false`, `sdkAuthorized=true`, `reason=ORIGIN_UNDETERMINED` (`studio-qualification.ts` L220–238).
4. `attemptStillConsultableNow` retourne uniquement `access.contentAuthorized` (`derived-consultation.ts` L55–63).
5. `withheldAssistantMessageIds` masque toute réponse dont le tour a mobilisé cette tentative.
6. `assessBilanRestriction` restreint le bilan canonique dès que `!contentAuthorized` (`realization-bilan.ts` L408–412).

L'hypothèse ChatGPT SDK_ONLY est confirmée dans l'effet : SDK autorisé, contenu Git non autorisé, restriction globale. Sur cet incident, le motif effectif est `ORIGIN_UNDETERMINED`, pas `SDK_ONLY`. `SDK_ONLY` n'est produit que si aucune ligne handoff n'existe et que le SDK est autorisé (`deniedAccess`, L109). Ici la copie runtime a créé une ligne, ce qui change le motif sans changer `contentAuthorized=false`.

Valeurs effectives reconstruites, sans rejeu produit :
- `sdkAuthorized=true`
- `contentAuthorized=false`
- `reason=ORIGIN_UNDETERMINED`
- `repositoryDeclared=false`

Ce n'est pas une révocation Git (`ACCESS_NOT_CURRENT`). Aucun droit n'a été retiré. La source Git n'a jamais été applicable faute de dépôt nommé. La copie runtime n'établit pas une provenance Git.

## 6. Chaîne technique

| Étape | Composant | Résultat observé | Rupture |
| --- | --- | --- | --- |
| Contrat autorisé | `technical_contracts` + décision humaine 11:14:18 | V1 exécutée ; statut persisté encore `DRAFT` | Constat associé |
| Tentative | `effect_attempts` LIVE | COMPLETED, SDK reçu | — |
| Collecte | `cursor-autonomous-restitution.ts` | SDK conservé ; handoff Git `not_received` ; copie runtime ingérée | Handoff Git absent |
| Accès | `resolveStudioRestitutionAccess` | `ORIGIN_UNDETERMINED` | Provenance locale LIVE non reconnue |
| Lecture Nora | D8 | contrat/SDK/inventaire OK ; handoff DENIED | Lecture handoff refusée |
| Production | tours COMPLETE | bilans persistés | — |
| Projection | `withheldAssistantMessageIds` | réponses masquées | Restriction globale |
| Bilan canonique | `assessBilanRestriction` | restriction si `!contentAuthorized` | Second point de blocage |
| Continuité | `realization-continuity-context.ts` L180–185 | `factualOpen = sdk \|\| content` ; `gitRevoked` seulement si `ACCESS_NOT_CURRENT` | Chemin plus permissif que la conversation |
| Analyse | `realization-analysis.ts` L767–768 | visible si SDK autorisé et Git non révoqué | Incohérence entre surfaces |

`read_attempt_workspace_file` refuse aussi `ORIGIN_UNDETERMINED` et `SDK_ONLY` (`d8-evidence-read.ts` L515–532). Les lectures `index.html`, `js/app.js`, tests, `package.json`, `README.md` ont été refusées. Constat associé, hors conclusion de conformité.

## 7. Étendue et risques

Affecté, par le code et les traces :
- réponses conversationnelles des deux tours de bilan ;
- consultation ultérieure de ces réponses ;
- bilan canonique persisté (`rqual_f30fda75-…`, `handoff_id` NULL) via `isCanonicalBilanRestricted` ;
- acquis dérivé `acq_29f6713b-…` « Analyse Nora absente… », filtrable par `attemptStillConsultable` ;
- lecture D8 du handoff et des fichiers workspace.

Moins bloqué :
- lecture du contrat et du rapport SDK ;
- continuité/analyse, qui acceptent déjà `sdkAuthorized` hors révocation Git.

Corriger uniquement `withheldAssistantMessageIds` laisserait `assessBilanRestriction` et le filtre des acquis.

Risque d'un correctif trop large : une réponse fondée sur un contenu Git réellement révoqué redeviendrait visible parce que le SDK reste autorisé. Interdit.

## 8. Écarts doctrine / architecture / implémentation

- Architecture bilan §2.2 : une restitution inaccessible est une limite factuelle, pas un empêchement systématique de restitution. L'implémentation masque toute la réponse.
- Contrat de simplification 12/12 : l'accès au rapport ne dépend pas des droits Git. `read_sdk_original_report` respecte cela ; la projection conversationnelle non.
- Arbitrage 12/12 : Review Handoff produit obligatoire. L'absence Git est un fait de collecte, distinct du bug de restriction.
- Doctrine 35 : disponibilité, conformité et acceptation restent distinctes. Ici l'absence de handoff Git a été traitée comme une perte d'accès.

## 9. Recommandation corrective consolidée

Un seul lot, sans nouveau moteur :

1. Distinguer absence, non-collecte, non-applicabilité, origine indéterminée, et révocation réelle.
2. Ne plus assimiler `contentAuthorized=false` à une interdiction de restituer une réponse ou un bilan fondés sur le contrat et le SDK encore autorisés.
3. Conserver le refus de lecture du contenu Git / handoff Git / productions lorsque `contentAuthorized` est faux.
4. Aligner conversation, bilan canonique, acquis dérivés et lecteurs D8 concernés.
5. Ne pas remplacer globalement `contentAuthorized` par `contentAuthorized || sdkAuthorized`.
6. Préserver `ACCESS_NOT_CURRENT` : une source Git réellement révoquée continue de restreindre les dérivés qui en dépendent.
7. Constater l'absence du Review Handoff Git dans le bilan, sans le rendre facultatif et sans publier le handoff manquant dans le correctif sauf mandat distinct.

Hors lot automatique : statut contrat `DRAFT`, lecture workspace, collecte Git du handoff local. À arbitrer séparément s'ils restent dans le périmètre.

## 10. Fichiers potentiellement concernés

- `web/src/domains/knowledge/derived-consultation.ts`
- `web/src/domains/proofs/studio-qualification.ts`
- `web/src/domains/proofs/realization-bilan.ts`
- `web/src/domains/conversation/service.ts`
- `web/src/domains/proofs/d8-evidence-read.ts`
- `web/src/domains/proofs/realization-analysis.ts`
- `web/src/domains/conversation/realization-continuity-context.ts`
- `web/src/domains/execution/cursor-handoff.ts`
- tests PG/unitaires de qualification, bilan, consultation dérivée

## 11. Invariants à préserver

- Isolation Pilote / projet
- SDK lisible indépendamment des droits Git
- Contenu Git soumis aux droits courants
- Révocation réelle toujours restrictive
- Pas de bilan déterministe de substitution
- Pas d'obligation de tout lire avant de répondre
- Pas de republication du handoff manquant dans le diagnostic
- Historique persisté non réécrit

## 12. Matrice de non-régression

| ID | Actuel | Attendu | Preuve future |
| --- | --- | --- | --- |
| S1 | LIVE local, SDK lu, handoff Git absent, réponse masquée, bilan restreint | Bilan restituable avec réserve d'absence ; SDK consultable ; handoff Git non inventé | LIVE/REAL local + PG |
| S2 | Nominal Git non rejoué ici | Inchangé si droits courants | Historique + PG |
| S3 | Handoff jamais consulté, puis restriction globale | Absence = limite, pas masquage total | PG |
| S4 | Révocation réelle déjà prévue par `ACCESS_NOT_CURRENT` | Réponses dépendantes du Git révoqué restent retenues | PG droits |
| S5 | Multi-sources, une inaccessible | Seules les conclusions dépendantes sont limitées | PG |
| S6 | SDK absent/non autorisé | Pas de restitution fondée sur un SDK indisponible | PG |
| S7 | Origine indéterminée traitée comme restriction globale | Provenance non établie = limite explicite, sans fuite Git | PG `ORIGIN_UNDETERMINED` |
| S8 | Autre Pilote déjà isolé dans les tests handoff | Inchangé | PG existant |
| S9 | Nouvelle appréciation sans redispatch | Possible après correctif, sans nouvelle exécution Cursor | RECETTE lecture |
| S10 | Conversation masquée, bilan persisté, acquis « analyse absente » | Projection, bilan et Journal cohérents | PG + navigateur |

Couverture existante : test PG `ORIGIN_UNDETERMINED` sur lecture handoff. Aucun test trouvé pour `withheldAssistantMessageIds`. Aucune preuve simulée n'est présentée comme LIVE/REAL. L'incident lui-même est une observation LIVE RECETTE.

## 13. Livraison future

DEV puis RECETTE, sous mandat distinct. Rejouer S1 sur une réalisation locale sans redispatch de l'historique. Vérifier S4. Ne pas modifier les données de l'incident pour faire passer la recette. RECETTE actuelle conservée.

## 14. Arbitrages Morris

- Le correctif doit-il seulement débloquer la restitution SDK/contrat, ou aussi requalifier la copie runtime présentée comme handoff `RECEIVED` ?
- Le statut contrat `DRAFT` après exécution entre-t-il dans le même lot ?
- La collecte Git du Review Handoff pour un contrat local sans dépôt reste-t-elle hors correctif, conformément au 12/12 ?

## 15. Réserves et limites

- Diagnostic lecture seule ; `resolveStudioRestitutionAccess` n'a pas été réexécuté dans le runtime, les valeurs sont reconstruites depuis le code et les données persistées.
- Effort Nora `UNVERIFIED`.
- DEV `:3100` non servi au moment du diagnostic.
- Contenu privé des bilans non recopié.
- Conformité aux cinq critères d'acceptation non établie.
- Aucune mutation produit, DB, runtime, Git projet.

## Sources consultées

Méthode SFIA v2.6, SEF, Roadmap, ENV-01, versioning, décisions 12/12 et 30/12, doctrine 30/33/34/35/37, dossiers bilan et simplification, code et traces RECETTE cités.

## Git final projet

Branche, HEAD et working tree inchangés hors `.tmp-sfia-review/`. Aucun fichier projet créé ou modifié. Aucun push projet.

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
> **Après cette vérification**, ChatGPT doit produire une **synthèse globale du cycle** à destination de Morris.
>
> La prochaine action appartient à Morris après revue du diagnostic par ChatGPT.
