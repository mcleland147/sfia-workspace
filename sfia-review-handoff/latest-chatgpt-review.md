# Revue — cycle de vie des relations de connaissance

Date : 2026-12-05
Mandat : complément du macro-lot de cohérence sémantique. Pas de RECETTE, pas de PR, pas de reprise N03.
Profil : Standard. Cycle 08.

## 1. Git

| Repère | Valeur |
| --- | --- |
| Branche | fix/next-knowledge-semantic-consistency |
| Commit | ae6709af7ec867ca3501706fc540d346f31f6687 |
| Parent | a9e335c37e8e6dc4a31bfdb10a89f11bcb43ae52 |
| Arbre | 6d0117ec4d7a70f43bc623b7bbf03ed26d038498 |
| web | a186fe8b0e2b17e7a7f9049f15255317a7fe072f |
| web/src | e50b7626ced3080cf59f81ce93d5db72488dc875 |
| main | 8f8001420818415b9e986c55cf96bb98704b57d4 |
| Parent documentaire | 5660c0bc, inchangé |
| Handoff précédent | 53d27b56c5792d2c0bdf49e2113881f6d3652f33 |

Le complément est un fast-forward. Aucun fichier hors liste. `ProjectJournal.tsx` et `tokens.css` ne sont pas retouchés. Aucune migration.

Lien : https://github.com/mcleland147/sfia-workspace/commit/ae6709af7ec867ca3501706fc540d346f31f6687

Diff du complément : 19 fichiers, +1058 / −63, de `a9e335c3` à `ae6709af`.

## 2. Écarts et contrat retenu

### Résolution

Nora doit qualifier `resolutionQualification` : `FACTUAL`, `NOT_RESOLUTIVE` ou `AUTHORITY`. Une clôture FACTUAL exige une justification et `resolutionSourceIds`. Studio vérifie que chaque identifiant est un message accessible du projet. Le message du tour n'est pas utilisé s'il n'est pas cité. `NOT_RESOLUTIVE` et l'absence de qualification laissent la relation ouverte. `AUTHORITY` la laisse ouverte et n'écrit ni décision ni restriction.

### Vagues

Le conducteur conserve `createdAcquisByIntentId` d'une vague à l'autre et le passe à `maybeCapitalizeFromExchange`. `rewriteConfirmedAcquisRefs` remplace l'identifiant d'intention par l'acquis confirmé. Une intention intégrée qui n'a pas produit d'acquis bloque la référence. Un acquis réussi et une relation échouée sur la même intention donnent PARTIAL, qui ne satisfait pas une dépendance.

### Restitution

`knowledge_relation` a un libellé « contradiction ». Le texte dit si elle reste ouverte, si elle est résolue sur la source qualifiée, ou pourquoi elle est refusée. Les identifiants techniques ne sont pas dans la phrase.

### Reprise

`reconstituteConfirmedD4Effects` retrouve une relation seulement si `generationId` du payload correspond. Un message partagé avec une autre génération ne l'attribue pas.

### Contexte cognitif

`selectRelevantKnowledgeContext` ajoute jusqu'à trois lignes `CONTRADICTION_OUVERTE` lorsque la relation touche un acquis ou un sujet déjà sélectionné. L'outil `read_subject_knowledge` n'a pas été modifié : son fichier est hors de la liste autorisée. C'est une réserve, pas un second moteur.

### Transactions

La supersession revérifie l'acquis sous `FOR UPDATE` avant d'écrire. L'admission revérifie les deux acquis sous verrou après le verrou du sujet. Un acquis qui n'est plus CURRENT refuse l'ouverture. L'événement historique n'est pas converti en résolution. À timestamps égaux, l'ordre suit l'identifiant d'événement. Un RESOLVED sans OPEN préalable est ignoré.

Le comptage des décisions et restrictions dans la transaction détecte une écriture accidentelle. Le module n'a pas de chemin d'écriture vers ces tables.

## 3. Oracles

Base `sfia_next_e2e`, port 5433.

| Oracle | Résultat |
| --- | --- |
| QA-C01 sans source constitutive | FAILED `RELATION_RESOLUTION_SOURCE_REQUIRED`, contradiction toujours ouverte |
| QA-C02 message présent mais NOT_RESOLUTIVE | FAILED `RELATION_RESOLUTION_NOT_QUALIFIED`, pas de clôture |
| QA-C03 FACTUAL avec le message lu, alors que le message du tour est un autre | AVAILABLE, assertion et résolution toutes deux présentes, Journal sans contradiction courante |
| QA-C04 AUTHORITY | FAILED `RELATION_AUTHORITY_REQUIRES_D6`, décisions et restrictions inchangées |
| QA-C05 source absente | FAILED `RELATION_RESOLUTION_SOURCE_UNVERIFIED` |
| QA-C06 vague suivante | `priorConfirmedAcquisByIntent` résout `paris` vers l'acquis confirmé, relation AVAILABLE. Le conducteur passe cette map : le fichier `conversation/service.ts` contient l'appel |
| QA-C07 référence non confirmée | le séquenceur bloque l'intention |
| QA-C08 acquis réussi et relation échouée | PARTIAL |
| QA-C09 restitution | « reste ouverte » et « source constitutive », aucun `acq_` ni `krel:` dans le texte |
| QA-C10 reconstitution | la génération `gen-wave-2` retrouve la relation ; `gen-other` avec le même message ne la retrouve pas |
| QA-C11 continuité | `selectRelevantKnowledgeContext` émet `CONTRADICTION_OUVERTE` |
| QA-C12 silence et rejeu | conservés par la suite du premier correctif, toujours verte |
| QA-C13 deux supersessions simultanées | une AVAILABLE, une FAILED `SUPERSEDES_NOT_CURRENT` |
| QA-C14 admission et supersession simultanées | l'acquis de base finit SUPERSEDED, aucune relation présentée comme résolue |
| QA-C15 timestamps égaux | l'identifiant d'événement départage ; un RESOLVED isolé est ignoré |
| QA-C16 historique | un OPEN dont l'acquis n'est plus courant n'est pas une résolution |
| QA-C17 synthèse dépendante | une relation FAILED bloque l'intention de synthèse qui en dépend |
| QA-C18 non-régression | suite sémantique 5/5, révisions Journal 19/19, admission D4/D7 PostgreSQL 7/7, admission unitaire 3/3 |

Le jugement LIVE de Nora n'est pas exercé. Une qualification injectée ne prouve pas que le modèle émettra `resolutionQualification` et les bonnes sources.

## 4. UX préservée

Aucune modification de `ProjectJournal.tsx` ni de `tokens.css`. Journal DEV Equipéo rechargé après le nouveau build : l'acquis long est d'abord un aperçu, puis « Replier » et le texte intégral une seule fois.

## 5. DEV

| Champ | Valeur |
| --- | --- |
| URL | http://127.0.0.1:3100 |
| SHA | ae6709af7ec867ca3501706fc540d346f31f6687 |
| Build | AwX5Vyi2Ll3v8ICF01Wuz |
| PID | 77669 |
| Base | 127.0.0.1:5433 / sfia_next_dev |
| Schéma | 031 |
| Version | 0.0.0-dev |
| Login | HTTP 200, marqueur de build présent |

Ancien DEV `sxVGDxn7TbA7cPR8RBkaN` / PID 68647 arrêté. Son arbre de travail reste en place.

RECETTE inchangée : PID 33403, build `XMT3gYy4lti5CIgYu3bWO`. Procura : 2 documents, 8 acquis courants, 1 synthèse sur le sous-sujet, contrat `tctr_916d77f8-c56c-4881-a074-610afe7e2819` DRAFT v1.

## 6. Régularisation du premier correctif

Le handoff `53d27b56` décrivait `a9e335c3` sans coller le module entier. Ce module est `web/src/domains/knowledge/knowledge-relations.ts`. Le complément l'étend ; il ne le remplace pas. Les tests PostgreSQL du premier lot restent dans `knowledge-semantic-consistency.pg.test.ts` et passent encore, avec une seule adaptation : la résolution réussie cite désormais explicitement sa source et la qualification FACTUAL. Le dépliage observé le 05/12 sur Equipéo, puis revu après ce build, montre l'aperçu puis le texte unique.

## 7. Réserves

- `read_subject_knowledge` ne liste pas encore les contradictions. Le contexte initial du tour, lui, les reçoit.
- Nora LIVE n'a pas été observée.
- C4/C5, révocation, WEB/PDF, modèle UNVERIFIED, délégation et Git LIVE, FinOps, ruleset sans gate Next, Figma non relu : inchangés.
- N03 BLOCKED.

## 8. Verdict

DEV DELIVERED WITH RESERVES — READY FOR MORRIS TEST

Aucune réception anticipée. Aucune livraison RECETTE. Aucune PR.
