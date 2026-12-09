# SFIA Studio Next — Dossier de préparation à la qualification intégrée

## État de sortie — 09/12/2026 — N05 intégré sur main, CI post-merge verte ; préparation N06 sans GO

N05 ACCEPTED WITH RESERVES — SORTIE DE PHASE VALIDÉE PAR MORRIS ; E4 ACCEPTED WITH RESERVES BY MORRIS — macro-lot réceptionné ; RECETTE CANDIDATE ACCEPTED WITH RESERVES (c664fdd9, build bSNjwhFFCJnGOdOop14uv) ; GITHUB APP RECETTE ALIGNMENT CONFIRMED (Morris + ChatGPT) ; N05 INTEGRATION COMPLETE — MERGED ON MAIN — POST-MERGE CI PASSED ; N06 NOT AUTHORIZED / NOT RUN ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

[Arbitrage Morris du 09/12](../../governance/decisions/2026-12-09-reception-delegation-parallele-sortie-n05.md). Candidat 8d0b6357, gel e6c42ab7, main historique 48314eb3, base documentaire 82ea4841 ; [PR #701](https://github.com/mcleland147/sfia-workspace/pull/701) mergée sur `main@8bd4c59f` ; [CI post-merge](https://github.com/mcleland147/sfia-workspace/actions/runs/48311453057) SUCCESS. [Handoff E4-B 0b222acc](https://github.com/mcleland147/sfia-workspace/blob/0b222accc9d4b6001143b16fdba83f8a91abcc0e/sfia-review-handoff/latest-chatgpt-review.md), blob 72ed1f1f6e3d18837739d3cfdc116413cb66fd18. E4-A chevauchement déterministe démontré au périmètre exercé ; S1 favorable, spécialiste observé (utilité/chevauchement non attestés) sur pilote test ; S2 séquentiel, 26 fichiers Git + 1 document, 149 s DB, résultat favorable ; S4 V1 préservée/V2 DRAFT et NON corroboré DB, zéro dispatch, comparaison favorable avec mécanisme partiellement attesté. LIVE parallèle NOT OBSERVED/NOT ATTESTABLE ; AC10 NOT RUN non bloquant sur décision Morris, fluidité qualitative favorable sans gain causal ; AC12 pagination longue LIVE non exercée.

Réserves maintenues : proportionnalité S1, preuve parallèle LIVE et consolidation enfant, variantes adverses/reprise/budget mixte/droits, attachment/replay.id historiques, isolation cookies/divergence RECETTE, modèle appliqué UNVERIFIED, lecture longue LIVE, activité contractuelle, activité LIVE et FinOps transverses, pérennisation du démarrage DEV authentifié local. R01–R35 de N05 et réserves N01–N04 restent traçables ; sortie de phase n'est pas résolution exhaustive. Exit selon impact concret N06 ou usage naturel pertinent, sans hardening préventif.

**Suite et gates distincts :** E4 et RECETTE `c664fdd9` réceptionnés avec réserves, GitHub App RECETTE alignée, push/PR/CI/merge #701 consommés sous GO Morris. N06/E2E05 reste NOT AUTHORIZED / NOT RUN. Reprendre Procura en RECETTE après contrôles de disponibilité et vérification du contrat/version/empreinte, mandat R32, confinement R35, droits/règles D4 applicables (R24 selon arbitrage de supersession), dépôt fictif dédié autorisé, base/ref/branche/workspace, identité Cursor et GO REAL spécifique. R07/R10 et exactitude de transmission à observer lors de N06/N07 si nécessaire. Aucun GO de réalisation ni de publication métier n'est induit par le merge engineering.

**Chantier transverse différé — traçabilité, observabilité et FinOps.** Morris souhaite l'engager à l'issue de la qualification intégrée (après N06–N08 et réception de la campagne selon arbitrage de trajectoire). Résultat visé : améliorer l'activité LIVE et l'espace Consommation et coûts ; couverture/corrélation des requêtes fournisseur et outils, tours, parent/enfant et missions parallèles ; chronologies/chevauchements, attribution des usages, tokens/cache/raisonnement lorsqu'attestés, modèle demandé/appliqué, coûts estimés et limites, réconciliation sans double comptage et usages incertains. Capitaliser sur CT-10/11, MP-16 et MODEL_APPLIED_UNVERIFIED sans second ledger ni promesse d'exhaustivité fournisseur. Cadrage en macro-lot cohérent après qualification, aucun GO de construction ; pas de préalable supplémentaire à N06. Les preuves utiles à N06/N07 restent collectées dans le parcours nominal.

RECETTE réceptionnée : `c664fdd9eb7a8e8fc25da61b16bee6eb739e551a`, BUILD_ID `bSNjwhFFCJnGOdOop14uv`, port 3200, schéma 032, GitHub App alignée. Arbre `web/` `de725dd3f18502516b8e679cdf040cf336e13b1b` identique au candidat technique, à la PR et au merge. Le SHA servi ne devient pas celui de main. DEV rapporté à `8d0b6357` sur 3100. Aucun nouveau build ni redémarrage effectué par ChatGPT ; état local post-merge NON OBSERVÉ. Réserve cookies maintenue ; profils navigateur distincts. Aucune nouvelle preuve runtime depuis le merge.

Conserver Procura, historique et contrat existant en RECETTE. Ne pas substituer le projet personnel Notion utilisé pour E4-B au scénario N06. Ne pas cliquer Oui avant GO spécifique. Livraison RECETTE déjà réceptionnée ; manifeste dans le [handoff 4c142ecc](https://github.com/mcleland147/sfia-workspace/blob/4c142ecc30eaed0cc9ec47e882740de4f4b5d9ad/sfia-review-handoff/latest-chatgpt-review.md). Aucun changement de runtime ici.

## Checkpoint historique — 06/12/2026 — N05 reçu avec réserves, remédiation avant N06

**N05 ACCEPTED BY MORRIS WITH RESERVES — périmètre fonctionnel exercé ; traitement des réserves OPEN avant N06.** Morris confirme le passage de N05 et demande de consolider les travaux sur Git, puis de traiter les anomalies/réserves dans un nouveau chat avant de commencer N06. Ce n'est ni une clôture sans réserve, ni un GO technique de correction, ni un GO N06. N06–N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

RECETTE : candidat `d73083369d622f2b01e1cd879d8fe8a784e7c33f`, build `9wEaE4oJwCrvn1ofMhYSS`, port 3200, PID 49313, schéma 032, Nora LIVE/Git REAL/Cursor LIVE selon le [handoff final](https://github.com/mcleland147/sfia-workspace/blob/12f60dfecd524195a1c3fdb95e4a897d44d9f0ea/sfia-review-handoff/latest-chatgpt-review.md). DEV : `f1bdbc68`, build `GjCl8X5La9zB_2Rgl2eFk`, port 3100, PID 18472, préservé selon Cursor. Arbres web `286e736147b037dec1036fac0aebd356e625e488` et web/src `cbcf286a0ecf5c80526efc307adc7d47f0a9c5b6`. Main `48314eb3f66ce4df7d1b7736196da12d78991cce`. Les constats runtime/DB sont rapportés, pas directement observés par ChatGPT ; les SHA, parent, diff et handoff ont été vérifiés sur Git. La consolidation ne change aucun runtime.

La reprise de campagne porte sur le traitement des réserves N05, pas sur un nouveau scénario N06. Préserver Procura V1 et la tentative refusée, vérifier la préparation ouverte et les comptages actuels en lecture seule ; aucune confirmation Oui. Suite décidée : un traitement cohérent des réserves N05 avant N06, à qualifier dans un nouveau chat, avec analyse des causes, solutions, preuve de sortie et revue Morris. Ne pas recréer READY/C5, ni substituer des micro-cycles aux capacités. Les réserves nécessitant une observation REAL en N06/N07 (notamment R07/R10 et exactitude de transmission) doivent être traitées autant que possible par conception, inspection et preuve substituée, puis leur limite résiduelle explicitement arbitrée par Morris ; ne pas provoquer un dispatch pour prétendre les solder. Pas de nouvelle exécution maintenant. Les réserves antérieures N01–N04 restent dans leur registre et ne sont pas déclarées closes.

[Rapport N05 — consolidation et registre de réserves](../../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md). Les sections et checkpoints antérieurs ci-dessous sont historiques à leurs refs ; en cas de divergence d'état, ce checkpoint prime. Aucun nouveau choix de conception ou de réalisation implicite.


## Checkpoint historique — 06/12/2026 — usage réel RECETTE et retrait des gates de campagne (avant d7308336)

[Décision Morris du 06/12/2026 — usage réel RECETTE](../../governance/decisions/2026-12-06-recette-usage-reel-et-frontiere-autorite.md).

Candidat f1bdbc68 livré en RECETTE port 3200, build LEYT1l8lHbAayxYWR85J5 selon [handoff de livraison](https://github.com/mcleland147/sfia-workspace/blob/e5a6b1e20687d48cb26ae5a5271d9b60483ed29f/sfia-review-handoff/latest-chatgpt-review.md). Procura V1 DRAFT et travail révision 10 conservés selon Cursor. Production naturelle simple, reprise EquipLoans et V1→V2 observées favorablement en DEV ; preuve exhaustive du contenu non acquise. Racine RECETTE créée par Morris ; le clic Exécuter atteint ensuite le refus C5 (LANE_NOT_DEV, QUALIFICATION_GATE_CLOSED, QUALIFICATION_PROJECT_MISMATCH, QUALIFICATION_CONTRACT_MISMATCH, CURSOR_IDENTITY_UNQUALIFIED, WORKSPACE_NOT_QUALIFIED), aucun appel fournisseur selon l'interface. N05 BLOCKED AT HISTORICAL REAL QUALIFICATION GATE ; N06–N08 NOT RUN. D4 et limites de confinement restent ouvertes. Le GO du 06/12 couvre un macro-lot transverse et sa livraison RECETTE seulement ; DEV et données existantes préservés. Pas de nouveau gate de campagne au runtime. Aucun dispatch par Cursor intégrateur, aucune réception, PR, merge, STABLE ou adoption induits. Les checkpoints précédents sont historiques.

RECETTE est un environnement d'usage et de qualification du produit complet, avec Nora LIVE, Git REAL et Cursor LIVE disponibles durablement pour les capacités effectivement livrées. Aucun armement par scénario, dépôt de campagne, projet, contrat, tentative, identité Cursor préqualifiée ou lane DEV ne conditionne l'usage nominal. Les enveloppes de qualification spéciales restent des outils de test explicites hors parcours ordinaire. Le Pilote décide des effets via les autorisations produit applicables ; les droits effectifs, périmètres, restrictions, intégrité, isolation, STOP et idempotence restent opposables. Ce principe ne donne ni autorité automatique à Nora ni mandat de mutation externe à l'intégrateur.

Les anciens GO de qualification C5/N06 documentent une campagne et le périmètre du travail de construction, pas une autorisation technique permanente à configurer dans Studio. Le Pilote conserve la décision d'effectuer une réalisation ; aucune nouvelle exécution n'est effectuée par cette consolidation.


## Checkpoint courant — 06/12/2026 : N04 terminé, intégration avant reprise N05

Morris confirme la fin de N04 et que la production documentaire a déjà été exercée. Pas de nouvelle campagne N04 ni de rejeu de la rétention Procura. N04 accepté avec réserves sur le périmètre exercé ; voir [dossier de qualification](dossier-qualification-integree.md) et [registre ML5](../couverture/ml5-registre-couverture-et-revue-de-developpement.md) pour les preuves et limites par SHA. [Diagnostic N04](https://github.com/mcleland147/sfia-workspace/blob/6490ad6555c83b31d7ef57b34aa9185a7401b04c/sfia-review-handoff/latest-chatgpt-review.md) · [correctif](https://github.com/mcleland147/sfia-workspace/blob/d8a0efa30cd2337fb12fde300443d2ef85e71371/sfia-review-handoff/latest-chatgpt-review.md) · [complément et tests](https://github.com/mcleland147/sfia-workspace/blob/81d3a776e3c8b139a5fe44cbed617a58de575148/sfia-review-handoff/latest-chatgpt-review.md) · [livraison RECETTE](https://github.com/mcleland147/sfia-workspace/blob/d7bb3c036e2bfc649da36f1ad42bad969115a7ea/sfia-review-handoff/latest-chatgpt-review.md) · [candidat runtime](https://github.com/mcleland147/sfia-workspace/commit/c37b30260abb96e2eeb40aef0be2d91d637379bb).

RECETTE figée sur `c37b3026`, build `SOI04SIZu7eLTtxuYaeT2`, port 3200, schéma 032, dataset conservé. DEV même SHA technique, build distinct. GO consolidation documentaire directe puis Cursor PR readiness, commit/push si nécessaire, PR et CI. Le commit documentaire ne change pas le runtime. Merge sous GO Morris distinct, contrôle post-merge puis reprise N05. J03/J05/A02 et DEV-04 restent des réserves de preuve à exercer en contexte légitime ; aucune réécriture historique. N05 : préparation technique gouvernée sans dispatch, N06 GO REAL distinct, N07–N08 selon oracles existants. Pas de reset ni d'effet externe anticipé.

N01 ACCEPTED WITH MINOR RESERVES ; N02/N03 ACCEPTED WITH RESERVES ; N04 ACCEPTED BY MORRIS WITH RESERVES (périmètre exercé, pas de reconduction exhaustive au SHA final) ; N05–N08 NOT RUN ; V01–V12 DEFERRED. R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

Les checkpoints ci-dessous sont historiques.

## Checkpoint courant — 06/12/2026 : DEV reçu, GO livraison RECETTE et reprise N04 Procura

Morris valide la convergence cognitive et éditoriale exercée en DEV et transfère DEV-04 en RECETTE pour une véritable déconnexion/reconnexion (NOT RUN). Les réceptions N01/N02/N03 restent acquises avec leurs réserves ; N04 reprend dans le même Procura après livraison et contrôle du candidat figé. N04-01 incident documentaire historique à reprendre, N04-02 exercé non qualifié, N04-03/04 NOT RUN. Pas de nouveau projet Procura ni de reset. Le plan de retest proportionné et les preuves sont consolidés dans le [dossier de qualification intégrée](dossier-qualification-integree.md). Ne pas recommencer toute la campagne ; aucune réalisation externe avant autorisation applicable N06. Clôture technique read-only, réception Morris de N04, puis intégration Git sous gates PR/CI/merge distincts. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / NOT ADOPTED.

## Checkpoint courant — 05/12/2026 : N02 reçu, GO N03 Procura

PR #697 mergée le 05/12/2026 à 05:47:59 UTC ; `main@8f8001420818415b9e986c55cf96bb98704b57d4`, parents `44130ac2` et `1434b5f5`, arbre dépôt `8afb0ccba433f6380a8aeaf70fc0a77e68d13790`. CI Next post-merge SUCCESS (5 jobs), CI historique SUCCESS sur PR et non déclenchée sur le merge hors périmètre. Git, filiation, arbres et CI vérifiés par ChatGPT. POST-MERGE COMPLETE WITH RESERVES.

Le 05/12/2026, Morris reçoit N02 avec réserves (« ok validé, on peut passer a N03 ») et autorise la poursuite N03 ainsi que la consolidation documentaire Git. N01 ACCEPTED WITH MINOR RESERVES, N02 ACCEPTED WITH RESERVES BY MORRIS, N03 GO — à exercer, N04–N08 NOT RUN, V01–V12 DEFERRED. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.

N03 dans le même Procura et le même fil RECETTE : introduire la source B contradictoire seulement au début de N03, examiner le challenge et les options, obtenir une décision humaine explicite sur les règles métier, demander ensuite la révision du dossier initial et vérifier v1/v2, provenance, HumanDecision, acquis et points ouverts sans écrasement. Les décisions restent à prendre, aucune source B ni résultat attendu injecté dans Nora avant l’échange ; aucun contrat technique ou dispatch. Ne pas rejouer N01/N02 ou WEB. N04 après réception N03, N06 sous GO REAL distinct.

Les conditions et preuves de réception N02, réserves et identités de runtime sont consolidées dans le [dossier opérationnel](dossier-qualification-integree.md#réception-n02-procura--05122026--état-courant). Les anciens rapports Intervenio restent historiques. [Handoff intégration](https://github.com/mcleland147/sfia-workspace/blob/ae9126630057e4605c9d7ca2a8a5eb5d5c4b0663/sfia-review-handoff/latest-chatgpt-review.md) · [Handoff post-merge](https://github.com/mcleland147/sfia-workspace/blob/342e20a22ea95492da2a2c3a20360f732e057bd5/sfia-review-handoff/latest-chatgpt-review.md) · [PR #697](https://github.com/mcleland147/sfia-workspace/pull/697) · [CI post-merge 47485657183](https://github.com/mcleland147/sfia-workspace/actions/runs/47485657183).


## Checkpoint historique — 05/12/2026 : préparation de la reprise à partir de N01

Clôture administrative des anciennes séquences N01/N02 : conserver réceptions, projets (dont Intervenio), données, anomalies, rapports et preuves à leur SHA ; ne pas réutiliser leurs verdicts comme preuve de la cible cognitive refondue. Nouvelle campagne sur **un nouveau projet**, depuis N01, après intégration du correctif et contrôle post-merge. N0 est ici le contrôle d'entrée de la campagne, pas un neuvième parcours ni un nouveau gate normatif : identifier main/CI, SHA/arbre/build de RECETTE effectivement servi, lane/base/sessions/droits, préconditions et scénario fictif neuf, preuves à capturer et autorisations nécessaires. Aucun projet créé, aucune preuve LIVE nouvelle ni données réinitialisées par cette décision documentaire. Les parcours N01–N08 existants et leurs oracles restent le référentiel ; adapter le support métier sans préinjecter les conclusions, A au moment utile, B à N03 seulement, aucune réalisation externe avant le GO spécifique de N06. N01 et N02 sont NOT RUN pour la nouvelle campagne ; N03 est ON HOLD jusqu'à leur réception. N04–N08 NOT RUN, variantes différées. La préparation du scénario et son lancement restent à faire après l'intégration.

Candidat code `a981d4bf6e309ba46ddde9bfd8d9847baa31c736` (base `main@28b4c93c`), DEV `NNu9ZYGtysgWqqdjQd2XP` et RECETTE `IDaNdVguUqQuRuQIiLmOF`, schéma 031. DEV reçu avec réserves après l'essai « Prototype situations fictives ». RECETTE mise à disposition le 04/12/2026 à 23:55 selon Cursor ; Morris prononce la réception du correctif avec les réserves existantes **sans nouvel essai authentifié ou LIVE en RECETTE**, sur la réception DEV et les preuves de livraison. [Handoff livraison](https://github.com/mcleland147/sfia-workspace/blob/6ce864762bbdcc195f8d4723f582d1b1b2657bf6/sfia-review-handoff/latest-chatgpt-review.md). Aucun nouveau test fournisseur lors du déploiement ; AUTHENTICATED SMOKE NOT RUN.

[Dossier opérationnel](dossier-qualification-integree.md#reprise-de-la-campagne--nouveau-contexte-de-qualification) · [Arbitrage Morris §6](../../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md#6-arbitrage-morris--réception-du-correctif-et-reprise-de-la-campagne). R5 IN PROGRESS / ML5 OPEN / ancienne séquence N01–N02 CLOSED BY MORRIS (preuves historiques conservées) / nouvelle campagne N01–N08 NOT RUN, N01 après contrôle d'entrée / N03 ON HOLD / V01–V12 DEFERRED / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.

Les préparations et autorisations de l'ancienne campagne ci-dessous restent historiques. Le scénario nouveau et les conditions réelles d'entrée seront définis avant son exécution.

## Checkpoint historique — 03/12/2026 : qualification comportementale suspendue après essai WEB

Essai utilisateur DEV du 03/12 sur candidat `7391b90a`, construction `822bead2`, build `WbRA397NzCIeK0Hi_0fLt` après remise en service REAL (`64aebaae`). Recherche WEB approfondie Equipéo (Q06, rapprochée de N02-07 sans équivalence stricte) : ~12 min perçues, aucune restitution, interruption/reprise et tentative non résolue côté interface ; état terminal serveur non établi. FinOps : 25 requêtes fournisseur observées, 6 groupes de segments, 1 066 810 tokens (somme des lignes), 589 s de durée de générations affichée, 0,61 USD estimation partielle, frais WEB inconnus. **LIVE WEB USER OUTCOME FAILED — EFFICIENCY NOT VALIDATED.**

Morris conserve A/B reçus avec réserves de construction et les acquis C ; finalisation FinOps différée (CT-10/11 partiels, contrat v1.0 inchangé). Gel des corrections et des nouveaux essais LIVE ; diagnostic causal read-only demandé, puis revue et arbitrage. N01/N02 réceptions historiques inchangées, N02-A-01/02/03 et MP-14/15/16 ouverts, Git LIVE non rejoué, N03 ON HOLD, N04–N08 NOT RUN, R5 IN PROGRESS, ML5 OPEN, R6 NOT STARTED, V01–V12 DEFERRED, NO RELEASE, NOT ADOPTED. Aucune PR/merge/promotion, aucune reprise de la tentative ni nettoyage historique.

[rapport LIVE WEB Equipéo](rapport-essai-live-web-equipeo-20261203.md). Prochaine étape de préparation : diagnostic ciblé des traces existantes, comparer causes et non seulement symptômes avec N02/T08 ; aucun nouveau scénario LIVE ou effet externe. Les dispositions antérieures ci-dessous sont historiques.

## Checkpoint historique — 03/12/2026 : lot B en revue, qualification commune après C

Lot A reçu avec réserves. Lot B livré pour revue. La qualification intégrée DEV, N03 et les objectifs indicatifs 120 s / 360 s restent après le lot C. Les préparations ci-dessous ne sont pas rejouées par ce delivery.

## Checkpoint précédent — contrat d'efficience validé

Diagnostic accepté avec réserves, [handoff FULL](https://github.com/mcleland147/sfia-workspace/blob/dfd8ce89b93a4cdc418195f17bd8174ed806df99/sfia-review-handoff/latest-chatgpt-review.md). Durées rapportées : N02-06 92 s, N02-07 438 s, MaintiPlan T08 13 min 34 s ; dossier interne v1 68 s. Continuation synthétique démontrée, recherches Terra répétées, charge cumulée distincte d'une fenêtre, usages Terra orphelins et frais hébergés non valorisés. Les 34 requêtes/922798 tokens/0,23 USD couvrent le travail repris, pas la seule relance ; nombre exact de recherches et latence Nora incomplets. Neuf usages non rattachés sur les deux tours, 0,186 USD estimé ; coût complet et rapprochement Analytics 0,84 USD journée restent incomplets. Aucune erreur de facturation fournisseur établie.

Le [contrat d'efficience v1.0](../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md) et la [décision Morris](../../governance/decisions/2026-12-03-efficience-investigations-cognitives.md) fixent les exigences et le corpus Q01–Q14. Trois lots/cycles distincts séquentiels : A — conduite, progression et terminaison ; B — consultations, réutilisation et provenance ; C — observabilité et FinOps. Revue et gate Morris entre lots ; candidat DEV publié par lot sous GO Git borné + FULL handoff ; qualification commune DEV après C. Objectifs indicatifs validés : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable, jamais des limites d'exécution. Aucun mandat de delivery encore autorisé. Chaque lot livre code, tests, documentation as-built, SHA/arbre/build DEV et preuves avant la revue. Les cibles sont évaluées à qualité comparable, non des SLA. Qualification LIVE bornée et cutover RECETTE seulement sous GO distinct. N03 reste en attente ; N01 et ses sept réserves, MP-14/15/16 et autres réserves historiques maintenues. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NOT ADOPTED.

| Champ | Valeur |
|---|---|
| Date | 3 décembre 2026 |
| Version documentaire | v0.8 — contrat d'efficience validé, trois lots séquentiels à préparer |
| Statut | DOCUMENTED / TECHNICAL PREQUALIFICATION COMPLETE WITH RESERVES / FUNCTIONAL CAMPAIGN IN PROGRESS / N01 ACCEPTED WITH RESERVES / POST-MERGE COMPLETE WITH RESERVES / N02 ACCEPTED WITH RESERVES / DIAGNOSTIC ACCEPTED WITH RESERVES / CORRECTIVE LOTS PLANNED / N03 ON HOLD |
| Périmètre | ML1–ML5, ML4B/C/D, sortie R5 et préparation R6 ; Studio Next exclusivement |
| Autorités | Morris décide ; ChatGPT analyse et prépare ; Cursor exécute les contrats autorisés |
| Mandat | GO Morris 02/12 historique : recette nominale. GO 03/12 : réception N01 et macro-lot, DEV/RECETTE avec réserves, PR #694/CI et merge consommés ; capitalisation D1 des documents de campagne et rapport N01 sur branche dédiée. GO D1 complémentaire du 03/12 : capitalisation N02 avant diagnostic distinct. Aucun nouveau delivery, mandat technique, GO REAL externe, clôture R5 ou promotion. |
| Branche documentaire / base | docs/next-integrated-qualification, créée depuis a7942d3f ; produit intégré d0544f44, réconciliation des sources documentaires factuelles, pas de merge documentaire dans ce mandat. |
| Main observé | d0544f44d8d9676dbe04682948f6daf90ec3a6a7 (PR #694 mergée) |
| Produit ML5 observé | candidat 50c4bce322f8bdd7879dd504a0dc7873ce88ec4b, arbre web bc75374facbe1538386b27f1564b414238e2d02b identique à main d0544f44 |
| Handoff courant observé | 71fb75c259f8159b06a7d591602b00a09599ec5b / blob 6bbd11fbcc33c062cb7f3304085fecfde6cdb6e5 |
| Environnement local | NON OBSERVÉ ; aucun test, navigateur ou runtime exécuté dans ce mandat documentaire |
| Versioning | 0.0.0-dev / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED |

## Checkpoint historique v0.7 — 03/12/2026 : réception N02 et réserve d'efficience

Le [cahier opérationnel v0.6](dossier-qualification-integree.md) et le [rapport N02 v1.0](rapport-qualification-n02-20261203.md) capitalisent les sept observations. N02 ACCEPTED WITH RESERVES BY MORRIS : ouverture du cadrage, investigation métier, Journal, challenge, point ouvert et dossier v1 favorables ; WEB abouti partiellement après relance. La latence de ~10 min pour la relance ciblée (34 requêtes, 5 segments, 922798 tokens, 0,23 USD estimé) est insatisfaisante. OpenAI Analytics 0,84 USD journée du 03/12 UTC pour RECETTE, non attribuable au seul travail. Couverture coûts WEB et modèle, terminaison, répétitions et chemin critique à diagnostiquer. Rapprocher du [PV MaintiPlan T08](../recettes/recette-utilisateur-ml5-maintiplan-20261127.md) : ~15 min, 40 requêtes, 6 segments, 909844 tokens, 1,05 USD estimé ; aucune cause commune démontrée.

**Suite :** préparation avec Morris du mandat Cursor read-only distinct, diagnostic avant N03, puis arbitrage de correction et preuves. Pas de nouveau LIVE, code, migration ou changement de politique autorisé par cette capitalisation. Les contrats allocation/WEB/FinOps et sémantique restent applicables. Pas de reprise rétroactive des données Intervenio, sept réserves N01 ouvertes, N03–N08 NOT RUN. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.

## Checkpoint historique v0.6 — 03/12/2026, après intégration du macro-lot N01

Le [dossier de qualification v0.5](dossier-qualification-integree.md) reste le cahier opérationnel N01–N08 et le journal de campagne. Le [rapport de travaux N01 v1.0](rapport-travaux-n01-20261203.md) est la capitalisation autonome des observations, correctifs, arbitrages, validations et réserves. Ce dossier de préparation conserve la synthèse de construction et les références historiques ; il ne crée ni campagne concurrente ni nouvelle doctrine.

| Contrôle | État au 03/12 |
|---|---|
| Réception N01 | Intervenio ACCEPTED WITH RESERVES. Diagnostic, trois deliveries, Equipéo exploratoire en DEV, finalisation et réception DEV/RECETTE avec réserves. Sept réserves N01 maintenues ; pas de nouveau retest complet. |
| Intégration | [PR #694](https://github.com/mcleland147/sfia-workspace/pull/694) MERGED à 10:43:36 ; main d0544f44, candidat reçu 50c4bce3 ; arbre complet et web identiques ; [CI Next post-merge](https://github.com/mcleland147/sfia-workspace/actions/runs/47078884937) SUCCESS, historique NOT TRIGGERED. |
| Environnements | DEV :3100 source 50c4bce3 build QdA8TtkSPo4b5L2_cuWe3 PID 85423, RECETTE :3200 même source build AuNZFsWq4nk3_01OOf6mV PID 96312 ; PG distincts :5433/:5434, schéma 031, aucune migration, aucun redémarrage post-merge ; identités/DB rapportées, non observées directement par ChatGPT. |
| Intervenio | Projet proj_5144a000-c54d-4d8d-bca0-0ee80178c1b0, préparation prep_a6c8a7b2-fa91-4a62-9ebc-faffbe10f41b ATTACHED, fil conv_c1b3fe4e-1553-4fd7-afdd-c343a6541155, 9 messages, 2 sujets actifs, 3 acquis ; conservé, pas de reconsolidation. |
| Preuve de sortie | [Handoff Cycle 14](https://github.com/mcleland147/sfia-workspace/blob/71fb75c259f8159b06a7d591602b00a09599ec5b/sfia-review-handoff/latest-chatgpt-review.md), commit mono-fichier et Git/CI directement vérifiés ; POST-MERGE COMPLETE WITH RESERVES. |
| Suite | N02 READY TO RESUME — NOT RUN ; N03–N08 NOT RUN ; V01–V12 DEFERRED. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED. |

**Arbitrage courant :** reprendre le parcours N02 dans le même Intervenio en RECETTE, sans refaire N01 ni lancer de hardening préalable. Les réserves de N01 et celles antérieures demeurent ouvertes, à qualifier selon impact réel pendant la suite, puis à la backlog review. N02–N04 restent des travaux internes/cognitifs ; pas de réalisation externe avant contrat N05 et GO REAL distinct N06. Les snapshots ci-dessous restent historiques et ne décrivent pas la baseline actuelle.

---

## Checkpoint historique — 02/12/2026, préqualification terminée et démarrage de la recette fonctionnelle

**Arbitrage Morris du 02/12/2026 — recette fonctionnelle nominale :** SFIA Studio est actuellement un outil interne utilisé par Morris et éventuellement un second utilisateur de confiance, chacun avec son compte et son environnement Studio, travaillant sur les mêmes projets/dépôts avec des droits Git équivalents et le même compte Cursor. Le besoin n'est ni un SaaS commercialisé ni un cloisonnement confidentiel entre ces deux personnes. Qualifier d'abord la valeur produit et le parcours utilisateur de bout en bout ; les scénarios de révocation, d'isolation avancée, de concurrence, de double dispatch, de perte d'ACK et de défaillance/reprise technique forcée, ainsi que l'industrialisation complémentaire, sont reportés à un besoin ultérieur et à la revue du backlog. Ce report ne ferme aucun écart et ne désactive aucune protection existante. Les comptes distincts, droits effectifs, contrats/autorisation du Pilote, secrets, intégrité, isolation des lanes et limites des effets externes restent applicables. Aucune nouvelle capacité de partage, modification de politique d'accès ou architecture n'est décidée.

### Résultat de la préqualification technique (22:55 Europe/Paris)

Source : [Review Handoff FULL](https://github.com/mcleland147/sfia-workspace/blob/6bb2e45909796e7a30b898fc4441d506f800be03/sfia-review-handoff/latest-chatgpt-review.md), commit mono-fichier vérifié, parent 569e9d47, blob 8793df6b765ddfdf0ca7658f60fa2addc38d9b21. Rapport et code revus par ChatGPT ; tests et identités locales rapportés par Cursor, non réexécutés par ChatGPT. Le handoff reste la preuve historique du cycle et n'est pas réécrit par la décision suivante.

| Objet | Constat et limite |
|---|---|
| Baseline | main a7942d3f / web 1d12ea55, [CI Next post-merge SUCCESS](https://github.com/mcleland147/sfia-workspace/actions/runs/46967691578) ; branche documentaire 666abc8f au moment du cycle, aucun code modifié. |
| Runtime | DEV :3100 PID 76900 / build F2GKiDdPSqTZ-XkS-yErF / 239 projets, 15 pilotes ; RECETTE :3200 PID 76712 / build 9Hkl2KTHJt0bSyDsjtCx3 / 32 projets, 170 pilotes ; schéma 031 et même source, données/processus inchangés rapportés. |
| Isolation | PG synthétique :5436, conteneur existant conservé ; aucune suite sur :5433/:5434, aucun appel LIVE/REAL, aucune confirmation Oui. |
| CI Vitest | 36/36 rapportés au total : premier passage 35/36, échec CI_SESSION_SECRET dû à l'environnement nettoyé ; seul test de session rejoué avec secret synthétique prévu, PASS. Ce n'est pas un run intégral vert du premier coup. |
| Ressources cognitives | 39/39 unitaires rapportés, sans émission ; politique test distincte de LIVE. |
| Suites NOT RUN | ml5-technical-contract.test.ts et cinq suites PG : ml5-contract-authority-requalification, ml5-cursor-dispatch, ml5-continuity-raccordement, ml5-cognitive-failure-continuity, ml5-c4-triple-restitution. Gate historique cible sfia_next_e2e sur :5433 incompatible avec la cible CI :5436 imposée au cycle ; aucun PASS ancien transposé au SHA courant. |
| C4-R01 | CONFIRMED OPEN : module held-production-access non raccordé aux deux surfaces, corps mémorisé/retour tardif après changement de droits, instantané selectedAttempt périmé ; nouvelle lecture serveur soumise au gate. Deux tests du module PASS, pas de test de fermeture composant, aucune fuite reproduite. Sévérité technique initiale HIGH conservée, impact métier actuel faible au regard du modèle d'usage. |
| Git local | Checkout main historique 4b1a0580 non déplacé ; 35 frontières shallow rapportées. Comparaison distante : a7942d3f est 1 737 commits en avance, zéro commit propre au SHA local, ancêtre commun 4b1a0580. Pas de divergence réelle des SHA ; maintenance non bloquante. |
| Verdict du cycle | READY WITH RESERVES ; N01–N04 engageables sans réalisation externe, N05 préparation sans Oui, N06 NOT READY au périmètre technique alors demandé, lecture de production N07 bloquée par C4-R01 selon le contrat initial. N08 et variantes non exercées restent non prouvées. Toutes les étapes utilisateur NOT RUN. |

### Décision postérieure au rapport — effet sur la campagne

Morris arbitre explicitement, après explication de C4-R01 et des risques, une **recette fonctionnelle nominale** ; il ne demande pas le lot correctif/industrialisation préalable proposé par ChatGPT. Les blocages du rapport initial liés à la qualification approfondie sont levés **pour le parcours nominal dans le contexte autorisé**, pas en tant que verdict technique ni READY FOR REAL général. C4-R01/C4-R04 restent OPEN, non prérequis à la recette nominale. N06 reste non exécutée, autorisable seulement au moment utile sur un dépôt de test approuvé, contrat inspecté et autorisé, workspace et droits effectifs ; pas de GO REAL automatique. N07 nominale peut consulter les productions dont les droits sont effectivement établis après N06 ; pas de scénario de révocation forcé. N08 après N06/N07. N01–N04 autorisées en RECETTE avec créations, documents, décisions et appels cognitifs normaux ; pas de réalisation externe à ces étapes.

| Réserve / sujet | Traitement décidé pour cette recette |
|---|---|
| C4-R01, C4-R04 | OPEN / DEFERRED ; pas de chantier préalable. Revoir au backlog si impact observé ou besoin futur. |
| Double dispatch, ACK-loss, STOP, reprise forcée, permissions avancées | Preuves complémentaires différées ; protections actuelles conservées ; les incidents réels restent à traiter selon leur impact. |
| Suites historiques et diagnostics TypeScript / quatre échecs triple restitution historiques | NOT RUN ou historique non requalifié ; pas de migration de harness ni campagne de réexécution préalable ; qualifier si anomalie nominale ou besoin ultérieur. |
| Checkout local shallow | Maintenance différée ; sans reset ni déplacement forcé. |
| Dictée MP06/MP07, WEB mixte/confidentialité/FinOps, cookies, allocation adaptative LIVE | Réserves existantes conservées ; pas de nouvelle qualification spécialisée obligatoire. |
| ML5 L1/L2 et réceptions globales | Toujours ouvertes ; vérifier le service effectivement rendu pendant Intervenio, sans les solder par la préqualification. |

Le [dossier de qualification](dossier-qualification-integree.md) porte désormais le mode opératoire nominal, les résultats attendus, la gestion des anomalies et la revue du backlog à la fin de la recette. Les variantes V01–V12 restent une réserve de couverture, non une liste obligatoire de tests. Les preuves existantes gardent leur portée et leurs limites.

**Suite autorisée :** démarrer N01 en RECETTE sur la baseline a7942d3f après connexion et vérification de l'environnement. Les effets externes ultérieurs restent soumis au mandat applicable. Aucun nouveau cycle Cursor avant un besoin concret de correction/qualification. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / NOT ADOPTED.

---

## Checkpoint historique — 02/12/2026, reprise après PR #693

**Verdict factuel : COMMON RECETTE ACCEPTED WITH RESERVES / PR #693 MERGED / POST-MERGE CI PASS / DEV AND RECETTE ALIGNED (rapport Cursor) / R5 IN PROGRESS / ML5 OPEN / QUALIFICATION INTÉGRÉE NOT STARTED / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.** Le GO de reprise et de consolidation documentaire ne vaut pas validation d'une stratégie détaillée ni lancement de qualification.

La version v0.3 intégrée à main (blob `a75f94cd5c613fa4b9fccb2ff5a64c90304e8011`) est conservée comme base de cette consolidation. Les checkpoints historiques, les preuves par candidat et les statuts historiques du corps du document restent des traces datées. En cas d'écart, le checkpoint courant v0.5 et le dossier de qualification v0.2 priment pour l'état et la trajectoire de recette.

| Objet | État vérifié / limite |
|---|---|
| Réception | Morris accepte explicitement le 02/12 le candidat commun RECETTE `96bf91fb` : dictée, WEB et Luna-first, avec les réserves existantes ; GO MERGE PR #693 distinct. |
| Git | [PR #693](https://github.com/mcleland147/sfia-workspace/pull/693) mergée à 21:49:57 Europe/Paris ; [merge a7942d3f](https://github.com/mcleland147/sfia-workspace/commit/a7942d3ffb3374069dc6a2c6b813c68cf29c601b), parents `6042d4ff` et `d2a8325f`. Arbre web identique au candidat reçu : `1d12ea55efeb59f5599e0473a39ed33ca1f7815e`. |
| CI | Pré-merge : [historique SUCCESS](https://github.com/mcleland147/sfia-workspace/actions/runs/46964407142) (build hors périmètre ignoré) et [Next SUCCESS](https://github.com/mcleland147/sfia-workspace/actions/runs/46964407152). [Next post-merge SUCCESS](https://github.com/mcleland147/sfia-workspace/actions/runs/46967691578) sur a7942d3f ; CI historique non déclenchée par filtre de chemins. CI déterministe/navigateur ≠ réception globale. |
| DEV | Rapport post-merge : port 3100, build `F2GKiDdPSqTZ-XkS-yErF`, source a7942d3f, PG sfia_next_dev:5433, schéma 031, 239 projets / 15 pilotes ; OpenAI et WEB LIVE, Cursor/GitHub SCRIPTED ; composer observé sans envoi. |
| RECETTE | Rapport post-merge : port 3200, build `9Hkl2KTHJt0bSyDsjtCx3`, source a7942d3f, PG sfia_next_recette_ml4:5434, schéma 031, 32 projets / 170 pilotes ; OpenAI/WEB/Cursor LIVE, GitHub REAL mutations documentaires ; page d'accès observée, composer authentifié NON OBSERVÉ lors du smoke post-merge. |
| Allocation | Luna medium initial sous v0.2 admise, DEV et RECETTE qualifiée. Service WEB Responses direct sur Terra medium, query-only, admissions propres. Terra et Sol disponibles selon politique ; allocation adaptative LIVE différée. |
| Réserves | MP06/MP07 non clos, fidélité/confort dictée ; couverture FinOps WEB partielle, G-WEB-MIXED et confidentialité absolue non prouvés ; allocation adaptative LIVE non démontrée ; cookies sur même hôte. Les autres réserves ML1–ML5 ne sont pas soldées par cette PR. |
| État local | NON OBSERVÉ directement. Checkout historique main rapporté à `4b1a0580`, non réaligné ; GitHub compare ce SHA à a7942d3f : 1 737 commits de retard, zéro commit propre, ancêtre commun 4b1a0580. Le rapport local disant non-ancêtre est contradictoire avec Git distant : vérifier refs, historique accessible et worktree avant toute action, sans reset forcé. Cleanup différé ; références de rollback conservées. |

Source primaire : [Review Handoff post-merge](https://github.com/mcleland147/sfia-workspace/blob/569e9d470bf500efc661d0b364c24d09aab1b151/sfia-review-handoff/latest-chatgpt-review.md), vérifié sur Git. Les identités runtime, datasets et smoke tests sont rapportés par Cursor, non réexécutés dans ce mandat D1.

**Réconciliation documentaire à poursuivre dans le même lot de préparation :** la Roadmap main et l'historique de livraison précèdent encore la réception/merge définitifs. Le registre ML5 est désormais lisible sur main (blob `aef3e28ddd0bf2028c8f0e48b30f0b9a42808163`) et consigne la décision Morris du 23/11 : clôture ML4 avec réserves, Gate C accepté avec réserves, GO construction ML5. Ce n'est pas un nouveau Gate C ; actualiser la Roadmap sous mandat adapté en conservant la provenance. Les contrats d'allocation/WEB réconciliés avant #693 sont intégrés ; actualiser seulement leurs mentions de candidat/non-mergé quand utile, pas leurs arbitrages. Aucun autre fichier n'est modifié dans ce commit.

**Capacité suivante à ce checkpoint historique :** préparer la stratégie de qualification intégrée ML1–ML5. Cette préparation est désormais réalisée ; voir le checkpoint courant v0.5 et le dossier de qualification.

---

## Checkpoint historique — 02/12/2026, avant intégration du candidat commun

Le dossier v0.2 (`5585a70a`) place la dictée puis la recherche WEB comme prérequis, sans stratégie intégrée. Ce checkpoint n'importe pas le reste de la branche documentaire.

La dictée est reçue le 02/12 sur `3fe150b7`, avec des réserves de confort et de fidélité non bloquantes. La recherche WEB publique est diagnostiquée sur le même candidat : le catalogue ne suffit pas pour un sujet nouveau, et le message dédié en français est rattaché à la décision humaine déjà prévue.

Une émission bornée a ensuite eu lieu sur le projet fictif. Une recherche et deux pages nodejs.org ont été observées. La campagne s'est suspendue sur la réservation de tokens de sortie avant la réponse sourcée. Le hors catalogue n'a pas été exécuté. Le DEV est revenu à WEB OFF. G-WEB-MIXED reste fermé. La réception globale ML5 n'est pas prononcée.

Une seconde campagne, avec 120 000 tokens de sortie réservés et une sélection explicite du sujet de catalogue, a mesuré deux recherches et trois ouvertures. Elle s'est arrêtée après 12 tentatives HTTP, avant une réponse sourcée. Le hors catalogue reste non exécuté. Ces deux arrêts restent au dossier.

La correction qui conserve les extraits et réserve la restitution a ensuite été éprouvée. La campagne `g-web-public-20261202-convergence`, aux mêmes plafonds, a produit une réponse COMPLETE : Node.js 26.14.0 LTS, maintenance jusqu'à fin avril 2029, sources `https://nodejs.org/en/download/current/` et `https://nodejs.org/en/blog/release/v26.13.0`. Consommation : HTTP 10/12, une recherche hébergée mesurée, trois ouvertures, entrée 142 768, sortie mesurée 1 722. Le hors catalogue n'a pas été relancé, le reste d'enveloppe ne couvrant pas un second parcours. L'enveloppe est retirée. Morris confirme le maintien de la recherche publique en DEV normal. Ce n'est pas une réception ML5.

Morris retire ensuite le catalogue, les autorisations systématiques et les quotas de campagne du fonctionnement ordinaire. Nora recherche librement un sujet public. Le serveur filtre la requête ; la confidentialité absolue n'est pas démontrée. Les campagnes ci-dessus restent des preuves historiques, pas la règle produit.

L'essai utilisateur de 18:18–18:19 sur le projet « Qualification Cursor — Chantiers360 » (`proj_31db2993-dbff-47fb-9f8e-0dc02ac64035`, conversation `conv_8867060b-4a37-4032-8918-b746c04855cf`, tour `tcmd_0fdb7cac-a3bd-4a70-9bbc-5fc19ca80e31`) a découvert les pages postgresql.org sans aucune ouverture attestée. La qualification structurée était UNAVAILABLE avec disposition SUSPEND. Le conducteur a traité ce résultat comme un échec technique et n'a pas continué. L'activité de découverte est restée en cours. Le correctif `af66e19d` poursuit une fois ce cas dans un segment du conducteur, rend à nouveau ouvrable une URL dont la note de découverte contient un extrait, et classe la découverte comme limitée plutôt qu'en cours. La revue a ensuite montré que la qualification initiale du tour Travail retourne avant ce conducteur. Ce retour est conservé pour une vraie erreur, et une découverte publique avec un objectif intelligible entre dans le conducteur sans rattacher la qualification indisponible à un travail existant. La réception LIVE n'est pas faite.

Le 02/12/2026 vers 19:15 et 19:26 (Europe/Paris), Morris a reçu deux réponses sourcées jugées bonnes : PostgreSQL (`tcmd_0358e0ff-7078-4955-a94d-5701a26a4b21`, environ 79 s) et USB-C (`tcmd_4b8d149e-5439-45a8-8682-5e2a53394197`, environ 7 min 51 s). Le coût estimé du second tour, couverture PARTIAL, est d'environ 0,53 USD, surtout 32 recherches isolées Terra medium. Aucune proposition de modèle n'est stockée sur ces checkpoints. L'efficience LIVE de la simplification et le démarrage Luna en DEV ne sont pas encore reçus.

Le même soir, vers 20:02 Europe/Paris, sur « Prototype situations fictives » (`proj_46b9a462-8b62-4f13-820b-2118791f07a0`, tour `tcmd_7683f0e3-554e-4632-8583-be9cb2cf522c`, génération `gen_3a13c8fa-751a-4560-910b-9ac1d7c41f34`), la même question USB-C a découvert les pages officielles puis s'est arrêtée en UNKNOWN. Une recherche isolée a réussi. La catégorie enregistrée est PROVIDER_ERROR. La qualification indisponible n'a pas d'objectif, donc la lecture unique ne partait pas. Morris a validé Luna medium comme ressource initiale. L'allocation adaptative n'est plus dans le périmètre du correctif WEB. La réception de la recherche corrigée n'est pas faite.

Vers 20:27, sur « Assistant de conduite » (`proj_b95fa995-bd4f-48c1-b9e7-bbc3e8385aa8`, tour `tcmd_d2515346-ed9e-4a76-b8c1-667488db8f60`), la même question s'arrête encore en UNKNOWN. Deux recherches Terra réussissent, puis les deux générations Luna (`gen_db132466-2c90-4028-862d-3f427c6294d9`, `gen_0a05d9f1-8342-499e-a51f-6d51679db04b`) sont refusées par `ProviderEmissionRefusedError`, même empreinte `8ec9a0b7fe5cde1f`. La reproduction sur la frontière réelle donne `MODEL_EFFORT_NOT_ADMITTED` : l'admission Terra écrase le contexte Luna. Morris autorise l'option C, un appel Responses direct, et une admission propre à chaque invocation.

Le 02/12 vers 20:53–20:54, sur le projet `reprise-isolee-pre-effet` et le candidat `d2623541`, Morris reçoit une réponse USB-C correcte, structurée, sourcée et COMPLETE, en environ deux minutes ou moins, contre 7 min 51 s sur l'ancienne architecture. L'affichage rapporte 220 000 tokens, 14 requêtes fournisseur, 2 segments Luna medium et 0,01 USD estimé. La couverture FinOps reste partielle : le coût complet du service WEB n'est pas attesté. Morris accepte la restitution et le temps de réponse, avec cette réserve. Aucun nouveau chantier WEB n'est ouvert.

Morris demande ensuite le candidat commun. La dictée reçue sur `3fe150b7` est déjà ancêtre. Luna medium devient la ressource initiale de la RECETTE lorsque v0.2 est admis par `qualified-v0.2`. Le gate RECETTE reste. v0.1, une RECETTE non admise et les autres lanes conservent leur comportement. L'allocation adaptative LIVE n'est pas démontrée et reste différée. Cette intégration ne clôt ni ML5, ni R5, ni R6. G-WEB-MIXED n'est pas déclaré PASS. La confidentialité absolue n'est pas démontrée.

## Checkpoint historique de reprise — 02/12/2026, après l'essai utilisateur de 18:18–18:19 (Europe/Paris)

**Verdict historique de v0.3 : DICTATION ACCEPTED WITH RESERVES / WEB USER ACCEPTED WITH RESERVES / LUNA-FIRST VALIDATED BY MORRIS / ADAPTIVE ALLOCATION LIVE NOT PROVEN — DEFERRED / COMMON RECETTE ACCEPTANCE PENDING / QUALIFICATION INTÉGRÉE NOT STARTED.** Les paragraphes ci-dessous décrivent les états observés au moment de leur rédaction. Le checkpoint post-merge en tête porte les faits et décisions ultérieurs.

### Vérité Git et environnements

- Dépôt `mcleland147/sfia-workspace`, racine `projects/sfia-studio-next/`.
- `main@6042d4ff1ca8ac42f0f66f1486b0520f952fa548`, PR #692 intégrée (produit, rangement documentaire et CI Next). CI post-merge 46851147402 SUCCESS sur ce main, pas sur le nouveau candidat WEB. Le chantier de classification/fusion sémantique des documents est abandonné sur décision Morris ; ne pas le reprendre. L'ancien complément documentaire divergent n'a pas été mergé.
- Branche `fix/next-public-web-search` : dernier SHA **code** `188fd1182ddc8671e47de08aab41810da166b17a`, arbre `7d65d4ff9bcbb0fc7284b75e0b3217e57f2ee725`, parent `6e4e2d785675726076befb92de2b481239943bd1`. Le présent commit documentaire ne modifie pas le code servi. Contrôler le nouveau HEAD et son diff avant reprise.
- Dictée reçue sur `3fe150b7a359cc23383809705e520a35b056f24b`, ancêtre du candidat WEB.
- Handoff canonique : branche `sfia/review-handoff`, chemin `sfia-review-handoff/latest-chatgpt-review.md`, commit `5e05245b1cca11f4a0dcc8b6efd0fc0e87876054`, blob `97df24c7e49195b12a73e33a31e8e72adbacee1c`. Revu depuis Git, diffs distants consultés ; pack encore incomplet au sens strict du template (diffs utiles et bloc Instruction ChatGPT non intégralement présents). Ne pas assimiler publication du handoff à preuve LIVE.
- DEV rapporté : http://127.0.0.1:3100, node 76021, build `CVgzVgK2EOFSRQt35T0CS`, code 188fd118, WEB=1/LIVE=1, isolation=0, aucune campagne, Cursor/GitHub SCRIPTED, PostgreSQL sfia_next_dev:5433, schéma 031.
- RECETTE protégée : http://127.0.0.1:3200, node 17887, PG 5434, dernière identité rapportée `d265611b19508401df2f53b9808bb6dc04ba4c82` / `3KM1bdarpCjcauDCvnEMD` / schéma 031. Aucun changement de RECETTE lors de ces travaux. État local, processus, données et configurations effectives NON OBSERVÉS directement par ChatGPT ; les vérifier au prochain contrat.
- Préserver les worktrees de consolidation et ML5/CI/Figma ; trois surfaces Figma locales non intégrées et C4-R01/R04 à réconcilier lors du lot approprié. Aucune PR, merge ou promotion de la branche WEB autorisés par ce checkpoint.

### Capitalisation de la journée : dictée

Correction du WebSocket (bufferutil optionnel, WS_NO_BUFFER_UTIL), visibilité des erreurs du microphone, preuve LIVE réelle, suppression de la limitation temporaire à un essai, édition interactive du texte pendant écoute et réconciliation déterministe, annulation préservant le brouillon, dictées successives, auto-agrandissement et onde temporelle défilante, paramètres français de gpt-live-transcribe. Le premier essai LIVE est rapporté à 31,6 s / 1 392 640 octets PCM / 0,00822 USD estimé. Six parcours fonctionnels explicitement réussis par Morris : dictée, correction pendant écoute, poursuite après correction, finalisation, nouvelle dictée, annulation avec brouillon. Finitions reçues avec réserves le 02/12 ; fidélité et confort perfectibles, amélioration supplémentaire reportée. Les six parcours couvrent la connexion, l'écoute, la correction, la finalisation, une nouvelle dictée et l'annulation. MP06 et MP07 sont donc reçus avec réserves sur ces parcours, et restent ouverts : le contrat de fidélité, de confort et de jugement complet de l'onde n'est pas soldé. Ne pas relancer un lot audio. Handoff de dernière livraison dictée : `4a1d183073c20e6ad982f95a09a3b57e50a4d347`.

### Capitalisation de la journée : WEB

| Candidat / étape | Résultat et limite |
|---|---|
| e250a669 | Diagnostic WEB OFF ; raccordement de l'autorisation humaine hors catalogue. 65 tests rapportés PASS. Aucune émission. |
| 46b50c7a | Acte humain strict ; campagne 1 : 1 recherche, 2 ouvertures, 6/12 HTTP, 70 734 tokens entrée, 772 sortie ; STOP CAMPAIGN_OUTPUT_TOKENS_EXHAUSTED (60 000 réservés). |
| cc5c8986 | Repli catalogue silencieux supprimé ; campagne 2 : 2 recherches, 3 ouvertures, 12/12 HTTP, 174 259 entrée, 1 542 sortie ; STOP CAMPAIGN_HTTP_ATTEMPTS_EXHAUSTED. |
| 09aca1c8 / 6e4e2d78 | Extraits bornés dans notes du checkpoint, préservation de restitution après interruption, garde de restitution de campagne ; campagne 3 COMPLETE sur Node.js : 67 s, 10/12 HTTP, 1 recherche, 3 ouvertures, 142 768 entrée, 1 722 sortie. Réponse et citations rapportées par Cursor. Preuve historique sur ancien mécanisme, non transposable au candidat simplifié. |
| 188fd118 | Arbitrage Morris : retrait catalogue, autorisation systématique et quotas de campagne du fonctionnement nominal. 20 fichiers, +170/−3681, 7 suppressions ; build et 32 tests ciblés rapportés PASS, aucune nouvelle émission LIVE par Cursor. |
| 188fd118 — essai Morris 18:18–18:19 | **FAIL utilisateur : recherche démarrée, sources découvertes, aucune page ouverte, réponse structurée indisponible, statut UNKNOWN.** WEB non reçu. |

Les anciennes campagnes sont documentées dans [dossier G-WEB-PUBLIC A3](convergence-openai-studio/dossier-g-web-public-a3-20261127.md). Elles ne constituent plus le contrat produit. Les limites de facturation hébergée et les deux STOP restent historiques ; ne pas réintroduire des campagnes, catalogues ou autorisations comme condition d'utilisation quotidienne.

### Arbitrage produit Morris à respecter

Nora recherche librement sur Internet lorsqu'une information externe est utile, choisit requêtes, sites, sources, profondeur et moment de répondre. Aucune commande spéciale, autorisation préalable, liste de sujets ou sites, référence de catalogue, confirmation systématique ni quota de campagne imposé à l'utilisateur. Conserver la confidentialité des données sensibles, la sécurité technique réseau et les droits des autres capacités. Le besoin est une recherche WEB simple, autonome et fiable, pas un nouveau système de gouvernance de la recherche. Ne pas remplacer la complexité retirée par une complexité équivalente.

### Dernier échec — preuve utilisateur à reprendre

Projet DEV « Qualification Cursor — Chantiers360 », Travail, `proj_31db2993-dbff-47fb-9f8e-0dc02ac64035`. Demande : « Recherche les versions actuellement maintenues de PostgreSQL et présente-moi leurs dates de fin de support, avec tes sources. » Les deux captures Morris (18:18:48 et 18:19:01) montrent le même tour :

- « Réponse structurée indisponible — acquis observés uniquement. »
- « Sources découvertes non ouvertes » ; activité : cinq sources identifiées, domaines www.postgresql.org/postgresql.org ; couverture DISCOVERED, aucune lecture attestée.
- Issue du tour UNKNOWN ; orientation du travail limitée ; consultation des sources affichée en cours, historique Partiel ; lien « Politique officielle de versionnement PostgreSQL — page repérée, non consultée ».
- Aucune liste des versions maintenues, aucune date de fin de support ; bannière finale de réponse non consolidée et de non-relance automatique des mutations.

La découverte de sources est observée en UI. L'exécution exacte du worker et les causes du défaut de réponse structurée ne sont pas démontrées pour ce tour. Les captures n'établissent ni épuisement de budget ni erreur fournisseur précise. Ne pas inventer le diagnostic. Captures originales dans le chat de travail ; pas de copie binaire ni de données locales publiées ici.

### Pistes de reprise, non décisions d'architecture

1. Relever les traces du **tour utilisateur exact** sur DEV : génération, opération, catégorie d'erreur, sortie structurée/parsing, SDK, modèle/effort, outils effectivement exécutés, disposition, checkpoint, consommation, état d'activité. Vérifier si une tentative de lecture a été demandée/refusée ou si la génération s'est arrêtée avant. Comparer à la preuve Node.js COMPLETE historique. Examiner aussi un fil neuf public synthétique si nécessaire pour distinguer continuité du fil et défaut intrinsèque ; ne pas masquer l'échec réel.
2. Lire les propriétaires effectifs : `web/src/domains/conversation/nora-adapter.ts`, `run-nora-cognitive-turn.ts`, `cognitive-conductor.ts`, `investigation-continuation.ts`, `investigation-state.ts`, `public-web-search-frontier.ts`, `tool-source-journal.ts`, `web-search-sanitize.ts`, politique cognitive et frontière fournisseur. Le retrait du SUFFICIENT forcé dans 188fd118 est justifié pour éviter des restitutions prématurées transverses ; son effet causal sur ce tour reste à établir. Le worker conserve maxTurns 6 et les budgets ordinaires du conducteur. Des types/paramètres historiques de registre restent sans admission active ; ne pas en faire un chantier de nettoyage autonome.
3. Corriger la cause minimale confirmée, sans augmenter arbitrairement des budgets ni reconstruire Nora. Le résultat attendu est une réponse réellement utile et sourcée, pas seulement une activité WEB. Reproduire sur chemin produit, puis essai normal DEV par Morris sans catalogue ni autorisation. Pas de nouvelle émission automatisée par Cursor sans mandat applicable.
4. Confidentialité : worker query-only et filtres actuels sont conservés ; leur efficacité sur des faits métier non marqués n'est pas prouvée. Le test « Client Fictif Nord » injecte le marqueur explicitement ; le runtime fournit surtout des identifiants techniques. Ne pas déclarer une garantie absolue de non-divulgation ; tester uniquement des données fictives et maintenir la séparation des autres droits. Pas de nouvelle architecture de sécurité disproportionnée. G-WEB-MIXED non prouvé.
5. Le présent arbitrage est déjà consigné en tête des contrats fonctionnel/technique, mais des sections historiques et champs hérités subsistent. Les lire sous l'arbitrage du 02/12 et synchroniser seulement les contradictions utiles au prochain lot. Roadmap main stale par rapport aux derniers candidats ; actualisation au lot d'intégration, sans clôture anticipée.

### Suite après réception WEB (pas de GO implicite)

Intégrer les changements dictée/WEB et le delta de ce dossier dans un candidat commun cohérent, vérifier la CI Next et les réserves transverses, puis mise à disposition RECETTE sous mandat. Ne pas merger la branche documentaire historique entière. Ensuite seulement préparer avec Morris la stratégie de qualification intégrée ML1–ML5 (parcours utilisateur réel de bout en bout), en capitalisant ce dossier et les sources propriétaires. R5 IN PROGRESS ; ML5 OPEN ; L1 NOT ACCEPTED ; qualification intégrée NOT STARTED ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED. Aucune PR, merge, promotion, clôture ou adoption par ce commit documentaire.

---

## 1. Objet, posture et provenance

La construction par macro-lot laisse place à la validation du produit dans son ensemble. Le service à démontrer : permettre au Pilote de conduire durablement un projet, de sa préparation à sa réalisation technique et à l'exploitation de ses résultats, avec une assistance cognitive pertinente, une gouvernance opposable et une continuité sûre.

Cette synthèse reprend l'analyse transverse ML1–ML5 réalisée avec Morris. Elle est un **dossier de préparation**, pas un cahier de recette concurrent, un nouveau registre d'exigences, une politique ou une validation de stratégie. Les référentiels, preuves, réserves et décisions propriétaires restent canoniques. La stratégie, les seuils de sortie, les campagnes et gates seront arbitrés ensuite.

**Hiérarchie :** Git et preuves primaires > décisions > documents > synthèses/mémoire > hypothèses. Les quatre refs ci-dessus ont été contrôlées à nouveau le 02/12 ; les sources textuelles ciblées (Roadmap main, SEF, décisions, index de vision, ML4B, registre UX, dossiers de convergence et suivis ML5, contrat d'acceptation, handoffs C4) ont été relues. La revue n'est pas un audit exhaustif de chaque RG/PF, test, PNG fondateur ou chemin de code ML1–ML5. Les constats historiques sont qualifiés par leur source et leur date, non promus au SHA actuel. La distinction DOCUMENTED / VALIDATED SPEC / IMPLEMENTED / COVERAGE VERIFIED / BEHAVIOR PROVEN / ADOPTED est conservée.

**Frontière Git :** la description de v0.3 (ML5 et documents de convergence sur branches candidates) est historique. La baseline intégrée au 02/12 est main@a7942d3f, selon le checkpoint courant. Ce dossier v0.4 reste candidat documentaire. Publication source, build servi, recette, intégration Git, promotion et adoption restent des actes différents. Aucune qualification globale ne résulte de ce document.

## 2. Vision du produit à qualifier

Selon l'[index de la vision fondatrice](../../cadrage/vision-cible/README.md), le Pilote exprime ses objectifs, échange, arbitre et décide ; Nora comprend, investigue, produit, recommande et interprète ; Studio gouverne les identités, droits, persistance, transitions, effets et preuves ; Cursor réalise techniquement sous contrat ; GitHub porte les sources et productions. HumanDecision préserve l'autorité du Pilote. Les trois PNG sont référencés par l'index mais n'ont pas été inspectés dans cette contribution textuelle ; leur contenu précis reste à lire lors de la qualification qui les mobilise.

Les espaces portefeuille, préparation, Travail, Projet, Trajectoire, Journal, Documents Nora, Sources Git, Exécution et Résultats & preuves ne sont pas des silos : ils partagent objets et responsabilités. Identité, cognition, provenance, sécurité, résilience, FinOps et observabilité traversent ces espaces. PostgreSQL conserve états et filiations métier. Les frontières OpenAI, Cursor et GitHub nécessitent des niveaux de preuve distincts. Un connecteur disponible ne démontre ni sa mobilisation cognitive pertinente ni un effet réel conforme.

Chaîne de service : **Pilote → travail avec Nora → connaissance/production/pilotage → décisions → réalisation gouvernée → résultats et preuves → reprise du travail.** Cette représentation est fonctionnelle, pas une nouvelle architecture.

## 3. Histoire de la construction ML1–ML5

### 3.1 ML1 — Accès, préparation et création de projet

Finalité : entrer dans Studio, préparer un besoin avec Nora, créer un projet durable et conserver son contexte. Capacités : authentification/session, portefeuille, préparation, sas, création gouvernée, persistance, reprise et navigation. La réconciliation ML4B recense huit capacités et A01–A16 ; 115 IDs D1/D2 indexés. Les mécanismes transactionnels et d'idempotence sont à capitaliser selon les preuves exactes. La Roadmap main confirme ML1 CLOSED WITH RESERVES, PR #649 MERGED ; la recette historique 0db58be / PMCGeil9wv8DZNBfEGf4H est acceptée avec réserves ENV-01.

Enjeu actuel : la préparation et la création mobilisent aussi la cognition enrichie ML5 ; vérifier reprise après interruption, droits, cohérence du portefeuille et conservation des rattachements jusque dans le projet créé.

Sources : [contrats ML1](../../construction/historique-livraisons/ml1-entree-et-continuite/qualification.md), [spécification](../../construction/historique-livraisons/ml1-entree-et-continuite/specification-technique.md), [matrice](../../construction/historique-livraisons/ml1-entree-et-continuite/matrice-tracabilite.md), [bilan ML4B](../../construction/historique-livraisons/reconciliation-produit/README.md), [Roadmap main](https://github.com/mcleland147/sfia-workspace/blob/997897fd7cf914771e7d08e8030dc7123fab7d25/projects/sfia-studio-next/governance/roadmap.md).

### 3.2 ML2 — Produire et capitaliser avec Nora

Finalité : dépasser la simple conversation par la structuration des sujets, acquis, points ouverts, productions et révisions. Capacités : conversation et continuité, sujets de travail, acquis, points ouverts, production documentaire, révision, historique des versions, inspection, journal et contexte projet. La réconciliation recense 17 capacités ML2-COH-01..17, 164 références D3/D4, Q01–Q29, COG-01–07 et OBS-Q01–12 ; couverture documentaire ≠ comportement prouvé. Preuves PG/FAKE/LIVE historiques bornées. Roadmap : PR #659 MERGED, recette fonctionnelle Morris 9/9 acceptée avec réserves. **Aucune décision distincte ML2 CLOSED retrouvée**.

ML4C/D et ML5 modifient fortement les chemins actuels. Une connaissance stockée n'est pas une connaissance mobilisée utilement ; vérifier pertinence des acquis, documents et décisions, révisions successives, continuité et provenance.

Sources : [spécification ML2](../../construction/historique-livraisons/ml2-production-et-capitalisation-nora/specification-technique.md), [matrice](../../construction/historique-livraisons/ml2-production-et-capitalisation-nora/matrice-tracabilite.md), [réconciliation](../../construction/historique-livraisons/reconciliation-produit/README.md), Roadmap main.

### 3.3 ML3 — Piloter et décider

Finalité : conduire la trajectoire en conservant l'autorité humaine. Capacités : activités et cycles, trajectoire, guidance, CKI, points de décision, HumanDecision, restrictions et mandats, historique et transitions. Transactions, sérialisation des transitions et idempotence à préserver. Roadmap : CLOSED WITH RESERVES sur D5/D6 + CKI guidance bornée, PR #661 MERGED. RCT-02 T01–T08 : 8/8 PASS sur 61fe295b / ZCkIWQ341KK1KOHTD1a5L ; C03 intercycles TARGETED LIVE PASS sans preuve DELIVERED indépendante ; réserves cookies ENV-01, restauration PostgreSQL et PG-DBFAIL-03 conservées.

ML5 mobilise directement ces mécanismes pour autoriser/refuser les contrats et corrections : vérifier l'opposabilité de la décision, de la version et du mandat, pas seulement l'affichage.

Sources : [cadrage ML3](../../construction/historique-livraisons/ml3-pilotage-et-decisions/cadrage-lancement.md), [spécification](../../construction/historique-livraisons/ml3-pilotage-et-decisions/specification-technique.md), [traçabilité](../../construction/historique-livraisons/ml3-pilotage-et-decisions/tracabilite-r2-r3-r4.md), [retest RCT-02](../../construction/historique-livraisons/ml3-pilotage-et-decisions/recette-ml3-rct02-live-retest-61fe295b.md), Roadmap.

### 3.4 ML4 — Collaboration et publication Git gouvernées

Finalité : consulter des sources autorisées et publier des productions documentaires sous mandat. Intégrations, autorisation GitHub App et dépôt distinctes du login et du rattachement projet ; Git facultatif pour créer/poursuivre un projet ; lecture versionnée, mobilisation de sources, inspection diff, commit, PR, merge séparément autorisé, observation des preuves. La [décision ML4/ML5](../../governance/decisions/2026-11-07-ml4-git-publication-ml5-cursor-trajectoire.md) distingue publication éditoriale native et réalisation de code par Cursor, sans second moteur D7.

Roadmap : PR #672 MERGED, pas d'acceptation globale déduite. ML4B : 213 références D7/D8/D9, 22 ML4-AT qualifiés ; campagne du 10/11 historique 3 PASS / 10 PARTIAL / 8 NOT RUN / 1 KNOWN GAP HARD-BLOCKED, pas un état courant de tous les tests. Des lectures GitHub REAL bornées sont rapportées dans les sources. Les évolutions E08 sont intégrées sur main ; la Roadmap du 22/11 conserve MERGE REAL / Nora LIVE merge NOT PROVEN, WRITE-07 ACK-loss/retry REAL non exercé, PREVIEW PARTIAL, audit D6/D7/D8 REAL partiel et visibilité incomplète des protections GitHub. Distinguer consultation Git, publication native Studio, publication Cursor, collecte de preuves et qualification.

Sources : [contrat](../../construction/historique-livraisons/ml4-integration-git/contrat-acceptation.md), [matrice](../../construction/historique-livraisons/ml4-integration-git/matrice-acceptation.md), [recette historique](../../construction/historique-livraisons/ml4-integration-git/recette-ml4-r01-r14-anomalies.md), [réconciliation](../../construction/historique-livraisons/reconciliation-produit/README.md), Roadmap main.

### 3.5 ML4B — Réconciliation produit

Comparaison vision R1, contrats R2, UX R3, architecture R4, R5, code, tests et comportements. Gate B accepté avec réserves le 11/11 ; objectif documentaire clôturé avec réserves. Le diagnostic CP1 rapproche 628 IDs RG/PF, sept parcours E2E et 43 étapes ; huit familles X-01..08 conservent leurs preuves et limites. Ce total est une couverture documentaire, pas 628 PASS. Capitaliser cet inventaire et réconcilier les fermetures ultérieures sans créer un second référentiel.

Source : [dossier ML4B](../../construction/historique-livraisons/reconciliation-produit/README.md) et ses dossiers ML1–ML4/transverse ; [décision de Gate B](../../governance/decisions/2026-11-11-r5-ml4b-gate-b-acceptation-avec-reserves.md).

### 3.6 ML4C — Convergence fonctionnelle

Convergence de Nora, continuité, pilotage et gouvernance vers des propriétaires communs. La Roadmap confirme CLOSED WITH RESERVES / PRODUCT & DOC MERGED / POST-MERGE CI VERIFIED au 15/11 ; les réserves S05-06, S05-08, TTL/S01-05, ENV-R09, Git REAL, Nora LIVE, D4/CKI partiels et ML4C-A-014 sont conservées. Réconcilier les écarts X-01..08 et familles complémentaires avec les preuves exactes de fermeture ; ne pas présumer que tous les écarts de CP1 ont disparu.

Sources : [contrat intégré](../../conception-fonctionnelle/nora/contrat-convergence-fonctionnelle-integree.md), [as-built continuité](../../construction/as-built/convergence-fonctionnelle/as-built-continuite-nora-documents.md), [journal recette](convergence-fonctionnelle/journal-recette-utilisateur-ml4c.md), [qualification complémentaire](convergence-fonctionnelle/cahier-qualification-technique-complementaire-ml4c.md), Roadmap et [décision](../../governance/decisions/2026-11-15-r5-ml4c-acceptation-cloture-avec-reserves.md).

### 3.7 ML4D — Convergence UX/UI globale

Les ensembles 01–08 de la trajectoire de convergence couvrent les surfaces historiques : accès/connexion, portefeuille/cockpit, sas/préparation, fondations de l'espace projet et du rail, Travail avec Nora, Documents/Journal, Projet/Trajectoire, Git/publication. Ce sont des familles de compréhension, non une nouvelle nomenclature des ensembles. E05 : composition visuelle acceptée avec réserves, pas acceptation de tous les oracles UX ; E06 PR #683, E07 PR #687 et #686, E08 intégration et CI post-merge vérifiées au 22/11. La clôture d'un éventuel ensemble 09 n'est pas établie ici. Gate C accepté avec réserves et GO ML5 du 23/11 rapportés dans les checkpoints candidats ; Roadmap main conserve l'état historique Gate C OPEN. Ne pas assimiler réception visuelle bornée à conformité F2 globale.

Capitaliser maquettes, composants, contrats de transposition et preuves navigateur ; qualifier les interactions entre espaces, leur cohérence et les données représentatives sans recommencer mécaniquement toutes les campagnes visuelles.

Sources : [registre central UX](../revues/convergence-ux-ui-globale/registre-central-revues.md), [conception Travail](../../ux-ui/contrats-visuels/convergence-ux-ui-globale/conception-ux-travail-avec-nora.md), [contrat documents](../../ux-ui/contrats-visuels/convergence-ux-ui-globale/documents-contrat-realisation.md), [as-built E07](../../construction/as-built/convergence-ux-ui-globale/ensemble-07-as-built-initial-qualification.md), [décision convergence](../../governance/decisions/2026-11-11-r5-convergence-fonctionnelle-ux-trajectoire.md), Roadmap.

### 3.8 ML5 Livraison 1 — Cognition transverse et convergence OpenAI–Studio

Finalité : une assistance cognitive commune, pertinente, durable et observable dans l'ensemble des travaux. Les travaux portent sur :

| Famille | Capacités / question de qualification |
|---|---|
| Conducteur cognitif | Compréhension d'intention/multi-intentions, investigation, outils, checkpoints, reprise, terminalisation et activité ; un seul conducteur D3, propriétaires D4–D9 conservés. |
| Allocation cognitive | Modèle, effort, consommation, latence, observabilité ; Luna-first validé sous v0.2 admise. Qualification LIVE de l'adaptation effective différée explicitement, pas un nouveau chantier de calibration. |
| Intelligence documentaire | Recherche exacte/lexicale + embeddings dérivés PG, révisions, consultation de sources, PDF/viewer et vision ponctuelle ; pertinence des résultats, droits, incertitude et provenance. File Search/Vector Stores permanents différés selon bilan du 27/11. |
| Connaissance et continuité | Sujets, acquis, points ouverts, documents, décisions et réutilisation ; cohérence temporelle et reprise durable. |
| FinOps | Usage local et estimation versionnée, attribution aux activités, corrélation des émissions/coûts, restitutions ; coût fournisseur certifié non établi, collecte Admin différée. |
| Compositeur / dictée | Écoute, transcription, brouillon, envoi et expérience conversationnelle ; preuves déterministes distinctes d'une dictée réelle réussie. |
| WEB | Service direct Responses, Terra medium, admissions séparées ; réception DEV et RECETTE avec réserves, intégré via #693. Les STOP, Node.js et échecs PostgreSQL/USB-C antérieurs restent historiques. G-WEB-MIXED non prouvé ; coût complet non attesté. |

**Trajectoire à ne pas confondre :** le [bilan convergence du 27/11](../../construction/as-built/convergence-openai-studio/bilan-integre-20261127.md) décrit trois macro-lots internes : socle fournisseur natif/observabilité, cognition spécialisée/intelligence documentaire, convergence intégrée. Le [suivi correctif continuité/fiabilité](../../construction/chantiers-actifs/suivi-macro-lot-correctif-continuite-fiabilite-ml5.md) décrit ensuite cinq ensembles internes E1 continuité, E2 orchestration/reprise/allocation/FinOps, E3 convergence UX, E4 compositeur/dictée, E5 qualification. Ces désignations ne sont pas les macro-lots programme R5 ni les ensembles ML4D.

**Historique des recettes :** Pilotage360 et RoomBooking ont révélé des limites cognitives, de continuité et de conduite. MaintiPlan : candidat e8e6e069 / rpEczSp61evIZ7d6fnIWR (PG 027), recette suspendue après T08, 17 MP ouverts (1 critique, 11 hautes, 5 moyennes à ce checkpoint), R06 FAIL, autres preuves partielles ; CA-01/03/09/10 partiels, CA-02 WEB OFF, CA-04–08 réalisation non exercée dans cette campagne. Le suivi correctif du 27/11 rapporte un nouveau candidat RECETTE 0ae9e1f7 / p0S18hfVdGrMjGeNMGlbV et E5 READY WITH RESERVES, pas acceptation des 17 MP. Equipéo : campagne STOPPED BY MORRIS après T09 bis, T08 DEFERRED, T10–T13 NOT RUN ; 8/13 tours exercés + répétition T09, R00 partiel. Le [suivi Equipéo v0.37 du 28/11](../../construction/chantiers-actifs/suivi-trajectoire-corrective-post-recette-equipeo.md) rapporte sept lots correctifs : L1–L5 ACCEPTED WITH RESERVES, L6 dictée NOT READY / différé (LIVE FAILED / TOOLING GAP), L7 M1–M6 ACCEPTED WITH RESERVES BY MORRIS ; RECETTE technique intégrée acceptée avec réserves, qualification utilisateur ouverte, 17 MP et 17 contrôles RECETTE ouverts. Candidat RECETTE historique 785253fd / 1vUakgaqdIX7rRYMZIJQE, PG 029. Ces identités historiques ne constituent pas le runtime RECETTE courant.

**Réception : Livraison 1 NOT ACCEPTED.** Les corrections sont capitalisables ; la preuve cognitive positive, la révision durable, la pertinence des outils, la dictée réelle, l'allocation et la continuité restent à réconcilier et qualifier. Ni les tests de construction ni la mise à disposition RECETTE ne valent acceptation globale.

Sources : [bilan intégré](../../construction/as-built/convergence-openai-studio/bilan-integre-20261127.md), [contrat fonctionnel](../../conception-fonctionnelle/nora/convergence-openai-studio/contrat-fonctionnel.md), [contrat technique](../../architecture-technique/nora/convergence-openai-studio/contrat-technique.md), [PV MaintiPlan](../recettes/recette-utilisateur-ml5-maintiplan-20261127.md), [cahier R01–R08](../recettes/cahier-recette-integree-ml5-convergence-20261127.md), suivis continuité et Equipéo ci-dessus.

### 3.9 ML5 Livraison 2 — Réalisation technique gouvernée

Les travaux de réalisation ont été organisés en trois lots après regroupement de l'ancien lot 4 avec le lot 3. La [conception v0.21](../../construction/chantiers-actifs/convergence-realisation-gouvernee-et-resultats.md) et le [suivi ML5 §8.5](../../construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md) portent la consolidation courante.

| Lot | Résultat construit | Réception et réserves |
|---|---|---|
| 1 — Préparation et contractualisation | Investigation Nora, intervention, contrat structuré et versionné, critères, inspection, applicabilité, mandat et filiation corrective | NOT ACCEPTED ; UX DEV acceptée bornée, qualification cognitive positive unchanged_applicable, Q1→Q2 navigateur et campagne neuve à compléter |
| 2 — Exécution et supervision | Autorisation exacte, transmission, dispatch, supervision, observations, STOP, refus pré-effet, reprise, réconciliation, collecte et triple restitution | ACCEPTED IN DEV WITH DOCUMENTED RESERVES ; preuve LIVE/REAL historique Chantiers360 bornée, rapport SDK normalisé, pipeline PARTIAL et limites de résilience/atomicité distribuée |
| 3 — Résultats, qualification et continuité | Dossier, consultation des pièces, qualification factuelle D8/D9, analyse cognitive Nora, retour dans Travail contextualisé, acquis et suite corrective | C1–C3 construits ; C4 correctif publié, R02 soldé sur périmètre déterministe, R03 accepté visuellement, R01 et R04 ouverts ; FINAL ACCEPTANCE PENDING |

Triple restitution : rapport SDK original, Review Handoff métier et productions Git effectivement détenues au commit exact. Studio qualifie les faits et preuves, Nora analyse et recommande, Pilote décide. Les documents, connaissances, décisions et réalisations restent filiés ; la reprise n'induit ni requalification ni redispatch ni réutilisation d'une autorisation antérieure.

**Derniers candidats vérifiés :** c1be7469 puis [d265611b](https://github.com/mcleland147/sfia-workspace/commit/d265611b19508401df2f53b9808bb6dc04ba4c82), [handoff b99d942c](https://github.com/mcleland147/sfia-workspace/blob/b99d942cea8b39341a68b115fd3e3f375f88fbbc/sfia-review-handoff/latest-chatgpt-review.md). DEV rapporté :3100, build DLs9abZnsJOcVhTkY-dAz, PID 21264, PG 031. RECETTE :3200 PID 68594 rapporté inchangé. Le suivi ML5 rapporte 61976b98 / jPuqiNPLoh9eKUdBF_ttz comme identité RECETTE conservée avant ces derniers correctifs ; aucune observation runtime directe ici. Rollback, DB et empreinte rapportés ; aucun nouveau contact fournisseur. R01 : contrôle d'identité/droits courants commun à compléter. R04 : espacement vertical parent-enfant à réduire, aucun cycle UX autonome. C5 initial à réarbitrer, aucun GO.

Sources : conception et suivi ci-dessus, [as-built produit au SHA exact](https://github.com/mcleland147/sfia-workspace/blob/d265611b19508401df2f53b9808bb6dc04ba4c82/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md), [delivery history au SHA exact](https://github.com/mcleland147/sfia-workspace/blob/d265611b19508401df2f53b9808bb6dc04ba4c82/projects/sfia-studio-next/construction/delivery-history.md), [contrat d'acceptation](../contrats-acceptation/contrat-acceptation-cognition-et-realisation-gouvernee.md).

## 4. Cartographie fonctionnelle transverse

Cette carte donne une compréhension du produit, pas un décompte d'exigences ni un lotissement de qualification.

| Espace / capacité | Origine principale | Évolutions et dépendances |
|---|---|---|
| Connexion, identité, session | ML1 | Intégrations ML4, ENV-01 |
| Portefeuille | ML1 | Convergence ML4C/D |
| Préparation / création | ML1 | ML2, ML4C, cognition ML5 |
| Travail avec Nora | ML2 | ML3, ML4, ML4C/D, ML5 |
| Connaissance, sujets, acquis, points ouverts | ML2 | ML4C et ML5 |
| Documents Nora, inspection, versions | ML2 | ML4D, intelligence documentaire ML5 |
| Journal | ML2–ML3 | ML4C/D, ML5 |
| Projet et trajectoire | ML1–ML3 | ML4D, projections ML5 |
| Décisions, mandats | ML3 | ML4, ML5 |
| Sources Git / intégrations | ML4 | ML4D, ML5 |
| Publication documentaire | ML4 | Cognition et gouvernance ML5 |
| Exécution | ML5 L2 | Contrat, décision, fournisseur, preuves |
| Résultats & preuves | ML5 L2 | Triple restitution, qualification, retour Nora |
| Intelligence documentaire / allocation | ML5 L1 | ML2, D3/D4, ressources et intégrations |
| Activité, observabilité et FinOps | ML5 | Cognition et réalisation |
| Dictée / compositeur | ML5 L1 | Travail, préparation et convergence UX |
| Confidentialité, droits, identité et provenance | Transverse | Tous les lots |
| Résilience, persistance, reprise | Transverse | Tous les lots |

ML5 mobilise identité ML1, connaissance ML2, autorité ML3, Git ML4 et UX ML4D ; ses modifications affectent aussi les chemins historiques. Les preuves isolées ne suffisent donc pas à établir la cohérence de l'ensemble.

## 5. Grandes chaînes de fonctionnement à comprendre

Les chaînes ci-dessous regroupent les résultats utilisateur. Ce sont des angles de lecture, **pas** des scénarios de recette ou un découpage en cycles adoptés. Réutiliser les sept parcours E2E R1, 43 étapes ML4B et les CA/T/Q/PF existants.

| Chaîne | Service de bout en bout | Interdépendances |
|---|---|---|
| A — Entrer, préparer, créer | Connexion → préparation avec Nora → compréhension du besoin → décision de création → projet durable et contextualisé | ML1, ML2, ML4D, cognition ML5 |
| B — Travailler et produire de la connaissance | Demande → investigation → mobilisation documents/acquis/sources → analyse et production → révision/capitalisation → réutilisation | ML2, ML4, ML4C/D, ML5 L1 |
| C — Piloter et décider | Comprendre situation → identifier décision → arbitrer → appliquer sous contrôle → observer conséquences dans trajectoire, activités et journal | ML3, D5/D6, ML2, ML5 |
| D — Produire et publier dans Git | Production documentaire → inspection/version → mandat → écriture/publication → PR/merge si distinctement autorisés → preuves | ML2, ML3, ML4, ML5 |
| E — Réaliser techniquement et exploiter les résultats | Investigation → intervention/contrat → inspection/autorisation → Cursor → suivi/collecte → dossier → qualification Studio/analyse Nora → capitalisation et suite corrective | ML1–ML5 |
| F — Reprendre et poursuivre | Nouvelle session, interruption ou nouveau contexte → retrouver état et filiations → continuer sans refaire les effets ni perdre les sources | Transverse aux cinq chaînes |

Le point central est la continuité : un projet réel ne s'exécute pas en une seule session. Il comporte plusieurs sujets, décisions, révisions, interruptions et réalisations. La qualité dépend de la capacité à retrouver le bon contexte et les droits, distinguer états historiques/courants et éviter les effets répétés.

## 6. Dimensions de qualité

| Dimension | Question de qualification |
|---|---|
| Complétude fonctionnelle | Les capacités prévues sont-elles disponibles et conformes aux exigences applicables ? |
| Qualité cognitive Nora | Comprend-elle, investigue-t-elle, mobilise-t-elle les outils et produit-elle une analyse pertinente, avec incertitude et continuité ? |
| Intégration fonctionnelle | Les propriétaires/espaces coopèrent-ils sans perte de contexte ni états concurrents ? |
| Gouvernance et sécurité | Autorité, droits, révocation, confidentialité, isolation et mandats sont-ils opposables ? |
| Intégrité et résilience | Concurrence, idempotence, persistance, reprise et réconciliation sont-elles maîtrisées ? |
| Expérience utilisateur | Navigation, lisibilité, adaptation, accessibilité et fidélité utile sont-elles satisfaisantes ? |
| Performance et efficience | Latence, effort cognitif, allocation, consommation et attribution sont-ils maîtrisés ? |
| Frontières externes | OpenAI, Cursor et GitHub sont-ils prouvés aux niveaux requis, avec erreurs et refus réels exercés sous mandat ? |

Ces dimensions ne constituent pas huit lots. Une même campagne peut en couvrir plusieurs. Les tests unitaires, intégration PG/API, navigateur et LIVE/REAL sont complémentaires ; la réception humaine juge en plus le service rendu. DETERMINISTIC PROVEN n'est pas READY FOR REAL. Aucune preuve LIVE ne remplace un invariant déterministe de concurrence.

## 7. Capital documentaire et preuves à réconcilier

| Famille | Usage et corpus à réutiliser |
|---|---|
| Vision R1 et trois schémas | Service attendu, responsabilités et parcours E2E ; lire effectivement les PNG lorsque nécessaires |
| R2 | Spécifications, RG, PF et CKI ; volumétrie historique rapportée 9 spécifications, 300 RG, 241 PF, 15 CKI à recompter si utilisée comme dénominateur actuel |
| R3/Figma | Contrats visuels, propriétés natives, variations, preuves navigateur, F1/F2 et adaptations validées |
| R4 | Propriétaires, architecture, contrats, invariants et décisions ; confronter à l'as-built |
| R5/as-built/delivery history | Candidats, preuves, tests et réserves ; maintenir le lien au SHA |
| ML4B/C/D | 628 IDs indexés, sept E2E/43 étapes, matrices de diagnostic et écarts, contrats de convergence et recettes ; réconcilier fermetures, pas de second inventaire |
| Registre ML5 / contrat | 99 exigences, 56 Q, 12 T et 10 CA identifiés dans le corpus ; ces ensembles se recouvrent, ne pas les additionner |
| Cahiers et PV de recette | Réutiliser les scénarios définis et résultats historiques par candidat, notamment MaintiPlan/Equipéo, LOT 1–3 et réserves ML4 |
| Décisions Morris | Autorités, gates, acceptations et réserves explicitement assumées |

### Sources principales et état de lecture

- [SEF](../../governance/SEF.md), [Roadmap main au SHA observé](https://github.com/mcleland147/sfia-workspace/blob/997897fd7cf914771e7d08e8030dc7123fab7d25/projects/sfia-studio-next/governance/roadmap.md), [décisions](../../governance/decisions), [ENV-01](../../governance/environnements-recette-et-promotions.md), [versioning](../../governance/product-versioning.md). SEF méthode de construction ; SFIA v2.6 processus externe ; aucun nouveau template.
- [Vision cible](../../cadrage/vision-cible/README.md), [R2 index](../../conception-fonctionnelle/README.md), [R3 contrat transposition](../../ux-ui/contrat-transposition-figma-code.md), [R4 cadrage](../../architecture-technique/cadrage-r4.md), [référence R5](../../construction/reference-delivery-r5.md). À relire individuellement selon les exigences et parcours sélectionnés ; PNG non inspectés dans ce mandat.
- [Réconciliation](../../construction/historique-livraisons/reconciliation-produit/README.md), [convergence fonctionnelle](../../conception-fonctionnelle/nora/contrat-convergence-fonctionnelle-integree.md), [registre UX](../revues/convergence-ux-ui-globale/registre-central-revues.md).
- [Registre ML5 sur branche documentaire](../couverture/ml5-registre-couverture-et-revue-de-developpement.md) et [contrat d'acceptation](../contrats-acceptation/contrat-acceptation-cognition-et-realisation-gouvernee.md), [cahier R01–R08](../recettes/cahier-recette-integree-ml5-convergence-20261127.md), [suivi L1](../../construction/chantiers-actifs/suivi-macro-lot-correctif-continuite-fiabilite-ml5.md), [suivi Equipéo](../../construction/chantiers-actifs/suivi-trajectoire-corrective-post-recette-equipeo.md), [conception L2](../../construction/chantiers-actifs/convergence-realisation-gouvernee-et-resultats.md), [suivi L2](../../construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md).
- [Conducteur cognitif et production Nora](../../architecture-technique/conducteur-cognitif-et-production-nora.md), [qualification écarts cognitifs/exécution](../../architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md), [préparation cognitive/réalisation](../../conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md), [méthode Figma–Cursor v1.2](../../ux-ui/methodologie-contrat-figma-cursor.md). Sources identifiées pour relecture ciblée, pas de nouveau verdict d'architecture.
- Processus externe : [routing guide](https://github.com/mcleland147/sfia-workspace/blob/997897fd7cf914771e7d08e8030dc7123fab7d25/method/sfia-fast-track/core/sfia-cycle-routing-guide.md), [template SFIA v2.6](https://github.com/mcleland147/sfia-workspace/blob/997897fd7cf914771e7d08e8030dc7123fab7d25/prompts/templates/sfia-cycle-execution-template.md).

**Point documentaire réconcilié :** le [registre ML5 sur main](https://github.com/mcleland147/sfia-workspace/blob/a7942d3ffb3374069dc6a2c6b813c68cf29c601b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md) est lisible à a7942d3f, blob `aef3e28ddd0bf2028c8f0e48b30f0b9a42808163`, 666 lignes. Il reste l'index propriétaire des 99 exigences. Le 404 et les blobs divergents de v0.3 sont historiques ; la disponibilité du registre ne vaut pas actualisation individuelle des preuves ni résolution de tous ses écarts. Réconcilier seulement les entrées utiles avec leurs preuves et le comportement courant.

## 8. Réserves et sujets ouverts — index de préparation, non registre concurrent

| Sujet | Nature | Point à éclaircir / propriétaire |
|---|---|---|
| ML1–ML4D | Réserves historiques | Matrices ML4B, décisions et Roadmap ; ENV-01 cookies/restauration PG/PG-DBFAIL-03, ML4C S05-06/S05-08/TTL/ENV-R09, réserves E05–08 |
| ML5 Livraison 1 | Réception globale absente | MaintiPlan 17 MP, Equipéo et 17 contrôles RECETTE ; rapprocher corrections et preuves, MP/contrôles restent ouverts au dernier checkpoint connu |
| Cognition Nora | Preuves positives partielles | Qualité, pertinence des outils, contexte long, production/révision et analyse post-réalisation |
| Intelligence documentaire | Couverture et qualité | Recherche hybride, actualisation des index, droits, provenance, erreurs et ambiguïtés |
| WEB | USER ACCEPTED WITH RESERVES DEV et RECETTE | Réponse USB-C COMPLETE vers 20:53 sur d2623541, candidat commun 96bf91fb reçu ensuite ; arbre intégré inchangé. Couverture FinOps partielle. G-WEB-MIXED non prouvé. |
| Dictée | ACCEPTED WITH RESERVES DEV et RECETTE | Six parcours reçus sur 3fe150b7, puis réception commune 96bf91fb. MP06/MP07 non clos : fidélité, confort et jugement complet de l'onde restent ouverts. |
| FinOps | Corrélation/attribution | Mesure locale, projection, modèle/effort, consommation réelle et périmètre fournisseur |
| L2 Lot 1 | NOT ACCEPTED | Qualification positive contractualisation, Q1→Q2, campagne neuve |
| L2 Lot 2 | Réserves DEV | Résilience, ambiguïtés, réconciliation, normalisation SDK et collecte PARTIAL |
| L2 Lot 3 | Réception ouverte | Analyse Nora, continuité réelle, droits et consultation |
| C4-R01 | CONFIRMED OPEN ; reporté, non bloquant pour la recette nominale | Contrôle commun à raccorder aux deux espaces si traitement ultérieur ; aucun PASS de révocation déclaré. |
| C4-R04 | UX non bloquant | Rapprocher titre et carte sans cycle dédié |
| C4-R02 | Preuve déterministe | Historique sans métadonnées et variabilité LIVE non couverts |
| Triple restitution | Quatre échecs rapportés | Reproduire et comparer à baseline ; antériorité non démontrée indépendamment |
| TypeScript | 16 diagnostics rapportés | Identifier et qualifier les diagnostics réels ; ne pas se limiter au comptage |
| GitHub REAL | Preuves partielles | Lecture autorisée au SHA exact, écritures/PR/merge sous mandats, ACK-loss/retry et droits |
| CI | Pré-merge et Next post-merge PASS | Runs exacts au checkpoint courant ; preuve CI distincte de LIVE/REAL. Gate historique post-merge non déclenché. |
| RECETTE | Candidat commun reçu avec réserves | Arbre web reçu et intégré identique, runtime post-merge rapporté. La réception ciblée ne clôt pas ML5 ni la qualification intégrée. |

Chaque entrée renvoie à son registre propriétaire lors de la qualification. Distinguer comportement incorrect démontré (correction), capacité absente (écart de couverture), capacité présente non exercée (qualification), limite connue assumée (réserve), preuve applicable (capitalisation), évolution souhaitable (arbitrage). Ne pas solder une réserve par simple mention.

## 9. Préparation de la fiabilisation documentaire et de l'intégration

Points à instruire, sans décision de stratégie anticipée. L'intégration commune et la réception ciblée sont désormais acquises ; les travaux de préparation ci-dessous portent sur la qualification intégrée, pas sur une répétition de #693 :

1. Prendre main@a7942d3f comme baseline produit intégrée, réconcilier les dernières décisions et les écarts de propriété documentaire encore utiles. Ne pas importer l'ancienne branche documentaire en bloc. Vérifier le checkout local et les worktrees au prochain mandat technique.
2. Reconstituer la correspondance conception → as-built → code → tests → preuve → réception en réutilisant les corpus canoniques. Distinguer preuves historiques encore applicables et preuves devenues obsolètes.
3. Vérifier la cohérence des contrats et propriétaires, vrais appelants, états persistés, invariants critiques. Code/doc contradictoires = KNOWN GAP, pas correction silencieuse.
4. Préparer l'inventaire des anomalies et réserves en réutilisant les registres propriétaires ; gravité, périmètre, preuve, dette/exit et gate.
5. Instruire les conditions de mise à disposition RECETTE : candidat figé, manifeste SHA/build, version/schéma/dataset, isolation code/build/DB/roles/volumes/ports/sessions/secrets, sauvegarde/rollback, smoke et conditions de recette. Ne pas copier les données DEV sans mandat. Candidat RECETTE réellement servi à revérifier : les checkpoints historiques Equipéo puis ML5 ne sont pas des observations runtime actuelles.
6. Capitaliser la CI et le merge #693 ; pour les changements futurs, appliquer CI/PR readiness, intégration et post-merge selon ENV-01 et le versioning. STABLE reste hors périmètre. Aucun de ces effets futurs n'est autorisé par le dossier.
7. Conserver double publication source DEV et Review Handoff pour les deliveries sous mandat : revue du code complet et des preuves, pas simple synthèse. Ne pas publier secrets, bases ou builds locaux.

**Distinction des gates :** sortie construction R5 et réception ML5 à définir ; qualification globale R6 distincte, non engagée ; intégration Git et promotion STABLE sous décisions séparées. La mise à disposition RECETTE n'est ni la validation du produit ni une release. Les corrections R01/R04 restent à intégrer au prochain cycle approprié ; ce dossier ne déclenche pas ce cycle.

## 10. Questions ouvertes pour la stratégie (Morris / ChatGPT)

- Quel résultat utilisateur doit constituer la condition de sortie R5, et quel périmètre relève ensuite de R6 ?
- Quels parcours existants couvrent le mieux les interdépendances de Studio ? Quels angles restent non couverts ?
- Comment mesurer la qualité cognitive dans un contexte non déterministe, avec des oracles reproductibles sans surcontraindre les réponses ?
- Quels invariants de sécurité, droits, autorité et persistance doivent être bloquants ?
- Quelles preuves déterministes, navigateur et LIVE/REAL sont nécessaires, et lesquelles sont réutilisables au candidat courant ?
- Comment organiser qualifications et corrections par lots cohérents sans revenir à des micro-cycles ou à un monolithe ?
- Comment maîtriser réserves, anomalies, dette et régressions avec exit explicite ?
- Quel candidat RECETTE, quelles données, quels contrôles et quel gate de mise à disposition ?
- Quels critères de réception humaine, d'intégration Git, de promotion et de traçabilité des décisions ?
- Comment industrialiser le dispositif en conservant arbitrages humains et effets REAL sous mandat ?

Aucune réponse normative n'est arrêtée. Ce support doit permettre une discussion progressive et une stratégie fondée sur les sources, non une nouvelle campagne automatique.

## 10 bis. Proposition historique de stratégie intégrée — v0.4 (avant arbitrage de recentrage)

**Statut historique : CANDIDATE — FOR MORRIS REVIEW.** Proposition conservée comme trace de préparation et référentiel de couverture. Le checkpoint courant v0.5 et le dossier de qualification v0.2 priment pour l'ordre des travaux, les conditions d'entrée, les reports et le traitement des anomalies. Les axes techniques et variantes ci-dessous ne sont plus des prérequis obligatoires à la campagne nominale.

### A. Résultat utilisateur et séparation R5 / R6

Le Pilote doit pouvoir conduire un projet durable de bout en bout avec Nora : préparer, investiguer, capitaliser, piloter, décider, contractualiser, réaliser sous contrôle, consulter les résultats, tirer les enseignements et poursuivre le travail sans perte de contexte ni effet répété.

- **Sortie R5 proposée :** chaînes principales fonctionnellement cohérentes, couverture des contrats applicables réconciliée, comportements représentatifs prouvés, invariants critiques opposables et aucun blocage incompatible avec la conduite gouvernée ; réserves admissibles explicitement acceptées avec propriétaire, preuve et exit. Les réceptions globales ML5 L1/L2 et les critères de sortie doivent être arbitrés, pas déduits de la CI ni de #693.
- **R6 :** qualification finale selon SEF §8, approfondissement de la robustesse, sécurité, accessibilité, conditions d'exploitation, migration et exit ancien runtime ; GO de bascule/adoption séparé. Définir les preuves nécessaires avant entrée en R6 ; ne pas reporter arbitrairement un défaut d'autorité, de confidentialité ou d'intégrité critique. Le lot actuel prépare la sortie construction, pas la production.
- **OUT :** nouvelle architecture cognitive, recalibration Luna/Terra/Sol, optimisation isolée WEB ou audio, reprise du chantier abandonné de classification/fusion sémantique documentaire, refonte générale UX, promotion STABLE/release/adoption. Une régression constatée dans ces domaines peut néanmoins être qualifiée et soumise à arbitrage.

### B. Référentiel de parcours : réutiliser R1, ne pas refaire les macro-lots

Source : [synthèse ML4B des sept E2E et 43 étapes](https://github.com/mcleland147/sfia-workspace/blob/a7942d3ffb3374069dc6a2c6b813c68cf29c601b/projects/sfia-studio-next/construction/historique-livraisons/reconciliation-produit/transversal/synthese-r1-e2e-gate-b.md), [registre ML5](https://github.com/mcleland147/sfia-workspace/blob/a7942d3ffb3374069dc6a2c6b813c68cf29c601b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md) et [contrat d'acceptation](https://github.com/mcleland147/sfia-workspace/blob/a7942d3ffb3374069dc6a2c6b813c68cf29c601b/projects/sfia-studio-next/validation-qualite/contrats-acceptation/contrat-acceptation-cognition-et-realisation-gouvernee.md). Les chaînes A–F du §5 restent une aide de lecture ; les sept E2E R1, RG/PF, CA/T/Q et contrats propriétaires restent les références.

| E2E R1 | Service à vérifier | Axe discriminant proposé, à raccorder aux oracles existants |
|---|---|---|
| E2E01 — création et poursuite | Préparer avec Nora, créer, retrouver projet et conversation | Identité, création unique, transfert du contexte, reprise sans recréer |
| E2E02 — trajectoire et cycles | Piloter, identifier les activités et écarts, décider | État courant, transitions, guidance et autorité humaine |
| E2E03 — investigation et production | Mobiliser acquis, documents, sources Git/WEB selon besoin ; produire et réviser | Pertinence cognitive, sources, version et restitution adaptative |
| E2E04 — mémoire vivante | Reprendre après nouvelle session, cycle ou interruption | Réutilisation pertinente, filiations et connaissance durable sans effets répétés |
| E2E05 — réalisation gouvernée | Investigation, contrat versionné, inspection, décision, dispatch et suivi | Mandat exact, refus sans effet, exécution unique et reprise sûre |
| E2E06 — résultats et corrections | Collecter les trois restitutions, qualifier D8/D9, analyse Nora, décision et suite | Provenance, distinction faits/avis, corrections filiées, aucune certification fictive |
| E2E07 — accès Git individuel et collaboration | Deux pilotes/dépôt partagé, lecture et publication documentaires sous mandat | Droits actuels, isolation, Git conditionnel, référence exacte ; PR/merge seulement sous GO |

Le référentiel conserve les 628 références historiques ML4B et 43 étapes ; les 99 exigences, 56 Q, 12 T et 10 CA ML5 ne s'additionnent pas. Aucun taux global ne sera déduit du nombre de parcours joués.

### C. Trois axes de preuve, une seule stratégie

| Axe | Objet | Preuves attendues |
|---|---|---|
| Conformité du produit | Contrats applicables, propriétaires, interfaces, états et exigences | Git/code/as-built, tests déterministes et PG/API, traçabilité et preuve existante réutilisable |
| Expérience intégrée | Service rendu à un Pilote dans des situations naturelles et des sessions successives | Parcours RECETTE utilisateur, navigateur, restitutions, continuité et pertinence cognitive |
| Robustesse et gouvernance | Autorités, données, permissions, résilience, limites et refus | Tests déterministes ciblés, preuves navigateur, LIVE/REAL bornées quand nécessaires et autorisées |

Évaluation Nora : compréhension de l'intention, investigation/outils, contextualisation, raisonnement/challenge, autonomie proportionnée, gouvernance, continuité, restitution utile et efficience. Juger le résultat et les faits vérifiables, non une formulation textuelle exacte. Pour chaque échange discriminant : intention, résultat attendu, sources et actions effectivement observées, autorité, état persistant, résultat obtenu, limites, coût/latence si observables. Une réponse différente mais correcte n'est pas un FAIL ; une affirmation factuelle non étayée ou un effet non autorisé ne devient pas PASS par qualité rédactionnelle. Ne pas extrapoler les quelques essais Luna à l'ensemble des usages.

### D. Capitalisation des preuves et traitement des écarts

Réutiliser les matrices et registres propriétaires. Une preuve existante peut éviter un nouveau test si l'exigence et son oracle sont identifiés, le candidat/source et le niveau de preuve établis, le chemin courant et ses dépendances examinés, et l'absence de changement invalidant justifiée. Sinon marquer preuve historique/partielle/non applicable ou contrôle à rejouer. Un test déterministe n'atteste pas LIVE/REAL ; une réception ciblée n'atteste pas l'ensemble d'une capacité.

Distinguer **anomalie démontrée**, **écart de couverture**, **preuve manquante**, **réserve acceptée**, **évolution souhaitable**. Pour chaque écart retenu : référence propriétaire, scénario, attendu/observé, gravité et blast radius, preuve, responsable, traitement ou réserve/exit, test de non-régression et gate. Pas de second registre concurrent. Priorités à instruire :
- C4-R01 : contrôle commun identité/droits pour Exécution et Résultats & preuves ; invariant à démontrer, écart HIGH connu, pas une fuite reproduite. Avant acceptation du parcours concerné, corriger ou établir la conformité sur le chemin réel et les cas changement de sélection/révocation.
- L2 Lot 1 (qualification positive et Q1→Q2), L2 Lot 3 (final acceptance pending), L1 (réception globale restante) : conditions d'acceptation à couvrir par le fil intégré.
- ACK-loss/retry, reprise, STOP, double dispatch, mandat exact, Git conditionnel et triple restitution : contrôler en priorité les frontières critiques ; ne pas assimiler le merge Git externe #693 à un merge REAL réalisé par Nora.
- 17 MP et 17 contrôles RECETTE historiques : rapprocher chaque statut pertinent de la preuve propriétaire, sans réinitialiser ni prononcer une fermeture en masse ; MP06/MP07 restent ouverts. G-WEB-MIXED, confidentialité et FinOps restent qualifiés selon preuve et arbitrage ; allocation adaptative LIVE différée.
- C4-R04 : finition UX non bloquante, intégrer au prochain lot pertinent sans cycle autonome. Les 16 diagnostics TypeScript et quatre échecs triple restitution historiques restent à réconcilier avec le périmètre CI actuel ; la CI verte ne les solde pas individuellement.

### E. Organisation candidate des travaux et preuves de sortie

| Séquence | Résultat et responsabilité | Condition de passage proposée |
|---|---|---|
| 1. Préparation | ChatGPT + Morris : consolider ce dossier, mettre à jour les faits post-merge dans Roadmap/historique sous mandat adapté ; sélectionner scénarios et oracles, responsabilités, risques, périmètre R5/R6 et conditions d'acceptation | Contrat de qualification arbitrable, écarts et inconnues explicites |
| 2. Qualification technique intégrée | Cursor sous SFIA v2.6 : vérifier Git local et runtime, capitaliser tests et preuves, analyser les vrais propriétaires et dépendances des E2E retenus, exercer les contrôles critiques manquants | Preuves utilisables et candidat RECETTE figé ; écarts bloquants identifiés et traités avant parcours à risque |
| 3. Qualification fonctionnelle/cognitive | Morris en RECETTE + ChatGPT pour analyse, Cursor pour traces si mandat : conduire un projet de référence cohérent sur plusieurs échanges et sessions ; compléter par un cas de collaboration/permissions isolé | Résultats naturels, rattachement aux oracles et preuves ; refus/reprises vérifiés au niveau requis |
| 4. Convergence ciblée | Corriger par capacité ou frontière cohérente, tests et docs associés ; publier/recetter tout nouveau candidat selon ENV-01 | Régressions maîtrisées, réserves admissibles et exits explicites |
| 5. Réception intégrée | ChatGPT revoit preuves et limites, Morris décide des réceptions restantes et sortie R5 | Gate distinct, aucun R6/adoption implicite |

Le projet de référence et le cas de collaboration sont des **propositions de regroupement**, pas deux nouveaux macro-lots ni des scénarios déjà validés. Sélectionner des données fictives représentatives, des dépôts de test et des identités autorisées ; réutiliser les scénarios MaintiPlan/Equipéo/Chantiers360 seulement pour les oracles utiles, sans rejouer leurs campagnes à l'identique. Prévoir un nominal long et des variantes de refus/interruption/révocation au point pertinent. Pas de campagne LIVE ni effet externe automatique : définir le besoin, le périmètre, la limite de coût/effet et le GO avant l'exécution. En RECETTE préserver dataset, isolation, sessions, rollback et source/build attestés. DEV sert aux corrections et preuves déterministes ; les différences de permissions sont conservées.

**Premier travail concret recommandé après arbitrage :** préparer le contrat de qualification intégré à partir des sept E2E existants : sélectionner un fil nominal de projet, recouper les oracles et preuves propriétaires, déterminer les tests complémentaires et les variantes nécessaires, notamment C4-R01 et les frontières D6/D7/D8 ; qualifier l'état local sans réinitialisation. Réunir qualification et éventuelles corrections dans des lots utiles, pas un inventaire exhaustif reconstruit ni une exécution monolithique. Le pré-check Git doit être actualisé avant tout prompt Cursor. Aucun prompt ni GO technique dans la présente révision.

**Décisions restantes (§10) :** frontière et critères de sortie R5/R6 ; scénario de référence et données de recette ; niveaux de preuve et risques bloquants ; couverture à réutiliser/rejouer ; traitement des réserves et conditions de sortie ; mandats REAL/LIVE et gates. Le détail des scénarios et seuils sera établi avec Morris à partir des contrats existants, pas inventé par ce dossier.

## 11. État de maturité et limites

| Périmètre | Construction / intégration connue | Réception |
|---|---|---|
| ML1 | Implémenté, PR #649 intégrée | CLOSED WITH RESERVES |
| ML2 | Implémenté, PR #659 intégrée | RECETTE ACCEPTED WITH RESERVES, clôture formelle distincte non établie |
| ML3 | Implémenté, PR #661 intégrée | CLOSED sur D5/D6 + CKI borné, réserves |
| ML4 | PR #672 et évolution E08 intégrées | Clôture avec réserves consignée le 23/11 dans registre ML5 ; REAL partiel, aucune nouvelle preuve globale déduite |
| ML4B | Réconciliation 628 IDs/43 étapes | Gate B accepté avec réserves |
| ML4C | Convergence intégrée | CLOSED WITH RESERVES |
| ML4D | Ensembles 01–08 intégrés | Gate C accepté avec réserves le 23/11, consigné dans registre ML5 désormais sur main ; Roadmap à synchroniser |
| ML5 L1 | Capacités construites, candidat commun #693 intégré | NOT ACCEPTED globalement ; dictée/WEB reçus avec réserves, Luna-first validé |
| ML5 L2 Lot 1 | Construit | NOT ACCEPTED |
| ML5 L2 Lot 2 | Construit | ACCEPTED IN DEV WITH DOCUMENTED RESERVES |
| ML5 L2 Lot 3 | Construction principale réalisée | FINAL ACCEPTANCE PENDING ; R01/R04 ouverts |

R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED. Aucun pourcentage global de complétude : dénominateur courant et preuves non réconciliés individuellement.

**Conclusion :** le sujet central devient Studio Next en tant que produit, non ML5 comme chantier isolé. Passer de la construction d'une capacité à la validation du service rendu, de l'implémentation au comportement et à sa continuité, de l'outil disponible à la cognition effectivement pertinente. Ne pas redémarrer la construction générale, ne pas supposer que tous les comportements sont acquis ; organiser la qualification à partir de ce capital documentaire.

**Limites de ce mandat :** refs et sources textuelles ciblées contrôlées ; historique consolidé à partir des sources lues, mais revue détaillée des spécifications R2, architecture R4, code et tests historiques ML1–ML4, statuts individuels, décisions candidates, PNG et archives runtime reste à réaliser en fonction de la stratégie. Aucun test ni effet runtime dans ce mandat. Les chemins et dates des recettes historiques restent datés ; pas de déclaration de conformité courante. Aucun GO Cursor, C5, R6, CI, PR, merge, RECETTE, promotion ou adoption.
