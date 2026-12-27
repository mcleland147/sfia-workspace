# TRA-01 — Suivi de construction

## Checkpoint ML5 D — réception Morris — 27/12/2026

Ledger RECETTE lu sans réécriture. Travail `cgw_801a718f` : 9 segments, 40 contributions, 41 requêtes, entrée 1726145, sortie 44912, total 1771057, cache 1311020, estimation 0,0771 USD, couverture partielle (29 PARTIAL / 11 KNOWN). Segment 08 (`segment_index` 7) : 30565/2534, cache 0, 1 requête, 0,0043235 USD. Segment 09 (`segment_index` 8) : deux contributions additives 30837/135 + 34015/1322 = 64852/1457, cache 50004, 2 requêtes, 0,002713 USD. Sondes de rattachement `gen_93d894c5` et `gen_e9746a97` hors cumul du travail. DETAIL non additives. Effort appliqué UNVERIFIED. Estimation Studio ≠ facture fournisseur. NO RELEASE.

## Checkpoint précédent — ML5 D — consolidation finale — 27/12/2026

Writer : un agrégat positif inférieur aux détails connus (ex. 30/1 contre 20/4) ne sous-représente plus la consommation additive. Une estimation calculable avec détails incomplets ou `PER_REQUEST_USAGE_INCOMPLETE` reste PARTIAL, même si cache et raisonnement sont attestés. Agrégat fiable 30/6 conservé. Pas de second ledger ni de réécriture d’historique. NO RELEASE.

## Checkpoint précédent — ML5 D — candidat DEV — 27/12/2026

Writer : un agrégat SDK avec sortie absente ou `outputTokens=0` contredit par des détails connus ne persiste plus une contribution qui perd la sortie connue ni un zéro inventé. Couverture partielle honnête (`PARTIAL_USAGE_COVERAGE`, `AGGREGATE_OUTPUT_SDK_DEFAULT_ZERO`). Agrégat fiable 30/6 conservé. DETAIL non additives. Pas de second ledger, pas de nouveau tarif, pas de réécriture d’historique. Preuve PG e2e. LIVE Morris non rejoué dans ce cycle. NO RELEASE.

## Checkpoint précédent — ML5 C — réception Morris, intégration autorisée — 26/12/2026

MACRO-LOT C ACCEPTED WITH CARRIED RESERVES. INTEGRATION AUTHORIZED. Merge non encore exécuté. Tour `tcmd_f80fb62c` : 46 150 / 1 893 / 2 requêtes SDK, estimation Studio 0,0055615 USD, 6 DETAIL non additives. Réserve FinOps portée : un agrégat partiel ou `outputTokens=0` par défaut peut laisser hors contribution une sortie de détail connue. Défaut démontré sur données construites, non observé LIVE Morris. Dette avant qualification finale et STABLE. C reçu avec réserves. NO RELEASE.

## Checkpoint précédent — ML5 C consolidé — 26/12/2026

Candidat `8b7e8df73` servi en DEV et RECETTE. Si les détails de consommation sont incomplets ou divergents, l’agrégat SDK fiable reste la contribution comptable. Les détails restants sont conservés en DETAIL. C non réceptionné. NO RELEASE.

## Checkpoint ML5 C — qualification technique après LIVE RECETTE — 24/12/2026

Les tours Morris `tcmd_41978fea` et `tcmd_23d873e4` sont corrélés. Un modèle par consommation n’est retenu que si toutes les réponses fournisseur attestent la même identité. L’alignement d’index entre `requestUsageEntries` et `rawResponses` n’est pas un contrat SDK. C non réceptionné. NO RELEASE.

## Checkpoint ML5 C consolidé — 24/12/2026

Candidat `52dd866d7` servi en DEV et RECETTE. Préparation corrélée `d3.turn.prep_phase`. Phases LIVE clôturées. Modèle appliqué attesté seulement si toutes les réponses fournisseur portent la même identité. Ledger unique conservé. C non réceptionné. NO RELEASE.

## Checkpoint de réception DEV et préparation RECETTE TRA-01 — 15/12/2026

**MORRIS DEV AND RECETTE ACCEPTANCE WITH RESERVES — INTEGRATION AUTHORIZED (15/12/2026).** Candidat reçu `56381ab29` / arbre web `8f333099` / BUILD `0-Rpg-Q32GoyN4SZztmNa` / schéma 033. TRA-01 macro-lot qualifié avec réserves ; intégration Git autorisée sous gates CI — **MERGE PENDING**. Réserves cognitives Morris (recette 15/12) : (A) temps/longueur de restitution sur projets riches — hypothèse amplification de contexte, exit N08 ; (B) Procura « Nora prépare sa réponse » sans détail progressif pendant l’attente — cause non établie, Intervenio LIVE OK ; exit N08. Réserves techniques : B1/B2, C1, FIN-05, complétude, CONF-EXPORT. N08 NOT RUN. NOT MERGED. NO RELEASE.

DEV rapportée et preuves Git relues : source `26b01252272de49d0eeff3472c1d8f5822966833`, arbre web `da3f1ee15d741b827b0d8a4567fce65bf0bbe237`, build `w9ziWDKddsnH5PTcpHq_h`, schéma 033, port 3100, version `0.0.0-dev`, HEAD avant consolidation `b877eb7a5ceb060b55cd073b57881b64d7315584`. RECETTE précédente rapportée : source `31c982319230c38560a4b65e46d7a6f1978c0ec6`, build `3gfTFBfm5MbMCKmnkIlks`, schéma 032, port 3200. Main `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d`. Runtime local non observé directement par ChatGPT ; aucune livraison RECETTE exécutée par cette écriture.

Restitution FinOps reçue : quatre KPI, graphique dépenses/tokens/travaux, répartition par ressource, activité récente et filtres ; pas de panneau de comparaison ni bandeau permanent. Inspection à quatre KPI, allocation intégrée à la chronologie ; ligne repliée date/activité/ressource-effort/tokens/coût ; vue dépliée entrée/sortie/cache inclus, parts explicites, mesures secondaires, tableau de requêtes/contributions attestées. Deux finitions restant à implémenter : grille pleine largeur et libellés « Requêtes fournisseur », « Couverture de l'estimation », « Segment associé » (trois colonnes si segment, deux sinon) ; provenance demandée commune à plusieurs modèles écrite une seule fois dans Activité récente (ex. `Luna · Terra (demandés)`), distinctions préservées si provenance mixte ou inconnue. Aucun changement de calcul pour ces deux finitions.

Preuves : [handoff final](https://github.com/mcleland147/sfia-workspace/blob/adb07d6095e9aea4be506c049c4eb167f52b2d6a/sfia-review-handoff/latest-chatgpt-review.md), 41 tests PASS et build rapportés ; sept captures examinées en revue indépendante ; Figma indisponible. Export DEV de qualification blob `cb4ed7dd77fdf330a275976d72e539f23fb0fe7f` : 2 068 observations, 965 selon filtre additif, 823 requêtes recensées, entrée 12 066 348, sortie 521 145, cache 8 558 731, 4,69736985 USD ; comparaison indépendante inchangée. 99 observations de durée seule retirées du tableau de requêtes uniquement et conservées au ledger. Population exportée autorisée, non totalité des consommations du Pilote.

Réserves non closes : couverture 100 % calculée sur KNOWN/PARTIAL alors que 11 des 709 requêtes de qualification n'ont pas de montant (698/709 ≈ 98,4 % de montants disponibles), 0 % entièrement connues ; tarifs/exhaustivité ; grain CognitiveWork vs intervention ; observations non additives et compteurs d'outillage non exposés ; ventilation des contributions mixtes ou sans décompte attesté ; attribution et réconciliation par sélection, isolation, performance et preuves PostgreSQL isolées ; axe/graduations graphique ; 114 diagnostics TypeScript historiques à reproduire/qualifier ; FIN-05 à identifier ; B1/B2 à N08 selon leurs exits. Pas de clôture sans preuve ni qualification historique inventée.

Séquence autorisée par Morris : consolider les documents existants, appliquer les deux corrections UI et qualifier l'ensemble TRA-01, publier/servir le candidat DEV puis livrer son SHA figé en RECETTE sous ENV-01 (migration 033 additive existante, sauvegarde et reprise, isolation et smoke). STOP pour réception Morris attachée à ce SHA. Le GO global commit/push/PR/CI/merge/CI est conditionné à cette réception favorable, aux réserves admissibles et aux gates applicables. Aucun merge anticipé ni STABLE. N08 ensuite sous mandat distinct. Les checkpoints antérieurs ci-dessous sont historiques. Note factuelle D1, sans modification normative.


## Checkpoint courant — 15/12/2026 — hiérarchie finale de l'inspection

La chronologie repliée est inchangée. Le détail déplié est compact : entrée, sortie, cache inclus, parts entrée/sortie, puis requêtes, couverture et segment s'il existe. Une observation de durée seule n'est plus une ligne de requête. Le bandeau permanent de la synthèse est retiré. Source `26b01252272de49d0eeff3472c1d8f5822966833`, arbre web `da3f1ee15d741b827b0d8a4567fce65bf0bbe237`, BUILD_ID `w9ziWDKddsnH5PTcpHq_h`, port 3100, schéma 033, version `0.0.0-dev`. Les réserves comptables, tarifaires, de grain cognitif, d'observations non additives, d'outillage, de PostgreSQL isolé et B1/B2 restent ouvertes. Réception Morris non prononcée.

## Checkpoint — 15/12/2026 — finition visuelle de l'inspection

Correctif de présentation du détail uniquement. Source `727e6f78138d81447ee25e139c28ffa000c897c1`, arbre web `9ebb037e0810243ee3d4def05e525bda3a78866b`, BUILD_ID `VEpCDoir2Xh88EPDR35DU`, port 3100, schéma 033, version `0.0.0-dev`. La synthèse n'est pas rouverte. Les réserves comptables et le grain cognitif restent ouverts pour la qualification intégrée. Réception visuelle Morris non prononcée.

## Checkpoint — 15/12/2026 — convergence FinOps

Le candidat de convergence est servi sur DEV. Source de construction `253fb448219c52fd5cffd82812e3e530c4d3689f`, arbre web `96f211b892790db527ae1c3764e283e642ea719f`. BUILD_ID servi `xEo_pfv8gm825NMoW7out`, port 3100, schéma 033, version `0.0.0-dev`. NO RELEASE. RECETTE non modifiée. Le panneau autonome d'allocation n'est plus affiché. La chronologie repliée porte la date, l'activité, la ressource et l'effort, les tokens et le coût. La vue dépliée porte les mesures et les observations. La carte de couverture affiche le ratio des estimations disponibles et le taux d'estimations complètes. Réception Morris non prononcée. Les checkpoints ci-dessous sont historiques.

## Checkpoint — 15/12/2026 — réception LIVE et reprise Consommation et coûts

Consolidation documentaire demandée par Morris le 15/12/2026 après son contrôle visuel et sa confirmation de réception. Transcription factuelle des acquis et de la suite décidée, sans modification normative. Périmètre borné aux six documents de continuité déjà utilisés pour TRA-01, sur `feat/next-observability-finops` à partir de `9986ebb493ca59159d4ac7c8c8885361b29199e5`. Aucun changement de code, schéma, runtime, décision, SEF, méthode, main, PR, merge, promotion, émission fournisseur ni adoption. Les checkpoints antérieurs ci-dessous sont historiques et ne décrivent plus l'identité DEV ou l'état courant.

**TRA-01 IN PROGRESS — CANDIDATE ONLY / NOT MERGED / GLOBAL ACCEPTANCE NOT PRONOUNCED.** Ensemble 1 IMPLEMENTED WITH RESERVES (socle confirmé satisfaisant par Morris) ; ensemble 2 MORRIS FINAL ACCEPTANCE WITH RESERVES — DEV ; ensemble 3 Consommation et coûts PARTIALLY DELIVERED / FINISHING REQUIRED ; qualification intégrée NOT RUN. B1/B2 OPEN ; N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

DEV après la finition Consommation et coûts : source `97d54d71876c966229075d8dee0e12822eaf060c`, arbre web `9b267794511e2025e4ad13da1a1e59ffd0a4eb2e`, BUILD_ID `B5bHyH13uNaWg3Y-e0IId`, port 3100, schéma 033. Le runtime précédent reste `NRDwm8L8woC0uRTDKcdQa` sur `399c9030`. RECETTE inchangée : source `31c982319230c38560a4b65e46d7a6f1978c0ec6`, BUILD_ID `3gfTFBfm5MbMCKmnkIlks`, port 3200, schéma 032.

La synthèse retire l'encart de comparaison, nomme les limites en français, et qualifie le résultat cognitif à partir du statut, de la suffisance et de la production déjà enregistrés. Un travail ouvert mais suffisant peut être Abouti. Sans ces preuves, le libellé est Non déterminé. La chronologie ne fusionne que les observations d'une même génération. Preuve JSON : [dev-finops.json](finition-consommation-et-couts/preuves/dev-finops.json). Réception Morris non prononcée.

### Réception de l'activité LIVE et du socle

Morris confirme le résultat satisfaisant après contrôle des trois historiques T1–T3 sur son projet DEV. REC-01 (sources sans chevauchement), REC-02 (dépliage indépendant), REC-03 (travail sans outil), REC-08 (action + objet), REC-09 (titre court et objectif entier), REC-10 (fait d'allocation corrélé) reçus visuellement. Les captures montrent les consultations nommées, les fichiers identifiables avant dépliage, les détails lisibles et les faits distincts d'allocation initiale / maintien. Ce contrôle historique sans nouvelle émission ne démontre pas à lui seul tous les parcours LIVE, les missions réelles ou la résilience. [Handoff final LIVE](https://github.com/mcleland147/sfia-workspace/blob/04642cd908549b9950eac767ebe5bd3479fe2dd6/sfia-review-handoff/latest-chatgpt-review.md) (blob `1d7fbb0315507ee803e229bbabacdd9242e50cea`), relu avec le code distant ; 63 tests d'activité PASS rapportés, lint du delta sans erreur (avertissement préexistant), typecheck du delta propre, build réussi. Typecheck global non vert : 114 erreurs préexistantes dans d'autres tests d'intégration selon Cursor ; reproduire/qualifier leur impact avant gate d'intégration, sans abaisser les oracles.

### Qualification cognitive et efficience — acquises et limites

Morris accepte les trois réponses naturelles de reprise, investigation et conception. T1 maintient une ressource déjà admise ; T2 et T3 utilisent la ressource initiale Luna Medium ; aucune proposition enregistrée. Ce n'est pas une qualification explicite du maintien et la pertinence adaptative n'est pas prouvée. Le mécanisme déterministe de changement modèle/effort est rétabli ; une continuation à couple inchangé garde le travail ouvert sans segment supplémentaire, sans garantie de poursuite autonome immédiate. La qualification comportementale approfondie et les réserves B1/B2 sont à poursuivre lors de N08 sur un nouveau projet complexe du corpus Studio Next/sfia-workspace, après réception et qualification intégrée TRA-01, sous gates distincts. Aucune diversification forcée, aucune réouverture cognitive dans le lot FinOps sauf régression bloquante ou invariant compromis.

T2 : 13 requêtes fournisseur, un seul segment, 892 661 tokens d'entrée dont 796 926 en cache (environ 89,3 %), 15 630 tokens de sortie, 908 291 tokens au total ; estimation partielle d'environ 0,02536 USD au catalogue interne. Contexte enrichi par plusieurs dizaines de consultations ; lecture limitée puis complète d'une source justifiée, aucune duplication applicative évitable démontrée. Pas de réduction de budgets ni refonte de contexte. T1 comprend un historique antérieur : ne pas assimiler total du travail au seul tour du 15/12. [Handoff d'analyse et corrections](https://github.com/mcleland147/sfia-workspace/blob/f22758da3e2a0b5c26443cd4112a1a0167f9641d/sfia-review-handoff/latest-chatgpt-review.md).

### Prochain lot : finition FinOps

La finition dédiée commence par la qualification visuelle/fonctionnelle Morris des deux écrans actuels, puis consolidation des retours et des réserves dans un seul macro-lot de correction et de preuves. Aucun nouveau prompt Cursor avant ce recueil et le pré-check. Garder ledger unique, P1–P3, calculateur, composants et direction artistique existants. Pas de nouveau dashboard ni refonte du conducteur. Références Figma : fichier `itgvCulInEnFY6DvgIegvP`, synthèse `1334:321`, inspection `1334:706` ; comparer au runtime authentifié.

Acquis : moteur de calcul conservé ; coût partiel/inconnu explicité, carte de complétude, filtre UNVERIFIED corrigé, libellés opérationnels partiels, consommations sans travail visibles (dont génération Nora distinguée d'un service autonome), attribution via le tour sous conditions, contexte de sélection transmis au détail, largeur 1358 px. Pas de réception FinOps finale. Réserves nouvelles / exits à traiter conjointement avec les réserves historiques ci-dessous :

| Référence | Écart ou preuve manquante | Exit |
|---|---|---|
| REC-04 | Libellé de segment encore technique (ex. nora.generate_reply). | Libellé métier fondé sur les faits disponibles, cohérent entre segments et chronologie. |
| REC-05 | Coût positif faible arrondi à 0,00 USD. | Précision adaptée ; zéro réel, inconnu, estimation partielle et montant positif distingués. |
| REC-06 | Chronologie répétitive, granularité peu intelligible. | Restitution métier lisible sans inventer des opérations ; distinguer requête, segment, tour, travail et observation. |
| REC-07 | Cohérence attribution / sélection / détail non démontrée. | Aligner les résolveurs de projet et filtres ; vérifier les lignes sans projet direct (narrowToSelection ne résout pas la relation via tour/travail), contradictions, droits/lane et non-double comptage par tests PostgreSQL. |
| FIN-01 / FIN-04 | Tarifs commerciaux et complétude non attestés ; recensement des requêtes distinct de complétude des dépenses. | Sources de prix, dates, unités et correspondances attestées ou limites explicites ; aucun coût inconnu présenté comme gratuit. |
| FIN-02 / FIN-03 / FIN-07 | Populations et projections à réconcilier ; coûts hors travail, unités natives, scopes. | Totaux synthèse/graphique/liste/détail réconciliables sur la même sélection ; attribution sûre, pas de réécriture historique automatique. |
| FIN-06 | Retours visuels Morris non exhaustifs. | Qualifier les deux écrans sur DEV authentifié avant de figer les corrections ; comparer Figma et captures runtime. |
| QUAL-TYPECHECK | 114 erreurs TypeScript préexistantes rapportées hors delta. | Qualifier l'impact et satisfaire les gates intégrés applicables, sans masquer les échecs ; pas de micro-cycle LIVE autonome. |
| CONF-EXPORT | Export élémentaire historique publié sur dépôt public, SQL intégral manquant. | Pas de nouvel export élémentaire public ; preuves minimisées et expurgées, requêtes de contrôle exactes sur périmètre autorisé. Toute action sur historique nécessite GO spécifique. |

Aucun nouveau chantier cognitif ni LIVE de confort avant N08. Les réserves non bloquantes du registre existant restent ouvertes à leurs exits ; aucune réception intégrée anticipée.


## Checkpoint courant — 15/12/2026 — réceptions et reprise TRA-01

Le présent état, consolidé le 15/12/2026 sur la branche candidate sous GO documentaire Morris, supersède le [checkpoint de reprise du 14/12](https://github.com/mcleland147/sfia-workspace/commit/e859104b8fa6ee6a375e6da4f677154b284841d8) et les anciens statuts de construction/réception ci-dessous. Le checkpoint séparé reste conservé ; pas de cherry-pick ni de merge de ses anciens états. Main reste `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d` ; base de cette consolidation `51c45be5afd4dfda502d8ca39c0b08968e6748e9`. Le changement est documentaire, sans nouveau mandat technique, modification de doctrine, PR, merge, promotion, émission fournisseur ou adoption.

**TRA-01 IN PROGRESS — CANDIDATE ONLY / NOT MERGED / GLOBAL ACCEPTANCE NOT PRONOUNCED.** Ensemble 1 IMPLEMENTED WITH RESERVES ; ensemble 2 MORRIS FINAL ACCEPTANCE WITH RESERVES (DEV) ; dictée FUNCTIONALLY RESTORED ; ensemble 3 livré sur DEV puis corrigé pour la restitution ; recette naturelle Morris favorable sur trois réponses, allocation adaptative non démontrée. B1 OPEN ; B2 OPEN ; N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

La roadmap du 15/12 indique encore « ensemble 3 NOT STARTED » et « Consommation et coûts NOT STARTED ». Ces deux statuts sont obsolètes : l'ensemble 3 est construit et une partie FinOps est livrée. Les corrections FinOps REC-04 à REC-07, le chantier tarifaire et la refonte du ledger restent hors de ce lot. N08 n'est pas commencé.

### Recette naturelle — 15/12/2026, 09:25–09:40 UTC

Projet de synchronisation Notion. Lecture seule, aucune émission. Morris juge les trois réponses cohérentes. Luna exclusif n'est pas un défaut.

| Tour | Travail | Admission | Requêtes additives | Entrée | Sortie | Cache | Coût estimé USD |
|---|---|---|---|---|---|---|---|
| T1 reprise, dont historique du 14/12 | cgw_d609e263 | HOLD | 6 sur le travail, 3 le 15/12 | 182 024 cumulés | 5 130 | 108 407 | 0,011011 |
| T2 investigation | cgw_374e7cbf | DEFAULT | 13, un seul segment | 892 661 | 15 630 | 796 926 | 0,025358 |
| T3 trajectoire, sans outil | cgw_9d3d3a80 | DEFAULT | 1 | 30 957 | 4 137 | 16 830 | 0,003650 |

Les chiffres affichés de T2 (908 291, 892 661, 15 630, 13 requêtes, 1 segment) concordent avec le ledger additif. Le cache suit le contexte précédent ; le coût reste faible. Une source a été lue en limité puis en complet. Pas de duplication applicative corrigée. Aucune proposition de modèle ou d'effort n'est persistée. L'activité distingue désormais ce fait, replie chaque opération, et montre l'objectif attesté d'un travail sans outil.

Le titre replié nomme l'objet connu, par exemple une lecture de fichier. Un objectif trop long pour une ligne n'est plus tronqué au milieu d'une phrase. La projection publique dérive une seule phrase d'allocation et ne republie pas les codes bruts. L'effort proposé reste celui de l'admission ou du refus affiché.

| Lane | Source servie rapportée | BUILD_ID / accès | Schéma / dernier PID rapporté |
|---|---|---|---|
| DEV | [`8c04f9b9`](https://github.com/mcleland147/sfia-workspace/commit/8c04f9b9cfab7d80ebb3f0902e96fa159750e6bb) ; arbre web `29386db30a50f94b6b655f1a815a0ba1cc955ed1` | `LAgowTj62v4Q-czFB5ZGl` / 3100 | 033 / 55699 |
| RECETTE | [`31c98231`](https://github.com/mcleland147/sfia-workspace/commit/31c982319230c38560a4b65e46d7a6f1978c0ec6) ; candidat antérieur à TRA-01 | `3gfTFBfm5MbMCKmnkIlks` / 3200 | 032 / 52675 |

Les deux builds restent inchangés après la correction configurationnelle ; `0.0.0-dev`, aucun STABLE. Identités et configuration effective rapportées par Cursor dans le [handoff du 15/12](https://github.com/mcleland147/sfia-workspace/blob/aa7e87c44f63c0e0e92367ba946c859057bcc99f/sfia-review-handoff/latest-chatgpt-review.md), non réobservées directement par ChatGPT. Source Git et handoffs relus ; Git local NON OBSERVÉ.

### Ensemble 1 — socle

P1–P3 inchangés ; migration 033 appliquée DEV/E2E, quatre colonnes nullables sur le ledger unique, 2398 observations historiques conservées, aucune nouvelle table/backfill, RECETTE 032 non migrée. E1–E6 consolidés ; C1–C3 et correctifs LIVE ultérieurs préservent les contributions natives certaines, l'atomicité et les limites d'incomplétude. Voir [contrat physique](contrat-physique-donnees-observabilite-et-finops.md) et les snapshots historiques ci-dessous. Pas de réception globale prononcée ; preuves intégrées à compléter.

### Ensemble 2 — réception finale de l'activité LIVE

**MORRIS FINAL ACCEPTANCE WITH RESERVES — DEV** (échanges du 14–15/12/2026, capture finale Morris : historique extérieur, finalité de consultation, modèle `gpt-6-luna` admis, effort moyen, modèle appliqué non attesté). La réception porte sur la capacité et son rendu ; elle ne prononce pas la réception globale TRA-01, la promotion RECETTE ou l'adoption.

- LIVE-A1 : `activityTitle` / `activityPurpose` descriptifs facultatifs dans les outils significatifs, avant conversion SDK, retirés des arguments métier ; Nora exprime la finalité, Studio restitue les faits, aucune nouvelle invocation ni streaming (`stream: false`). Sans finalité, fallback neutre, pas de plan inventé.
- LIVE-A2–A4 : bandeau compact avec anneau, titre et description complémentaires, détail à la demande ; chronologie des opérations distinctes avec sources, limites, états et ressources, sans triple répétition ; historique frère de la bulle, par réponse, même projection, sans doublon terminal ni animation historique. Ressources proposées/admises/demandées/appliquées distinguées ; modèle appliqué non attesté reste inconnu. Accès aux sources supplémentaires implémenté.
- Lecture partagée projet/sas, pagination bornée, continuité et reprise sans POST après lecture incertaine ; E5 régression de session corrigée, cause du cookie encore inconnue. Borne conversationnelle de clôture écrite seulement avec CAS terminal appliqué ; une erreur de lecture observationnelle ne retire pas le message durable.
- Deux tours LIVE antérieurs sur Adaptive S3 : `tcmd_eb5245f6-e6d7-4913-80a8-98352349ff27` et `tcmd_3798f73f-54f7-4efd-910c-1f908d04eccb` (finalités réelles, refus Git local à l'opération, aucune mission exercée). Contributions rapportées 81 590 tokens d'entrée et 2 398 de sortie. Ne pas assimiler cette preuve ciblée à une couverture exhaustive du candidat final. [Handoff F1–F6](https://github.com/mcleland147/sfia-workspace/blob/3369d5b66617e915f42a9022b9c2b5dba8620081/sfia-review-handoff/latest-chatgpt-review.md), [consolidation UX](https://github.com/mcleland147/sfia-workspace/blob/1f42a8826d7d4ed1d623253749c7bff436f1d0f8/sfia-review-handoff/latest-chatgpt-review.md), [clôture finale](https://github.com/mcleland147/sfia-workspace/blob/95e9abc4f2ef0680298b814fdd7997baa8a1e153/sfia-review-handoff/latest-chatgpt-review.md) (40 tests ciblés rapportés PASS, navigateur 390 px et reduced motion, sas/visionneuse non réexercés, pas de nouveau LIVE dans ce dernier cycle).
- Source de réception `10aba7bcc7dd1a26e491b15fb8e48003daacc3b6`, arbre web `691368e4728b14e5d319baf629447d33107bfd6b`, BUILD_ID `EVg2G8B15XPmywuvspghK`. La livraison dictée ultérieure conserve la capacité ; ne pas confondre ce build de réception et le build DEV courant.

### Incident transverse — dictée : rétablissement fonctionnel, 15/12/2026

DEV : flag `SFIA_COMPOSER_DICTATION=1` absent du processus initial, rétabli. Après réactivation, DEV et RECETTE expiraient avant l'écoute. La tentative DEV `03782954-5952-4765-8b29-3036a253ccf2` (14/12 23:33:29 UTC, 11 407 ms, PCM 0) a journalisé `SESSION_OPEN_TIMEOUT` et `TypeError: b.mask is not a function` dans le chunk WebSocket compilé : module natif optionnel `bufferutil` remplacé par un module vide, trame `session.update` de 452 octets détruite avant transmission. L'affectation de `WS_NO_BUFFER_UTIL` dans le module de dictée arrivait trop tard. Le défaut n'est pas un refus de modèle ni un timeout fournisseur établi.

Correctif transport DEV déjà publié : conservation des événements précoces, erreurs de fermeture/envoi, contact distinct de configuration, observation unique ; tests 48 session et 9 PostgreSQL rapportés ([handoff](https://github.com/mcleland147/sfia-workspace/blob/45e27f5ba3709600888675281e29a25aa2f5d7bc/sfia-review-handoff/latest-chatgpt-review.md)). Correctif causal d'exploitation : `WS_NO_BUFFER_UTIL=1` exporté avant Node.js dans la configuration durable propre à chaque lane, `SFIA_COMPOSER_DICTATION=1` conservé. Tests sur les deux bundles réellement compilés : 20 octets passent sans réglage ; 48/49/452/3200 octets échouent sans réglage et passent avec lui, payloads intacts. [Preuve DEV](https://github.com/mcleland147/sfia-workspace/blob/eaee14e2578c3e8eee12eb1223a370470716a138/sfia-review-handoff/latest-chatgpt-review.md) ; [preuve RECETTE et restauration nominale](https://github.com/mcleland147/sfia-workspace/blob/aa7e87c44f63c0e0e92367ba946c859057bcc99f/sfia-review-handoff/latest-chatgpt-review.md). Aucun changement de modèle, délai, dépendance, schéma ou promotion TRA-01 vers RECETTE. Les enveloppes temporaires sont retirées/absentes dans les deux lanes selon Cursor ; conserver les garde-fous nominaux. Rollback configurationnel : restaurer la configuration antérieure de la lane et redémarrer son même build ; ne pas croiser les bases/secrets.

- DEV : Morris observe le texte transcrit le 15/12 vers 01:08 (capture 00:28, pas la durée PCM). Session `aabe0e7c-414d-4c59-b272-8d3bf992aa70`, scope `dict:aabe0e7c-414d-4c59-b272-8d3bf992aa70`, 00:08:20 UTC selon le handoff, contact CONFIRMED, CONFIG_ACCEPTED, modèle demandé et appliqué `gpt-live-transcribe`, PCM accepté = volume dont l'envoi a retourné vrai : 1 437 696 octets, 29 952 ms audio dérivé, 31 933 ms session. Une observation `audio.composer_dictation` / SERVICE_SESSION, attribution EXACT au projet, coût estimé 0,008486 USD / PARTIAL (`COST_ESTIMATE_NOT_INVOICE`, `PROVIDER_USAGE_UNREPORTED`). Annulation terminale, observation failed sans error_category ; le texte avait été reçu, aucun message ni tour Nora créé. Ne pas requalifier le statut en succès nominal. Aucune facture certaine, aucune réception de tous les octets attestée.
- RECETTE : Morris confirme après livraison « c'est ok ca refonctionne ». Réception fonctionnelle de la transcription, pas de preuve DB/terminal nouvelle dans le handoff publié avant son essai. **INCIDENT RESOLVED FUNCTIONALLY — DEV AND RECETTE MORRIS UAT FAVORABLE** ; preuve technique RECETTE post-UAT à recueillir opportunément lors de la qualification intégrée, sans relancer un cycle de correction uniquement pour l'archivage. Schéma 032, ne pas y exiger les colonnes 033.

### Registre des réserves et exits

| Réserve / écart | Impact et condition de sortie |
|---|---|
| Socle C1 / couverture SDK | Correctifs agrégats incomplets et contributions natives implémentés, preuves ciblées PostgreSQL rapportées ; réconciliation parent/enfant, limites des scopes et performance end-to-end AC12 à vérifier lors de la qualification intégrée. Pas de total exhaustif sans preuve. |
| Durées LIVE/historique | Borne conversationnelle durable dans la clôture du tour ; anciennes réponses sans borne exacte affichées sans durée inventée. L'API détaillée peut encore utiliser la clôture cognitive : aligner ou distinguer les bornes, puis vérifier immédiat/relecture lors de la qualification intégrée. |
| Missions et sources | Identités et transitions instrumentées ; qualification naturelle de délégation réelle sur le candidat final non acquise ; exercer missions, lectures volumineuses, sources partielles/refusées et couverture lors de N08/qualification pertinente. |
| Parcours UI / résilience | Sas, visionneuse, reprise réseau et couverture comportementale complète non réexercés sur le candidat final ; compléter les oracles LIVE-Q01–16 applicables, sans rouvrir la DA reçue. |
| ENV-01 / Better Auth | Cause exacte de la perte de cookie non établie ; isolation des sessions DEV/RECETTE à qualifier/remédier avant STABLE. Le correctif E5 interdit un rejeu sur lecture incertaine ; ne vaut pas résolution de l'isolation. |
| Orientation avant tout outil | Limite du flux non streamé acceptée pour la réception ; streaming différé, aucun appel IA additionnel ni nouvelle narration imposée. |
| Restitution cognitive / Notion V3 | Tour `tcmd_34aa84c7-2248-42bb-b026-cbf7e120577a` : réponse « contrat non modifié » alors qu'un brouillon V3 existe ; cohérence réponse/effet à qualifier, pas de preuve d'approbation non autorisée. B1/B2 restent ouverts ; aucun changement de conducteur induit. |
| Dictée — mesure et finalisation | Transcription DEV observée, session annulée et non finalisée nominalement ; RECETTE confirmée par Morris, trace terminale non collectée. PCM accepté et envoi mis en file distincts d'un acquittement fournisseur ; aligner volume/durée/base `PCM_SENT` si divergence, vérifier arrêt nominal, unicité et couverture. Tarif 0,017 USD/min historique non revérifié ; aucune facture attestée. Ces limites sont des réserves de preuve/mesure, non une nouvelle panne de transcription. |

### Ensemble 3 — candidat local du 15/12/2026

Implémenté sur la base `5cdf5c0d`. Build DEV servi `3kF9MnD8vWo9Ljju7ALUx`, port 3100, schéma 033. Source `815d584a5a3f3a4286b148f15aeebf72857595a4`. Retour arrière : `LAgowTj62v4Q-czFB5ZGl`. Retour arrière DEV : `LAgowTj62v4Q-czFB5ZGl`, conservé hors du répertoire servi. RECETTE inchangée.

Le défaut v0.2 reste Luna medium. `continueWork = false` est déjà dans `7d4e83af`, introduit le 4 décembre par `2611d9372`, et non par le merge `8bd4c59f`. Une proposition n'ouvrait pas le segment suivant. Le conducteur n'ouvre désormais un segment supplémentaire que si la qualification continue et que Studio admet un couple différent. Une réponse complète ne relance pas. Une proposition d'effort seul est enregistrée. Un refus sans ressource déjà admise suspend, avec le message existant, sans émission. Le catalogue n'est pas élargi. Les usages historiques Terra et Sol ne sont pas une preuve d'escalade.

La carte de couverture affiche la complétude des estimations. Le filtre de modèle ignore `UNVERIFIED`. Les opérations connues ont un libellé. La largeur de page est 1 358 px. Le moteur de tarif n'est pas reconstruit. Les totaux historiques du diagnostic restent des références, pas des valeurs attendues.

La qualification de rattachement n'est plus consommée comme réponse. Le détail FinOps reprend les filtres de la synthèse. Deux tours LIVE du 15/12 étaient des rattachements à contenu vide. B2 reste OPEN tant qu'une réponse métier naturelle n'est pas lue. Prochaine capacité : recette Morris sur DEV, puis réception de l'ensemble 3.

Les sections suivantes sont les snapshots historiques de construction, pas l'identité runtime actuelle.

| Champ | Valeur |
| --- | --- |
| Ensemble | 1 — Socle de traçabilité, observabilité et logs |
| Date | 14/12/2026 |
| Branche | `feat/next-observability-finops` |
| Baseline | `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d` |
| Décisions | P1, P2, P3 validées. Aucune nouvelle table. |
| Version | `0.0.0-dev`. NO RELEASE. STABLE NOT AVAILABLE. |
| Schéma | `033_provider_usage_accounting_scope` |
| Source construite | `eb6b5c916bdefb3b32ddead6566fd05c85e73d3e` |
| Arbre web | `d5185ecca386564925c44621b2e8b31581dcd162` |
| BUILD_ID consolidé | `o07HSRYd0P7Sa0hxMq3FB` |
| Source intégrité | `5fa6c1630fddbf1404d42a002cb04209a70c0c6d` |
| Arbre web intégrité | `4378f64b99db0d3e6a2ed04989082224e1cab6db` |
| BUILD_ID intégrité | `l4s5Yf2ZMEcOvLze2Oaqr` |
| Source consolidée | `32e9c79acb8e46af00a231175170e7f2b8bf2bb8` |
| Arbre web consolidé | `5fab1ebff0a26ced34d85ce6741acc30ab7236c3` |
| DEV | `http://127.0.0.1:3100` pid 27908 |
| Activité LIVE | Livrée. Source `10aba7bcc7dd1a26e491b15fb8e48003daacc3b6`, arbre `691368e4728b14e5d319baf629447d33107bfd6b`, BUILD `EVg2G8B15XPmywuvspghK`. |
| Consommation et coûts | refonte NOT STARTED |
| B1 / B2 | ouverts. L'instrumentation ne prouve pas le comportement cognitif. |
| N08 | NOT RUN |

## Ce qui est construit

Le ledger `provider_usage_observations` reçoit quatre colonnes nullables : `accounting_scope_id`, `accounting_role`, `observed_at`, `observation_context`. Les lignes historiques restent nulles. Aucun backfill.

Les nouvelles écritures portent un rôle `CONTRIBUTION` ou `DETAIL`. Les détails, les compagnons HTTP et les durées seules ne sont pas additionnés. Une clé `finops-obs-v3` ignore l'attribution tardive au travail. La clé v2 reste le filet de rejeu des émissions déjà écrites.

Le spécialiste écrit son usage dans le même writer, avec le scope `msn:<missionId>`, avant de réduire le résultat à un texte. Si le store du parent contient une autre branche, l'agrégat SDK parent devient un détail non additif. Les mesures natives de sa propre branche restent contributives.

La dictée enregistre une session : octets PCM, durée audio dérivée, durée de connexion, statut. Le tarif 0,017 USD/min reste une estimation partielle. Une session substituée est un détail, pas une consommation LIVE.

Les embeddings et la vision ne recopient plus le modèle demandé dans le modèle appliqué. La recherche WEB porte le nombre de recherches lorsqu'il est attesté.

Une proposition d'allocation et l'admission qui la consomme deviennent des événements d'activité. Une capitalisation D4 aussi, avec des comptes, pas le texte. Les logs `SFIA_OBS` acceptent les identités de corrélation et une lecture bornée.

## Migration

Qualifiée sur un Postgres jetable (`tra01-mig-pg`), puis appliquée à `sfia_next_dev` et à `sfia_next_e2e`. Sauvegarde DEV : `/tmp/tra01-dev-before-033-20261214-140227.dump`, SHA-256 `1839c52be2747640874994040a9cf9b22e6e01e7a34db7ac074cdd69a9493813`, 4 002 543 octets. 2398 observations avant et après. Aucune ligne historique n'a reçu de rôle. RECETTE non migrée.

Le retour de code ancien est sûr pour les nouveaux détails parce qu'ils portent aussi `HTTP_ATTEMPT_CORRELATION_ONLY`. Ne pas supprimer les colonnes pour simuler un rollback.

## Performance

`appendActivityEvent` lit la dernière séquence avec `ORDER BY sequence DESC LIMIT 1`. Sur DEV, le plan est un index-only scan backward, coût annoncé 0,28..6,30 pour une ligne. Aucun temps de bout en bout n'a été mesuré avant la modification. Aucune nouvelle génération IA n'est ajoutée pour observer.

## Consolidation du 14/12/2026

Revue ChatGPT du premier candidat : consolidation ciblée, pas une nouvelle conception. P1, P2 et P3 inchangés. Aucune nouvelle migration.

| Écart | Disposition |
| --- | --- |
| E1 scopes | Une recherche WEB porte `web:<generation>`. La branche ALS n'est plus le scope. Les tentatives ne prennent un scope que si l'opération l'a lié. |
| E2 atomicité | Un verrou transactionnel par scope. Un second agrégat ou un agrégat qui couvre déjà des requêtes devient un détail. |
| E3 résilience | Si le RunResult n'a pas de tokens, les mesures natives du scope sont conservées. Une perte d'écriture émet `finops.observation_lost`. |
| E4 qualité | Les totaux ignorent les détails. Une limite `OVERLAP_UNRESOLVED` laisse le total partiel. |
| E5 lecture | L'activité expose acteur, opération, mission, invocation, et une page bornée quand un plafond est demandé. Le détail FinOps groupe les scopes. |
| E6 allocation / D4 | Un refus d'allocation est un événement. La capitalisation distingue un effet confirmé d'une absence d'effet durable. |

Sur le tour le plus chargé de DEV, 291 événements : lire toutes les séquences triées a pris 4,718 ms ; lire la dernière avec `LIMIT 1` a pris 3,036 ms. Ce n'est pas une latence de bout en bout.

La sauvegarde `/tmp/tra01-dev-before-033-20261214-140227.dump` a été restaurée sur `tra01_restore_check`, puis cette base a été supprimée. 2398 observations, colonne 033 absente. DEV n'a pas été écrasé.

## Intégrité comptable du 14/12/2026

| Écart | Correction |
| --- | --- |
| C1 | Un agrégat fiable de 500 reste la contribution si un détail de 150 n'est pas attesté exhaustif. Le remplacement n'a lieu qu'avec `EXHAUSTIVE_REQUEST_COVERAGE`, et seulement après insertion réussie. |
| C2 | Nora lie `gen:<generationId>` avant ses émissions. Le WEB restaure le scope précédent. Une tentative sans scope n'entre pas dans un périmètre nommé. |
| C3 | Le coût estimé et les listes de travaux lisent les limites des détails. Une représentation remplacée ne dégrade pas la couverture. `OVERLAP_UNRESOLVED` la laisse partielle. |

## Réserves

Le modèle appliqué reste non vérifié lorsque le fournisseur ne l'atteste pas. Le chevauchement parent/enfant non résolu exclut l'agrégat ambigu des totaux : le total peut être partiel plutôt que doublé. B1 et B2 ne sont pas qualifiés LIVE. Le test unitaire qui attend zéro tentative HTTP tant que l'émission est seulement réservée échouait déjà sur le code d'origine de la branche. Le tarif dictée 0,017 USD/min n'est pas revérifié.
