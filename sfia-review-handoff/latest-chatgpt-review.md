# Review pack FULL — préparation d'intégration du correctif cognitif et WEB

Date : 2026-12-05, 00:15 Europe/Paris.
Mandat : NEXT COGNITIVE AND WEB CORRECTIONS — INTEGRATION PREPARATION.
Cycle : 13 PR readiness. Profil : Standard. Typologie : INC.
Aucune modification de fichier produit par ce cycle. Aucune PR ouverte. Aucun push produit.

## Git Truth Check

Worktree : /Users/morris/Projects/sfia-wt-next-cognitive-attachment-20261204
Branche : fix/next-cognitive-work-attachment
Départ vérifié : a981d4bf6e309ba46ddde9bfd8d9847baa31c736, parent 5f41cc4f3cfc46c5fcb1612868b7bb2c2c999890
origin/main : 28b4c93cca6b9a87440eb236b4bf128d7d0918e7, inchangé
Snapshot de revue : review/next-cognitive-attachment-recovery-20261204 = a981d4bf, non republié
Handoff d'entrée : 6ce864762bbdcc195f8d4723f582d1b1b2657bf6, blob 3f164ad923a6875a9afb55f5d2611be4d2208259

Branche documentaire origin/docs/next-web-reception-20261204 :
f2615420d3cbd45d7adcdc1cd2965e3433cf5243
Parent : a981d4bf
Arbre : ff02b3e602d7c587ce51d45ca17fff15f1b7f903
Arbre web : 505155783d326d2d95e7ae0727c63e4232187245
Arbre web/src : d665947e5e6961cb17150689c8185b62d2e8b384
Ces deux arbres web sont identiques à a981d4bf.

Delta documentaire : 16 fichiers Markdown, +216 / −8, tous sous projects/sfia-studio-next/. Aucun fichier hors Markdown. Aucun fichier web.

Fast-forward local exécuté :
git merge --ff-only origin/docs/next-web-reception-20261204
Résultat : a981d4bf..f2615420, fast-forward, aucun commit créé.

HEAD local après synchronisation : f2615420d3cbd45d7adcdc1cd2965e3433cf5243
Arbre complet : ff02b3e602d7c587ce51d45ca17fff15f1b7f903
git status : seul .tmp-sfia-review/ est non versionné. La branche n'a pas de suivi distant à pousser dans ce cycle.

f2615420 n'est pas le SHA servi. DEV et RECETTE servent toujours a981d4bf. L'arbre applicatif est le même.

## Commits depuis main

f2615420 docs(next): consolidate cognitive web reception and restart qualification campaign
a981d4bf fix(next): give Nora a usable web reading window
5f41cc4f fix(next): qualify a failed attachment emission before recovery
da306f99 fix(next): align the attachment probe contract and recovery
4ba2ce87 test(next): prove the attachment probe is counted once
3a4ecb67 fix(next): keep attachment resumes inside the common guards
2e198535 fix(next): qualify work attachment before the conductor

Sept commits. Zéro retard sur origin/main. Le merge-base est origin/main. Un merge dans main serait un fast-forward et ne modifierait pas l'arbre applicatif reçu. Aucun conflit prospectif. Le contrôle CI du gate suivant reste à exécuter sur le HEAD exact f2615420.

## Delta main...HEAD

37 fichiers, +2259 / −149, exclusivement sous projects/sfia-studio-next/.
git diff --check : aucune alerte.
Aucune migration, aucun SQL, aucun secret, aucun fichier hors Studio Next.

Code et tests : probe de rattachement, contrat relation, récupération, comptage des émissions en échec, fenêtre HTML distincte de la citation, page PDF désignée, sessions de lecture, restitution, libellés d'activité, tests d'intégration et unitaires associés.

Documents : conducteur, contrats d'efficience et d'allocation, suivi, historique de livraison, décision Morris du 04/12 section 6, roadmap, registres et dossiers N01/N02. La section 6 acte la clôture administrative de l'ancienne séquence, la conservation des preuves, et une nouvelle campagne depuis N01 sur un nouveau projet après intégration. N0 y est le contrôle d'entrée, pas un neuvième parcours.

## Preuves réutilisées

41 tests de lecture et de restitution. 33 tests de rattachement et de non-régression. 14 tests de garde de ressources. Builds DEV NNu9ZYGtysgWqqdjQd2XP et RECETTE IDaNdVguUqQuRuQIiLmOF. Réception fonctionnelle DEV. Réception RECETTE de Morris sans nouvel essai. Sauvegarde RECETTE restaurée à l'épreuve sur une base jetable. Données DEV et RECETTE préservées lors des livraisons. Ces suites n'ont pas été relancées : l'arbre web/src est inchangé.

## Réserves à porter dans la PR

Lectures complémentaires LIVE non démontrées. Profondeur documentaire encore limitée. Plages PDF après troncature. Activité de consultation parfois ambiguë, écran non revu dans le navigateur. Échecs Terra historiques. Huit tours du profil analyse conservés. CT-10/11 FinOps différés. Modèle appliqué UNVERIFIED. Git LIVE, délégation LIVE, comparaison mono/multi et D7 intégré non qualifiés. AUTHENTICATED SMOKE RECETTE NOT RUN. Ces réserves sont acceptées pour l'intégration. Elles ne sont pas rouvertes comme corrections.

## Checklist PR readiness

Section 12 : branche correcte, commits cohérents, diff contrôlé, pas de chemin méthode/CI/secret, documents de consolidation présents, contrôles réutilisés, réserves nommées, synthèse PR prête, pas de synchronisation Notion, validation humaine encore requise avant l'ouverture de la PR.

Sections 12.1 à 12.4 : non applicables à ce correctif Studio Next. Pas de dossier 08-qa-test historique, pas de nouvelle direction artistique, pas de nouvel ADR au-delà de la décision Morris déjà publiée, pas de versionnage de méthode.

Section 12.5 : profil Standard, QA standard, réception Morris distinguée du contrôle technique, v3.0 non lancé.

Décision de checklist : READY FOR PR WITH RESERVES.

## Titre et corps de PR préparés, non créés

Titre : fix(next): consolidate cognitive work attachment and web investigation

Corps :

## Summary

- La refonte cognitive native est déjà dans main par la PR #695. Ce correctif qualifie le rattachement avant le conducteur, sépare le champ relation de la réponse métier, et rend une récupération technique actionnable sans déclarer le tour terminé.
- Les émissions fournisseur en échec réutilisent la synthèse existante. Une fenêtre de consultation HTML est distincte de la citation. Un PDF dont l'adresse porte une page désignée s'ouvre sur cette page. Les lectures suivantes retrouvent la même session.
- Morris a reçu le candidat en DEV puis en RECETTE avec réserves, sans nouvel essai RECETTE. ChatGPT a consolidé les documents dans f2615420. L'ancienne séquence N01/N02 est close administrativement. Les preuves historiques sont conservées. Une nouvelle campagne repartira de N01 sur un nouveau projet, après intégration. Aucun changement de schéma. NO RELEASE. NOT ADOPTED.

## Test plan

- [ ] Confirmer que la PR contient les sept commits et les 37 fichiers sous Studio Next, sans migration.
- [ ] Laisser la CI qualifier le HEAD f2615420.
- [ ] Ne pas traiter les réserves de lecture LIVE, de FinOps, de modèle appliqué, de Git, de délégation et de D7 comme des blocages de ce correctif.
- [ ] Après CI verte et GO Morris sur ce HEAD exact, merger. Ne pas démarrer la nouvelle campagne dans la PR.

## Environnements

DEV : PID 6349, port 3100, SHA servi a981d4bf, build NNu9ZYGtysgWqqdjQd2XP. Inchangé.
RECETTE : PID 95894, port 3200, SHA servi a981d4bf, build IDaNdVguUqQuRuQIiLmOF, base sfia_next_recette_ml4:5434. Inchangée.
Aucun appel fournisseur.

## Verdict

DOCUMENTATION CONSOLIDATED
PRODUCT TREE IDENTITY VERIFIED
LOCAL BRANCH SYNCHRONIZED
READY FOR PR WITH RESERVES

Gate suivant : push de fix/next-cognitive-work-attachment, ouverture de PR et CI. Merge seulement après CI et GO Morris sur f2615420.
