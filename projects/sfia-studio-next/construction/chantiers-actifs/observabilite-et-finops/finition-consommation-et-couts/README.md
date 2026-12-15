# TRA-01 — Cadrage de finition : Consommation et coûts

## Checkpoint de réception DEV et préparation RECETTE TRA-01 — 15/12/2026

**MORRIS ACCEPTANCE WITH RESERVES — DEV (candidat examiné le 15/12/2026).** Ensemble 1 socle confirmé satisfaisant avec réserves ; ensemble 2 LIVE reçu avec réserves ; ensemble 3 FinOps reçu fonctionnellement et visuellement avec deux micro-correctifs restant à livrer. TRA-01 IN PROGRESS / CANDIDATE ONLY / NOT MERGED ; qualification intégrée NOT RUN ; réception RECETTE en attente. B1/B2 OPEN ; N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

Restitution FinOps reçue : quatre KPI, graphique dépenses/tokens/travaux, répartition par ressource, activité récente et filtres ; pas de panneau de comparaison ni bandeau permanent. Inspection à quatre KPI, allocation intégrée à la chronologie ; ligne repliée date/activité/ressource-effort/tokens/coût ; vue dépliée entrée/sortie/cache inclus, parts explicites, mesures secondaires, tableau de requêtes/contributions attestées. Deux finitions restant à implémenter : grille pleine largeur et libellés « Requêtes fournisseur », « Couverture de l'estimation », « Segment associé » (trois colonnes si segment, deux sinon) ; provenance demandée commune à plusieurs modèles écrite une seule fois dans Activité récente (ex. `Luna · Terra (demandés)`), distinctions préservées si provenance mixte ou inconnue. Aucun changement de calcul pour ces deux finitions.

Preuves : [handoff final](https://github.com/mcleland147/sfia-workspace/blob/adb07d6095e9aea4be506c049c4eb167f52b2d6a/sfia-review-handoff/latest-chatgpt-review.md), 41 tests PASS et build rapportés ; sept captures examinées en revue indépendante ; Figma indisponible. Export DEV de qualification blob `cb4ed7dd77fdf330a275976d72e539f23fb0fe7f` : 2 068 observations, 965 selon filtre additif, 823 requêtes recensées, entrée 12 066 348, sortie 521 145, cache 8 558 731, 4,69736985 USD ; comparaison indépendante inchangée. 99 observations de durée seule retirées du tableau de requêtes uniquement et conservées au ledger. Population exportée autorisée, non totalité des consommations du Pilote.

Réserves non closes : couverture 100 % calculée sur KNOWN/PARTIAL alors que 11 des 709 requêtes de qualification n'ont pas de montant (698/709 ≈ 98,4 % de montants disponibles), 0 % entièrement connues ; tarifs/exhaustivité ; grain CognitiveWork vs intervention ; observations non additives et compteurs d'outillage non exposés ; ventilation des contributions mixtes ou sans décompte attesté ; attribution et réconciliation par sélection, isolation, performance et preuves PostgreSQL isolées ; axe/graduations graphique ; 114 diagnostics TypeScript historiques à reproduire/qualifier ; FIN-05 à identifier ; B1/B2 à N08 selon leurs exits. Pas de clôture sans preuve ni qualification historique inventée.

Séquence autorisée par Morris : consolider les documents existants, appliquer les deux corrections UI et qualifier l'ensemble TRA-01, publier/servir le candidat DEV puis livrer son SHA figé en RECETTE sous ENV-01 (migration 033 additive existante, sauvegarde et reprise, isolation et smoke). STOP pour réception Morris attachée à ce SHA. Le GO global commit/push/PR/CI/merge/CI est conditionné à cette réception favorable, aux réserves admissibles et aux gates applicables. Aucun merge anticipé ni STABLE. N08 ensuite sous mandat distinct. Les checkpoints antérieurs ci-dessous sont historiques. Note factuelle D1, sans modification normative.


**Date :** 15 décembre 2026 — Europe/Paris  
**Périmètre :** Studio Next / R5 / ML5 / TRA-01 / ensemble 3.  
**Statut :** orientations fonctionnelles et UX validées en conversation par Morris ; dossier de consolidation publié pour relecture finale. **DOCUMENTED / NOT BUILD AUTHORIZED.**  
**Autorité :** Morris arbitre et valide ; ChatGPT consolide et revoit ; Cursor exécute sous mandat distinct SFIA v2.6.  
**Base :** `feat/next-observability-finops@84c09586379f7d401ad1c8a34f0fe2398a80518c` ; `main@e5fe0de5fde9f35de073f3f4116cbdc318b0f26d`.  
**Mandat de publication :** création de ce seul dossier et de ses illustrations sur la branche candidate, autorisée par Morris le 15/12 ; contribution documentaire bornée (SEF §10), sans changement normatif, code, PR, merge, déploiement ou adoption.

## 1. Objectif et limites

Finaliser les deux écrans déjà fonctionnels de Consommation et coûts pour que le Pilote comprenne les consommations, les ressources mobilisées, le résultat du traitement cognitif et les limites des mesures. Conserver la structure, les composants et la direction artistique existants. Corriger, fiabiliser et optimiser ; ne pas reconcevoir le produit.

- **IN :** synthèse, détail, projections et lecteurs associés, précision financière, couverture et tarifs, attribution, filtres, regroupements et preuves. Un seul lot intégré : code, UX, tests, documentation et réception DEV.
- **OUT :** redesign global, nouvelle maquette Figma, moteur IA de restitution, nouvelle machine d'état cognitive, refonte du conducteur, second ledger, nouveau système d'habilitation financière, nouvelle collecte fournisseur de confort, N08 et promotion. Pas de nouvelle table, migration ou backfill par défaut ; toute nécessité structurelle démontrée impose STOP et arbitrage Morris.
- **Acquis :** ensemble 1 implémenté avec réserves ; ensemble 2 reçu par Morris avec réserves en DEV. Ne pas les rouvrir sauf régression bloquante ou invariant compromis.
- **État :** ensemble 3 PARTIALLY DELIVERED / FINISHING REQUIRED ; TRA-01 IN PROGRESS / NOT MERGED ; qualification intégrée NOT RUN ; B1/B2 OPEN ; N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

DEV rapporté : source `399c9030043cdf7caf8a0c8bb195615aaffffaaf`, arbre web `4b611cf6f46e2749b83bc9d1fccda3cff62b4699`, BUILD_ID `NRDwm8L8woC0uRTDKcdQa`, port 3100, schéma 033. RECETTE rapportée : source `31c982319230c38560a4b65e46d7a6f1978c0ec6`, BUILD_ID `3gfTFBfm5MbMCKmnkIlks`, port 3200, schéma 032, à préserver. Git local / runtime : NON OBSERVÉS directement par ChatGPT ; contrôle obligatoire lors du mandat.

## 2. Écran de synthèse — attentes validées

| Réf. | Attente | Critère de réception |
| --- | --- | --- |
| SYN-01 | Restitution métier des quatre KPI | Aucun code technique brut (ex. PER_REQUEST_USAGE_UNAVAILABLE, PARTIAL) dans la synthèse. Coût estimé et tokens : indication claire des limites ; raison détaillée accessible si utile. |
| SYN-02 | Complétude des estimations | Distinguer estimation entièrement connue, partielle, inconnue et exhaustivité du recensement. Afficher des nombres explicites avec dénominateur pertinent ; ne pas laisser croire que 0 % signifie absence de consommation ou de coût mesuré. |
| SYN-03 | Travaux aboutis | Conserver la notion, fondée sur le résultat du traitement cognitif et non sur la clôture du sujet métier. Voir §3. |
| SYN-04 | Retirer Comparaison des coûts | Supprimer entièrement l'encart de la synthèse, sans remplacement. Conserver le mécanisme de rapprochement existant ; pas de nouveau chantier, habilitation, appel ou suppression technique hors mandat. |
| SYN-05 | Échelle dynamique | Axe Y à zéro, borne et graduations adaptées aux valeurs observées, y compris les fractions de dollar. Pas de plancher artificiel à 1 $. Valeurs exactes accessibles. Distinguer absence de mesure, coût inconnu et zéro. |
| SYN-06 | Évolution de l'activité | Un seul graphique avec sélection Dépenses estimées / Tokens / Travaux cognitifs. Chaque vue respecte période, projet et modèle. Compter les traitements distincts ayant une activité attestée sur la journée ; préciser le périmètre et ne pas additionner des comptes journaliers distincts comme un total unique. Les requêtes API ne sont pas des travaux. |
| SYN-07 | Répartition : finition UX | Corriger les chevauchements Transcribe et Transcribe (demandé) ; largeur de libellé adaptée, retour à la ligne, montants alignés, aucun chevauchement aux largeurs testées. |
| SYN-08 | Répartition par ressource | Modèles Luna, Terra, Sol et services consommés (transcription, WEB, embeddings selon faits disponibles). Ne pas afficher un coût inventé ni compter deux fois une composante déjà incluse. Identité demandée / appliquée non confondue ; coût inconnu explicite. |
| SYN-09 | Activité récente | Conserver le tableau et son accès au détail. Titre complet accessible ; statuts cognitifs cohérents ; attribution projet et filtres fiables ; précision financière adaptée. Nom « Activité récente » pour inclure travaux, générations non rattachées et services. |

**Illustrations ciblées** (valeurs fictives, pas des captures runtime ; références de restitution, pas des maquettes exhaustives).

![KPI de consommation et complétude](illustrations/indicateurs-synthese.svg)

![Graphique à échelle adaptée et répartition par ressource](illustrations/evolution-et-ressources.svg)

Le graphique doit permettre le changement de métrique sans multiplier les panneaux. Les barres et valeurs inconnues ne doivent pas simuler un montant nul. Pour la ventilation, expliciter l'unité (USD) et la référence de longueur des barres ; aucun coût WEB séparé si sa composante n'est pas isolable sans double comptage.

### Complétude : pourquoi le 0 % actuel est ambigu

Le lecteur calcule deux ratios sur les requêtes recensées : part avec couverture KNOWN ou PARTIAL, et part avec couverture KNOWN uniquement. Une couverture complète de la population réelle d'émissions n'est pas prouvée. Le Pilote a observé un ratio de complétude affiché à 0 % malgré des mesures partielles disponibles. Ce n'est pas en soi une contradiction ; les causes de la qualification partielle doivent être vérifiées sur les observations, les tarifs et les limites de mesure. Ne pas transformer PARTIAL en KNOWN pour améliorer un indicateur. Ne pas déduire une proportion de dépenses manquantes de ce ratio.

### Rapprochement fournisseur

La période de comparaison incomplète et le refus explicite de divulgation financière dans le chemin Product expliquent l'encart non comparable. Décision Morris : retrait de la surface utilisateur, pas de réouverture de la capacité de rapprochement. Les contrôles d'autorité et la collecte existante ne sont ni affaiblis ni supprimés. Pas de nouvelle émission fournisseur pour ce retrait.

## 3. Arbitrage transversal — résultat cognitif ≠ état du sujet

Le besoin FinOps est de qualifier le **résultat d'une intervention cognitive associée à la consommation** : une demande peut nécessiter plusieurs appels, outils, segments et modèles ; elle peut être satisfaite alors que le sujet métier demeure ouvert. Exemple : Nora fournit l'état des lieux demandé ; le projet continue et le sujet reste ouvert, mais l'intervention peut être aboutie.

Le code actuel mappe COMPLETE → Abouti, OPEN/RUNNING/SUSPENDED → En cours. Cette projection ne répond pas à l'attente Morris. Ne pas changer le cycle de vie de CognitiveWork, la trajectoire, ni l'autorité de Nora pour améliorer un KPI. Ne pas déclarer une réponse aboutie par sa seule présence, ni un résultat non abouti parce qu'un outil a échoué si le résultat reste suffisant.

| Libellé de restitution | Fait à établir depuis les contrats et preuves existants |
| --- | --- |
| Abouti | Résultat cognitif attendu effectivement fourni et qualifié comme suffisant / complet pour la demande. |
| Partiellement abouti | Résultat fourni, mais limite ou insuffisance attestée empêchant de satisfaire entièrement la demande. |
| En cours | Traitement effectivement actif, et non simple sujet ouvert ou travail réutilisable. |
| Non abouti | Résultat attendu non produit / échec attesté. |
| Interrompu | Arrêt attesté avant finalisation. |
| Non déterminé | Aucune preuve suffisante de qualification. |

Ces libellés validés comme orientation UX ne constituent pas une nouvelle machine à états. À qualifier techniquement avant delivery : identifier la source existante du résultat de chaque intervention (tour, finalisation, résultat et limites attestées), la clé de corrélation stable et le grain de comptage. Le KPI, le graphique, la liste et le détail doivent être cohérents sur ce grain ; un même objet CognitiveWork peut couvrir plusieurs interventions. Les données historiques non qualifiables restent Non déterminé. Pas de rétro-clôture, pas d'inférence linguistique déterministe ni de nouvel appel IA. Si les preuves ou contrats ne suffisent pas, documenter la limite et soumettre tout changement structurant à Morris. La couverture comptable PARTIAL/UNKNOWN est orthogonale au résultat cognitif.

## 4. Écran d'inspection — attentes validées

| Réf. | Attente | Critère de réception |
| --- | --- | --- |
| DET-01 | Valoriser entrée et sortie | Les deux valeurs sont immédiatement lisibles et visuellement prioritaires ; total cumulé en complément ; entrée maximale observée par requête clairement distincte du cumul. |
| DET-02 | Cache | Montrer les tokens d'entrée mis en cache si mesurés, comme sous-ensemble de l'entrée ; pas d'addition redondante. Afficher les limites de mesure, ne pas inventer de ratio pour une population incohérente. |
| DET-03 | Libellés métier communs | Réutiliser finOpsOperationLabel et compléter son catalogue déterministe pour les opérations existantes ; français fonctionnel, effort lisible, demandé/appliqué distinct ; fallback intelligible pour l'inconnu. Pas de moteur IA. |
| DET-04 | Finitions des segments | Reprendre hiérarchie, espacements, alignements et informations de la maquette d'inspection ; segment, ressource, effort, tokens et estimation identifiables. Conserver le composant et la DA ; pas de refonte. |
| DET-05 | Chronologie progressivement détaillable | Regrouper uniquement les observations dont la corrélation est prouvée. Une ligne métier synthétique, dépliage indépendant donnant accès aux mesures et observations individuelles pertinentes, avec limites explicites. Voir §5. |
| DET-06 | Consommations non rattachées | Titres et vocabulaire adaptés aux agrégats de générations et services, sans inventer travail, objectif, projet ou segment. Préserver la sélection et les mesures. |

Conserver les KPI Requêtes et Segments. Le nombre de requêtes observées n'est pas nécessairement exhaustif. La durée cumulée des générations n'est pas la durée écoulée du travail ; ne pas les confondre. Les mêmes règles SYN-01/02/03/09 de précision et de vérité s'appliquent au détail.

![Hiérarchie des tokens et finition du segment](illustrations/tokens-et-segments.svg)

## 5. Chronologie des observations — évolution UX principale

**Décision Morris :** retenir la proposition de chronologie progressivement détaillable. Sa plus-value : comprendre d'où vient la consommation et inspecter les faits sous-jacents au lieu de parcourir des dizaines de lignes répétitives.

**Arbitrage ultérieur du 15/12/2026 :** le panneau autonome « Allocation des ressources par segment » n'est plus une restitution. Les segments restent dans les données, le KPI Segments et la chronologie. La ligne repliée tient en six informations alignées : chevron, date, activité, ressource et effort, tokens, coût estimé. Une provenance demandée commune au modèle et à l'effort n'est écrite qu'une fois. La vue dépliée ne répète pas le total de la ligne. Elle montre l'entrée, la sortie et le cache inclus, puis la part entrée/sortie, puis les requêtes, la couverture et le segment lorsqu'il existe. Le tableau ne reprend pas une observation de durée seule. Le bandeau permanent de la synthèse est retiré. Les mentions d'estimation restent dans les cartes. DET-04 reste la hiérarchie d'information, désormais portée par la chronologie. L'illustration des segments n'est plus le contrat d'écran.

![Chronologie progressivement détaillable](illustrations/chronologie-detail.svg)

### Comportement attendu

1. **Niveau replié :** date/heure, libellé métier, ressource et effort dans la même colonne, tokens cumulés, montant estimé. Le nombre de requêtes et le statut de couverture sont dans la vue dépliée. Cette composition remplace la liste plus large décrite avant l'arbitrage du 15/12. Aucun résultat ou contexte inventé.
2. **Niveau déplié :** entrée/sortie, cache si mesuré, nombre de requêtes observées, estimation et limites ; observations individuelles, opérations attestées et provenance/corrélations pertinentes. Montrer les détails non additifs comme tels. Rendre visibles les consultations Git, documentaires ou WEB uniquement au niveau où leur preuve existe (compteur agrégé ≠ opération individuelle).
3. **Corrélation :** réutiliser generationId, requête/tentative, segmentIndex, tour, accountingScopeId et rôle selon leurs contrats réels ; ne jamais regrouper sur seul horodatage, libellé ou modèle. Préserver la granularité native et la filiation parent/enfant. Si corrélation absente ou contradictoire, conserver une observation distincte et expliquer la limite.
4. **Mesures :** utiliser les agrégateurs et règles P1–P3 ; aucun double comptage entre agrégat et détail, SDK/HTTP, parent/enfant, durée seule ou observations compagnons. Les montants, tokens, requêtes et périmètres affichés doivent être réconciliables avec le détail et la synthèse filtrés.
5. **Interaction :** dépliage indépendant, chronologie stable, navigation clavier et responsive ; détails accessibles sans imposer de longues listes. Vérifier une génération mono-requête, une multi-requêtes, plusieurs générations/segments, une observation partielle/inconnue et les agrégats sans travail.

Le lecteur retourne actuellement une ligne par observation facturable, avec identifiant, date, opération, modèle, état et couverture. Il possède aussi des données sources de mesures, filiation, rôles comptables et compteurs d'outils qui ne sont pas toutes exposées dans le DTO de chronologie. Étendre cette projection de manière bornée si nécessaire, avec minimisation des données et contrôles d'autorité. Ne pas créer de journal concurrent, ne pas afficher le contenu brut des sources, les pensées privées ou des secrets.

### Agrégats sans travail associé

Le chemin `svc:` regroupe des observations sans cognitiveWorkId par opération sur la sélection. Présenter « Consommations conversationnelles non rattachées », « Consommation du service de transcription » ou autre libellé métier approprié, au lieu de faire croire à un travail individuel. Ne pas fabriquer des segments ; si leur notion est non applicable, l'indiquer discrètement. Conserver les agrégats utiles ; attribution effective au projet seulement lorsque les faits concordants l'établissent.

## 6. Contrat transverse de données et réserves

Conserver le ledger `provider_usage_observations`, le calculateur, P1–P3 et le schéma 033. Vérifier les projections sur la même population et les unités natives (tokens, requêtes, audio, WEB, embeddings selon faits observés). Les coûts sont des estimations locales, pas des factures. Le modèle demandé n'est pas une attestation du modèle appliqué.

| Réserves existantes | Traitement / exit attendu dans ce lot |
| --- | --- |
| REC-04 | DET-03 ; libellé métier commun aux segments et à la chronologie. |
| REC-05 | SYN-09 / DET ; conserver la valeur décimale, format adaptatif, montant positif jamais affiché comme zéro. Exemple fictif : 0,0042 USD → 0,0042 $ ; zéro vrai → 0,00 $ ; inconnu → Inconnu. |
| REC-06 | DET-05 ; regroupements fondés sur corrélation, détails accessibles sans duplication additive. |
| REC-07 | Aligner les résolveurs de sélection/projet entre synthèse, liste et détail. `narrowToSelection` laisse actuellement passer des projectId directs absents ; résoudre via tour/travail sur preuves concordantes, exclure les contradictions, contrôler droits, lane et filtres. Tester en PostgreSQL. |
| FIN-01 / FIN-04 | Vérifier source, version/date, unité et correspondance du catalogue tarifaire ; causes de couverture partielle, distinction recensement/exhaustivité ; coût non valorisé reste inconnu/partiel. Pas de nouvelle comparaison fournisseur. |
| FIN-02 / FIN-03 / FIN-07 | Réconcilier populations, coûts hors travail, unités natives, scopes et agrégations ; détail non additif, historique conservé. Tests numériques sur les mêmes sélections ; aucun backfill implicite. |
| FIN-06 | Comparer les maquettes existantes en lecture seule et les captures DEV authentifiées ; valider les finitions des deux écrans. |
| FIN-05 | Le checkpoint courant ne décrit pas d'exit individuel pour cette référence ; relire le registre/source propriétaire et qualifier applicable, ouvert ou N/A avec justification avant toute clôture. |
| QUAL-TYPECHECK | 114 erreurs globales historiques rapportées hors delta ; reproduire et qualifier l'impact, ne pas masquer les échecs ni dégrader les oracles. |
| CONF-EXPORT | Aucun export élémentaire d'activité utilisateur dans Git ; preuves expurgées et minimisées, requêtes de contrôle exactes sur périmètre autorisé. |

Finition de tarification : contrôler tarifs d'entrée/sortie/cache et services lorsque la source commerciale est attestable ; conserver provenance et date, ne pas recalculer silencieusement les observations historiques. Les changements de schéma, de politique tarifaire ou de source de vérité dépassant les contrats validés nécessitent un arbitrage préalable.

## 7. Contrat d'acceptation et suite

Un seul lot de finalisation, avec intégrateur Cursor après GO spécifique. Le futur mandat doit utiliser les sources Git du routing et template SFIA v2.6, qualifier le profil selon le blast radius (attribution, comptabilité, autorité, UX et tests), et identifier précisément les fichiers. Pas de mandat généré par ce document.

**Preuves attendues :**
- Tests déterministes des libellés, montants faibles/zero/inconnu, axes et vues, couverture, qualification du résultat sur faits (y compris réponse complète et sujet ouvert, traitement actif, insuffisance, interruption, historique indéterminé).
- Tests d'attribution/projections PostgreSQL : observations sans projet direct, rattachements concordants/contradictoires, autres Pilotes et lanes, période/modèle, services autonomes, double comptage, réconciliation des totaux de synthèse/liste/détail et des contributions.
- Tests chronologie : mono/multi-requêtes, multi-segments, corrélation prouvée ou absente, coût partiel, observations non additives, pas de fusion abusive ; filtres et retour navigation conservés.
- Typecheck, lint, build et suites ciblées/régression applicables ; qualification des erreurs préexistantes et réserve explicite si un gate n'est pas satisfait.
- Captures authentifiées DEV des deux écrans, comparaison visuelle Figma (sans édition), largeurs courantes et étroites, échelles et dépliages ; test de la synthèse vers le détail et retour avec filtres. Utiliser les données existantes autorisées et/ou données déterministes. Aucun nouvel appel fournisseur facturable sans GO.
- Synchronisation de la documentation propriétaire TRA-01, du suivi et du registre de livraison dans le même lot technique selon mandat ; Review Pack/Handoff et revue indépendante, puis réception Morris sur DEV. Aucune clôture de réserves sans preuve.

**Gates :** relecture/validation de ce cadrage → pré-check et GO Cursor borné → construction et preuves → revue ChatGPT → réception Morris DEV → qualification intégrée TRA-01 et gates Git/ENV-01 distincts → N08 selon GO distinct. Aucune PR, merge, promotion, clôture ML5/R5 ou adoption anticipée.

## 8. Sources et illustrations

- [Suivi de construction TRA-01](../suivi-construction.md), checkpoint courant 15/12.
- [Dossier de conception](../dossier-conception-observabilite-et-finops.md) ; [contrat physique P1–P3](../contrat-physique-donnees-observabilite-et-finops.md) ; [contrat UX LIVE](../contrat-ux-activite-live.md) ; [cartographie existante](../cartographie-observabilite-existant.md).
- [SEF](../../../../governance/SEF.md), [Roadmap Next](../../../../governance/roadmap.md), [naming](../../../../governance/product-naming-conventions.md), [ENV-01](../../../../governance/environnements-recette-et-promotions.md), [versioning](../../../../governance/product-versioning.md).
- [Code du lecteur](https://github.com/mcleland147/sfia-workspace/blob/84c09586379f7d401ad1c8a34f0fe2398a80518c/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts), [projection](https://github.com/mcleland147/sfia-workspace/blob/84c09586379f7d401ad1c8a34f0fe2398a80518c/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts), [synthèse](https://github.com/mcleland147/sfia-workspace/blob/84c09586379f7d401ad1c8a34f0fe2398a80518c/projects/sfia-studio-next/web/src/components/finops/FinOpsConsumptionPanel.tsx), [inspection](https://github.com/mcleland147/sfia-workspace/blob/84c09586379f7d401ad1c8a34f0fe2398a80518c/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx), [CSS](https://github.com/mcleland147/sfia-workspace/blob/84c09586379f7d401ad1c8a34f0fe2398a80518c/projects/sfia-studio-next/web/src/components/finops/finops-consumption.css).
- [Handoff final LIVE](https://github.com/mcleland147/sfia-workspace/blob/04642cd908549b9950eac767ebe5bd3479fe2dd6/sfia-review-handoff/latest-chatgpt-review.md) ; [analyse de consommation](https://github.com/mcleland147/sfia-workspace/blob/f22758da3e2a0b5c26443cd4112a1a0167f9641d/sfia-review-handoff/latest-chatgpt-review.md).
- Figma lecture seule : [synthèse 1334:321](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1334-321) ; [inspection 1334:706](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1334-706). Comparaison directe à réaliser durant préparation/livraison ; aucune modification des maquettes.
- Retours et arbitrages Morris issus des captures DEV et des échanges du 15/12 ; captures réelles non republiées pour préserver les données d'activité. Les quatre SVG sont des illustrations statiques anonymisées de l'intention UX précédemment discutée, avec des chiffres fictifs cohérents. Ils ne constituent ni un prototype fonctionnel ni une preuve runtime. La chronologie interactive de l'échange est représentée en états replié/déplié.

**Verdict documentaire :** cadrage consolidé pour validation finale Morris ; aucun GO D3 consommé.
