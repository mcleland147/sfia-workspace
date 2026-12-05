# Revue — cohérence sémantique de la mémoire projet

Date : 2026-12-05
Mandat : macro-lot correctif, livraison DEV. Pas de RECETTE, pas de PR, pas de reprise N03.
Profil : Standard. Cycle 08. Typologie INC.

## 1. Décision et Git

Morris a validé : Nora juge le sens ; Studio garantit les invariants ; une heuristique lexicale ne décide plus d'une contradiction ni d'un remplacement ; pas de nouveau moteur ; pas de migration si le modèle existant suffit.

| Repère | Valeur |
| --- | --- |
| Dépôt | mcleland147/sfia-workspace |
| main | 8f8001420818415b9e986c55cf96bb98704b57d4 |
| Parent documentaire | 5660c0bcbc8c377289042b990ac393b33833be40, inchangé |
| Branche | fix/next-knowledge-semantic-consistency |
| Commit | a9e335c37e8e6dc4a31bfdb10a89f11bcb43ae52 |
| Parent | 5660c0bc |
| Arbre | f42d6d35ddfdd5f3fa7961b2e1672672f5ec94b1 |
| web | d88665421dd6f4211923751f5083242b6a72b78c |
| web/src | fcd2e999cc799722e1569187baeda3abdba40308 |
| Distant | origin/fix/next-knowledge-semantic-consistency = a9e335c3 |
| Handoff précédent | a6a6c7ce2cfc8d4d4abb40bb874469d74fc9a932 |

Le commit est descendant de main. Le diff de code est celui du parent documentaire vers a9e335c3 : 20 fichiers, +1388 / −370. Aucun fichier hors liste autorisée. Aucune migration. Branche documentaire d'origine non modifiée. Pas de push de main.

Lien : https://github.com/mcleland147/sfia-workspace/commit/a9e335c37e8e6dc4a31bfdb10a89f11bcb43ae52

## 2. Contrat retenu

Pas de nouvelle table. Une contradiction durable est un événement du journal D4 déjà existant, `knowledge_subject_events`.

Types : `KNOWLEDGE_RELATION_ASSERTED` et `KNOWLEDGE_RELATION_RESOLVED`.
Payload version 1 : identifiants des deux acquis, sujet, projet, motif, portée, provenance, operationId, generationId, preuve de résolution éventuelle.

Règles :

- Nora propose `parameters.materialContradiction` avec `leftRef`, `rightRef`, `reason`, `disposition` OPEN ou RESOLVED, portée optionnelle.
- Une référence est un acquis existant ou l'identifiant d'une intention ACQUIS du même tour, résolue après écriture.
- Les deux acquis doivent appartenir au même propriétaire, à la même préparation, au même projet et au même sujet.
- Une assertion OPEN n'est admise que si les deux acquis sont CURRENT.
- Un second OPEN sur la même paire ne crée pas un second événement.
- Un tour sans ce champ, ou avec `contradictions[]` vide, ne supprime rien. Ce tableau reste une note d'investigation.
- RESOLVED exige une preuve textuelle et une source message réellement présente dans le projet. Une déclaration Nora seule ne clôt pas.
- Le dernier événement valide gagne. Un RESOLVED sans OPEN préalable est ignoré.
- L'admission ne crée ni ne modifie de HumanDecision. Le compte est vérifié dans la transaction.
- Après une fusion de sujet, la projection suit les acquis déplacés.
- Un acquis d'un autre projet est refusé.

Complément, connaissance indépendante et incertitude restent des acquis ou des points ouverts. La correction reste `supersedesAcquisId`. Sans cet identifiant, rien n'est remplacé. La cible doit être CURRENT, du même sujet et du même projet. Sinon l'écriture échoue, sans repli lexical.

La synthèse n'est plus refusée parce que des mots se recouvrent. Elle est refusée si elle dit qu'un fait est établi alors qu'une contradiction admise est ouverte ou que la source est inaccessible, candidate, non vérifiée ou épistémiquement limitée. La contradiction ouverte reste visible à part dans le Journal. Les révisions, `operationId`, `expectedRevision` et la barrière de tour sont inchangés. Les synthèses du lot sont écrites après les acquis et les relations du même tour.

`detectAcquisContradictions` et `findSupersedeCandidate` n'ont plus de chemin d'effet. `tokenizeIntent` reste un indice de rapprochement des points ouverts, sans décider d'une incompatibilité.

Le refus FACT sans source indépendante est conservé.

## 3. Reproduction avant correction

Sur l'arbre initial, les trois acquis Procura produisaient deux paires : seuils contre « jamais », et validation DSI contre « jamais ». « Paris compte 150 collaborateurs » et « Lyon compte 200 collaborateurs » étaient sélectionnés par l'heuristique numérique (deux tokens communs, nombres différents).

## 4. UX

`ProjectJournal.tsx` : au-delà de 160 caractères, l'état fermé montre l'aperçu ; l'état ouvert montre « Replier » et le texte intégral une fois. Même composant pour la liste principale, la liste supplémentaire et les deux largeurs de vue. Aucune donnée modifiée.

Navigateur DEV, projet Equipéo `proj_f25869b4`, sous-sujet « Arrivées, départs et restitutions », viewport du navigateur agent :

- Fermé : aperçu « Les RH peuvent transmettre le fichier Excel des arrivées et départs deux fois p… ».
- Ouvert : bouton « Replier » et le texte intégral une seule fois.
- Vue agrandie : le même contrôle et le même texte unique.
- Repli : retour à l'aperçu.

Figma non consulté. La liste supplémentaire n'était pas peuplée sur ce sujet ; elle appelle le même composant.

## 5. Preuves exécutées

Base de test `sfia_next_e2e` sur 5433. Aucune écriture DEV ni RECETTE par les tests.

PostgreSQL `knowledge-semantic-consistency.pg.test.ts` : 5 tests passés.

- QA-01 / QA-02 : trois acquis compatibles, dont une phrase avec « jamais », restent CURRENT. Synthèse révision 2, statut AVAILABLE, aucune contradiction projetée, aucune supersession.
- QA-07 / QA-08 / QA-09 / QA-10 : Paris 150 et Lyon 200 restent courants. Une référence inconnue échoue. Une correction explicite passe l'ancien acquis en SUPERSEDED et le conserve.
- QA-03 / QA-04 / QA-05 / QA-06 / QA-13 / QA-18 : contradiction admise visible, survivant à un tour silencieux, rejeu sans second événement, résolution sans message réel refusée, résolution avec message du projet acceptée, nombre de HumanDecision inchangé.
- QA-11 : epistemic established reste HYPOTHESIS, motif FACT_PROMOTION_REFUSED_NO_INDEPENDENT_SOURCE.
- QA-15 / QA-16 : après fusion, la contradiction suit le sujet cible. Une référence d'un autre projet est refusée.

`journal-d4-revisions.pg.test.ts` passé, y compris la supersession explicite et le nouveau J-C06 : le recouvrement lexical ne refuse pas « il est établi » ; une contradiction admise le refuse ; une synthèse qui ne prétend pas que le conflit est tranché est acceptée.

`journal-cognition.test.ts` passé. Le pli des événements ignore un payload invalide et ne résout pas sans OPEN préalable. Une source git candidate refuse encore « c'est confirmé ».

Trois tests unitaires d'admission D4/D7 passés. Le code d'admission n'a pas été modifié. La suite PostgreSQL d'admission n'a pas été rejouée.

Build Next réussi. ESLint du build : avertissements préexistants, pas d'échec. `tsc` sur `src/` : aucune erreur introduite. Des erreurs de typage préexistantes restent dans des tests hors de ce lot.

Non exécuté : jugement LIVE de Nora, concurrence réelle de deux transactions simultanées, suite Playwright Journal complète. Le verrou `FOR UPDATE` sur le sujet sérialise l'admission. QA-14 est donc couvert par le mécanisme et par le rejeu séquentiel, pas par une charge parallèle.

Oracle modifié, justifié : J-C06 ne traite plus le couple lexical GitHub comme une contradiction. Le test « ACQUIS seuls » attendait une synthèse automatique dont la fonction existe mais n'a aucun appelant, y compris sur main. Le test vérifie désormais qu'une synthèse n'est écrite que si Nora la propose. Le test unitaire qui cherche « vise ≤220 » dans le prompt échoue déjà sur la baseline : cette phrase n'y est pas. Non modifié.

## 6. DEV

| Champ | Valeur |
| --- | --- |
| URL | http://127.0.0.1:3100 |
| SHA | a9e335c37e8e6dc4a31bfdb10a89f11bcb43ae52 |
| Build | sxVGDxn7TbA7cPR8RBkaN |
| PID | 68647 |
| Base | 127.0.0.1:5433 / sfia_next_dev |
| Schéma | 031, inchangé |
| Version | 0.0.0-dev |
| Login page | HTTP 200, marqueur de build présent |
| Ancien DEV | PID 32175 arrêté. Son arbre de build reste en place pour retour arrière. |

RECETTE inchangée : PID 33403, build XMT3gYy4lti5CIgYu3bWO, port 3200. Procura : 2 documents, 8 acquis CURRENT, synthèse du sous-sujet toujours en une révision, contrat `tctr_916d77f8-c56c-4881-a074-610afe7e2819` DRAFT version 1. Aucune synthèse générée, aucun acquis modifié.

## 7. Historique et réserves

Les fausses contradictions Procura ne sont pas des lignes. Elles disparaîtront à la lecture quand ce code sera en RECETTE. La synthèse v2 n'est pas réécrite. Elle attend un échange ultérieur.

Réserves : Nora LIVE n'a pas été observée en train d'émettre `materialContradiction`. Tant qu'elle ne le fait pas, une vraie contradiction ne sera pas affichée. Le prompt le demande. C4/C5, révocation, WEB/PDF, modèle appliqué UNVERIFIED, délégation LIVE, Git LIVE, FinOps et le ruleset sans gate Next restent ouverts. N03 BLOCKED. N03-02 ON HOLD.

## 8. Verdict

DEV DELIVERED WITH RESERVES — READY FOR MORRIS TEST

Aucune réception anticipée. Aucune livraison RECETTE. Aucune PR. N03 non repris.
