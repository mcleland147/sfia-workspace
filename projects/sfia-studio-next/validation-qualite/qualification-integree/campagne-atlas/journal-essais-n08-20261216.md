# N08 Atlas — Journal des essais et des correctifs du 16 décembre 2026

[Retour au dossier de campagne](README.md) · [Prompt de reprise ChatGPT](prompt-reprise-n08.md)

Ce journal prolonge le dossier N08 à partir du diagnostic ATLAS-007. Il conserve les essais et les résultats antérieurs sur leur build d'origine. Les observations RECETTE, les références Git et les preuves déterministes du candidat DEV sont séparées. Fuseau Europe/Paris pour les captures et les heures de tours.

## Repère d'environnement

La [promotion RECETTE R3](https://github.com/mcleland147/sfia-workspace/blob/9dc881b0dfb2b9dfe84afd2636f295e373663362/sfia-review-handoff/latest-chatgpt-review.md) est documentée à 13 h 33. RECETTE :3200 est passée de `70da6d640` / `ZfDbVYkDQaOrtoquAX_p2` à `dea88e489d082ebcb68a5d1204a408dcb8af4068` / `tVc2L6H_8zUojuf9J1Diq`, schéma 033. Cursor rapporte une sauvegarde, un rollback code et des comptages PostgreSQL identiques, sans migration ni reset. Aucun tour de qualification n'avait été lancé par Cursor à ce checkpoint. Le [dossier de revue R3](https://github.com/mcleland147/sfia-workspace/blob/e6aabe16a8cefee3ec6005b547cfdc4648216a3f/sfia-review-handoff/latest-chatgpt-review.md) rapporte 109 tests ciblés au vert en DEV. Le JSON d'assertions R3 est une fixture, pas un export d'effets durables en RECETTE.

Le repère du corpus consulté par Nora pendant le cas comparateur est `main@c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4`. Le code consulté et le code servi en RECETTE ont donc des identités distinctes. Git distant vérifié pour ces références. Runtime local, PostgreSQL et manifeste machine non inspectés directement par ChatGPT.

## Essais et résultats

| Essai | Demande envoyée ou intention retrouvée | Réponse / retour du Pilote | Qualification |
|---|---|---|---|
| N01, 15/12 | Créer Atlas pour aider une équipe technique à comprendre Studio Next et préparer ses interventions. Prioriser la cartographie et une connaissance maintenable. Synthèse du dossier, pas le verbatim saisi. | Nora structure le besoin, pose deux clarifications. Le Pilote confirme la création puis l'unicité dans le portefeuille. | Reçu avec réserve ATLAS-001. [Dossier et preuves](README.md#checkpoint-n01--15122026-revue-fonctionnelle-avant-réception-morris). |
| N02, 15–16/12 | Explorer le patrimoine puis produire le dossier d'architecture fonctionnelle en réutilisant les acquis. Synthèse, verbatim complet non retrouvé. | Cartographie pertinente selon Morris. Des lectures Git échouent puis reprennent dans le premier travail. Trois échecs distincts de production du dossier plus tard. Le retest sur `78ab76967` aboutit à la V1, dans le même projet. | N02 PASS sur le cas bloquant retesté, ATLAS-004 CLOSED sur ce cas. L'observation historique ATLAS-003 est conservée. [Détail](README.md#checkpoint-n02--16122026--retest-recette). |
| N03, 16/12 | Éprouver le dossier pour une équipe de reprise, puis demander une révision sans perdre les acquis ni recopier les sources. Synthèse. | Nora distingue socle d'orientation et futur complément opérationnel. Morris conserve explicitement la V2 du même document. V1 historique, diff visible +25/-10, retour à l'historique utilisable, lecture verticale tronquée selon Morris. | N03 PASS fonctionnel avec réserves. ATLAS-005 et ATLAS-006 OPEN. [Détail](README.md#checkpoint-n03--16122026--confrontation-révision-et-décision-documentaire). |
| N04, 16/12 06 h 16 et 06 h 32, puis A/B vers 10 h 43–46 | Retenir les principes du modèle hybride et demander des exemples à conserver, à réexaminer ou à vérifier. [Texte retrouvé](#sollicitation-retrouvée--modèle-hybride-et-exemples). | Deux interruptions matinales. A : erreur structurée sur `replyDraft`, assistant vide, activité persistée alors inaccessible. B : réponse primaire utile, deux effets knowledge APPLIED, nouvel acquis et synthèse enrichie, puis continuation en échec. La réponse distingue la carte D1–D9 à conserver, l'éligibilité des travaux à réexaminer et les tests à exécuter avant de revendiquer une preuve. Elle propose un tri de maintenance en quatre catégories. | Faits historiques conservés. B PARTIAL pour la restitution complète, effet Journal attesté au périmètre observé. [Cadrage et diagnostic](atlas-007-cadrage-correctif.md). |
| Contrôle UI après R3, captures 13 h 40 min 37 et 45 | Consulter l'activité des réponses déjà produites sur Atlas. | Un tour interrompu sans réponse présente désormais une activité dépliable avec les consultations. Sur le tour abouti, l'activité affiche une ligne « Capitalisation » et les détails de l'acquis et de la mise à jour du sujet enregistrés au Journal. Morris confirme les deux améliorations, puis demande le nom du sujet dans le libellé. | Accès historique et visibilité de l'effet PASS au périmètre des captures. Les captures relisent des tours existants. Émission d'un nouvel effet en LIVE sur le correctif suivant à vérifier. Titre générique observé. |
| N04, comparateur, tour `tcmd_fba7c873-bfe3-4e66-a1b6-465a6e399b59`, démarré vers 13 h 44 | Éprouver le premier guide opérationnel sur le vrai défaut de navigation V1/V2, demander une analyse sourcée sans correction. [Ouverture retrouvée et synthèse](#sollicitation-partiellement-retrouvée--comparateur-v1v2). | Nora réutilise la V2 et les acquis. Elle sépare conservation D4, sélection des versions, rendu `DocumentCompareSurface`, styles et navigateur. Piste de layout ou de défilement, cause non confirmée. Elle distingue les assertions des specs repérées d'une exécution de tests, signale l'inspection CSS inachevée et propose une reproduction sur versions longues avec retour à l'historique. Elle en tire un guide structuré par parcours, responsabilités et preuves. | Tour COMPLETE dans les traces et activité « Terminée » en 02:56. Analyse exploitable, consultation Git incomplète. Aucun test du comparateur exécuté par Nora et aucune correction Git demandée. ATLAS-006 reste ouverte. |

### Sollicitation retrouvée — modèle hybride et exemples

Transcription du bloc Pilote visible dans `Archive 9.zip`, capture 10 h 44 min 22. Ponctuation et accents rétablis d'après l'image.

```text
Je souhaite que la connaissance soit principalement organisée autour des capacités fonctionnelles, de leurs responsabilités, de leurs interactions et des mécanismes structurants du produit.

La traçabilité des sources devra être proportionnée à l'importance de la connaissance capitalisée. Je ne souhaite pas introduire une granularité documentaire excessive qui rendrait Atlas difficile à maintenir.

La maintenance devra également faire partie intégrante des futures interventions sur SFIA Studio Next. Lorsqu'une évolution intervient, l'équipe devra déterminer si elle remet en question certaines connaissances capitalisées et procéder aux actualisations nécessaires dans le cadre de son travail habituel.

L'automatisation devra progressivement faciliter cette démarche, sans constituer un prérequis à la première version d'Atlas ni se substituer au jugement de l'équipe.

Enfin, Atlas devra préserver une distinction claire entre les connaissances relatives au produit de référence, les évolutions candidates et les comportements effectivement vérifiés.

Ces principes constituent désormais des orientations de conception retenues pour Atlas.

Pour concrétiser cette approche, j'aimerais que tu identifies, à partir de notre dossier d'architecture fonctionnelle actuel et de l'évolution que nous venons d'examiner, quelques exemples significatifs de connaissances à conserver, de connaissances potentiellement à réexaminer et de connaissances qui nécessiteraient une vérification complémentaire.

Cela doit nous permettre d'apprécier concrètement la pertinence et la simplicité du modèle retenu avant d'engager sa réalisation.
```

La commande UI de conservation de N03 est aussi attestée dans le dossier : « Conserver comme nouvelle version la proposition documentaire préparée ».

### Sollicitation partiellement retrouvée — comparateur V1/V2

Ouverture retrouvée dans l'historique ChatGPT : « Je souhaite que la première version d’Atlas nous permette de répondre à un besoin opérationnel concret… ». Les captures du tour contiennent la réponse et son activité, sans afficher l'intégralité du message Pilote. Le reste est conservé comme synthèse, sans le présenter comme texte envoyé : prendre le défaut réel de défilement V1/V2 comme cas d'école, établir les responsabilités et les preuves utiles à une équipe de reprise, puis en tirer la matière du guide Atlas. Laisser les réparations produit à un mandat séparé.

Extraits de Nora vérifiés dans la capture et sélectionnés pour la reprise :

- « Je ne peux pas déterminer la cause précise du défilement avec les éléments actuellement disponibles. »
- « Ces scénarios sont présents dans le dépôt ; je ne les ai pas exécutés. »
- « Aucune correction ni modification du dépôt n’a été effectuée. »

## Ce que les traces Git et FinOps ajoutent

- Sur le tour comparateur, deux opérations `read_git_file` FAILED, séquences 68 et 70, suivent des pages PARTIAL du flux documentaire de `page.tsx` et de `tokens.css`. Aucune reprise de ces deux lectures ni demande d'extension visible. La dernière lecture utile de ces fichiers pouvait compléter l'analyse de layout. Leur caractère indispensable et l'effet sur la réponse finale ne sont pas établis. La réponse aboutit avec une réserve explicite. Aucun arrêt du travail cognitif établi sur ce tour.
- La lecture progressive à 64 000 caractères existait. Le raccordement au budget partagé d'extension manquait côté Git sur `dea88e489`. Un solde restant insuffisant, métadonnées comprises, est une hypothèse plausible pour les deux échecs historiques, sans trace terminale qui démontre cette causalité. Distinguer à la reprise échec transitoire éventuellement retenté, page partielle, budget de caractères, limite d'appels et indisponibilité durable.
- FinOps, capture 13 h 49 min 25 : travail « Éprouver le modèle de connaissance d’Atlas sur un défaut réel du parcours documentaire » à 18 requêtes, 1 242 162 tokens d'entrée et 12 690 de sortie, soit 1 254 852 au total. Cache de 1 118 073 inclus dans l'entrée, estimation 0,0299 USD à couverture partielle, Luna moyen demandé. L'activité indique Luna moyen admis et modèle appliqué non attesté. Ces volumes sont cumulés, pas la taille d'un seul contexte. La vue globale 0,2388 USD / 5,8 M / 9 travaux aboutis est partielle et contient aussi des consommations non rattachées. Aucun benchmark causal ni rapprochement avec une facture.
- Sources primaires consultées : deux captures du 16/12 à 13 h 40, `Archive 9.zip` (six captures entre 10 h 44 et 10 h 46), `Archive 10(2).zip` (dix captures 13 h 48–49). Les dix PNG utiles sont identiques dans les trois « Archive 10 » après comparaison des empreintes. Les archives restent dans la conversation / les fichiers de Morris, en dehors du dépôt.

## Traçabilité des mandats Cursor et état du candidat

| Mandat et handoff | Apport / preuve | Réserve |
|---|---|---|
| `GIT-CAPITALISATION-ACTIVITY-FINISH-20261216` · [diagnostic et patch](https://github.com/mcleland147/sfia-workspace/blob/96794b6ee58fe92e62f246b67a8b34ac0d47fa53/sfia-review-handoff/latest-chatgpt-review.md) · [pack complet republié](https://github.com/mcleland147/sfia-workspace/blob/ec3c57189c984bfde868234c10551d0355541280/sfia-review-handoff/latest-chatgpt-review.md) | Raccordement extension Git et premier titre. Tests unitaires et rendu statique. | Pas de preuve LIVE sur le patch. |
| `GIT-CAPITALISATION-FINALIZATION-20261216` · [7312728a](https://github.com/mcleland147/sfia-workspace/blob/7312728a04955898c447aa5ea3183eed1f47bcc8/sfia-review-handoff/latest-chatgpt-review.md) | Identité commit/blob, titre issu de D4, preuve PG de lecture 100k avec extension via les deux outils sur le même budget. Contrats synchronisés. | Revue suivante : succès vide possible hors EOF, promesse de reprise trop large et agrégation instable avec plusieurs sujets. Oracle PG du préfixe `decision:` en échec. |
| `GIT-CAPITALISATION-REVIEW-CORRECTIONS-20261216` · [ba31f9b69](https://github.com/mcleland147/sfia-workspace/blob/ba31f9b69050900b467cdaa9a1991bcc4b4c2b5b/sfia-review-handoff/latest-chatgpt-review.md) | Fit JSON avec progression, agrégation A/B/C et A/B/A, oracle `decision:` aligné, `consultation-autonomy.pg` 3/3 selon Cursor. 71 tests ciblés, lint et build rapportés PASS. | Revue indépendante : état d'autorité / exposition non raccordés correctement, échec Unicode sous budget serré, titre Alpha possible après rattachement à Beta. Playwright n'atteint pas le rendu. Typecheck global avec erreurs rapportées dans un test hors périmètre. |
| `GIT-CAPITALISATION-CLOSEOUT-20261216` · [29c7cb5b](https://github.com/mcleland147/sfia-workspace/blob/29c7cb5b427b12089bbad31ab724e14fd651f3db/sfia-review-handoff/latest-chatgpt-review.md) | Handoff distant retrouvé, blob `bfb8fdbc5629dcd8650a4a122ff08eb5fb217776`. Cursor annonce contexte par invocation, préfixe Unicode `😀` / offset 2 puis `x`, rattachement et libellé Beta. 69 tests ciblés, lint et build `tOjMvhBqB79p_RXpWesIm` rapportés PASS. Candidat local non commité sur base `dea88e489`. | Revue technique indépendante du closeout à faire. Playwright 2 échecs `project-unavailable`, historique non atteint. Aucune preuve Nora LIVE / Git REAL sur ce candidat. RECETTE rapportée inchangée. |

Le mandat closeout transmis à Cursor couvre précisément les trois régressions et leurs preuves, sur le candidat local existant. Plafond de page et budget initial maintenus. Le délégué conserve ses droits existants. Nora choisit la reprise. D4 reste propriétaire du sujet et du titre. Le mandat de correction et son handoff ne valent pas autorisation de commit projet ou de promotion.

## Conditions opérationnelles de reprise

1. Vérifier le tip du handoff, relire le diff closeout sur sa base et rapprocher les trois preuves du chemin de production. Rapporter séparément les résultats Cursor et les conclusions de revue. Escalader seulement un écart qui conditionne l'usage ou invalide une preuve.
2. Présenter à Morris le candidat et les réserves. Attendre la décision Git / RECETTE correspondante, puis identifier le SHA, BUILD_ID et schéma effectivement servis sous ENV-01 avec Atlas préservé.
3. Reprendre N04 dans Atlas existant, dossier V2 courant, sujet « Objectif et périmètre d’Atlas », cycle Architecture fonctionnelle actif au dernier constat. Refaire un échange d'usage sur le guide et le comparateur, sans dicter à Nora les outils, le budget ou les assertions. Une reprise Git non rencontrée garde le statut NON OBSERVÉ. Un titre LIVE s'observe uniquement si un effet D4 réel le justifie. Contrôler aussi l'historique et la persistance utile.
4. Si N04 est recevable selon Morris, reprendre G02–G07 puis N05–N08 internes selon le dossier de campagne et leurs décisions propres. Préserver les verdicts historiques. ATLAS-004 reste clôturée sur le cas éprouvé. B1 et B2 restent des réserves de suivi hors mandat correctif, sans scénario forcé.
