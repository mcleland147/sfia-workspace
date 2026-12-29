# Review Pack FULL — intégration E1 sur main

Date : 2026-12-29 08:27 CET
Typologie : RUN
Cycle principal : 13 — PR readiness
Séquence conditionnelle : 14 — Post-merge, non atteinte
Profil : Critical
Justification : intégration d'un candidat transverse de 122 fichiers par rapport à main, avec incidences sur continuité cognitive, capitalisation, pilotage, persistance et restitution.

## 1. Mandat Morris

Intégrer définitivement sur main le candidat SFIA Studio Next de sortie de l'Ensemble 1, réceptionné par Morris le 29/12/2026 avec réserves portées.

Chaîne conditionnelle autorisée : régularisation handoff E1-D → PR readiness → ouverture PR → CI pré-merge → merge conditionnel → CI post-merge → vérification distante → review pack et handoff final.

Ne pas rouvrir le développement E1. Ne pas démarrer l'Ensemble 2. Ne pas clôturer ML5 ni R5. Ne pas promouvoir STABLE. Aucun nouvel arbitrage produit délégué. Aucune modification projet autorisée dans ce cycle.

## 2. Git Truth Check

Initial, avant synchronisation :
- Workspace : `/Users/morris/Projects/sfia-wt-next-ml5-e1-a`
- Branche : `fix/next-ml5-consolidation-e1-a`
- HEAD local : `c8561f1deb51f989d0dc569f7771d3b67fcf43f1`
- origin/candidate après fetch : `e05a1dc888cd9a0c575e54f48a9d37b14ff23252`
- origin/main : `dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de`
- Worktree propre hors `.tmp-sfia-review/`
- Fast-forward autorisé et exécuté vers `e05a1dc8`

Après synchronisation :
- HEAD : `e05a1dc888cd9a0c575e54f48a9d37b14ff23252`
- Avance / retard vs main : 32 / 0
- Arbre web : `f5c9649a0f5e0d42e756be0870db3e3f6e927b96`
- Commit ChatGPT `e05a1dc8` : exactement `governance/roadmap.md` et `validation-qualite/recettes/recette-e1-d-20261229.md`
- 122 fichiers, tous sous `projects/sfia-studio-next/`
- SHA de construction réceptionné : `9e6a5106aa95b07b13f30e6e4b5c6977ea455837`
- Blobs : ENV-01 `5d5fa3e50b10060bf9161bac5d22e6650819c477` ; versioning `8bc93e0fafac0f981c446e978a37f5f93d183875`
- Guide de routage : `3315bbae4757ad42255d16cba47d9e32be2a7842`
- Template : `f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1`

Final de ce cycle, après STOP CI :
- HEAD projet inchangé : `e05a1dc888cd9a0c575e54f48a9d37b14ff23252`
- origin/main inchangé : `dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de`
- PR #718 ouverte, non mergée
- Aucun fichier projet créé ou modifié par ce cycle

## 3. Sources lues

- `projects/sfia-studio-next/governance/SEF.md`
- `projects/sfia-studio-next/governance/roadmap.md`
- `projects/sfia-studio-next/governance/product-naming-conventions.md`
- `projects/sfia-studio-next/governance/environnements-recette-et-promotions.md`
- `projects/sfia-studio-next/governance/product-versioning.md`
- décisions applicables listées au mandat, dont autorité Pilote, qualification sémantique, exclusivité Nora, usage réel RECETTE, restitutions
- `validation-qualite/recettes/recette-e1-c-20261229.md`
- `validation-qualite/recettes/recette-e1-d-20261229.md`
- `validation-qualite/e1-d-preuves-20261229.md`
- `construction/delivery-history.md`
- `architecture-technique/e1-continuite-cognitive-as-built.md`
- `architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md`
- `exploitation/manifestes/ml5-e1d-r01-delivery-manifest-20261229.md`
- `method/sfia-fast-track/core/sfia-cycle-routing-guide.md`
- `prompts/templates/sfia-cycle-execution-template.md`
- CKC `13-pr-readiness.md` et `14-post-merge.md` — aides cognitives, sans autorité concurrente
- workflow `.github/workflows/sfia-studio-next-ci.yml`
- `web/scripts/ci/run-controls.sh`

## 4. Handoff historique régularisé

Handoff E1-D incomplet d'origine : `1f420f0e7fedd85b2b112ca901db9babf61bc61a`, blob `54bf14c928c19e69eb1b98751bd8c680e44c144a`.

Régularisation publiée et relue :
- commit : `a98d041ac8e392623bef78de869317cd83f44319`
- blob : `6fd3f993438efe9796e60b62d153f5c90e74017f`
- commit mono-fichier, fast-forward
- contenu distant relu : diff intégral `service.ts`, diff test unitaire, test d'intégration complet, manifeste complet, sections documentaires, verdict historique 04:46 conservé avec MORRIS ACCEPTANCE PENDING

Ce SHA est la référence historique de l'intégration. Le présent pack ne mélange pas ce cycle de livraison avec le cycle d'intégration.

## 5. Diff et périmètre du candidat

32 commits depuis `main@dddf3fcb`. 122 fichiers, tous Next.

Index Git des preuves intégrées :
- PV réception : `projects/sfia-studio-next/validation-qualite/recettes/recette-e1-d-20261229.md`
- PV E1-C : `projects/sfia-studio-next/validation-qualite/recettes/recette-e1-c-20261229.md`
- preuves E1-D : `projects/sfia-studio-next/validation-qualite/e1-d-preuves-20261229.md`
- manifeste R01 : `projects/sfia-studio-next/exploitation/manifestes/ml5-e1d-r01-delivery-manifest-20261229.md`
- as-built : `projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md`
- roadmap : `projects/sfia-studio-next/governance/roadmap.md`

```
M	projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md
M	projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
M	projects/sfia-studio-next/construction/delivery-history.md
A	projects/sfia-studio-next/exploitation/manifestes/ml5-e1c-delivery-manifest-20261228.md
A	projects/sfia-studio-next/exploitation/manifestes/ml5-e1d-delivery-manifest-20261229.md
A	projects/sfia-studio-next/exploitation/manifestes/ml5-e1d-r01-delivery-manifest-20261229.md
M	projects/sfia-studio-next/governance/roadmap.md
A	projects/sfia-studio-next/validation-qualite/e1-c-preuves-20261228.md
A	projects/sfia-studio-next/validation-qualite/e1-d-preuves-20261229.md
A	projects/sfia-studio-next/validation-qualite/recettes/recette-e1-c-20261229.md
A	projects/sfia-studio-next/validation-qualite/recettes/recette-e1-d-20261229.md
A	projects/sfia-studio-next/validation-qualite/recettes/recette-orion-et-sas-e1-20261228.md
A	projects/sfia-studio-next/web/.dockerignore
A	projects/sfia-studio-next/web/extraction/Dockerfile
M	projects/sfia-studio-next/web/package-lock.json
M	projects/sfia-studio-next/web/package.json
M	projects/sfia-studio-next/web/playwright.continuous-integration.config.ts
M	projects/sfia-studio-next/web/scripts/ci/run-controls.sh
M	projects/sfia-studio-next/web/scripts/db-migrate.sh
A	projects/sfia-studio-next/web/scripts/extract-stdin.ts
A	projects/sfia-studio-next/web/scripts/extraction-worker-up.sh
A	projects/sfia-studio-next/web/scripts/extraction-worker.ts
A	projects/sfia-studio-next/web/scripts/imported-source-restore-operational.sh
A	projects/sfia-studio-next/web/scripts/imported-source-restore-operational.ts
A	projects/sfia-studio-next/web/scripts/imported-source-restore-proof.sh
M	projects/sfia-studio-next/web/scripts/qualify-dev.sh
A	projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/imported-sources/[sourceId]/original/route.ts
A	projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/imported-sources/[sourceId]/preview/route.ts
A	projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/imported-sources/[sourceId]/route.ts
A	projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/imported-sources/route.ts
A	projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/imported-sources/uploads/[uploadId]/route.ts
A	projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/imported-sources/uploads/route.ts
M	projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/messages/route.ts
M	projects/sfia-studio-next/web/src/app/layout.tsx
M	projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
M	projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
M	projects/sfia-studio-next/web/src/components/documents/PdfViewer.tsx
M	projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
M	projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
M	projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx
M	projects/sfia-studio-next/web/src/components/figma/PreparationProposal.tsx
M	projects/sfia-studio-next/web/src/components/figma/ProjectJournal.tsx
A	projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts
M	projects/sfia-studio-next/web/src/components/figma/tokens.css
A	projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourceChip.tsx
A	projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourcesLibrary.tsx
A	projects/sfia-studio-next/web/src/components/imported-sources/LibraryTabs.tsx
A	projects/sfia-studio-next/web/src/db/migrations/034_imported_sources.sql
A	projects/sfia-studio-next/web/src/db/migrations/035_imported_source_continuity.sql
M	projects/sfia-studio-next/web/src/db/schema.ts
M	projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
M	projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
A	projects/sfia-studio-next/web/src/domains/conversation/applicative-facts-presentation.ts
M	projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
M	projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
M	projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
M	projects/sfia-studio-next/web/src/domains/conversation/fixture-semantic-qualify.ts
M	projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
M	projects/sfia-studio-next/web/src/domains/conversation/knowledge-effect-restitution.ts
M	projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
M	projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
M	projects/sfia-studio-next/web/src/domains/conversation/public-web-search-frontier.ts
M	projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
M	projects/sfia-studio-next/web/src/domains/conversation/segment-context-efficiency.ts
M	projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
M	projects/sfia-studio-next/web/src/domains/conversation/service.ts
M	projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
M	projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
M	projects/sfia-studio-next/web/src/domains/decisions/service.ts
M	projects/sfia-studio-next/web/src/domains/documents/pdf-extract-server.ts
A	projects/sfia-studio-next/web/src/domains/imported-sources/cognitive-index.ts
A	projects/sfia-studio-next/web/src/domains/imported-sources/deletion-ledger.ts
A	projects/sfia-studio-next/web/src/domains/imported-sources/detect-format.ts
A	projects/sfia-studio-next/web/src/domains/imported-sources/extract-pipeline.ts
A	projects/sfia-studio-next/web/src/domains/imported-sources/limits.ts
A	projects/sfia-studio-next/web/src/domains/imported-sources/nora-tools.ts
A	projects/sfia-studio-next/web/src/domains/imported-sources/service.ts
A	projects/sfia-studio-next/web/src/domains/imported-sources/turn-binding.ts
M	projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
M	projects/sfia-studio-next/web/src/domains/knowledge/derived-embedding-index.ts
M	projects/sfia-studio-next/web/src/domains/knowledge/derived-embedding-pg.ts
M	projects/sfia-studio-next/web/src/domains/knowledge/derived-embedding-service.ts
M	projects/sfia-studio-next/web/src/domains/knowledge/journal-cognition.ts
M	projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts
M	projects/sfia-studio-next/web/src/domains/knowledge/journal.ts
M	projects/sfia-studio-next/web/src/domains/knowledge/service.ts
M	projects/sfia-studio-next/web/src/domains/knowledge/subject-proposal-batch.ts
M	projects/sfia-studio-next/web/src/domains/pilotage/conversation-authority.ts
M	projects/sfia-studio-next/web/src/domains/pilotage/service.ts
M	projects/sfia-studio-next/web/src/domains/pilotage/thread-recovery.ts
M	projects/sfia-studio-next/web/src/domains/preparation/create-project.ts
M	projects/sfia-studio-next/web/src/domains/preparation/delete-owned-space.ts
M	projects/sfia-studio-next/web/src/domains/preparation/initial-context-consolidation.ts
M	projects/sfia-studio-next/web/src/domains/preparation/projection.ts
A	projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts
A	projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts
A	projects/sfia-studio-next/web/tests/continuous-integration/imported-sources.test.ts
M	projects/sfia-studio-next/web/tests/e2e/ensemble07-browser-continuity.spec.ts
A	projects/sfia-studio-next/web/tests/fixtures/imported-sources/minimal-text.pdf
A	projects/sfia-studio-next/web/tests/integration/decision-statement-integrity.test.ts
M	projects/sfia-studio-next/web/tests/integration/intent-continuity-global.pg.test.ts
M	projects/sfia-studio-next/web/tests/integration/ml4-chat-first-d4-provenance.pg.test.ts
M	projects/sfia-studio-next/web/tests/integration/nora-conversational-ownership.pg.test.ts
M	projects/sfia-studio-next/web/tests/integration/publication-nora-cloture.pg.test.ts
M	projects/sfia-studio-next/web/tests/unit/d4-record-knowledge-conduction.test.ts
A	projects/sfia-studio-next/web/tests/unit/e1-c-continuity.test.ts
A	projects/sfia-studio-next/web/tests/unit/e1-d-integrity.test.ts
A	projects/sfia-studio-next/web/tests/unit/e1-functional-cognitive.test.ts
M	projects/sfia-studio-next/web/tests/unit/editorial-restitution-markdown.test.ts
M	projects/sfia-studio-next/web/tests/unit/human-decision-formalization.test.ts
A	projects/sfia-studio-next/web/tests/unit/imported-sources-detect.test.ts
A	projects/sfia-studio-next/web/tests/unit/imported-sources-formats.test.ts
M	projects/sfia-studio-next/web/tests/unit/knowledge-effect-restitution.test.ts
M	projects/sfia-studio-next/web/tests/unit/knowledge-parent-subject-proposal.test.ts
M	projects/sfia-studio-next/web/tests/unit/mission-continuity-owner-alignment.test.ts
M	projects/sfia-studio-next/web/tests/unit/mission-continuity.test.ts
M	projects/sfia-studio-next/web/tests/unit/ml5-a4-context-efficiency.test.ts
M	projects/sfia-studio-next/web/tests/unit/nora-conversational-conduct.test.ts
A	projects/sfia-studio-next/web/tests/unit/orion-e1-corrective.test.ts
M	projects/sfia-studio-next/web/tests/unit/publication-effect-view.test.ts
M	projects/sfia-studio-next/web/tests/unit/r1-r2-projection-consolidation.test.ts
M	projects/sfia-studio-next/web/vitest.continuous-integration.config.ts
```

Blast radius : API sources importées, persistance PostgreSQL 034/035, autorité D6, extraction isolée, capitalisation, restitution Journal/SAS, tests CI, frontières Nora/GitHub/Cursor. UX documentaire E1 incluse. Pas de changement de version `0.0.0-dev`.

## 6. PV de réception — contenu complet

```md
# SFIA Studio Next — PV de réception finale E1-D et sortie de l'Ensemble 1

Date : 29/12/2026 (CET). Autorité : Morris, décision explicite de réception avec réserves portées, confirmée dans la conversation de pilotage du 29/12. Consolidation documentaire des deux chemins autorisée par Morris ; intégration Git conditionnelle confiée à Cursor par mandat distinct du présent enregistrement.

**ENSEMBLE 1 ACCEPTED BY MORRIS — WITH CARRIED RESERVES — INTEGRATION AUTHORIZED / NOT YET MERGED.** E2 NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## 1. Objet et références

Clore la réception fonctionnelle de l'ensemble de convergence E1, sans rouvrir systématiquement les essais E1-A à E1-C ni engager le polish E2. L'acceptation est celle du candidat livré, non une qualification exhaustive R6 ni une adoption. Sources : [PV E1-C](recette-e1-c-20261229.md), [preuves techniques E1-D](../e1-d-preuves-20261229.md), [manifeste final ENV-01](../../exploitation/manifestes/ml5-e1d-r01-delivery-manifest-20261229.md), [as-built](../../architecture-technique/e1-continuite-cognitive-as-built.md), [roadmap](../../governance/roadmap.md), [SEF](../../governance/SEF.md), rapport Cursor du 29/12 04:46 CET et captures Morris des essais finaux (conversation de recette). Les anciennes mentions NOT ACCEPTED dans les preuves datées décrivent l'état avant cet arbitrage ; elles ne sont pas réécrites rétroactivement.

## 2. Identité réceptionnée et preuves de livraison

- Branche `fix/next-ml5-consolidation-e1-a` ; base Git `main@dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de` ; HEAD documentaire avant le présent PV `c8561f1deb51f989d0dc569f7771d3b67fcf43f1`, 31 commits ahead / 0 behind. État worktree local : NON OBSERVÉ par ChatGPT.
- SHA de construction `9e6a5106aa95b07b13f30e6e4b5c6977ea455837`, arbre web `f5c9649a0f5e0d42e756be0870db3e3f6e927b96`. DEV :3100 build `_N5nSLjJ_T9MSB80WHBDR`, RECETTE :3200 build `vL9pdzaXZz1lVERHc_YO2`, worktree `sfia-wt-recette-9e6a5106a`. Schéma 035, version 0.0.0-dev. Identités issues de la livraison Cursor, non réinterrogées depuis le poste local par ChatGPT.
- Cutover : 39 projets / 210 préparations / 10 sources / 1336 messages inchangés avant/après livraison, **avant** les nouveaux tours Morris. Ces compteurs ne sont pas une cible de retour après recette. Sauvegarde `recette-pre-ml5-e1d-r01-20261229T034434Z.dump`, SHA-256 `714e07497ffca35186cb496badd04db384d09d9d1a7e04183d1b89252d2a2614`, restore isolé démontré (trois GRANT vers des rôles absents de l'instance isolée ; données restaurées). Rollback précédent `bae2badf41c86cb8731d3a874b501e0442c497b0` / build `lac5Z0X-2Eu1z4WvOhgtm`. Aucun tour Nora sur les projets Morris par Cursor lors de la livraison. Aucun rollback sollicité.
- CI canonique 66/66, navigateur 13/13, activité 48/48, TypeScript PASS ; unitaires ciblés R01 7/7, intégration PG 7/7 ; run unitaire propre 2263 succès / 14 échecs historiques (précédent 2260/16). Aucun nouvel échec imputé au correctif selon rapport. Deux tests longs historiquement en échec ont réussi sur ce run sans déclaration de correction. Trois échecs d'un premier run contaminé par l'environnement RECETTE ne se reproduisent pas en environnement propre. Ne pas assimiler cette baseline à une CI intégralement verte.
- LIVE DEV isolé : le chemin structuré tronquait un énoncé de 2003 à 2000 avant la correction ; après, commande `bcmd_5a390fcc-a155-4c84-9d23-0144b66889e3` REJECTED sans création ; décision 535 caractères et révision conversationnelle 592 caractères intégralement conservées et projetées. La persistance refuse le dépassement ; le chemin conversationnel et le chemin structuré sont couverts. Aucun moteur d'autorité concurrent.

## 3. Recette métier Morris — preuves visuelles

T1 — Lille : révision explicite du retour arrière puis reconfirmation sans modification. Réponse 36 s : consultation sujet et décision applicable, capitalisation acquis/sujet, pilotage révisé. Journal : choix retenu intégral, incluant la clause finale « Aucun déploiement généralisé ne sera engagé avant cette validation. » Une décision en vigueur et une remplacée visibles ; reconfirmation 11 s sans nouvel effet de pilotage visible ni troisième décision. La décision remplacée reste tronquée à « d'ob » ; aucun remplissage rétrospectif. La synthèse contient critères du pilote, retour arrière, validation support ; acquis dépliables. Verdict : favorable. La mention « Décision initiale » sur la nouvelle décision reste à qualifier (projection vs liaison réelle).

T2 — Windows 11 : nouvelle analyse des anneaux/vagues (1 min 22 s). Activité : recherche Microsoft, ouvertures de pages partielles, tentatives distinctes, consultations parent et sous-sujet, capitalisation acquis/sujet/point ouvert. Restitution explicite des pages partiellement lues dans ce tour et liens visibles ; aucune lecture totale présumée. Le sous-sujet « Version cible et pilote » est enrichi, acquis conditionnel complet, nouvelle question « Outil de gestion des vagues » complète ; toujours trois axes, cinq questions sur cet axe. Les anciennes questions tronquées demeurent et l'ancien sous-sujet ESU ne montre toujours pas d'acquis distinct ; la synthèse parent historique reste centrée sur ESU et n'a pas été révisée dans ce tour. Les chiffres 58/32/30 et pilote 12 figurent dans la réponse, non une décision. Verdict : favorable sur le nouveau travail ; pas une preuve de réparation historique ni de généralisation R03/R04.

T3 — SAS impressions : idée 250 collaborateurs/4 sites, cloud envisagé ; réponse 15 s, intention, résultat, périmètre et quatre questions significatives dans l'aperçu, explicitement proposés/non confirmés, clarification en cours. Aucun choix cloud imposé ni création de projet attestée. Verdict : favorable sur l'aperçu, le fallback D4 n'étant pas isolé dans ce tour (preuve DEV distincte).

Les durées sont des observations de tours, pas un SLA. Les captures n'établissent ni le contenu exact de la DB ni une preuve externe indépendante des faits métier évoqués. Les effets affichés et les preuves techniques ont des périmètres différents.

## 4. Registre consolidé des réserves E1C

| ID | Conclusion de réception | Réserve portée / condition de réexamen |
|---|---|---|
| E1C-R01 | Correctif d'intégrité D6 démontré en code, PG et LIVE DEV ; recette Lille favorable sur une nouvelle révision complète et reconfirmation. | Ancienne décision 500 caractères non reconstruite. Contrôler la filiation si l'indication « Décision initiale » révèle un défaut métier plutôt qu'une étiquette UX ; en cas de perte d'autorité ou d'historique, STOP/arbitrage. |
| E1C-R02 | Compactage à l'écriture supprimé, limite durable 2000, point LIVE DEV 321 caractères ; nouveau point Windows complet à l'écran. | Les deux propositions originales historiques Windows ne sont pas récupérables ; aucun comblement ni preuve de coupe unitaire de ces propositions. |
| E1C-R03 | Synthèse courante jointe au contexte et consigne de préserver les éléments valides ; LIVE DEV favorable sur parent enrichi. | Responsabilité cognitive Nora ; le parent Windows historique reste appauvri, pas de révision parent attestée au nouveau tour. Requalifier sur prochaine vraie révision parent ; aucune concaténation automatique. |
| E1C-R04 | Consigne d'acquis distinct sans quota ; LIVE DEV acquis créé et nouveau tour Windows capitalise un acquis pertinent. | La non-proposition ESU historique n'est pas un refus Studio ; acquis ancien non reconstruit, pas de garantie d'écriture à chaque réponse. Réexaminer si omission durable significative se reproduit. |
| E1C-R05 | Attestation des lectures de ce tour élargie, distinction découverte/lecture ; LIVE DEV et nouveau tour Windows favorables. | Orion A4 (formulation proposé/appliqué) historique non rejoué ; conserver exigence de cohérence des effets et provenance. Pas de validation exhaustive de chaque lien ni relecture intégrale forcée. |
| E1C-R06 | Fallback aperçu D4 si clarifications D2 vides, preuve LIVE DEV et nouvel aperçu SAS favorable ; échecs B2/B3/B8 corrélés. | Lectures partielles utiles non défectueuses par principe. Tentatives externes échouées distinctes des lectures utiles ; reprendre si résultat non acquis ou statut trompeur. Pas de rejeu exhaustif du SAS historique. |

Autres réserves portées : cookies same-host (isoler les sessions), 14 échecs unitaires historiques hors CI canonique (pas de régression nouvelle admise), limites de preuve cognitive et de latence, intégrité des historiques non reconstructibles, et **toutes les réserves ML5 antérieures maintenues** conformément à la roadmap (notamment ATLAS-011, ATLAS-018, inventaire 2/3, Playwright ATLAS-007, échecs d'intégration/révocations C4/C18 selon qualification historique, UNKNOWN, effort appliqué et coût facturé non attestés, escalade/délégation LIVE et chronologie de restitution). Aucun changement de leur statut par ce PV. R6 / STABLE exigent leur propre arbitrage.

Observations à router à la préparation E2 sous GO distinct : densité, grands espaces vides en vue agrandie, lisibilité des listes, en-têtes persistants masquant le début de contenu au défilement, hiérarchie des sections, présentation des acquis et des points ouverts, compréhension de l'histoire du choix, présentation des activités et des références. E2 pourra traiter les projections UX, pas reporter une perte d'information métier ou un défaut d'autorité avéré.

## 5. Handoff et gate d'intégration

Handoff canonique du cycle 08 Delivery / Critical / RUN, 29/12 04:46 CET : [commit](https://github.com/mcleland147/sfia-workspace/commit/1f420f0e7fedd85b2b112ca901db9babf61bc61a), blob `54bf14c928c19e69eb1b98751bd8c680e44c144a` ; aligné sur SHA servi et HEAD documentaire ci-dessus. **REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING** : la présence du pack distant et de son verdict ne suffit pas pour attester le contenu complet de chaque fichier créé/section modifiée (notamment diff utile intégral du correctif R01, test PG et manifeste complet à joindre). Git permet de retrouver les éléments manquants ; régularisation par Cursor, avec relecture distante avant le gate PR, sans rouvrir le produit. Handoff de 04:46 historique de livraison, ne tenant pas encore compte de la réception ultérieure.

## 6. Décision et suite

Morris accepte E1 le 29/12 avec réserves portées. Aucun nouveau macro-lot correctif E1-E demandé ; intégrer le candidat réceptionné, sans modifier son arbre web, sous mandat Cursor de chaîne conditionnelle : régularisation handoff → readiness → PR → CI pré-merge → merge → CI post-merge → relecture Git et handoff final. Si une anomalie bloquante est observée, STOP et arbitrage Morris ; pas de dérogation implicite. Git doit prouver l'intégration distinctement de la réception.

**E1 ACCEPTED WITH CARRIED RESERVES / INTEGRATION PENDING. E2 NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO MERGE AT THIS CHECKPOINT. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.** Prochaine capacité : préparation du macro-lot E2 UX, après preuve d'intégration et sous mandat séparé.
```

## 7. Section roadmap modifiée

```md
# SFIA Studio Next — Living Roadmap

## Checkpoint courant sur branche candidate — 29/12/2026 — réception finale Morris de l'Ensemble 1

**E1 ACCEPTED BY MORRIS — WITH CARRIED RESERVES / INTEGRATION AUTHORIZED — NOT YET MERGED.** [PV final et registre des réserves](../validation-qualite/recettes/recette-e1-d-20261229.md). Morris a validé la réception le 29/12/2026 après les essais ciblés Lille (choix retenu complet et reconfirmation), Windows (nouvel acquis, point ouvert et provenance des lectures), SAS impressions (aperçu renseigné sans autorisation implicite). Candidat réceptionné `9e6a5106aa95b07b13f30e6e4b5c6977ea455837`, arbre web `f5c9649a0f5e0d42e756be0870db3e3f6e927b96`, RECETTE build `vL9pdzaXZz1lVERHc_YO2`. Réserves E1C-R01–R06 consolidées dans le PV ; historiques non reconstruits, responsabilité cognitive Nora R03/R04, cookies same-host, 14 échecs unitaires historiques et réserves ML5 antérieures portées. Handoff 04:46 publié mais contenu incomplet : régularisation et relecture distante avant gate PR. Intégration conditionnelle autorisée sous mandat Cursor, aucun merge à ce checkpoint. La préparation E2 UX relève d'un mandat distinct après preuve d'intégration. **E2 NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.**
```

## 8. PR readiness

PASS pour ouverture de PR :
- branche à `e05a1dc8`, main à `dddf3fcb`, 32 ahead / 0 behind
- différentiel intégralement Next
- aucun secret évident dans le diff
- roadmap et PV reflètent la réception Morris
- arbre web HEAD documentaire identique au candidat réceptionné
- merge prospectif `e2176af2e507c93da62be56151829186f393c202` conserve l'arbre web `f5c9649a0f5e0d42e756be0870db3e3f6e927b96`

Filiation « Décision initiale », lecture seule RECETTE, projet Lille :
- `dec_4209529c-0ea8-4e0e-a485-7f53211c8b54` REVISED, 500 caractères, historique tronqué conservé
- `dec_828a1ce1-95aa-4961-b081-a472c541d03e` APPLICABLE, 628 caractères, `supersedes_decision_id=dec_4209529c-…`
- le libellé Journal « Décision initiale » s'affiche lorsque `supersededByDecisionId` est vide, c'est-à-dire pour la décision courante non remplacée
- aucune perte d'autorité, de persistance ou de filiation observée ; le libellé de projection peut rester reporté en E2

## 9. PR et CI pré-merge

PR : https://github.com/mcleland147/sfia-workspace/pull/718
- head `e05a1dc888cd9a0c575e54f48a9d37b14ff23252`
- base `dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de`
- mergeable, 122 fichiers
- état après CI : OPEN, UNSTABLE, non mergée

Checks observés :
- Detect SFIA Studio Next changes : PASS
- Detect SFIA Studio changes : PASS
- Technical integrity : PASS
- SFIA Studio Required Gate : PASS
- Build and validate SFIA Studio : SKIPPED
- Functional and data integrity : FAIL — https://github.com/mcleland147/sfia-workspace/actions/runs/52470750736/job/162321673615
- Browser journey : FAIL — https://github.com/mcleland147/sfia-workspace/actions/runs/52470750736/job/162321673575
- SFIA Studio Next Required Gate : FAIL — https://github.com/mcleland147/sfia-workspace/actions/runs/52470750736/job/162328223954

Résultat CI GitHub : 54 passed / 12 failed sur 66 contrôles d'intégrité. Navigateur : 12 passed / 1 failed.

Échecs d'intégrité :
- `e1-functional-cognitive.test.ts` F04 F05 F06 : source `FAILED`, lecture sans « canal commercial »
- `e1-functional-cognitive.test.ts` U06 : source `FAILED`, pas de marqueur `[Ligne`
- `imported-sources.test.ts` : 10 échecs, dont `FAILED` au lieu de `AVAILABLE`, recherches/index vides, 3 timeouts 120 s

Échec navigateur :
- `U01-U16 documentary library, viewer, menu, chips and deletion` : 0 source AVAILABLE/PARTIAL au lieu de 5

Diagnostic :
- le workflow GitHub `sfia-studio-next-ci.yml` n'est pas modifié par la PR et ne démarre pas le worker d'extraction isolé
- le contrôle local `scripts/ci/run-controls.sh` démarre `sfia-studio-next-extraction:e1a` avant vitest/playwright
- la CI locale d'entrée E1-D R01 était 66/66 et navigateur 13/13 précisément parce que ce worker local était disponible
- GitHub Actions exécute les tests E1 d'extraction sans ce worker ; les sources restent `FAILED`
- ce n'est pas un échec historique des 14 unitaires hors CI
- ce cycle n'autorise ni correctif workflow, ni modification de test, ni contournement de gate

Les preuves d'entrée locales ne substituent pas la CI GitHub de la PR.

## 10. Merge

NON RÉALISÉ.
Condition non satisfaite : CI pré-merge FAIL, dont `SFIA Studio Next Required Gate`.
Aucun bypass. Branche candidate conservée.

## 11. CI post-merge

NOT RUN. Aucun merge.

## 12. Vérification des arbres et de main

- origin/main toujours `dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de`
- arbre web candidat toujours `f5c9649a0f5e0d42e756be0870db3e3f6e927b96`
- PV et roadmap de réception accessibles sur la branche candidate, non intégrés sur main

## 13. ENV-01

Lecture seule, aucun redémarrage ni redéploiement :
- DEV `:3100` build `_N5nSLjJ_T9MSB80WHBDR`, login 200
- RECETTE `:3200` build `vL9pdzaXZz1lVERHc_YO2`, worktree `sfia-wt-recette-9e6a5106a`, SHA construction `9e6a5106a`, login 200
- PostgreSQL DEV :5433, RECETTE :5434
- compteurs RECETTE observés après recette Morris : 39 / 211 / 10 / 1344 — distincts des compteurs de cutover 39/210/10/1336
- aucun tour Nora, aucune migration, aucune restauration

## 14. Réserves portées

Inchangées : E1C-R01 à E1C-R06, cookies same-host, 14 échecs unitaires historiques, réserves ML5 antérieures. Aucune déclarée résolue.

Nouvelle réserve bloquante d'intégration : CI GitHub Next échoue faute de worker d'extraction isolé dans le workflow distant.

## 15. Fake / Real

Ce cycle qualifie l'intégration Git et la CI. Il ne crée pas de nouvelle preuve LIVE/REAL produit. L'ouverture de PR est une opération GitHub réelle autorisée ; elle ne démontre pas le Git natif du produit.

## 16. Décisions Morris

Prises : réception E1 avec réserves ; autorisation de la chaîne d'intégration conditionnelle.

Restant hors de ce cycle après STOP : arbitrage du gate CI GitHub / worker d'extraction ; merge ; post-merge ; E2 ; clôture ML5/R5 ; R6 ; release ; STABLE ; ADOPTED.

## 17. Fichiers de ce cycle

Projet : aucun fichier créé ou modifié.
Revue : `.tmp-sfia-review/chatgpt-review.md` ; handoff canonique sur `sfia/review-handoff`.

## 18. Verdict

STOP — PR PRE-MERGE CI FAILED — MERGE NOT EXECUTED.

Phase exacte : 3 — CI pré-merge.
Anomalie : `SFIA Studio Next Required Gate` en échec ; extraction isolée non démarrée par le workflow GitHub.
État Git : candidat `e05a1dc8` non mergé ; `main` inchangé à `dddf3fcb` ; PR #718 ouverte.

E1 ACCEPTED BY MORRIS.
E1 NOT INTEGRATED ON MAIN.
E2 NOT STARTED.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.

**Instruction ChatGPT obligatoire :**

Avant de répondre à Morris sur ce rapport, ChatGPT doit consulter le fichier Git suivant :

branche : `sfia/review-handoff`
fichier : `sfia-review-handoff/latest-chatgpt-review.md`

ChatGPT doit vérifier la cohérence du rapport avec le handoff, la PR, les SHA, la base main, les preuves CI, les documents intégrés, les identités runtime et les réserves.

Si le contenu est manquant : REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING.
Si le canonique distant n'est pas actualisé : REVIEW HANDOFF INCOMPLETE — CANONICAL REMOTE NOT UPDATED.
