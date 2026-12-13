# SFIA Studio Next — Arbitrage Morris : restitutions obligatoires et lecture progressive commune

Date : 2026-12-12, Europe/Paris. Autorité : Morris.
Statut : VALIDATED IN CONTENT BY MORRIS — D2, publication documentaire explicitement mandatée sur la branche candidate fix/next-governed-realization ; NOT MERGED / NOT IMPLEMENTED / NOT ADOPTED.
Périmètre : R5 / ML5 / finalisation N05–N06. N07 différé.

## 1. Décisions

Le dernier arbitrage de Morris du 12/12 prévaut sur la piste exploratoire du rapport unifié et sur la partie de A24 rendant le Review Handoff facultatif. Conserver les trois restitutions existantes et leurs responsabilités distinctes.

| Restitution | Règle |
|---|---|
| Rapport SDK | Obligatoire pour chaque réalisation Cursor ; compte rendu opérationnel original, reçu et conservé via le mécanisme SDK existant. |
| Review Handoff produit | Obligatoire pour chaque réalisation Cursor ; dossier détaillé des travaux publié sur Git, distinct des livrables projet. |
| Productions Git | Conditionnelles à la nature et au périmètre du contrat. Tout livrable projet effectivement créé ou modifié dans la mission doit être publié de manière versionnée et gouvernée selon le mandat. Une analyse sans production métier ne demande pas de publication métier artificielle. |

Une publication du seul Review Handoff ne constitue pas une production Git métier. Rapport et handoff sont attendus indépendamment de la présence de productions métier. Une impossibilité technique, un échec ou une interruption peut laisser une pièce attendue absente : constater explicitement, préserver les faits accessibles, ne pas inventer de contenu ou de succès et ne pas provoquer de nouvel effet. Conserver A25 (rapport original accessible selon ses propres droits) et A26 (trois rubriques, distinctions attente/réception/accessibilité/conformité). Aucun retour à l'ancien format JSON v1 obligatoire ni au manifeste systématique. Conserver la confirmation unique de la version exacte, les droits et restrictions, les responsabilités Nora/Pilote/Studio/Cursor et les protections du lot précédent. Un seul mandat d'exécution préparé par Nora et autorisé par le Pilote. Distinguer les résultats (handoff et livrables projet), pas les mandats. Aucun dépôt, droit ou destination ne doit être inventé. Pas de seconde autorisation métier générale.

Le Review Handoff engineering SFIA v2.6 reste inchangé et obligatoire selon son contrat externe.

## 2. Lecture textuelle

Morris valide un plafond commun et une taille nominale de 64 000 caractères par lecture des contenus textuels accessibles à Nora, avec possibilité de demander moins et poursuite progressive jusqu'à la fin sur la même identité/version/empreinte. Conserver les comportements déjà qualifiés D4 et Git ; étendre la même politique aux contrats, rapports SDK, handoffs historiques, productions détenues, fichiers workspace et autres lecteurs de contenu textuel concernés. Mutualiser la mécanique existante plutôt que créer un moteur concurrent. Les droits, restrictions et identités spécifiques des sources demeurent. Les listes, métadonnées, PDF/binaire et budgets de contexte ne sont pas assimilés à des fenêtres textuelles.

La fenêtre effective est bornée par le volume demandé, le plafond, le reste du document et les ressources réellement disponibles, métadonnées comprises. Aucune augmentation des budgets globaux, modèles, efforts, délégation ou mécanisme de continuation. Nora choisit la profondeur de consultation ; accès intégral possible et limites explicites. Préserver la comptabilisation, la couverture et les acquis entre lectures ; qualifier la continuation existante sans construire N07.

## 3. Pistes abandonnées

Pas de fusion rapport/handoff, suppression de structures de restitution, augmentation à 250 000 caractères, campagne supplémentaire de transport SDK ou modification des plafonds d'ingestion/persistance. Pas de nouveau stockage, format obligatoire, collecteur, moteur de lecture/cognition ni doctrine de sécurité. Les limitations établies lors de l'investigation restent des faits ; elles ne justifient pas un chantier supplémentaire.

## 4. Sources et suite

- Base documentaire b0c02117ac0b876c701a8d148b15dcb1e9829e9f ; code d7ee47c50eaa0afa68ae907fcf4ba34ec06bf31f ; main c2fd6f0551ae396d07a6e1d108a7b906b1702a43.
- [Investigation Critical du 12/12](https://github.com/mcleland147/sfia-workspace/blob/22dac712c812f87b65af892bfb4c7621e838fd24/sfia-review-handoff/latest-chatgpt-review.md), blob 9f44820e3b8011c0b53c1f57ce81abf726161c50 : tests de pagination et porte de taille déterministes ; transport volumineux et Nora LIVE NOT RUN ; absence de pagination D8 et limites de budget à corriger. Les conclusions de faisabilité partielle de la fusion ne sont pas un GO et la piste est abandonnée par décision Morris.
- [Contrat d'architecture de simplification](../../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md), §18 : dispositions de construction bornées.
- [Suivi du macro-lot](../../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md) et [registre](../../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md) : finalisation et preuves.

Morris demande la publication documentaire et la préparation du mandat Cursor. Le mandat D3 inclura expressément la publication du code source du candidat DEV et des documents/tests associés sur la branche candidate, en plus du handoff engineering mono-fichier sur sa branche dédiée, pour permettre la revue ChatGPT au SHA réel. Aucune autorisation de PR, merge, modification main, promotion RECETTE/STABLE, release ou adoption ; gate de revue et réception distinct. Aucune intervention sur les réalisations historiques. N05 FINALIZATION IN PROGRESS ; N06 RECEPTION NOT GRANTED ; N07 DEFERRED ; R5 IN PROGRESS ; ML5 OPEN ; NO RELEASE ; NOT ADOPTED.

## 5. Clarification Morris après revue du candidat ea1e7eb9 — décision courante

VALIDATED IN CONTENT BY MORRIS — GO documentaire et correctif borné ; NOT MERGED / NOT ADOPTED. Cette clarification remplace la proposition antérieure de séparer les mandats de consultation, de restitution et de mutation.

Nora détermine librement, selon la demande et le contexte, les travaux, livrables, actions Git utiles et exclusions explicites. Studio n'impose pas de catégories de mandat (read/mutate/none), ni de matrice de compatibilité qui déduit des interdictions ou obligations métier de ces catégories, de la présence/absence d'opérations ou du besoin Git. Une analyse peut publier son handoff sans modifier les livrables du projet. Les champs historiques peuvent rester pour compatibilité, mais ne constituent pas une autorité de décision supplémentaire. Pas de nouvelle classification ou de second mandat.

Le rapport SDK et le Review Handoff publié sur Git sont systématiquement attendus. Nora détermine les productions métier selon le résultat demandé ; tout livrable projet effectivement créé/modifié est publié dans le contrat autorisé. Le handoff seul n'est pas une production métier. La référence du handoff doit permettre de le distinguer et de le collecter, sans réintroduire JSON v1 ou manifeste obligatoire. Les protections fondamentales restent : contrat exact autorisé par le Pilote, restrictions explicites, droits effectifs, intégrité, historique, STOP et absence de redispatch. Aucun effet hors contrat ni autorisation automatique générale. Si une publication est impossible, exposer les faits et la restitution manquante sans inventer ni relancer.

Plafond/défaut commun 64 000 caractères, lecture progressive, budgets existants inchangés. Finir l'intégration et la correction post-persistance sans nouveau moteur. Revue du candidat : [code ea1e7eb9](https://github.com/mcleland147/sfia-workspace/commit/ea1e7eb96202a1ef7c7b80a20d58d11f7a481a3e), [handoff 067c4b2e](https://github.com/mcleland147/sfia-workspace/blob/067c4b2e8250d4b06a8d8c9dcdafa80bba696c44/sfia-review-handoff/latest-chatgpt-review.md). Candidat non reçu, corrections requises. Publication du prochain code DEV et du handoff engineering dans le même cycle ; pas de promotion RECETTE, PR, merge ni N07.

## 6. Addendum factuel — réception et intégration du 13/12/2026

**N05 ACCEPTED WITH RESERVES — N06 ACCEPTED WITH RESERVES — INTEGRATION COMPLETE — MERGED ON MAIN — POST-MERGE CI PASSED.** N07 READY FOR SCOPING / NOT OPENED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

[PR #703](https://github.com/mcleland147/sfia-workspace/pull/703) mergée par merge commit classique sous GO Morris ; ancien main `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`, HEAD PR `45a0f8eb53cb3fd8efbfe8fe9e8294e2869be7a9`, merge `6665dfc74bc50802b3975950844f5a53de8cc689`. 55 commits, 89 fichiers exclusivement Next ; comparaison HEAD PR/merge : zéro fichier différent, candidat dans l'ascendance. [CI PR Next](https://github.com/mcleland147/sfia-workspace/actions/runs/49052066036) et [CI historique](https://github.com/mcleland147/sfia-workspace/actions/runs/49052066064) SUCCESS ; [CI post-merge Next](https://github.com/mcleland147/sfia-workspace/actions/runs/49052946234) SUCCESS, 5/5 jobs dont Required Gate, intégrité technique, fonctionnelle/données et navigateur (entrée/refus de connexion opérateur). Les contrôles TypeScript actifs, lint, build et tests déterministes passent ; pas de claim de résolution du tsc global hors contrôles actifs, ni de nouvelle preuve métier LIVE.

Les mentions de candidat non reçu/non mergé des sections précédentes décrivent leur état historique. Les trois restitutions, le mandat unique, la lecture progressive commune 64 000 caractères et les budgets inchangés restent les arbitrages validés ; leur implémentation est intégrée, reçue avec les réserves du [registre §12](../../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md). Aucun changement de décision ni prétention de conformité universelle. Morris demande une PR exclusivement documentaire pour achever N05–N06 dans ce chat, avant reprise N07 dans un nouveau chat. Les réserves acceptées restent ouvertes, avec responsabilités et sorties du registre §12 ; aucun travail correctif résiduel imposé à N05–N06. S6 / CA07 LIVE DEFERRED BY MORRIS — NOT RUN ; S4/S5 LIVE sur 33c4cb39, RT01 PARTIAL PASS et RT02 PASS fonctionnel sur fe90fc85. Pas de nouveau test métier ni de changement de doctrine. N07 n'est ni cadré ni construit par cette clôture ; GO distinct pour sa reprise. Cette PR documentaire n'est pas encore mergée et ne vaut aucune promotion.
