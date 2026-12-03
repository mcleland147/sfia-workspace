# Review Pack — SFIA Studio Next — Diagnostic N01 Intervenio

Cycle 9 — QA / validation. Profil STANDARD. Typologie INC. Revue FULL. Mono-cycle.
Date : 3 décembre 2026, 02:20 Europe/Paris.
Aucun fichier produit modifié. Aucune donnée Intervenio écrite. Aucun runtime redémarré. Aucune CI lancée.

## 1. Mandat consommé

Diagnostic des cinq anomalies N01. N01 est accepté par Morris avec réserves. N02 reste suspendu. Le résultat prépare un macro-lot correctif. Il n'est pas un GO Delivery.

## 2. Git Truth

Worktree de travail : `/Users/morris/Projects/sfia-wt-next-dictation-20261202`, branche `fix/next-public-web-search`, HEAD `d2a8325ff650fdfbf65626a8ef8beeeb6f867770`.
`origin/main` : `a7942d3ffb3374069dc6a2c6b813c68cf29c601b`. Arbre web : `1d12ea55efeb59f5599e0473a39ed33ca1f7815e`.
Branche documentaire : `21fad6921f0c11f1f65e682e2624c2fd83b09df5`. Blob du dossier v0.3 : `07ceb496962e163f63166a292f4cdd96285861c2`.
Handoff de départ : `6bb2e45909796e7a30b898fc4441d506f800be03`.
DEV servi : worktree détaché `/Users/morris/Projects/sfia-workspace-next-main-dev-a7942d3f`, HEAD `a7942d3f`, arbre web `1d12ea55`, statut propre. Build fichier `F2GKiDdPSqTZ-XkS-yErF`. PID 76900. Port 3100. Base `sfia_next_dev` port 5433.
RECETTE servie : worktree détaché `/Users/morris/Projects/sfia-workspace-next-main-recette-a7942d3f`, mêmes SHA et arbre, statut propre. Build `9Hkl2KTHJt0bSyDsjtCx3` dans le processus et le fichier. PID 76712. Port 3200. Base `sfia_next_recette_ml4` port 5434.
Les workflows CI ne partent sur push que pour `main`. La branche de revue ne les déclenche pas.
Checkout historique `main` non déplacé.

## 3. Identité du parcours

Projet RECETTE `proj_5144a000-c54d-4d8d-bca0-0ee80178c1b0`, nom Intervenio, créé `2026-12-03 00:17:32Z` (01:17 Europe/Paris).
Préparation `prep_a6c8a7b2-fa91-4a62-9ebc-faffbe10f41b`, statut ATTACHED, révision 4, qualification initiale attendue.
Conversation `conv_c1b3fe4e-1553-4fd7-afdd-c343a6541155`, rattachée au projet, 4 messages utilisateur et 5 messages assistant.
Qualification de trajectoire `iqop_b11ad210-5309-4d46-9412-f4d57862ced3`, statut PROPOSED, même seconde que la création. Zéro cycle. Zéro décision humaine.
Lecture READ ONLY. Aucune écriture. Le portefeuille RECETTE compte 33 projets, Intervenio inclus. Ce compte n'a pas été modifié par ce cycle.

## 4. Flux réel

1. Message du Pilote dans le sas. Le tour D3 qualifie et, seulement s'il n'existe pas encore de projet, prépare la projection D2.
2. Les clarifications alimentent `projection_json.openQuestions`. Elles ne deviennent pas des points ouverts D4.
3. `maybeCapitalizeFromExchange` n'écrit que les propositions typées `d4.record_knowledge` : SUBJECT, ACQUIS, OPEN_POINT. Sans proposition, zéro écriture.
4. `writeSubjectSummary` sort immédiatement si `projectId` est nul. Pendant le sas, il l'est. Aucune synthèse n'est enregistrée, et l'omission n'apparaît pas dans le résultat de capitalisation.
5. `createProjectCommand` crée le projet, le lien, rattache conversation et documents, puis s'arrête. Il ne relit pas les propositions, ne crée pas de point ouvert, n'écrit pas de synthèse et ne renseigne pas `project_id` sur les connaissances déjà posées.
6. La fenêtre marque l'étape contexte `done` lorsque `contextPreloadVerdict` voit l'identifiant du projet et des objets `knowledge` et `activity` non nuls. Ce verdict ne mesure pas la complétude métier.
7. `processInitialQualification` prépare la trajectoire avec `maxD4ToolCalls: 0` et l'instruction de ne pas proposer d'effet D4. Le Journal retrouve ensuite sujets et acquis par la préparation liée, y compris si `project_id` est nul. Les synthèses absentes affichent « Synthèse non encore disponible ». Les points ouverts du panneau Travail viennent uniquement de `knowledge_open_points`.

## 5. Matrice Intervenio

Les faits suivants sont dans le fil. Seule une partie est devenue une connaissance durable.

| Information | Fil | Projection du sas | D4 durable | Restitution projet | Écart |
|---|---|---|---|---|---|
| Centraliser les interventions | présent | intention NEEDS_CONFIRMATION | non isolé | intention non recopiée en acquis | conservé dans le fil et la projection |
| Trois sites, 12 techniciens, environ 200 demandes | présent | non repris comme question | acquis `acq_943a503a`, HYPOTHESIS, sujet maintenance, `project_id` nul | Journal, un acquis | noms des sites absents de l'acquis |
| Aurore, Rivage, Belvédère | présent | non | absent | absent du Journal | non capitalisé |
| Mail, téléphone, historique, difficultés | présent | non | absent | absent | non capitalisé |
| Rôles responsable et techniciens, saisie, clôture | présent | non | un acquis de suivi technicien | Journal | responsabilités incomplètes |
| Urgence et impact sans règle décidée | présent | une question ouverte | acquis hypothèse « règles à définir » | Journal | la question D2 n'est pas un point ouvert D4 |
| Quatre questions de saisie, accès, priorité, indicateurs | présent | 4 `openQuestions` NEEDS_CONFIRMATION | 0 point ouvert | « Aucun point ouvert pour le moment » | rupture D2 vers D4 |
| Absence de choix technique | présent | non isolé | absent | absent | non capitalisé |
| Deux sujets | présent | non | deux sujets ACTIVE, créés avant le projet, `project_id` nul | Journal | visibles, sans synthèse |
| Synthèses | non produites | non | 0 révision | « Synthèse non encore disponible » | écriture empêchée avant projet, non rattrapée |
| Décision humaine | aucune exprimée | non | 0 | non inventée | conforme |

Tours observés, sans leur prose : 23:32Z QUALIFIED, 4 clarifications, 0 capitalisation, assessment CLARIFYING. 23:46Z QUALIFIED, sujet maintenance et acquis de volumétrie, 3 clarifications, EXPLORING. 23:56Z UNKNOWN, qualification UNAVAILABLE, 0 capitalisation. 00:03Z QUALIFIED, deux acquis et le sujet parcours, 4 clarifications, BASE_SUFFICIENTE. Aucun tour n'a émis de proposition OPEN_POINT ni de `subject_summary`.

Les trois acquis sont HYPOTHESIS avec le motif `FACT_PROMOTION_REFUSED_NO_INDEPENDENT_SOURCE`. Nora les avait marqués established. D4 a refusé le grade FACT. Ce refus est conforme à l'autorité. Ce n'est pas une perte.

## 6. N01-OBS-01

Cause confirmée, combinaison.

B CONFIRMED. La sélection D4 ne retient que les propositions typées. Le modèle n'a proposé ni point ouvert ni synthèse. Les quatre questions utiles sont restées des clarifications D2.

C CONFIRMED. Les écritures de synthèse ne sont pas faites tant que le projet n'existe pas, et la création ne les déclenche pas ensuite.

F CONFIRMED. Il n'y a pas de consolidation à la transition. La qualification initiale interdit les effets D4.

I REJECTED comme cause principale de l'absence. Le Journal lit les connaissances de la préparation même sans `project_id`. Les deux sujets et les trois acquis sont donc visibles. Le panneau Travail dit vrai : il n'existe aucune ligne `knowledge_open_points`.

J PARTIEL. Les libellés « Terminé » et « Synthèse non encore disponible » décrivent une lecture et une absence. Ils ne fabriquent pas l'absence.

A PLAUSIBLE pour la richesse non proposée. Le tour UNKNOWN de 23:56 n'a rien écrit. Les tours réussis suffisent à expliquer les objets présents. La pauvreté vient d'abord du contrat d'écriture, pas de ce seul tour.

E REJECTED. Le lien préparation/projet existe. La conversation est rattachée.

D CONFIRMED pour la condition de synthèse : `if (!projectId) return`.

G CONFIRMED. L'ordre empêche la synthèse pendant le sas et ne la reprend pas après.

H CONFIRMED comme coexistence. D5 a proposé une trajectoire. D4 n'a pas été consolidé. Les deux ne se contredisent pas. Ils ne se complètent pas.

L'état « Terminé » de l'étape 2 atteste une relecture d'identifiant et de présence des clés `knowledge` et `activity`. Il n'atteste pas une connaissance suffisante. Le projet reste accessible. Il ne faut pas bloquer l'accès pour traiter la continuité.

Référence : `RG-CRE-019` demande que questions et points ouverts du sas deviennent récupérables dans le projet. `RG-KNOW-001` autorise la sélection. `RG-KNOW-004` et `RG-KNOW-011` exigent que les questions importantes restent retrouvables. La sélection a été appliquée. Le transfert des questions ne l'a pas été.

## 7. N01-OBS-02

Cause confirmée : l'animation est appliquée à un disque symétrique.

`SasCreateProgressPopup.tsx` pose la classe `fig-sas-progress-ring-spin` sur `/figma/sas06/focus-halo.svg` seulement pour l'étape courante non terminée. Le CSS définit `fig-sas-progress-spin`, 1,1 s, linéaire, infini, origine 50 % 50 %. `prefers-reduced-motion: reduce` retire l'animation. `data-terminal="1"` la retire aussi lorsque l'annonce finale est complète.

Le SVG est un cercle plein centré, rayon 16,675 sur un cadre 35. Une rotation autour du centre ne change aucun pixel visible. L'icône intérieure n'a pas la classe de rotation.

La préférence d'accessibilité du poste de Morris n'a pas été observée. Même si l'animation tourne, elle reste imperceptible. Le test `ml5-sas-animation-browser.spec.ts` vérifie un changement de `transform`. Il n'a pas été relancé. Il peut réussir sans qu'un humain voie une rotation. Aucune capture animée n'a été produite dans ce cycle.

## 8. N01-OBS-03

Le sous-titre du stade clarification dit « une question utile à la fois ». Il est dans `sas-presentation.ts`. Aucun code ne limite `clarifications` à un élément. Les tours réussis en ont produit 4 puis 3. Morris a jugé ces questions pertinentes. L'écart est éditorial. La conduite cognitive observée reste proportionnée. Il ne faut pas imposer une seule question.

## 9. N01-OBS-04

Les données sont cohérentes. `draftProjectionFromQualification` donne à l'intention, au résultat et au périmètre le statut `NEEDS_CONFIRMATION` dès qu'un texte Nora existe. Le libellé de ce statut est « À préciser ». L'appréciation `BASE_SUFFICIENTE` alimente séparément le badge « Base suffisante ». Sur Intervenio, l'intention a ce statut et l'appréciation est BASE_SUFFICIENTE. Le nom est `NORA_PROPOSED`. Aucune confirmation Pilote n'a changé le statut de champ. Ce n'est pas une anomalie de donnée. Deux vérités sont affichées l'une sous l'autre sans distinction : maturité globale suffisante, et champ proposé non confirmé.

## 10. N01-OBS-05

L'état métier est PROPOSED. Zéro cycle. Zéro décision. Le composant `TrajectoryBoard.tsx`, panneau `trajectory-proposal-waiting`, affiche sans condition « Proposition non retenue — en attente d'une décision du Pilote ». Le modèle n'a pas de refus. Le libellé en ajoute un. La correction est le libellé, pas un changement de statut.

## 11. Causes

Confirmées : pas de consolidation à la création ; synthèse conditionnée par un projet encore absent ; questions D2 non promues en points ouverts D4 ; étape 2 « terminé » trop large ; spinner sur un cercle ; sous-titre plus strict que la conduite ; double statut d'intention ; libellé de trajectoire.

Non établies : préférence reduced-motion du poste ; contenu exact perdu par le tour UNKNOWN ; nécessité d'un nouvel appel de modèle. Un assemblage des objets déjà typés peut couvrir le manque sans nouvel appel. Un appel resterait une option si Morris veut une prose que les acquis ne portent pas.

Rejetées : perte du lien préparation/projet ; filtre qui cacherait des points ouverts existants ; décisions inventées.

## 12. Macro-lot recommandé

Un seul lot, trois responsabilités, aucun nouveau moteur.

A. Continuité. À la création, dans les propriétaires D4 existants, de façon idempotente : promouvoir les `openQuestions` déjà persistées en points ouverts, sans les dupliquer ; composer une synthèse de sujet à partir des acquis déjà rattachés et de ces questions, avec leur provenance ; ne pas réécrire un objet déjà présent. Ne pas rappeler Nora pour cela. Conserver le refus de promotion FACT sans source indépendante. Fichiers : `create-project.ts` ou un service appelé par la route de création, `knowledge/service.ts`, `knowledge/journal.ts`. Ne pas débloquer les effets D4 de la qualification initiale.

B. Vérité des états. L'étape 2 doit dire qu'elle a relu le contexte, pas qu'elle l'a consolidé. Distinguer relecture et consolidation. Ne pas empêcher l'entrée dans le projet.

C. Restitution. Remplacer le sous-titre par une clarification proportionnée. Remplacer « À préciser » sous un champ déjà rédigé par « Proposé, non confirmé », et garder « À préciser » pour un champ vide. Remplacer « Proposition non retenue » par « Proposition en attente de décision » tant que le statut est PROPOSED. Remplacer le halo circulaire par un arc ou un secteur dont la rotation se voit, et laisser reduced-motion couper l'animation.

Option écartée : nouvel appel cognitif après création. Plus riche, plus coûteux, risque de doublons, et contredit l'ordre actuel qui interdit D4 pendant la qualification initiale.
Option écartée : seulement masquer les libellés vides. Elle laisserait `RG-CRE-019` non tenu.

Critères de retest : nouveau projet isolé, puis reprise idempotente d'Intervenio sans suppression. Le fil, les deux sujets et les trois acquis restent. Les quatre questions deviennent des points ouverts une seule fois. Les synthèses citent les acquis existants. Aucune décision n'apparaît. La trajectoire PROPOSED reste proposée. Le spinner se voit tourner, puis la coche est fixe. Les formulations OBS-03, 04 et 05 correspondent aux états. Aucun cycle n'est ouvert.

## 13. Reprise Intervenio

Ne pas supprimer le projet. Une réparation ultérieure, sous mandat distinct, peut appliquer la même promotion idempotente à `prep_a6c8a7b2` : quatre points ouverts depuis les questions déjà stockées, synthèses depuis les trois acquis, aucun second sujet, `project_id` renseigné sans changer les identifiants. Le tour UNKNOWN ne doit pas être rejoué contre OpenAI dans cette réparation.

## 14. Publication DEV

Branche `review/next-dev-context-consolidation-20261203`.
Commit distant `a7942d3ffb3374069dc6a2c6b813c68cf29c601b`.
Arbre web `1d12ea55efeb59f5599e0473a39ed33ca1f7815e`.
Le commit est celui de `origin/main`. Le diff avec main est vide. Cas A : la source servie était déjà committée, worktrees DEV et RECETTE propres. Aucun commit artificiel. Aucune PR. Aucun push de main.
SNAPSHOT SOURCE VERIFIED. BUILD IDENTITY VERIFIED pour les identifiants de build observés sur les processus et les fichiers `.next/BUILD_ID`. Le commit ne contient pas les artefacts compilés.

## 15. Verdict

```
N01 INTEGRATED DIAGNOSTIC COMPLETE
— READY FOR CORRECTIVE SCOPE REVIEW
```

N01 ACCEPTED BY MORRIS WITH RESERVES. Anomalies OPEN. N02 SUSPENDED PENDING CORRECTIONS. Pas de GO Delivery. Pas de promotion. ML5 OPEN. R5 IN PROGRESS. NO RELEASE. NOT ADOPTED.

END OF REVIEW PACK
