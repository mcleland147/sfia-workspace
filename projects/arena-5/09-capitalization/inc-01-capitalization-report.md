# Arena Five — Capitalisation INC-01

[Projet](../README.md) · [Clôture](../08-delivery/INC-01-closure-report.md) · [QA-G4](../08-qa-test/inc-01/qa-g4-post-merge-report.md) · **V0.1 PROPOSÉE — REX projet complet avec réserves** · 1er janvier 2027 (Europe/Paris) · Cycle 15, profil Capitalization proportionné.

## Contexte et résultat

Premier incrément vertical du produit fictif Arena Five : deux EPICs, cinq US, de la connexion à la consultation du planning en lecture seule. Dépôt applicatif privé indépendant, exécution locale. Aibō a demandé la clôture et la capitalisation après QA-G4 ; l'INC-01 est CLOSED WITH RESERVES, sans GO INC-02. Le REX distingue faits établis et recommandations candidates ; aucune promotion de baseline SFIA.

[PR #1](https://github.com/Ludo243/arena-five/pull/1) : quatre commits de la branche candidat regroupés par squash en un commit main (`3e3669eae235b3ae6800fffccb6a86c289942546`), identité du contenu vérifiée. [QA-G3](../08-qa-test/inc-01/qa-readiness.md) et [QA-G4](https://github.com/Ludo243/arena-five/blob/70b003c16b39810d4276530f6549c4cb0c88d85b/sfia-review-handoff/latest-chatgpt-review.md) rapportent les mêmes résultats 14 Vitest + 53 Playwright réussis, 9 ignorés, 0 échec. Pas de réexécution indépendante par ChatGPT. Le pilote a effectué la recette manuelle du premier lot et validé les corrections de préférence de thème et récupération.

## Ce qui a fonctionné / frictions observées

| Observation factuelle | Enseignement candidat pour Arena Five |
|---|---|
| Dépôt applicatif indépendant, usage local fictif, Docker loopback vérifié | Préserver isolation et sécurité minimale ; réutiliser uniquement l'environnement nécessaire |
| Un incrément vertical de cinq US et recette utilisateur groupée | Tester un parcours complet et collecter les anomalies avant de multiplier les lots |
| Aibō a signalé le défaut de préférence sombre sous Chrome, testé la récupération et validé les retests | Faire vérifier le runtime par le pilote, distinguer préférence système et choix manuel mémorisé |
| Cycle 07 initialement bloqué sur bind réseau, puis réglage Docker local ; relance Next après build nécessaire | Documenter le prérequis et le contournement, éviter d'en faire un chantier d'infrastructure disproportionné |
| PR readiness puis GO ouverture, GO merge et QA-G4 distincts | La validation métier ne signifie pas automatiquement permission de fusion ; vérifier la cohérence du candidat et de main |
| Squash merge, branche conservée | Historique principal lisible ; vérifier l'identité des arbres, ne pas forcer cleanup |
| Tests d'état et récupération changent temporairement des fixtures/comptes ; les dates du seed ont vieilli | Preuve de restauration et identité exacte des fixtures, dates de recette explicites, éviter les resets globaux |
| Handoff privé relu, preuves synthétisées en fin de cycle | Réduire les micro-documents, conserver les décisions et limites vérifiables ; un rapport sans contenu modifié ne suffit pas lorsqu'il y a eu des changements |

## Apprentissages du pilote

- **Connaissance :** Aibō a sollicité une pause pédagogique sur commit/branche/PR/merge/squash avant d'autoriser la suite ; l'application des concepts est observée dans ses décisions, pas une preuve d'exécution Git autonome.
- **Application :** recette manuelle des cinq US, anomalie UX signalée et retest validé ; bonne distinction validation fonctionnelle et fusion.
- **Responsabilité :** arbitrage d'un projet fictif temporaire, validation du périmètre local, GO distincts de création PR/fusion/QA-G4/clôture. La manipulation locale, les commandes et tests automatisés restent exécutés par Cursor, revus par ChatGPT.
- **Lacunes à pratiquer :** expliquer une stratégie de merge, lire les preuves d'une non-régression et leurs limites, puis définir des critères négatifs et concurrence pour première écriture métier. Aucune attribution de niveau SFIA par simple présence de livrables.
- **Exercice suivant proposé :** en tant que PO/PM, décomposer le parcours réservation interne, expliciter l'oracle des tests (y compris conflit concurrent et absence de doublon), déterminer ce qui doit être écrit de manière atomique et arbitre des écarts. Connaissance, application, autonomie et responsabilité à apprécier sur preuves futures.

## Actifs et décisions

Actif réutilisable **projet** : la liste de contrôles et les enseignements ci-dessus, maturité candidate pour INC-02 ; les preuves du lot terminé restent accessibles via la clôture. Aucune modification du catalogue ni de la méthode officielle ; pas de preuve de généralisation inter-projets. Une éventuelle promotion SFIA serait un travail et un arbitrage Morris distinct.

Réserves de sécurité, couverture, environnement, seed/G07/CA-01 inchangées ; voir [clôture](../08-delivery/INC-01-closure-report.md). Préparer le détail de réservation et la création manuelle seulement après GO de périmètre, avant toute écriture ; pas d'INC-02 automatique, de nouvelle branche, ni de nouveau code.

Sources : documents Arena Five, handoff QA-G3/QA-G4, PR et refs vérifiées, carte CKC synthétique cycle 15 candidate (pas de pilote détaillé), closure standard §8, routage §6.14, checklist §14 ; méthode `c3f8895804ab0df784f16fe27775430e6e675355`. Publication sur dossier d'exercice uniquement. Studio N/A.
