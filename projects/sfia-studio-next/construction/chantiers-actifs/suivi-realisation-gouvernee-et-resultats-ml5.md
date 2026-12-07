# SFIA Studio Next — Suivi des travaux ML5 : réalisation gouvernée, résultats et continuité

## ÉTAT COURANT — 07/12/2026 — trajectoire consolidée de remédiation N05

**Nature :** suivi opérationnel global D1, non normatif. Cette section actualise l'état des travaux après N05 ; les sections précédentes dans Git et les checkpoints ci-dessous restent historiques. Le registre de réserves N05, la Roadmap, les décisions et les cadrages spécialisés gardent leurs responsabilités propres. Ce suivi ne vaut ni décision d'architecture ni mandat technique.

**Programme :** N05 ACCEPTED BY MORRIS WITH RESERVES ; remédiation OPEN ; N06 NOT AUTHORIZED / NOT RUN ; N07–N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

### Trajectoire et gates

**Trajectoire Morris du 07/12/2026 :** finalisation A/B/C et livraison DEV du macro-lot 1 → qualification et réception Morris → macro-lot 2 « Disponibilité et autorité de réalisation » → chantier transverse dédié à la restitution conversationnelle Nora / Studio → poursuite de la qualification intégrée selon les gates Morris. Aucun GO N06, merge, promotion ou adoption induit. Le chantier conversationnel est **KNOWN GAP — DEFERRED BY MORRIS / NO BUILD GO** ; le report n'est ni une correction ni une acceptation.

| Étape | Résultat attendu | État au 07/12 / prochaine décision | Référence |
| --- | --- | --- | --- |
| Macro-lot 1 — Fiabilité et expérience du contrat | Préparation, consultation et évolution d'un contrat complet, lisible, intègre et techniquement exploitable | OPEN. Cycle 1 accepté avec réserves ; cycle 2 et finalisation DEV revus ; tests naturels 1–4 et constats transverses ; aa24112b revu partiellement ; GO finalisation A/B/C, build et livraison DEV, résultat non reçu. Retests et réception Morris ensuite. | [Cadrage](cadrage-remediation-fiabilite-experience-contrat.md) · [Suivi v0.4](suivi-remediation-fiabilite-experience-contrat.md) |
| Macro-lot 2 — Disponibilité et autorité de réalisation | Dépôts et services utilisables durablement, autorité exacte au point d'effet, tentatives/dispatch/reprise et preuves fiables | INITIAL FRAMING / NOT STARTED. Orientations et réserves identifiées ; diagnostic, arbitrages, organisation, preuve de sortie et mandat à qualifier après lot 1. | [Cadrage initial](cadrage-remediation-disponibilite-autorite-realisation.md) |
| Chantier transverse — Restitution conversationnelle Nora / Studio | Une restitution cohérente de Nora intégrant son travail cognitif et les résultats applicatifs réels, sans confusion des responsabilités | KNOWN GAP — DEFERRED BY MORRIS / NO BUILD GO. À engager après les deux macro-lots. Pas de solution retenue ni numérotation de macro-lot imposée. | § « Chantier transverse » ci-dessous ; cadrage lot 1 et suivi |
| Poursuite de la qualification intégrée | Protections applicables établies et preuves proportionnées, puis N06/N07/N08 selon autorisations | NOT AUTHORIZED. Gate Morris distinct ; aucune preuve REAL anticipée. | [Rapport N05](../../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md), [Roadmap](../../governance/roadmap.md) |

Il s'agit de deux macro-lots de remédiation dans le ML5 produit, et d'un chantier transverse ultérieur, pas de trois releases ni de trois moteurs. Le lot 2 ne dépend pas d'une acceptation fictive de D : le report est explicite et les protections factuelles restent obligatoires. Les modalités de réception et les preuves différées REAL restent soumises à Morris.

### État des références

| Référence | État |
| --- | --- |
| main | 48314eb3f66ce4df7d1b7736196da12d78991cce |
| Candidat technique courant | [candidat aa24112b](https://github.com/mcleland147/sfia-workspace/commit/aa24112b81ceb8a0d978cb02ed8b76b233e89721), branche fix/next-contract-reliability-experience |
| Handoff courant | [handoff 867a2d68](https://github.com/mcleland147/sfia-workspace/blob/867a2d681d5b873f2be2e7d8446d3a8aa74c478d/sfia-review-handoff/latest-chatgpt-review.md) |
| Branche documentaire | docs/next-n05-qualification-consolidated, base 62139df0 avant cette consolidation |
| DEV :3100 | 8180a721, build TDo1EShahf-uUA7U2Rbd7, schéma 032, selon dernier handoff ; nouveau candidat non livré selon ce rapport |
| RECETTE :3200 | d7308336, build 9wEaE4oJwCrvn1ofMhYSS, préservée selon Cursor |

Références distantes vérifiées le 07/12. État local, DB, processus et lancement du dernier mandat NON OBSERVÉS indépendamment. Aucune mutation runtime dans cette consolidation.

### Chantier transverse — restitution conversationnelle Nora / Studio

Arbitrage Morris du 07/12 : ne pas traiter approximativement le problème dans les seuls contrats. Nora doit restituer une synthèse fidèle du travail cognitif et du travail applicatif de Studio, sans deux voix contradictoires. Cas observé : Nora annonce un contrat complété, Studio annonce un rattachement ambigu et aucune écriture. L'outil capture les arguments avant matérialisation ; versionWritten: false et activité corrélée améliorent les faits, mais ne résolvent pas la finalisation. Le problème peut affecter d'autres capacités (D4, D7, D9, consultation, réalisation).

À instruire après les deux macro-lots : séquence des appels et résultats, propriétaire de la restitution, disponibilité des faits, finalisation/streaming, reprises, états partiels, budgets, latence, idempotence, admission et fencing. La continuation cognitive existante cognitiveContinueFromFacts() est une piste à examiner ; aucune option B ou C validée. Pas de réécrivain Studio, filtre lexical, autorité cognitive concurrente ou affaiblissement des protections. Studio conserve les résultats factuels, notifications et états objectifs. Préparer un cadrage et un contrat dédiés sous GO Morris distinct ; déterminer périmètre et preuves sur les capacités concernées.

### Maintenance

À chaque revue des deux macro-lots, actualiser la trajectoire, les liens, l'état des réserves et la prochaine décision ; maintenir explicitement le chantier conversationnel comme suite après le lot 2 tant qu'il n'est pas pris en charge. Les suivis spécialisés portent le détail des preuves et des cycles. Pas de duplication du registre N05 ni d'autorisation implicite. Ne pas modifier le SEF, la Roadmap ou les décisions par ce suivi.

## Checkpoint historique — 06/12/2026 — N05 reçu avec réserves, remédiation avant N06

**N05 ACCEPTED BY MORRIS WITH RESERVES — périmètre fonctionnel exercé ; traitement des réserves OPEN avant N06.** Morris confirme le passage de N05 et demande de consolider les travaux sur Git, puis de traiter les anomalies/réserves dans un nouveau chat avant de commencer N06. Ce n'est ni une clôture sans réserve, ni un GO technique de correction, ni un GO N06. N06–N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

RECETTE : candidat `d73083369d622f2b01e1cd879d8fe8a784e7c33f`, build `9wEaE4oJwCrvn1ofMhYSS`, port 3200, PID 49313, schéma 032, Nora LIVE/Git REAL/Cursor LIVE selon le [handoff final](https://github.com/mcleland147/sfia-workspace/blob/12f60dfecd524195a1c3fdb95e4a897d44d9f0ea/sfia-review-handoff/latest-chatgpt-review.md). DEV : `f1bdbc68`, build `GjCl8X5La9zB_2Rgl2eFk`, port 3100, PID 18472, préservé selon Cursor. Arbres web `286e736147b037dec1036fac0aebd356e625e488` et web/src `cbcf286a0ecf5c80526efc307adc7d47f0a9c5b6`. Main `48314eb3f66ce4df7d1b7736196da12d78991cce`. Les constats runtime/DB sont rapportés, pas directement observés par ChatGPT ; les SHA, parent, diff et handoff ont été vérifiés sur Git. La consolidation ne change aucun runtime.

Priorité : R01–R35 du rapport N05, qualification du macro-lot de correction et preuves avant N06 ; aucun nouvel armement de campagne ni chantier DEV implicite. Suite décidée : un traitement cohérent des réserves N05 avant N06, à qualifier dans un nouveau chat, avec analyse des causes, solutions, preuve de sortie et revue Morris. Ne pas recréer READY/C5, ni substituer des micro-cycles aux capacités. Les réserves nécessitant une observation REAL en N06/N07 (notamment R07/R10 et exactitude de transmission) doivent être traitées autant que possible par conception, inspection et preuve substituée, puis leur limite résiduelle explicitement arbitrée par Morris ; ne pas provoquer un dispatch pour prétendre les solder. Pas de nouvelle exécution maintenant. Les réserves antérieures N01–N04 restent dans leur registre et ne sont pas déclarées closes.

[Rapport N05 — consolidation et registre de réserves](../../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md). Les sections et checkpoints antérieurs ci-dessous sont historiques à leurs refs ; en cas de divergence d'état, ce checkpoint prime. Aucun nouveau choix de conception ou de réalisation implicite.


## Checkpoint historique — 06/12/2026 — usage réel RECETTE et retrait des gates de campagne (avant d7308336)

[Décision Morris du 06/12/2026 — usage réel RECETTE](../../governance/decisions/2026-12-06-recette-usage-reel-et-frontiere-autorite.md).

Candidat f1bdbc68 livré en RECETTE port 3200, build LEYT1l8lHbAayxYWR85J5 selon [handoff de livraison](https://github.com/mcleland147/sfia-workspace/blob/e5a6b1e20687d48cb26ae5a5271d9b60483ed29f/sfia-review-handoff/latest-chatgpt-review.md). Procura V1 DRAFT et travail révision 10 conservés selon Cursor. Production naturelle simple, reprise EquipLoans et V1→V2 observées favorablement en DEV ; preuve exhaustive du contenu non acquise. Racine RECETTE créée par Morris ; le clic Exécuter atteint ensuite le refus C5 (LANE_NOT_DEV, QUALIFICATION_GATE_CLOSED, QUALIFICATION_PROJECT_MISMATCH, QUALIFICATION_CONTRACT_MISMATCH, CURSOR_IDENTITY_UNQUALIFIED, WORKSPACE_NOT_QUALIFIED), aucun appel fournisseur selon l'interface. N05 BLOCKED AT HISTORICAL REAL QUALIFICATION GATE ; N06–N08 NOT RUN. D4 et limites de confinement restent ouvertes. Le GO du 06/12 couvre un macro-lot transverse et sa livraison RECETTE seulement ; DEV et données existantes préservés. Pas de nouveau gate de campagne au runtime. Aucun dispatch par Cursor intégrateur, aucune réception, PR, merge, STABLE ou adoption induits. Les checkpoints précédents sont historiques.

RECETTE est un environnement d'usage et de qualification du produit complet, avec Nora LIVE, Git REAL et Cursor LIVE disponibles durablement pour les capacités effectivement livrées. Aucun armement par scénario, dépôt de campagne, projet, contrat, tentative, identité Cursor préqualifiée ou lane DEV ne conditionne l'usage nominal. Les enveloppes de qualification spéciales restent des outils de test explicites hors parcours ordinaire. Le Pilote décide des effets via les autorisations produit applicables ; les droits effectifs, périmètres, restrictions, intégrité, isolation, STOP et idempotence restent opposables. Ce principe ne donne ni autorité automatique à Nora ni mandat de mutation externe à l'intégrateur.

Les anciens GO de qualification C5/N06 documentent une campagne et le périmètre du travail de construction, pas une autorisation technique permanente à configurer dans Studio. Le Pilote conserve la décision d'effectuer une réalisation ; aucune nouvelle exécution n'est effectuée par cette consolidation.


## Checkpoint courant — 05/12/2026 — Journal reçu en RECETTE

**RECETTE ACCEPTED WITH RESERVES — JOURNAL SEMANTIC CONSISTENCY**, `bcb9365d`, build `yXK9mZxCEnv10DppuYQrI`. N03-01 reste bloqué jusqu'au merge et au GO de reprise. Les réserves D6/D7, C4/C5, WEB/PDF, modèle, délégation, Git LIVE et FinOps ne sont pas requalifiées.

## Checkpoint précédent — 05/12/2026 — Journal reçu en DEV, préparation RECETTE

**DEV ACCEPTED WITH RESERVES — JOURNAL SEMANTIC CONSISTENCY**, réception bornée prononcée par Morris le 05/12/2026 sur `8381029883d8db4973434b32eb27ca1a71ff5426`, build DEV `lES-9GAY23NbNuye9uBQm`. [Handoff livraison DEV](https://github.com/mcleland147/sfia-workspace/blob/be59c0a80fdc2c3427b21f39a75a1a70bb544d0c/sfia-review-handoff/latest-chatgpt-review.md).

Campagne active Procura : N01 et N02 reçus avec réserves ; N03-01 bloqué sur fausses contradictions lexicales et synthèse non actualisée. Le correctif a démontré sur Equipéo la création, la continuité, la résolution LIVE sur message Pilote, la consolidation cognitive sur demande et la navigation exacte. Détails et limites dans le [dossier de qualification](../../validation-qualite/qualification-integree/dossier-qualification-integree.md). Les réserves D6/D7, C4/C5, WEB/PDF, modèle, délégation, Git LIVE, FinOps et sécurité ne sont pas requalifiées.

Morris valide la réception DEV et demande la consolidation documentaire puis la livraison RECETTE ; intégrer les contrôles read-only du dernier refus et de l'historique, ainsi que le traitement minimal de la provenance documentaire. Préserver les données Procura et Equipéo. Si changement de code, publier le SHA exact et qualifier le delta. Pas de reprise N03, PR ou merge avant les gates distincts ; après réception RECETTE, intégrer en un mandat de préparation PR/CI, merge sur GO distinct et contrôle post-merge. N03 BLOCKED / N03-02 ON HOLD / N03-03/04 NOT RUN / N04–N08 NOT RUN / R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.

## Checkpoint historique — 05/12/2026 : reprise de la qualification intégrée après correctif cognitif

Candidat code `a981d4bf6e309ba46ddde9bfd8d9847baa31c736` (base `main@28b4c93c`), DEV `NNu9ZYGtysgWqqdjQd2XP` et RECETTE `IDaNdVguUqQuRuQIiLmOF`, schéma 031. DEV reçu avec réserves après l'essai « Prototype situations fictives ». RECETTE mise à disposition le 04/12/2026 à 23:55 selon Cursor ; Morris prononce la réception du correctif avec les réserves existantes **sans nouvel essai authentifié ou LIVE en RECETTE**, sur la réception DEV et les preuves de livraison. [Handoff livraison](https://github.com/mcleland147/sfia-workspace/blob/6ce864762bbdcc195f8d4723f582d1b1b2657bf6/sfia-review-handoff/latest-chatgpt-review.md). Aucun nouveau test fournisseur lors du déploiement ; AUTHENTICATED SMOKE NOT RUN.

Clôture administrative des anciennes séquences N01/N02 : conserver réceptions, projets (dont Intervenio), données, anomalies, rapports et preuves à leur SHA ; ne pas réutiliser leurs verdicts comme preuve de la cible cognitive refondue. Nouvelle campagne sur **un nouveau projet**, depuis N01, après intégration du correctif et contrôle post-merge. N0 est ici le contrôle d'entrée de la campagne, pas un neuvième parcours ni un nouveau gate normatif : identifier main/CI, SHA/arbre/build de RECETTE effectivement servi, lane/base/sessions/droits, préconditions et scénario fictif neuf, preuves à capturer et autorisations nécessaires. Aucun projet créé, aucune preuve LIVE nouvelle ni données réinitialisées par cette décision documentaire. Les parcours N01–N08 existants et leurs oracles restent le référentiel ; adapter le support métier sans préinjecter les conclusions, A au moment utile, B à N03 seulement, aucune réalisation externe avant le GO spécifique de N06. N01 et N02 sont NOT RUN pour la nouvelle campagne ; N03 est ON HOLD jusqu'à leur réception. N04–N08 NOT RUN, variantes différées. La préparation du scénario et son lancement restent à faire après l'intégration.

Les garanties D7 restent inchangées ; aucune qualification intégrée D7 ou Git/Cursor LIVE supplémentaire ni clôture de ML5. Préparation N05 et effet N06 restent distincts et sous gates propres. [Arbitrage Morris §6](../../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md#6-arbitrage-morris--réception-du-correctif-et-reprise-de-la-campagne) · [Dossier opérationnel](../../validation-qualite/qualification-integree/dossier-qualification-integree.md#reprise-de-la-campagne--nouveau-contexte-de-qualification). R5 IN PROGRESS / ML5 OPEN / ancienne séquence N01–N02 CLOSED BY MORRIS (preuves historiques conservées) / nouvelle campagne N01–N08 NOT RUN, N01 après contrôle d'entrée / N03 ON HOLD / V01–V12 DEFERRED / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.

## Checkpoint historique — 04/12/2026 : socle mono-agent reçu techniquement

[Suivi spécifique](convergence-openai-studio/suivi-conduite-cognitive-et-delegation.md).

**Réception technique du socle : ACCEPTED WITH RESERVES BY MORRIS** sur [9f3dceaa](https://github.com/mcleland147/sfia-workspace/tree/9f3dceaa0b177fab551811392761c212389d3270/projects/sfia-studio-next), [QA/Handoff 3473e6a2](https://github.com/mcleland147/sfia-workspace/blob/3473e6a2cae81d466168f82d33429746bc31e44a/sfia-review-handoff/latest-chatgpt-review.md). Preuves déterministes SDK et PostgreSQL, non-régressions D7 de composant, perte d'ACK navigateur provoquée après persistance et récupération sans nouvelle génération, brouillon préservé. Build QA qc93WWKaftHacxsbF9Jbg, serveur isolé arrêté. La réception ne vaut ni validation cognitive LIVE, ni adoption, ni réception exhaustive D7. Réserves : allocation adaptative effective et synthèse cognitive sous contrainte non démontrées, minimum natif de sortie non confirmé, couverture D7 intégrée non exhaustive, CT-10/11 FinOps différés. g-live-env-test définitivement non réutilisable.

**Pilotage réajusté — décision Morris du 04/12 :** construire par capacités cohérentes, vérifier localement les évolutions, qualifier globalement le résultat. Deux ou trois demandes LIVE ponctuelles en DEV suffisent pour apprécier la viabilité du socle reçu techniquement ; aucune campagne mono-agent exhaustive ni réception comparative préalable à la construction de la délégation. Qualification cognitive intégrée et comparaison pertinente sur la cible suffisamment complète, en fin de macro-lot. Tests déterministes, sécurité et non-régression proportionnés à chaque livraison ; réserves tracées, seuls les risques réellement bloquants imposent un arrêt. Aucun GO LIVE, BUILD, PR, merge ou promotion déduit.

**Préparation historique du 04/12 — PREPARED / NOT RUN, non reçue, non reconduite comme gate :** [snapshot 81306257](https://github.com/mcleland147/sfia-workspace/tree/813062574b0490db4ae92b4e5ee60f3fad2542ce/projects/sfia-studio-next) / [Handoff c897456b](https://github.com/mcleland147/sfia-workspace/blob/c897456b88c81e968da6a06010927337761e031f/sfia-review-handoff/latest-chatgpt-review.md). Build `4lIup-GXI-RfHoa3kFY_M` non démarré selon Cursor ; campagne native-mono-agent-live-20261204-01 non créée, zéro appel rapporté. STOP budget historique conservé pour ce dispositif non autorisé ; propositions 5 USD, 1M et 32 tours provisoires non adoptées. Ce STOP ne constitue plus un chantier autonome à lever pour poursuivre la refonte. Les protections existantes, l'admission réelle, l'isolation DEV et le GO Morris avant émission restent obligatoires ; aucune réutilisation de g-live-env-test. Les risques techniques constatés demeurent à traiter selon leur impact réel, sans nouvelle mécanique de campagne.

R5 IN PROGRESS / ML5 OPEN / N01–N02 ACCEPTED WITH RESERVES / N03 ON HOLD / N04–N08 NOT RUN / V01–V12 DEFERRED / R6 NOT STARTED / NO RELEASE / NOT ADOPTED.

## Checkpoint — 03/12/2026 : qualification comportementale suspendue

Essai utilisateur DEV WEB approfondi Equipéo du 03/12/2026 sur candidat `7391b90a`, build `WbRA397NzCIeK0Hi_0fLt` : ~12 min perçues, 25 requêtes fournisseur recensées, 6 groupes de segments, 1 066 810 tokens (somme des lignes affichées), 589 s de durée de générations affichée, estimation partielle 0,61 USD, frais WEB inconnus, aucune restitution finale. Interruption/reprise et tentative non résolue côté interface ; état terminal serveur non établi. **LIVE WEB USER OUTCOME FAILED — EFFICIENCY NOT VALIDATED.**

Morris maintient les réceptions A/B avec réserves de construction, conserve les acquis C et diffère la finalisation FinOps ; CT-10/11 restent partiels, contrat cible inchangé. Pas de nouveau delivery ni nouvel essai facturable. Diagnostic ciblé read-only demandé ; revue et arbitrage Morris avant toute correction ou reprise. N01/N02 réceptions historiques maintenues ; N02-A-01/02/03 et MP-14/15/16 ouverts, Git LIVE non rejoué. N03 ON HOLD, R5 IN PROGRESS, ML5 OPEN, R6 NOT STARTED, NO RELEASE, NOT ADOPTED. Pas de modification de données historiques, de code, de RECETTE, de PR/merge/promotion.

[Rapport LIVE WEB Equipéo](../../validation-qualite/qualification-integree/rapport-essai-live-web-equipeo-20261203.md). Cadrage Intervenio reste actif ; réserves historiques L1/L2 et C4-R01/R04 inchangées. Ce checkpoint prévaut sur les métadonnées et dispositions historiques ci-dessous pour la campagne actuelle ; pas de clôture ML5.

## Checkpoint historique — 03/12/2026 : pause de qualification après N02

La finalisation du lot C est soumise, construction `822bead2`, build DEV `WbRA397NzCIeK0Hi_0fLt`. Le premier delivery C reste `c2882324`. La régularisation B est vérifiée de façon déterministe sur la base `314b827f`. La correction d'intégration précédente reste `986101cc`, après `ef419bb8`. La première livraison reste `ffa9999e`, à partir du candidat `4fbae98e`. Lot A est reçu avec réserves. Le lot C n'est pas commencé. Lot A (conduite, progression, terminaison) a une correction résiduelle pour revue, construction `a468e06f`, à partir du candidat `1f110132`. La finalisation `30495bf0` reste dans l'historique. Ce n'est pas une acceptation Morris, ni le début des lots B ou C, ni une qualification intégrée. La première construction `f10b5b41` reste dans l'historique. Les deux fichiers d'exécution modifiés dès cette première construction sont désormais explicitement autorisés ; le dépassement de périmètre constaté alors n'est pas effacé. N01 et N02 reçus avec réserves ; diagnostic d'efficience accepté avec réserves. Le [contrat d'efficience v1.0](../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md) et la [décision Morris](../../governance/decisions/2026-12-03-efficience-investigations-cognitives.md) fixent la correction avant N03. Trois lots/cycles distincts séquentiels : A — conduite, progression et terminaison ; B — consultations, réutilisation et provenance ; C — observabilité et FinOps. Revue et gate Morris entre lots ; candidat DEV publié par lot sous GO Git borné + FULL handoff ; qualification commune DEV après C. Objectifs indicatifs validés : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable, jamais des limites d'exécution. Aucun mandat de delivery encore autorisé. Le cadrage métier Intervenio reste actif. Réserves historiques L1/L2, C4-R01/R04, REAL et conditions propres de réception inchangées. Les tableaux du 02/12 ci-dessous sont historiques pour le checkpoint de campagne ; aucun nouveau delivery, aucune clôture ML5 ou réalisation externe autorisée.

| Champ | Valeur |
|---|---|
| Date du checkpoint | 2 décembre 2026 |
| Nature | Suivi opérationnel vivant, non normatif, D1 |
| Périmètre | R5 / ML5 / Livraison 2 — trois lots : préparation, réalisation, résultats/qualification/continuité projet |
| Etat courant | LOT 1 NOT ACCEPTED ; LOT 2 ACCEPTED IN DEV WITH DOCUMENTED RESERVES ; LOT 3 OPEN / R01 CONFIRMED OPEN ET R04 OPEN — DEFERRED POUR RECETTE NOMINALE / FINAL ACCEPTANCE PENDING ; TECHNICAL PREQUALIFICATION COMPLETE WITH RESERVES / FUNCTIONAL CAMPAIGN AUTHORIZED — NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; NOT ADOPTED |
| Autorité | Morris décide ; ChatGPT prépare/revoit ; Cursor construit et qualifie |
| Statut | DOCUMENTED — candidat documentaire non mergé ; baseline produit intégrée #693 ; R01/R04 ouverts et différés, réception globale non prononcée ; préqualification terminée, recette fonctionnelle autorisée |
| Base documentaire | Conception v0.21 dans le même commit documentaire ; historique v0.20 `7cd807f7bf6b9d2ba96614137a895965567f9301` ; historique v0.19 `5bedc99a1fbdc9ed4af04ce377686ad4dd12bf92` ; historique v0.18 `7356ee5c044169edf2d45f3bd7742aa82f7d9f21` ; historique v0.17 `ee20402aff8504f6b6e15024534842e2a485530d` ; historique v0.16 `9c93abc916c8db191d3127c8279bc0575ca99711` ; historique v0.15 `c475992ff56a3401606e3a25a21069c594f358eb` ; historique v0.14 `e5dbdca36f89b42e51c13647076af041dd817df2` ; historique v0.13 `f9223c898d2726ac9c218fff4082a24f0005be36` ; historique v0.12 `9d08db3c5f3ab3d3adce1260704816fe88ddcd88` ; historique v0.11 `717ea1f10b7aa7187d1badfdde2cd68e70f32e15` ; historique v0.10 `b65e92d8956981b9981da42e3948c4b19478fb0f` ; historique v0.9 `d83863b9e9c811c101696d4b12bd3fb755f3a059`, v0.8 `90e99438e5a8a2a1bebd66d55c8f4cc0033caf9f`, v0.7 `8f160c10a3dcb8f4f76ed5898792011dd9021c7a`, v0.6 `541c3185de840ac05a1b9392ebc018f9be287875`, v0.5 `04c3f57915ff4feda9bbb6fad58ba0d9b1b7c765` |

Ce suivi consolide la trajectoire validée, les preuves historiques et l'état courant depuis le premier cycle du lot 1 de Livraison 2. Il ne remplace ni la [conception v0.21](convergence-realisation-gouvernee-et-resultats.md), ni la Roadmap, ni le contrat d'acceptation, ni le registre des 99 exigences ML5. Les travaux antérieurs de Livraison 1 et les cycles historiques ML5 sont des dépendances, pas un périmètre déclaré requalifié ici. Ce document ne constitue pas un prompt Cursor, une nouvelle doctrine ou un GO technique.

## Addendum courant — préqualification et arbitrage métier du 02/12

Le [handoff de préqualification](https://github.com/mcleland147/sfia-workspace/blob/6bb2e45909796e7a30b898fc4441d506f800be03/sfia-review-handoff/latest-chatgpt-review.md) confirme C4-R01 OPEN sur main a7942d3f : contrôle commun présent mais non raccordé aux deux surfaces, état de lecture mémorisé et projection périmée ; aucune fuite reproduite, aucun correctif. C4-R04 demeure non bloquant. Morris précise ensuite l'usage interne à un ou deux utilisateurs de confiance avec droits Git communs, compte Cursor commun et comptes Studio distincts. Il reporte la qualification approfondie de révocation, isolation, ACK-loss, double dispatch, STOP et reprise forcée, ainsi que les corrections et l'industrialisation non nécessaires au parcours nominal. La gravité technique historique et les conditions de fermeture restent tracées. Les mandats, droits et protections en place restent applicables.

La recette Intervenio est autorisée sur le nominal N01–N08 selon les préconditions de chaque étape ; N06 sous mandat REAL spécifique au moment utile ; pas de lecture hors droits dans N07. Les résultats techniques historiques ne deviennent pas READY FOR REAL. Aucune réception finale L1/L2, clôture ML5 ou sortie R5 n'est acquise. [Dossier de qualification](../../validation-qualite/qualification-integree/dossier-qualification-integree.md) : notifier et référencer les anomalies, corriger les blocages réels selon décision, traiter le reste en backlog review en fin de recette.

## 1. Lecture immédiate — checkpoint

| Lot / capacité | Etat | Prochaine preuve / décision |
|---|---|---|
| Lot 1 — Contrat et continuité, cycle 1 | Socle publié et revu ; passage au cycle 2 autorisé | Préserver intégrité, filiation, concurrence et historique |
| Lot 1 — cycle 2 | Production Nora publiée ; revue favorable avec réserves reportées | Préserver qualification positive et intégrité du contrat |
| Lot 1 — cycle 3 | UX DEV VALIDATED BY MORRIS ; candidat publié `50247ab2` ; construction terminée avec réserves | Qualification cognitive positive, Q1→Q2 et campagne neuve reportées à qualification intégrée ; pas d'acceptation intégrale |
| Lot 2 — Exécution et supervision | ACCEPTED IN DEV WITH DOCUMENTED RESERVES | Rejeu approfondi RECETTE intégrée ; réserves préservées |
| Lot 3 — Résultats, qualification et continuité projet | C1–C3 IMPLEMENTED ; C4 CORRECTIVE CANDIDATE PUBLISHED / R01 OPEN / UX GENERALLY ACCEPTED WITH RESIDUAL R04 ; NOT ACCEPTED | R01/R04 à intégrer au prochain cycle approprié ; réception globale et qualification à arbitrer ; §8.5 |
| Ancien lot 4 — Retour Nora et continuité | INTÉGRÉ au lot 3 | Exigences conservées dans C2/C3 ; aucun lot autonome |
| Qualification intégrée Livraison 2 | NOT RUN de bout en bout sur la cible | Stratégie à définir après préparation documentaire ; C5 d'origine non ouvert ; RECETTE distincte |
| ML5 global / R6 | R5 IN PROGRESS / ML5 OPEN / LIVRAISON 1 NOT ACCEPTED / R6 NOT STARTED | Gates distincts ; NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED |

**Checkpoint prioritaire :** §8.5 et conception v0.21 §9.2.5 ; §§8.2–8.4, §7.13 et §8.1 historiques. C4 correctif publié et revu ; R01/R04 ouverts, pas de cycle UX autonome. Préparation documentaire de la qualification ML1–ML5 ; aucun GO nouveau LIVE/REAL, C5, RECETTE ou R6.

Le candidat local n'est pas le SHA produit distant. Les statuts « publié », « implémenté », « couverture vérifiée », « comportement prouvé », « accepté » et « ADOPTED » ne sont pas interchangeables.

## 2. Références de reprise et environnements

| Objet | Référence vérifiée ou rapportée |
|---|---|
| Dépôt | mcleland147/sfia-workspace |
| Main et base commune | `997897fd7cf914771e7d08e8030dc7123fab7d25` |
| Branche produit DEV | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD produit distant | `d265611b19508401df2f53b9808bb6dc04ba4c82` ; parent c1be7469 ; tree 1e153f3e0d07b4437e1fa74943e1810a6e3fa68a ; arbre web d962f889d8c24a5df30264f94345d75241edc832 |
| Sortie lot 2 (historique) | `519a9bfcb39ebf90cdb4d55b6bd9446da1485957` ; tree b22794f8e8db070fd22e9cd8c7c1d589e74f29fb |
| Cycle B (historique) | `cc9cc9205338a26d98ce76115986834043a0cb08` ; tree `0f968eb01130721b6f149350de96b3bbd46d3b70` (rapport Cursor) |
| Candidat local | NON OBSERVÉ ; candidat DEV publié et servi selon dernier rapport ; aucun état local déduit |
| Base cycle B | `63ee33fcca1349894501edb82e57fe359b163a58` |
| Branche documentaire | `docs/next-openai-studio-convergence-20261126` ; base v0.21 `7cd807f7bf6b9d2ba96614137a895965567f9301` ; base v0.20 `5bedc99a1fbdc9ed4af04ce377686ad4dd12bf92` |
| Conception v0.21 | Même commit que le présent suivi |
| Conception v0.20 (historique) | `7cd807f7bf6b9d2ba96614137a895965567f9301` |
| Conception v0.19 (historique) | `5bedc99a1fbdc9ed4af04ce377686ad4dd12bf92` |
| Conception v0.18 (historique) | `7356ee5c044169edf2d45f3bd7742aa82f7d9f21` |
| Conception v0.17 (historique) | `ee20402aff8504f6b6e15024534842e2a485530d` |
| Conception v0.16 (historique) | `9c93abc916c8db191d3127c8279bc0575ca99711` |
| Conception v0.15 (historique) | `c475992ff56a3401606e3a25a21069c594f358eb` |
| Conception v0.14 (historique) | `e5dbdca36f89b42e51c13647076af041dd817df2` |
| Conception v0.13 (historique) | `f9223c898d2726ac9c218fff4082a24f0005be36` |
| Conception v0.12 (historique) | `9d08db3c5f3ab3d3adce1260704816fe88ddcd88` |
| Conception v0.11 (historique) | `717ea1f10b7aa7187d1badfdde2cd68e70f32e15` |
| Conception v0.10 (historique) | `b65e92d8956981b9981da42e3948c4b19478fb0f` ; blob `407d4004e4bbae86d7643122b81914ecc7b789ff` |
| Handoff final lot 1 | `c054dd634da9e391ca5a36c929d788c7a25622c3` ; blob `6e198d30fe3ae5a3ad23d9e9da5e842bb237a2da` |
| Handoff C1 | `11a80de22b620051fca15e5d6ecab68c0947e5b6` ; blob `83e7de309a99d302d35238d8885509ca956a78b1` |
| Handoff C2 | `6da9d923aeb6448ab03747f8431f7319d9ea50c4` ; blob `28faa4ec846b8b545e2e84fa59ca7ada761bc6f0` |
| Handoff C3 correctif | `b67ca10f5bc6c692681a25b283e9cca8d34df855` ; blob `6961c09a24aed5963f9cd19f8672fd42508bfc0f` |
| Handoff C4 initial | `15c37f75eda87a427f8f8f36541be516c0334170` ; blob `9279172717f34da4fb972f719bc83c4b664fee5e` |
| Handoff C4 finalisation | `8b3936b9543b0992a69f447834e6f2d8ce716595` ; blob `57ab4105799c43b95081da27bbc903e2692eb640` |
| Handoff C5 phase 1 | `f6c0110ad56f626f836a1dca28acebe4556ae003` ; blob `4038d53d0d29047eb3935a375eb8e4f0563200e2` |
| Handoff historique — diagnostic authentification | `e370ed15d0e572f20455e1e94b005d98eeeaac99` ; blob `1190b71154efc994bc47d79c6dc27a43e6d29f95` |
| Handoff historique SFIA — correctif reprise pré-effet (avant clic réel) | `1747b372576779b8c805943b3707308ca544cfc2` ; blob `43ef0a9cc9a040096e4f5088c24df8ca9cdc6ef6` |
| Handoff collecte C5 | `c82b88dca3f5346290542ec8cfacca5b39324c30` ; blob `82fb3f0f66bf1a3bdedd06d1e824c2d563f7fc3e` |
| Handoff fondations A | `b2ec041bffe544690ad5892cde51b446e0537c95` ; blob `c4ba5d51e6d9d3fea404aeb8c630f9f64d2e172d` |
| Handoff B (historique) | `b1533ecf77d887c320e0eaa31d5873d55570b8cd` ; blob `d302f0b0e09af246a15b0e83add632dfd62d428c` |
| Handoff cycle C | `a174a7df7ab1347b113b044b7bf88d357a267357` ; blob `ebe1fcb4bc7bad6a0bb10c93f49aef3cba82321e` |
| Handoff courant — C4 final corrective | `b99d942cea8b39341a68b115fd3e3f375f88fbbc` ; blob d876aeaa7fe99fe68ace116e93c7114aa21cef09 (vérifié) |
| Handoff C4 ergonomie (historique) | `60ff2f4f3e45b1e79b4317098bde389bbb025827` ; blob e1c83afe93d200f40702603de1a62a1ed02b12d1 (vérifié) |
| Handoff C4 précédent (historique) | `594f992323785f3e9c3c645555c57bfe215ae659` ; blob e4d2a701be8386dec631ca03b9def946981c062e (vérifié) |
| Handoff historique — sortie lot 2 | `9b1f5504e5ef9d7ddba68a9668aba9793fc8806c` ; blob 6d71c192b50a0678826a7d8c3c4b84396627866f (vérifiés) |
| Worktree rapporté | /Users/morris/Projects/sfia-wt-next-ml5-20261123 ; état réel NON OBSERVÉ par ChatGPT |
| Etat local | NON OBSERVÉ ; vérifier HEAD, base, staged, untracked et worktree au prochain contrat |
| DEV servi selon dernier rapport | d265611b ; build DLs9abZnsJOcVhTkY-dAz ; port 3100 PID 21264 ; cursor=LIVE, github=REAL, lane=DEV, startupHold=historical ; local NON OBSERVÉ directement |
| Harness visuel | port 3110 PID 20019 ; build El55w0bUG_Roe020mEZMT, isolé selon Cursor ; local NON OBSERVÉ |
| DB DEV / tests | port 5433, sfia_next_dev / sfia_next_e2e ; schéma 031 ; SDK 1.4.2 |
| RECETTE | port 3200 / PG 5434 ; PID 68594, commit 61976b98be2d, build jPuqiNPLoh9eKUdBF_ttz rapportés inchangés ; identité effective NON OBSERVÉE par ChatGPT |
| Versioning | 0.0.0-dev ; NO RELEASE ; STABLE NOT AVAILABLE |

**Runtime courant rapporté :** DEV d265611b ; RECETTE protégée inchangée selon Cursor ; identité effective des processus NON OBSERVÉE. Aucun nouveau run ni déploiement par cette consolidation.

[Produit C1 au SHA observé](https://github.com/mcleland147/sfia-workspace/tree/c21c54b9efee2844f0a97282f2d9bd151c7e6719/projects/sfia-studio-next) · [Handoff C1](https://github.com/mcleland147/sfia-workspace/blob/11a80de22b620051fca15e5d6ecab68c0947e5b6/sfia-review-handoff/latest-chatgpt-review.md) · [Handoff final lot 1](https://github.com/mcleland147/sfia-workspace/blob/c054dd634da9e391ca5a36c929d788c7a25622c3/sfia-review-handoff/latest-chatgpt-review.md)

## 3. Cible métier et invariants à préserver

Expression du besoin → investigation Nora → contrat → inspection → décision humaine → transmission intégrale → réalisation Cursor → supervision → collecte → qualification → analyse Nora → décision de suite.

- Le Pilote décide ; Nora comprend, prépare, analyse et recommande ; Studio conserve et contrôle les faits et l'autorité ; Cursor réalise sous mandat.
- Un projet contient des interventions (objectifs durables), chacune des contrats logiques de réalisation, chacun des versions. Tentatives et dossiers sont liés à la version exacte. Le travail cognitif et sa révision restent distincts de la version contractuelle.
- Une discussion sans nouvelle mission ne produit pas de contrat parasite. Un changement matériel avant réalisation crée une version ; contenu inchangé = pas de version supplémentaire. Après une tentative ayant effectivement engagé la réalisation, un nouveau travail ou correctif devient un nouveau contrat dans la même intervention si sa finalité est liée ; aucune reprise aveugle. Réconciliation de la même tentative, pas de réexécution implicite. Clôture de l'intervention par le Pilote.
- Le contrat intégral contient quatre engagements, six volets, l'instruction exacte, critères, preuves, restrictions, capacité/permission et Git applicables. Studio assemble déterministement ; pas de régénération au dispatch. Les diagnostics sont distincts du corps canonique.
- READY, autorisation, lancement, prise en charge, résultat et conformité sont des états distincts. Aucune autorisation implicite, aucun effet sur une version ou qualification obsolète.
- Une source de vérité par objet ; UI métier, traçabilité secondaire ; les restrictions et instructions exactes demeurent accessibles. Nommage par responsabilité produit, pas par cycle.
- Réutiliser les propriétaires D3/D4/D5/D6/D7/D8/D9. Pas de nouveau conducteur, moteur d'autorité, publisher Git de code ou persistance concurrente sans arbitrage.

## 4. Historique Lot 1 — cycle 1 : identité, persistance, continuité

**Résultat visé :** modèle durable et intégrité serveur, sans refonte cognitive/UX ni Cursor LIVE.

| Checkpoint | Produit / preuve |
|---|---|
| Entrée | 61976b98be2dfdfb92e9639e2fb10c51caa3276f |
| Construction initiale | 0c2c50a014c7cdc46a33494f382990a62dab8ea7 ; [handoff](https://github.com/mcleland147/sfia-workspace/blob/a7c92148c141180c167410455dfcd4e768084c0e/sfia-review-handoff/latest-chatgpt-review.md) |
| Consolidations | c3f618796ced117008be1d67cb7ec4d6ee07ef2c puis ebbed5139ef08f80cb187212843044a545a6f40d ; [handoff](https://github.com/mcleland147/sfia-workspace/blob/c22350f1a1e8fa640dbde2c61dfa1b803d23f97f/sfia-review-handoff/latest-chatgpt-review.md) |
| Sortie | 3a9fa5cc4be6e148add91f0b80f97a82f8292718 ; [handoff final](https://github.com/mcleland147/sfia-workspace/blob/11f7069d5bb0945cfa482f3f5c9e5691c14af6df/sfia-review-handoff/latest-chatgpt-review.md) |

Travaux construits :
- Migration additive 030 : interventions et rattachements des contrats ; continuité/filiation (contrat corrigé, tentative d'origine, opération). Conservation des identités contractuelles et versions préexistantes.
- Migration additive 031 : registre durable des opérations de continuité, y compris les no-op, idempotence et replay ; verrou transactionnel commun sur le projet pour les opérations de réalisation.
- Version courante / empreinte / filiation contrôlées ; contenu inchangé sans nouvelle version ; version obsolète non préparable et non dispatchable ; historique consultable.
- Intervention clôturée : pas de nouveau READY, préparation ou exécution incompatible. Concurrence version/fermeture/préparation/autorisation/refus contrôlée sous le verrou propriétaire. Aucun verrou conservé pendant un effet externe.
- Première décision humaine opposable ; réconciliation sans relance ; tentative engagée bloquant les mutations incompatibles.

**Preuves rapportées et revues :** tests UNIT/PG/API et concurrence ; 43 PASS rapportés à la sortie consolidée, build PASS, 16 diagnostics TypeScript historiques. 68 contrats, 33 tentatives, 21 handoffs et 21 qualifications historiques rapportés conservés au premier incrément. Schéma DEV 031 ; pas de nouvelle migration après consolidation. Passage au cycle 2 décidé. Pas de preuve Cursor LIVE ou adoption.

## 5. Historique Lot 1 — cycle 2 : production Nora, consolidation et qualification

**Résultat visé :** contrat réellement utile, produit depuis une investigation, relié au bon objectif, complet et inspectable ; READY positif et requalification sans double effet.

| Checkpoint | Produit / preuve |
|---|---|
| Entrée | 3a9fa5cc |
| Production initiale | 93fb3cfb7471abf4d12d1b6d64855b5dff984bfd ; [handoff](https://github.com/mcleland147/sfia-workspace/blob/e51275a307702c1c6d3f267130d77c6f446ca435/sfia-review-handoff/latest-chatgpt-review.md) |
| Consolidation | 3a017c870a8ff3d8d6f774c9856cd03ac09c6214 ; [handoff](https://github.com/mcleland147/sfia-workspace/blob/b7c5a215f9e4e2df79628d300f04c1f06a5e1fe2/sfia-review-handoff/latest-chatgpt-review.md) |
| Sortie | 0c3f144dee3bfb91bd556aee34275f2743e5c10f ; [handoff final](https://github.com/mcleland147/sfia-workspace/blob/354d68ad5b0eae30ed80328986d5b0f9c285a45b/sfia-review-handoff/latest-chatgpt-review.md) |

Travaux construits :
- Production structurée par l'outil existant et le pont contractuel : mission réelle de réalisation (pas l'objectif de préparation), engagements, exclusions, risques, critères et preuves, capacités/permissions nécessaires, conditions d'arrêt, réversibilité, Git et sources.
- Assemblage canonique et projection intégrale déterministes. Diagnostics séparés, absence de champs génériques artificiels. READY exige suffisance positive ; restrictions inconnues bloquantes.
- Rattachement des missions : nouvelle mission indépendante même si une seule intervention existait ; enrichissement et mission liée distingués ; filiation préservée.
- Requalification sur même contenu : confirmation structurée positive exacte (projet/Pilote, contrat/version/empreinte, travail et révision). Provenance initiale distincte de qualification courante. Absence de confirmation ou révision périmée = refus.
- Relecture après claim avant fournisseur ; qualification périmée sans intention d'envoi n'est pas une réalisation réelle, nouvel acte nécessaire. Dossier d'origine ABSENT/PRESENT/QUALIFIED ; ne pas assimiler handoff présent à résultat conforme.

**Preuves :** campagne LIVE initiale à 93fb3cfb, puis consolidation à 3a017c87 (2 interventions, 3 contrats logiques, 4 versions, discussion sans version parasite ; V2 READY). Le candidat 0c3f144d a corrigé les trois invariants résiduels et relu les preuves persistées ; ne pas attribuer une nouvelle campagne LIVE à ce SHA. 52 PASS rapportés à la régularisation (4 autorité, 14 readiness/bridge, 5 continuité, 16 correctif, 9 dispatch, 4 projection), build PASS, 16 diagnostics historiques. Passage au cycle 3 avec réserves : inspection exacte de la qualification dans l'UI, confirmation structurée LIVE et parcours Oui/Non ; capacités effectives / Git / transmission SDK intégrale à lot 2.

## 6. Historique Lot 1 — cycle 3 : UX, navigation et qualification

### 6.1 Première intégration et publication

Entrée 0c3f144d. STOP environnemental initial : racine Cursor absente et DEV LIVE ; GO ciblé de Morris pour créer une racine isolée et servir Cursor SCRIPTED, Nora LIVE borné. Aucun changement durable de .env.local.

**de3f7d32070331891c999fc0179824966e0eccf3** — [handoff 164536f7](https://github.com/mcleland147/sfia-workspace/blob/164536f7ac6b8a37c6eba6725ea5d39912d39783/sfia-review-handoff/latest-chatgpt-review.md). Build EPAvkLkLw77H9RdhzhQ0k. Référence d'inspection calculée sur contrat/version/empreinte/travail/révisions, contrôles préparation/autorisation/claim/avant fournisseur. Navigation contrat exact depuis Travail, historique sans action, compteurs, suppression du second dispatch navigateur. 35 PG PASS rapportés.

Campagne Nora LIVE du 29/11, projet `proj_94c48d63-7490-43a1-aa5d-0b516820eda5` :
- Discussion initiale sans contrat ; prototype V1 puis V2 sur le même contrat ; confirmation structurée V2, empreinte 589a04ec3f0c0b1f5cb6f3fed8bf9d0cf2534d25728a6af5d47366f05ee1d8e9, révision cognitive de qualification 15, aucune V3.
- Légende dans la même intervention ; pense-bête indépendant. 2 interventions / 3 contrats / 4 versions. Deux autres contrats DRAFT, aucune confirmation inventée.
- V2 `tctr_172e5fec-dd50-40e6-92d3-460f8987313a` ; Q inspectée 9e77f24d7808f85d… ; refus navigateur, puis nouvelle tentative autorisée, un seul envoi SCRIPTED COMPLETED. Aucune tentative LIVE sur ce projet. Preuves de campagne historiques, non rejouées sur les SHA suivants.
- F2 insuffisant (deux captures, dimensions et contexte non comparables), Q1→Q2 non exercé dans navigateur. Arborescence et visionneuse partielles.

### 6.2 Finalisation fonctionnelle et langage métier publiée

**5254c2f07288a73c2028c7dc9cc1d082539fcd1e** — [handoff 96ca4dac](https://github.com/mcleland147/sfia-workspace/blob/96ca4dac3264216b02c45ff4c49a0054fd31deb0/sfia-review-handoff/latest-chatgpt-review.md). Build 0PA57cbSYK-39OIEIJBMm.

- Trois niveaux intervention/contrat/version ; version actuelle distincte de l'historique.
- Visionneuse intégrale plus riche ; détails de traçabilité, statuts métier et sas « Lancer cette réalisation ? » ; simulation indiquée.
- Libération de préparation devenue obsolète et fermeture sans faux refus humain, reprise légitime possible. 6 PG autorité + 30 continuité/dispatch PASS.
- Verdict NOT READY : 4/8 captures, images 2918×1642 non comparables, pas de F2 complet. Défauts visibles de densité, répétition, recouvrement, défilement, références techniques brutes et contextualisation de l'historique. Produit encore à ce SHA distant au checkpoint.

### 6.3 Reprise graphique locale (non publiée)

| Handoff | Progression rapportée |
|---|---|
| [a11c032b](https://github.com/mcleland147/sfia-workspace/blob/a11c032bc673e202cb77e8dca9a3331b9da230c8/sfia-review-handoff/latest-chatgpt-review.md) | Chaîne Playwright calibrée, 5 rectangles de 12.04 à 0 px, 40 tests PASS (4 présentation + 36 PG) ; delta local, pas de publication |
| [09215161](https://github.com/mcleland147/sfia-workspace/blob/09215161126bf2552a98a87e8cf7371095bd7a31/sfia-review-handoff/latest-chatgpt-review.md) | Composition 12.05, instruction ouverte, filtres dates, sélection tentative exacte, capture 12.01 prête ; sas et autorité nominale SCRIPTED ; limite Q1→Q2 et références Travail |
| [1b0c0142](https://github.com/mcleland147/sfia-workspace/blob/1b0c0142eb75377f528cd6f977c733dd79a599fa/sfia-review-handoff/latest-chatgpt-review.md) | Delta local consolidé + scripts ; raccordement Travail par provenance contractuelle, huit états capturés selon rapport, 25 tests rejoués, NOT READY |

Reprise UX : une carte par contrat, titre non répété par version ; tentatives rattachées à leur version ; situation sélectionnée distincte de l'inspection ; filtres et historique ; deux colonnes défilables ; actions dans les panneaux ; instruction Markdown lisible, texte exact accessible ; traduction métier des fragments connus et fallback prudent ; fermeture du sas attend la réponse serveur. Les captures utilisateur ont mis en évidence ces besoins ; la détechnicisation concerne aussi le contenu visible des volets, sans réécriture canonique.

Raccordement Travail : `technical_contracts.source_turn_command_id` existait mais la projection de conversation ne restituait pas le contrat produit. `attachProducedContractReferences` associe les contrats à leur tour source sans similarité textuelle, sans migration ni réécriture du JSON historique, ni ajout de kind contract au schéma d'entrée Nora. Le navigateur a rouvert la V2 exacte après refresh, la V1 historique en lecture seule et un brouillon non exécutable. Campagne historique inchangée. Réserve de revue : chemin d'enregistrement du nouveau tour doit relire la provenance réellement persistée, y compris UNCHANGED (ne pas attribuer une production à un nouveau tour si contrat existant).

Preuves complémentaires SCRIPTED sur fixtures distinctes : fermeture sans HumanDecision, Non, empreinte volontairement incorrecte refusée, Oui légitime = un envoi unique. Ce dernier test ne constitue pas la preuve d'une qualification initialement valide devenue obsolète à contenu identique.

### 6.4 Arbitrage Figma de Morris (postérieur au dernier handoff)

Morris a explicitement demandé de conserver la composition actuelle de Travail et de corriger les maquettes erronées de la page 12. La page 5 est la référence de composition partagée. ChatGPT a modifié les quatre frames dans Figma et relu leur rendu et coordonnées natives ; aucun changement runtime ou Git lors de cette action.

[Figma page 5](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=700-38) (05.09 visionneuse document, 05.10 source Git) ; [page 12 actualisée](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1209-2).

| Frame | Node ID | Etat / preuve à compléter |
|---|---|---|
| 12.01 | 1210:233 | Conversation chargée et quatre références rapportées ; contenu/mesures à comparer |
| 12.02 | 1211:117 | Frame corrigée ; inspection depuis Travail, V2 exacte |
| 12.03 | 1211:676 | Frame corrigée ; sas depuis Travail, simulation et décisions |
| 12.04 | 1211:277 | 5 rectangles extérieurs à 0 CSS px rapportés ; internes à qualifier |
| 12.05 | 1211:424 | Mandat 596 et contrat 744, écart 18, panneaux rapportés à 0 px |
| 12.14 | 1250:815 | Instruction ouverte, lecteur 445 px rapporté |
| 12.15 | 1517:1173 | Frame corrigée ; historique depuis Travail sans Exécuter |
| 12.16 | 1517:1255 | Frame corrigée ; brouillon bloqué depuis Travail |

Géométrie corrigée pour 12.02/03/15/16 : conversation x284 y231 668×614 ; visionneuse x974 y96 668×858 ; écart 22 ; compositeur indépendant x284 y869 668×84 (sa position runtime reste à confirmer). Ne pas aligner verticalement les panneaux, ne pas dupliquer Travail, préserver la visionneuse documentaire. Réextraire les sources natives et les PNG corrigés ; les anciennes mesures de l'écart vertical ne sont plus opposables à la nouvelle cible. F2 inchangé : 0 CSS px cible, maximum 2 sur rectangles stables contractés, conditions identiques, styles calculés et comparaison régionale ; aucune conformité globale déduite des seules dimensions extérieures. Captures locales non inspectables directement dans le dernier handoff malgré leurs hashes.

### 6.5 Reste à faire pour la sortie du cycle 3

| ID de suivi (non normatif) | Travail / résultat | Propriétaire | Etat |
|---|---|---|---|
| S1 | Corriger l'attribution UNCHANGED via sourceTurnCommandId persisté, projet/Pilote, test service et reload | Cursor | OPEN |
| S2 | Réextraire les quatre frames corrigées, actualiser manifeste/contrat visuel, qualifier huit états et robustesse avec textes naturels, non-régression documents | Cursor | OPEN |
| S3 | Exercer Q1→Q2 sur contrat READY distinct avec un seul tour Nora LIVE autorisé (voir ci-dessous) | Cursor | GO accordé, NOT RUN dans dernière preuve |
| S4 | Rejouer les 36 PG et suites impactées ; 25 PASS post-raccordement historiques (13 projection, 4 présentation, 8 bridge) ; tests UNCHANGED, BROWSER, tsc/lint/build/diff | Cursor | OPEN |
| S5 | Synchroniser preuves, delivery-history, architecture et fonctionnel applicables ; réconcilier couverture CA/T/Q/PF et registre sans faux PASS | Cursor | OPEN |
| S6 | Publication DEV conditionnelle sur même branche, pas de PR/CI distante/merge ; handoff FULL consolidé obligatoire même si STOP | Cursor | OPEN |
| S7 | Revue indépendante code/diff, images, autorité, tests et réserves au SHA exact | ChatGPT | PENDING |
| S8 | Décision d'acceptation du lot 1 | Morris | PENDING |

**GO explicite consommable une seule fois :** Morris a accordé le 30/11 le GO NORA LIVE BOUNDED / FINAL AUTHORITY & UX QUALIFICATION. Avant effet, vérifier qu'il n'a pas déjà été consommé depuis ce checkpoint. Un seul tour cognitif utilisateur LIVE sur fixture fictive distincte (hors projets historiques et fixtures d'autorité précédentes), contrat READY avec révision de qualification courante. Préparer et laisser le sas Q1 ouvert ; réexaminer le même contrat par Nora, obtenir confirmation structurée positive réellement produite et révision cognitive avancée ; POST /ready propriétaire si applicable ; Q2 distincte, même version/empreinte. Clic Oui réel sur Q1 refusé sans effet ni décision d'autorisation ; réinspection Q2, nouvelle préparation et nouveau Oui ; au maximum un envoi SCRIPTED. Ne pas injecter une fausse empreinte, une révision ou confirmation en DB, ni relancer un second tour si échec ; aucun Cursor LIVE, WEB LIVE ou Git externe. Vérifier budget, droits et isolation, tracer usage/coût observable. Si préconditions insuffisantes, STOP avant de consommer le GO.

Mandat de construction et continuation déjà préparé dans le chat du 30/11. Ne pas générer une nouvelle série de cycles correctifs par réflexe ; revue du prochain rapport d'abord. Si un obstacle réel reste, expliciter cause, alternatives et arbitrage indispensable. Publication produit autorisée uniquement si les critères précédemment fixés sont tenus ; en cas de STOP, conserver delta local et handoff mono-fichier.

### 6.6 Checkpoint ultérieur du 30/11 — dernier handoff reçu pendant publication

[Handoff d4a9b3d3](https://github.com/mcleland147/sfia-workspace/blob/d4a9b3d3a183f49eb5bd22e1c9f66d62b1330a04/sfia-review-handoff/latest-chatgpt-review.md), blob `86c7ff7ede92b6e1381d1cda9d33a0364b023c77`. **NOT READY**, produit distant inchangé 5254c2f0. Delta local rapporté 19 fichiers suivis, +950/-174, trois scripts reproduits, scripts et preuves untracked, aucun staged. Build DEV rapporté `72x9rFGh6SMRrkFn3-TjY`, SCRIPTED, schéma 031, .env.local inchangé, RECETTE inchangée selon rapport. Le pack n'est pas une preuve d'état local observé directement.

| Sujet | Dernière observation rapportée / limite |
|---|---|
| Provenance UNCHANGED | applyPersistedContractProvenance relit la ligne propriétaire, même projet/Pilote ; aucun rattachement fictif, version exacte et absence de doublon. Trois tests nouveaux, à relire dans le delta avant verdict indépendant. |
| F2 composition Travail | Conversation, visionneuse et écart à 0 px selon mesures ; compositeur y870 vs y869, +1 CSS px dans la borne de 2. Le choix Morris de conservation runtime est respecté. |
| Sas 12.03 | Natif 595,370,490×230 ; runtime 595,237,490×496 ; hauteur +266, y -133. Non conforme au rectangle stable ; ne pas masquer par le delta éditorial. Examiner composition du contenu, mention simulation et Annuler ; arbitrage si changement de cible nécessaire. |
| Visionneuse documentaire | Clic sur référence documentaire n'a pas ouvert la visionneuse. Non-régression documentaire NON PROUVÉE, même si le layout contractuel n'a pas été étendu à la surface normale. |
| Huit états | Captures calibrées rapportées ; empreintes reprises des preuves précédentes. Vérifier corrélation au candidat final, styles, internes et comparaisons régionales ; images non directement accessibles via hashes. |
| Tests | 64 PASS rapportés en une exécution : 28 unitaires (16 projection, 4 présentation, 8 pont) + 36 PG (16 corrective, 6 autorité, 9 dispatch, 5 continuité). Build Next types vérifiés selon rapport ; git diff --check PASS. Ne pas additionner aux campagnes précédentes. |
| GO Nora LIVE | CONSOMMÉ ; un seul tour, 4 appels fournisseur tarifés, coût estimé 0,02786505 USD, modèle demandé gpt-6.1-terra, modèle appliqué non vérifié, aucun Git/Web/dispatch. |
| Q1→Q2 | NON PROUVÉ : Nora conclut « examen insuffisant », confirmation insufficient, contractId vide, révision 3→8 ; même contrat/version/empreinte, Q2 non établie. Q1 fermée sans décision ni envoi. Aucun second tour. |
| Publication / lot 1 | NOT READY, delta local conservé, produit non publié ; acceptation non acquise ; lot 2 non engagé. |

Fixture LIVE : proj_5df7937b-744f-4a7c-90d1-364e7ce0c140, tctr_7cf7c447-cf52-493e-b1c1-82c85b81e05e V1, empreinte 8cc18f2016ee5d4c00a3dbca24665f9aaab0037c2152ac68ac288dc9fc2fa5bb, travail cgw_fa8d757b-75b1-440f-8a54-14996b10d06a. Préparation efx_901d124c libérée sans HumanDecision. Ne pas présenter l'absence de Q2 comme un défaut d'autorité ni comme un PASS du scénario demandé ; Nora a respecté la liberté de conclure. Il reste à diagnostiquer la cause de l'examen insuffisant à partir des traces et du contexte réellement fourni, sans présumer une cause cognitive. Aucun nouveau tour LIVE sans nouveau GO. Examiner la possibilité de qualifier la transition navigateur via les services/fixtures déterministes autorisés, en conservant la distinction entre preuve déterministe et LIVE ; si une preuve LIVE positive demeure exigée, soumettre un arbitrage ciblé à Morris. Ne pas fabriquer confirmation/révision ni modifier la campagne historique.

**Suite immédiate :** revue indépendante du dernier delta consolidé, diagnostic de l'examen insuffisant et du sas, non-régression documentaire réellement exercée, clôture des preuves F2 et autorité selon mandat ou arbitrage Morris. Les tâches S1 et S4 sont avancées selon rapport, pas une acceptation indépendante ; S3 est bloquée sur absence de Q2, GO consommé ; S2/S5/S6/S7/S8 restent ouvertes. Préparation conceptuelle lot 2 possible sans effet, mais aucun lancement avant gate lot 1. Ne pas répéter le GO précédent.

### 6.7. Checkpoint de sortie DEV — convergence UX validée, 30 novembre 2026

Les verdicts précédents et leurs écarts restent historiques (§6.1–6.6). La progression publiée des compléments du cycle 3 est :

| Candidat produit | Handoff | Résultat et limites |
|---|---|---|
| `60c07d9c` | `44575da2` | Sas Oui/Non simplifié, 64 PASS rapportés ; écarts de dimensionnement et d'arborescence persistants. |
| `36f0ec15` | `21293c8f` | Nouvelle arborescence inspirée Journal, 65 PASS rapportés ; inspection Morris non satisfaisante, retraits écrasés par CSS. |
| `891e7a5a` | `0bda4eb4` | Retraits calculés de 36 px, filtrage et présentation corrigés, 66 PASS rapportés ; preuves READY/filtre et handoff à régulariser. |
| `50247ab2` | `c054dd63` | Finitions : panneaux bornés comme Travail, typographie 16/13/12 px, cartes espacées de 20 px, navigation instruction, preuves et diffs régularisés. |

Candidat final distant : `50247ab226ec7c9eb894cbc2dee89409e6cd251b`, parent `891e7a5a47814e1bb6668b3f41202c36405d65c1`, tree `a32bb6b36ea3d9b1a58c84699ad5e6095cd83862`. Handoff `c054dd634da9e391ca5a36c929d788c7a25622c3`, blob `6e198d30fe3ae5a3ad23d9e9da5e842bb237a2da`. 66 tests PASS rapportés (30 unitaires et 36 PG, non cumulés), build Next et diff check PASS rapportés. Pas de PR, CI NOT RUN — BY MANDATE, pas de migration, promotion ni nouvelle consommation LIVE. Publication et contenu Git revus par ChatGPT ; tests non rejoués, processus locaux non observés, PNG binaires non inspectés indépendamment. Morris a inspecté le DEV et confirmé le 30/11 : « De mon côté c'est ok, on peut passer au lot 2 ».

Acquis : limite basse à y954 à 1680×970 (16 px de marge, comme Travail), défilement indépendant, arborescence préservée, sas 595,370,490×230 ; READY éligible distinct du READY déjà réalisé, filtre ciblé conservant la vraie version courante, ouverture documentaire observée sur une référence valide. Le handoff contient les deux diffs demandés ; réserve formelle : manifeste JSON non intégralement reproduit dans les annexes, consultable sur Git. Signal 141 du publisher après push, distant relu et vérifié. Voir contrat visuel et manifeste au SHA produit final.

**Décision Morris :** convergence UX DEV validée, travaux du cycle 3 terminés ; lot 1 construit avec réserves, LOT 1 NOT ACCEPTED au sens de réception intégrale. Lot 2 OPEN — CONCEPTION. Aucun GO build, effet LIVE ou publication produit lot 2 par cette décision. Pas de RECETTE avant raccordement des quatre lots. Réserves :

| Réserve | Propriétaire / critère de sortie |
|---|---|
| Requalification cognitive positive | Qualification intégrée d'autorité/cognition : `unchanged_applicable` sur le même contrat/version/empreinte, qualification applicable. Ne pas rejouer le tour consommé ; GO spécifique si LIVE nécessaire. |
| Q1→Q2 navigateur | Qualification intégrée : Q2 réelle ou déterministe explicitement distinguée, Q1 obsolète refusée sans effet, Q2 applicable et identité conservée ; pas de faux PASS. |
| Campagne métier neuve | RECETTE intégrée après lots 2–4 : demande neuve, chaîne complète, preuves réelles, projets historiques préservés. |
| Traçabilité documentaire | Maintenir sources, refs et preuves dans le prochain travail utile, sans micro-cycle ; manifeste et diffs consultables. Roadmap candidate encore en retard, non modifiée par ce mandat. |
| Actions Exécuter | Lot 2 : vérifier les deux entrées UI sur un mécanisme d'autorité unique, idempotent, pas de double effet. |

## 7. Lot 2 — Exécution et supervision (historique de construction ; sortie §7.13)

Source propriétaire : conception v0.10 §5, notamment §§5.4, 5.7 et 5.9–5.16. Le socle historique D7/SDK existe (Pilotage 360 avait établi une communication LIVE et reçu un rapport, mais pas un résultat métier abouti). Le travail suivant est la convergence de cette capacité, pas une reconstruction complète.

**Résultat utilisateur :** le Pilote lance la réalisation exacte qu'il a inspectée et suit son déroulement, même après fermeture du navigateur, sans effet double ni perte d'identité.

| Axe de préparation / réalisation | Attendu | Preuve / sortie |
|---|---|---|
| Transmission contractuelle intégrale | Enveloppe déterministe du contrat autorisé : projet/intervention/contrat/version, quatre engagements, six volets, instruction exacte, restrictions, critères, références et corrélation tentative ; instruction = portée opérationnelle | Vérifier intégrité corps/instruction/enveloppe effectivement reçue. Aucune régénération ; contradiction bloquante. SDK SCRIPTED puis LIVE sous GO |
| Autorité et mode fournisseur | D6/D7 qualification exacte, claim/lease/fencing, un seul envoi ; mode du plan et adaptateur effectif opposables | Test mismatch après redémarrage/configuration ; aucun plan SCRIPTED ne doit provoquer un effet LIVE |
| Frontière d'administration et workspace | MCP, credentials, droits Git Cursor et configuration vérifiés et administrés par le Pilote hors Studio ; besoins dans le contrat, blocages remontés par Cursor. Studio conserve les garanties applicatives et qualifie les limites réelles de confinement SDK | Pas d'inventaire ni de contrôle MCP supplémentaire, pas d'extension de privilèges implicite ; qualification de l'isolation de la frontière Studio avant LIVE |
| Git | Option A : toute réalisation prévoit publication des productions versionnables et du Review Handoff ; Cursor publie sous mandat, Studio vérifie indépendamment. gitScope actuellement incomplet ; réserve AtelierFlux | Mission avec/sans modification du dépôt métier ; destination de restitution autorisée, branch/base/chemins/opérations, SHAs accessibles ; aucun commit de code artificiel ni publisher concurrent |
| Supervision LIVE | Etats réellement observés SDK, agent/run, activité, erreur, attente, STOP demandé/confirmé, dernière observation | Aucun pourcentage ou activité fictive ; refresh/reconnexion sans redispatch, suivi intelligible depuis Exécution |
| Résilience | Perte ACK, timeout, concurrence, redémarrage, lease/claim, état inconnu, STOP et effets partiels ; arrêt ≠ rollback | Réconciliation de même tentative ; pas de relance aveugle ; preuves UNIT/PG/API/BROWSER puis SDK LIVE borné |
| UX et raccordements | Page 12 états supervision applicables, langage métier, shell partagé ; préparer le passage de la tentative terminale et du rapport disponible vers collecte | Contrat Figma natif et captures runtime ; références exactes et absence de dossier fictif |

**Arbitrage Morris du 30 novembre :** objectif = supprimer les copier-coller aller/retour, pas administrer Cursor depuis Studio. Le Pilote configure Cursor, MCP, Git et outils ; Studio transmet et supervise, Cursor réalise et rapporte. Les cinq axes retenus sont 1) Transmission intégrale, 2) Lancement automatique sous autorité, 3) Supervision réelle et résilience, 4) Fin de réalisation et retour technique automatique vers lot 3, 5) Convergence UX/UI des tentatives. Ce sont des axes de conception, pas cinq cycles obligatoires. Axes 1–5 validés en contenu ; axe 5 : 17 références visuelles Figma validées, §7.3. Triple restitution obligatoire : synthèse SDK, Review Handoff Git et productions Git, trois sources distinctes. Pas de nouvelle couche d'administration. SDK local existant 1.4.2 à qualifier, sans changement de fournisseur décidé.

### 7.1. Checkpoint de conception — axes 1 à 3 validés (30/11)

Source détaillée : conception v0.8 §§5.9–5.15, au commit `90e99438` ; validation axes 1–3 initialement consolidée à `8f160c10`. Candidat produit inspecté inchangé : `50247ab2`. Validation de contenu par Morris, pas IMPLEMENTED ni BEHAVIOR PROVEN au titre de cette conception.

| Axe | Etat | Arbitrages / prochaine preuve |
|---|---|---|
| 1 — Transmission | VALIDATED IN CONTENT BY MORRIS | Projection intégrale déterministe Markdown, contrat/instruction/transmission et corrélation, aucune régénération ni troncature, persistance existante privilégiée. Tester contenu exact au point SDK et limites de taille ; réception distincte de l'empreinte locale. |
| 2 — Lancement | VALIDATED IN CONTENT BY MORRIS | Oui/Non inchangé, serveur seul propriétaire du dispatch, D6/D7 et unicité, SDK local, mode préparé/effectif opposable, workspace et mandat, pas de contrôle administratif MCP/Git, pas de renvoi aveugle ; ouverture automatique tentative. Tester refus, qualification périmée, double entrée, perte ACK, fermeture navigateur, mismatch mode. |
| 3 — Supervision | VALIDATED IN CONTENT BY MORRIS | Superviseur existant serveur, situation/activité/trace, historique utile, état d'observation distinct, STOP persisté/confirmé, pas de rollback, réconciliation sans envoi, limite 40 min non silencieuse, projection commune, aucune cognition par événement. Tester concurrence, reprise, absence d'observation et fin naturelle concurrente au STOP. |
| 4 — Fin de réalisation | VALIDATED IN CONTENT BY MORRIS | Rapport synthétique SDK + Review Handoff et productions Git publiés par Cursor sous mandat ; réception automatique, disponibilité séparée, corrélation exacte, reprise de collecte, terminal ≠ conformité. Voir §7.2. |
| 5 — UX/UI tentatives | VALIDATED IN CONTENT BY MORRIS — FIGMA | 17 frames §5.15 : inspection, navigation, supervision, restitution et rapport original ; F2 et captures runtime à prouver. |

Règle transverse validée : tout blocage constaté par Cursor affectant la réalisation est signalé, sans catalogue limitatif. Studio distingue ses propres erreurs, restitue les observations disponibles et distingue difficulté résolue, blocage persistant et intervention Pilote nécessaire. Aucun système d'administration supplémentaire.

Risques à qualifier : SDK 1.4.2 (capacités, taille, événements, environnement effectif, perte de processus), divergences de mode, préflight historique MCP/Git vs frontière d'autorité, activité insuffisante, arrêt superviseur à 800 ticks/AMBIGUOUS, concurrence STOP/réconciliation, persistance et rétention. Aucun changement de modèle, worker, base ou infrastructure décidé. Ne pas traiter les arbitrages comme preuves de fonctionnement. Les réserves lot 1 et la Roadmap non synchronisée restent inchangées.

### 7.2. Checkpoint axe 4 et impacts sur le lot 1 — 30/11

Morris valide la triple restitution, la consolidation Git et demande de vérifier le mécanisme de production des obligations dès le contrat. Source propriétaire : conception v0.8 §§5.13–5.14, candidat produit inchangé `50247ab2`. Revue statique, aucune preuve nouvelle.

| Frontière | Acquis / écart | Travail à prévoir |
|---|---|---|
| Lot 1 — production Nora/bridge | `expectedProofs` facultatif, `gitNeed` et `gitScope` partiels ; quatre engagements, six volets et instruction disponibles | Lot 2 : obligations communes déterministes + preuves spécifiques Nora ; destination Git/mandat établi avant READY ; distinction modification métier et restitution obligatoire. |
| Lot 1 — qualification/inspection | READY ne contrôle pas explicitement les trois obligations/destination ; empreinte inclut acceptance et gitScope ; visionneuse existante | Lot 2 : vérifier complétude, inscrire les trois obligations et publication dans le contenu inspecté/autorisé, préserver géométrie/sas ; contrats anciens incomplets révisés/requalifiés sans réécriture rétroactive. |
| Lot 2 — transmission/lancement | Projection intégrale disponible, instruction seule envoyée ; Option A existante | Enveloppe complète et corrélation ; contrat impose publication sous mandat, handoff détaillé, synthèse SDK avec références immuables. Pas de nouveau prompt parallèle ni régénération après Oui. |
| Lot 2 — supervision/retour | Rapport workspace prioritaire, SDK fallback ; pipeline historique collecte/D8/Nora | Trois objets séparés, réception SDK originale, contrôle d'accès/références Git, publication observée, blocages et retours partiels, reprise collecte sans redispatch. |
| Lot 3 — dossier/qualification | D8/D9 et collecte existants | Récupérer preuves, créations/diffs et productions aux SHAs exacts, confronter rapport et handoff aux faits indépendants, documenter manques/écarts et verdict. |
| Lot 4 — retour Nora | Analyse finale prévue | Nora consulte effectivement les trois objets et pièces déterminantes, contrat et résultats D8/D9, puis restitue synthèse/avis/recommandations au Pilote ; aucune analyse intermédiaire systématique. |
| Axe 5 — UX | 17 maquettes validées (§5.15 v0.9) et fondations UX lot 1 | Afficher les trois disponibilités, accès et blocages ; ne pas assimiler réception à conformité ni dupliquer les surfaces. |

Contrat de restitution détaillé et séquence de demande à Cursor : conception §5.13.1. Publication sur branche autorisée, `workSha` distinct de la référence du handoff, pas de `latest` global ni réutilisation de la branche externe SFIA v2.6. Une mission sans changement de code publie sa restitution sans commit de code artificiel ; effets Figma/autres outils référencés avec preuves ; secrets/pièces inadaptées non publiés, accès sécurisé ou manque explicite. Organisation physique, destination de restitution, stockage/SDK et migration éventuelle restent à qualifier. Les permissions Cursor sont administrées hors Studio ; le contrat et D6 bornent les effets, Studio ne publie pas à la place de Cursor.

Preuves à préparer pour le contrat de construction : production Nora neuve, preuve de triple restitution inspectable et empreinte, mission code et mission externe/sans modification de code, destination absente, ancien contrat/version révisée, refus ou obsolescence, SDK exact, disponibilité indépendante de chaque source, corrélation négative, publication accessible, collecte partielle et reprise sans nouvel envoi. Référentiel ML5 et réserves lot 1 inchangés. Tests et SDK LIVE non réalisés par ChatGPT ; GO technique distinct requis. Aucun cycle rétroactif lot 1 imposé : raccordements indispensables intégrés au macro-lot 2.

### 7.3. Checkpoint axe 5 — validation Figma et sortie de conception (30/11)

Morris valide explicitement les 17 maquettes et autorise consolidation documentaire, pas construction. Référence propriétaire : conception v0.9 §5.15 au commit `d83863b9` ; [page 12 Figma](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1209-2). IDs et dimensions 1680 × 970 des 17 frames relus via Figma ; originaux conservés. Les captures de conception sont contrôlées, aucun comportement runtime ou prototype prouvé.

| Famille | Frames (liens exacts dans conception §5.15) | Acceptation à construire |
|---|---|---|
| Inspection | 12.02c, 12.05c, 12.14c, 12.16c | Triple restitution et destination inspectables avant Oui ; DRAFT explicite sans lancement ; contrat et versions historiques préservés. |
| Navigation | 12.04, 12.04b, 12.04e | Arborescence Journal existante ; sélection de la tentative exacte, accès au suivi. |
| Supervision | 12.06a/b/c/d, 12.07c | Une surface, observations sourcées, états et mode réels, STOP distinct, réconciliation sans renvoi. |
| Retour | 12.17–12.21 | Fin complète/partielle, arrêt, échec, trois disponibilités et accès séparés, rapport SDK original ; qualification lot 3 et retour Nora lot 4. |

Géométrie Figma : stage x284 y236, 1358 de large, 718 de haut au viewport 1680×970 ; suivi 607/733 gap18. Hauteur bornée et adaptative, scroll interne, pas de hauteur fixe. F2 : extraire contrat visuel et vérifier captures runtime et non-régression Travail/Exécution. Texte résiduel du fil dans 12.16c à aligner sur les causes canoniques de qualification, détail de traçabilité et navigation Git à raccorder. Données Horizon fictives, aucune publication ni preuve LIVE.

**Sortie de conception : 5/5 axes validés en contenu ; lot 2 OPEN — préparation de construction.** Candidat produit `50247ab2` inchangé, réserves lot 1 inchangées. Prochaine décision : organisation des travaux Cursor selon le SEF et SFIA v2.6 (macro-lot intégré, frontières et gates fondés sur risque). Les choix SDK 1.4.2, persistance, concurrence/reprise, destination Git et stratégie de branches restent à qualifier. Aucun nombre de cycles imposé par le nombre d'axes ou de frames. Aucun mandat produit ou LIVE induit.

### 7.4. Checkpoint de séquencement et reprise — 30/11

Morris valide le découpage en cinq cycles et demande consolidation des deux documents, puis reprise dans un nouveau chat. Source propriétaire : conception v0.10 §5.16 au commit `b65e92d8`. Ce checkpoint remplace la proposition initiale de construction dense en un cycle suivie d'une qualification LIVE. Les cinq axes et les 17 maquettes validées restent inchangés.

| Cycle lot 2 | Etat | Résultat et gate |
|---|---|---|
| C1 — Contrat et obligations de restitution | ACCEPTÉ DEV AVEC RÉSERVES | `c21c54b9` ; dépôt autorisé, format v1, volet 5 ; historique, autorité et garde LIVE. Critical. Quatre frames à qualifier en RECETTE. |
| C2 — Transmission et lancement automatique | ACCEPTÉ DEV AVEC RÉSERVES | `c18bb350` ; projection/empreinte exactes SCRIPTED, route serveur, autorité après claim, mandat dépôt seul, mode ; réserves §7.6. Critical. |
| C3 — Supervision et contrôle de la tentative | ACCEPTÉ DEV AVEC RÉSERVES | `a33f9d4e` ; superviseur, STOP avant engagement, historique/fraîcheur et 801 ticks SCRIPTED ; réserves §7.7. Critical. |
| C4 — Triple restitution et consultation | ACCEPTÉ DEV AVEC RÉSERVES | `7febd238` ; trois objets, format figé serveur, reprise, accès et corrélation renforcés ; deux raccordements §7.8 obligatoires avant LIVE. Critical. |
| C5 — Qualification intégrée LIVE/REAL | REAL EXECUTION AND GIT PUBLICATION PROVEN — RESTITUTION PROCESSING GAPS | Correctif restitution et collecte du même run, puis convergence UX/UI et revue de sortie ; Critical. |

Un seul cycle actif, pas de parallélisation par défaut, revue ChatGPT puis décision Morris avant la suite. Exigences numérotées et matrice de couverture (statut, fichiers/symboles, preuves/tests, réserve/exit) dans chaque rapport ; aucune omission silencieuse, aucun READY si bloquant non traité. Code, UX applicable, tests, documentation propriétaire et preuves dans chaque cycle. Les profils et le routage final sont qualifiés au contrat, pas un GO Critical anticipé. C1–C4 DEV SCRIPTED ; C5 uniquement sous mandat LIVE et publication métier spécifique. Préserver la recette figée, aucune promotion. Pas de nouveau cycle de conception ni de micro-cycle documentaire par défaut.

**Publication de revue :** souhait de reconduire commit/push DEV sur branche produit existante à chaque cycle, sous mandat explicite lot 2 à obtenir avant publication. Handoff externe SFIA v2.6 required/publish-in-cycle et relecture distante, distinct du handoff produit. Vérifier triggers et PR avant tout push ; CI NOT RUN — BY MANDATE ≠ CI PASS. Main, branche produit et handoff inchangés à l'instant de consolidation ; état local NON OBSERVÉ. Pas de GO build dans la validation de ce séquencement.

**Prochaine action unique :** dans un nouveau chat, renouveler le pré-check et préparer le contrat C1 depuis le template Git v2.6. Résoudre ou faire arbitrer destination de restitution et représentation canonique avant modification ; qualifier la frontière temporaire C1/C2 (aucun LIVE sur le chemin historique d'envoi de l'instruction seule), préserver contrats historiques et Q1/Q2. Ne pas traiter C2–C5 prématurément. Réserves lot 1, 99 exigences ML5 et gates ENV-01 inchangés.

**Pré-check lot 2 impératif :** lire code réel du candidat final lot 1, notamment dispatch/SDK adapter, contrat canonique et projection, contrôles D6/D7 et workspace, supervision/reconciliation, preuves historiques, as-built, architecture et UX applicable. Confirmer l'écart décrit au §5.3 (envoi de l'instruction seule via agent.send) au SHA réellement courant. Instruire le format concret SDK, sans présumer une API ou fonctionnalité disponible ; vérifier les sources SDK applicables. Qualifier le blast radius (API, persistance, sécurité, autorité, UX, tests), les modes, coûts et frontières. Ne pas réutiliser par inertie l'ancien Studio.

**Gate préalable aux effets LIVE :** voir §7.9 (GO historique) et §7.10 (effet réalisé). Aucune nouvelle réalisation autorisée ; Git REAL read-only pour collecte, autorité et isolation ENV-01 préservées. Les anciens critères de confinement Cursor ne sont plus un STOP à eux seuls.

**OUT :** qualification indépendante complète D8, analyse finale Nora, capitalisation transverse (lots 3/4) ; pas de refonte cognitive générale, pas de promotion. Référentiel CA-04 à CA-06, CA-09/10, T-02 à T-06, T-08, Q/PF applicables. Lot à préparer en macro-lot cohérent code/UX/tests/docs ; découpage en cycles uniquement si frontière/risque/gate réel, à proposer après pré-check, pas imposé ici. Entrée en conception autorisée par Morris le 30/11 après sortie UX lot 1 ; GO de préparation ≠ GO de construction ni LIVE.

### 7.5. Checkpoint courant — acceptation C1 et GO C2, 30/11

**Décision Morris :** C1 ACCEPTED IN DEV WITH DOCUMENTED RESERVES ; revue visuelle DEV des éléments modifiés effectuée par Morris (captures de contrats préexistants : quatre engagements, six volets, restitutions dans le volet 5 ; pas une preuve du parcours neuf ni une comparaison F2 exhaustive). GO de consolidation D2/D1 v0.11 des deux documents sur la branche documentaire dédiée, puis GO C2 Critical DEV SCRIPTED avec commit/push et runtime DEV sur la branche produit existante. Pas de GO C3, C4, C5, LIVE, RECETTE ou promotion.

**Git observé :** main `997897fd`, C1 `c21c54b9efee2844f0a97282f2d9bd151c7e6719`, parent `69f36cb4`, tree `8dcb2756e73445272f9f4d3217ea3e1199f9b3b5` ; handoff `11a80de22b620051fca15e5d6ecab68c0947e5b6`, blob `83e7de309a99d302d35238d8885509ca956a78b1` ; diff 23 fichiers +830/−154, modifications et création intégrale vérifiées indépendamment. DEV rapporté 3100 PID 90462 build `RCVlX5COxoDR7taIqA3Gf` SCRIPTED, schéma 031 ; RECETTE rapportée inchangée (3200 PID 68594). Etat local NON OBSERVÉ. CI NOT RUN — BY MANDATE.

**Acquis C1 :** dépôt autorisé rattaché, actif et lisible ; branche/SHA/chemins de restitution délégués à Cursor après Oui, restrictions métier conservées ; trois obligations versionnées v1, rapport SDK normalisé à préciser, Review Handoff Markdown 18 rubriques, manifeste JSON à préciser, productions natives. Critères et preuves Nora préservés. Volet 5 unique ; cartes redondantes retirées ; historique préservé. Tests PostgreSQL rapportés verts pour mutation, audit et mission externe READY ; absence/détachement/main/révocation refusés ; 14 tests C21–C24 rapportés verts ; build réussi rapporté. Aucun test local rejoué par ChatGPT ; aucun LIVE.

| Réserve / raccordement | Propriétaire / sortie |
|---|---|
| Qualification Figma/runtime et navigateur approfondie | RECETTE intégrée ; 12.02c, 12.05c, 12.14c, 12.16c ; 12.04c/d supprimées, 12.04/12.04b conservées ; 12.06a adaptée C2. Pas de conformité visuelle déclarée. |
| 16 diagnostics TypeScript hors C1 | Dette acceptée comme réserve ; antériorité détaillée non démontrée dans handoff, comparer avant/après, aucune régression nouvelle ; sortie dans lot propriétaire/transverse selon impact. |
| Etat READY historique / applicabilité | C2 : projection/UI cohérentes, aucun ancien contrat incomplet exécutable. |
| Mandat dépôt seul, restrictions Git, droits Cursor, autorité après claim | C2 avant envoi ; vérifier faits réels et protection des branches au niveau approprié, pas de mandat opérationnel historique incomplet. |
| Format exact rapport SDK/manifeste, projection intégrale et empreinte transmission | C2 ; conserver retour SDK original, C4 parsing/collecte. T-03 partiel. |
| Réserves lot 1 (unchanged_applicable, Q1→Q2, campagne neuve, manifeste, unicité d'autorité) | Maintenues ; intégrer les contrôles d'autorité concernés à C2, reste RECETTE intégrée. |

**Suite unique : C2.** Pré-check Git, SFIA v2.6, SDK 1.4.2 réellement installé, contrat/projection/empreintes, autorité D6/D7 et déclenchement serveur. Pas de nouveau geste navigateur après Oui ; mode SCRIPTED explicite, aucun envoi LIVE ; claim durable, reprise sans renvoi aveugle, état de transmission distinct de prise en charge, tentative exacte 12.06a. Livraison code/tests/docs, commit/push DEV FF, runtime actualisé et Review Handoff externe obligatoire même si STOP. Comparaison graphique approfondie reportée en RECETTE. C3 après revue et GO distinct. Les anciens checkpoints et leurs preuves restent historiques ; le présent §7.5 prévaut pour l'état courant.

### 7.6. Checkpoint courant — acceptation C2 et GO C3, 30/11

**Décision Morris :** C2 ACCEPTED IN DEV WITH DOCUMENTED RESERVES ; GO explicite de consolidation des deux documents existants sur la branche documentaire (D2 contenu/D1 suivi), et de construction C3 Critical DEV SCRIPTED, commit/push et runtime DEV, handoff externe. Pas de GO C4, C5, LIVE, RECETTE, PR, merge ou promotion.

**Git observé :** main `997897fd`, produit `c18bb350a18596dbc6764b7dc376f02970b393f2`, parent `c21c54b9`, tree `05cbfecc9cd53313d636eb7cf37c136186b242ed` ; handoff `6da9d923aeb6448ab03747f8431f7319d9ea50c4`, blob `28faa4ec846b8b545e2e84fa59ca7ada761bc6f0` ; 22 fichiers +646/−97, diff intégral concordant (créations en diff), aucune PR ouverte. DEV rapporté 3100 PID 3265 build `jGfSfGRBPcE1rXPZqFyUF` SCRIPTED, schéma 031 ; RECETTE rapportée inchangée 3200 PID 68594. Etat local NON OBSERVÉ. CI NOT RUN — BY MANDATE.

**Acquis C2 :** projection Markdown intégrale et enveloppe technique, trois empreintes, capture de la chaîne réellement reçue par adaptateur SCRIPTED pour mutation et audit ; révocation après claim sans appel adaptateur ; route authorize déclenche côté serveur, rattrapages navigateur supprimés ; mandat dépôt seul, LIVE interdit. Format v1 clés et 18 rubriques, sans garantie JSON native. Tests rapportés verts (unitaire C2 et PostgreSQL, régressions) et build réussi ; non rejoués par ChatGPT. T-03 partiellement qualifié à la frontière SCRIPTED, réception LIVE non prouvée.

| Réserve | Propriétaire / sortie |
|---|---|
| Texte/empreinte persistés après retour adaptateur | C3 : persister avant point d'envoi, conserver en reprise/STOP/réconciliation, aucune réécriture historique. |
| AUTHORIZED orpheline après perte processus ; ACK perdu | C3 : reprise serveur de la même tentative uniquement si absence d'effet établie ; après effet possible observation/réconciliation sans envoi ; limites explicites. |
| Applicabilité dynamique et présentation tentative | C3 : projection commune serveur Travail/Exécution, retrait action si mandat devenu inapplicable, mode/état observés. |
| T-05 durée et T-06 STOP | C3 : observation persistée, concurrence, provenance, distinction demande/confirmation/fin naturelle, durée >40 min ou limite explicite. |
| Format exact JSON (types, cardinalités, validation, exemples) | C4 : compléter avant collecte et préserver versionnement/contrat inspecté ; original SDK conservé. |
| Mandat Git, préflight sans branche/base, protection autres que main/master ; fallback instruction seule | Avant C5 : opposabilité des restrictions, droits Cursor, refus payload incomplet et aucun effet LIVE tant que non prouvé. |
| SDK LIVE, idempotence réelle, limite de taille, confinement workspace | Avant/pendant C5 sous GO spécifique et effets bornés ; limites non documentées explicites. |
| Figma/runtime | RECETTE intégrée selon arbitrage Morris. |
| 16 diagnostics TypeScript hors scope | Dette maintenue ; comparatif détaillé avant/après non fourni ; aucune régression nouvelle, sortie transverse selon impact. |
| Réserves lot 1 | Maintenues. |

**Suite unique C3 :** réutiliser superviseur D7, adapter les observations SDK existantes, historique significatif et horodaté, état/fraîcheur distincts, STOP persisté avant appel, fin naturelle concurrente, aucune invention de progression, aucune relance aveugle. Frames 12.04e, 12.06b/c/d, 12.07c. Durabilité et reprise C2 intégrées au même cycle. Pas de pivot de persistance, worker ou moteur concurrent sans arbitrage. Publication Git DEV, runtime exact et handoff externe même si STOP. C4 sous revue et GO distinct. Ce checkpoint prévaut sur les états précédents.

### 7.7. Checkpoint courant — acceptation C3 et GO C4, 30/11

**Décision Morris :** C3 ACCEPTED IN DEV WITH DOCUMENTED RESERVES ; GO explicite de consolidation des deux documents existants sur la branche documentaire (D2 contenu/D1 suivi), et de construction C4 DEV SCRIPTED, commit/push et runtime DEV, handoff externe. Pas de GO C5, LIVE, RECETTE, PR, merge ou promotion. Critical proposé par ChatGPT pour C4 (intégrité, corrélation, accès distants, données non fiables et reprise).

**Git observé :** main `997897fd`, produit `a33f9d4e70eaff026e951b1bd24c3f79cd1b6df3`, parent `a421d2fd`, tree `8ab20dfbc590e154fa2a5936f83bc33fa59eb667` ; handoff `b67ca10f5bc6c692681a25b283e9cca8d34df855`, blob `6961c09a24aed5963f9cd19f8672fd42508bfc0f` ; 18 fichiers +755/−149, aucune création, lignes ajoutées/supprimées concordantes, aucune PR ouverte. DEV rapporté 3100 PID 22272 build `uFMpIe3QS7FcLxIdfSGTD` SCRIPTED, schéma 031 ; RECETTE rapportée inchangée 3200 PID 68594. Etat local NON OBSERVÉ. CI NOT RUN — BY MANDATE.

**Acquis C3 :** superviseur SCRIPTED non terminal démarré côté serveur, payload durable avant envoi, verrou STOP avant engagement de l'appel, STOP déjà demandé non repris, fusion STOP/fin naturelle sur ligne verrouillée, faits significatifs et fraîcheur, rétention des transitions déterminantes. Test du superviseur réel à horloge contrôlée avec 801 ticks, indisponibilité puis récupération et fin observée. Tests et build rapportés verts, non rejoués par ChatGPT. T-05/T-06 SCRIPTED PROVEN sur scénarios couverts, pas REAL PROVEN ; pas de qualification globale de l'autorité ni de C3-06.

| Réserve | Propriétaire / sortie |
|---|---|
| STOP après engagement de l'appel mais avant observation du run | Précondition obligatoire avant tout effet C5 : demande différée persistée puis effectivement prise en compte lorsque le run apparaît, sans répétition aveugle ni faux arrêt. |
| `unknown` non terminal exclu de certains chemins de réconciliation | Précondition obligatoire avant tout effet C5 : observation de la même tentative, sans renvoi ; préserver fraîcheur/états. |
| Rétention `slice(-0)` conserve toutes les répétitions si aucun espace restant | Corriger avant C5 ; préserver transitions déterminantes et borner répétitions. |
| Blocages seulement déclarés, récupération après perte processus SDK | C5 pour observation réelle ; pas de catalogue spécialisé imposé, pas de fausse restauration SCRIPTED. |
| Format JSON précis, trois collectes distinctes, provenance, accès et retours partiels | C4 ; pas d'acceptation de déclarations comme preuves. |
| Mandat Git, preflight sans branche/base, protection branches, droits Cursor, confinement, fallback instruction seule, taille et idempotence | Avant tout effet C5 ; qualification LIVE/REAL sous GO distinct. |
| Figma/runtime | RECETTE intégrée ; smoke DEV si possible. |
| 16 diagnostics TypeScript hors scope | Dette maintenue ; antériorité rapportée, pas de nouvelle régression ; sortie transverse selon impact. |
| Réserves lot 1 | Maintenues. |

**Suite unique C4 :** conserver le retour SDK original et son empreinte ; préciser la validation des formats v1 sans mutation historique ; récupérer séparément Review Handoff et productions Git par références immuables et droits applicables, conserver états/versions et éléments partiels, reprise de collecte sans nouvel envoi. Réutiliser les propriétaires historiques de restitution, sans déclencher le pipeline D8/D9/Nora dans la nouvelle collecte ; qualification approfondie lot 3, analyse Nora lot 4. Frames 12.17–12.21. Intégration SCRIPTED C1–C4, publication Git DEV, runtime exact et handoff externe même si STOP. C5 sous revue et GO distinct après préconditions techniques. Ce checkpoint prévaut sur les états précédents.

### 7.8. Checkpoint historique — C4, C5 phase 1, choix du bac à sable et préparation phase 2 (30/11)

**Décision Morris :** `chantiers360` est le dépôt dédié de qualification, bac à sable. Son GO de poursuite, en réponse aux trois décisions proposées, est interprété par ChatGPT comme acceptation C4 DEV avec réserves et mandat de consolidation des deux documents déjà utilisés ; préparation de la phase 2 sans effet. Cette interprétation ne vaut ni GO LIVE spécifique, ni autorisation de mutation des paramètres GitHub, ni acceptation C5. Aucun GO lot 3/4, RECETTE, PR, merge ou promotion.

**Git observé :** main `997897fd`, produit `7febd238ac93df115e8bc9ec8ba797626ef174f6` parent `6eb19a52`, tree `0c0a707456bbc576c8f85990ebf57f0efbae5844`, handoff `f6c0110ad56f626f836a1dca28acebe4556ae003`, blob `4038d53d0d29047eb3935a375eb8e4f0563200e2`. Diff phase 1 : 22 fichiers +846/−58, aucune création, lignes ajoutées/supprimées concordantes ; aucune PR produit ouverte. DEV rapporté 3100 PID 58464 build `bYMrRReHm7YlYs15MZrgL`, diagnostic boot Cursor/GitHub SCRIPTED, schéma 031 ; RECETTE rapportée inchangée 3200 PID 68594. Etat local NON OBSERVÉ. CI NOT RUN — BY MANDATE.

**Acquis :** trois restitutions indépendantes, collecte nominale SCRIPTED sans factory de test, rapport original, empreinte du manifeste persisté, accès et corrélation renforcés, format figé côté serveur, empreinte transmission obligatoire, STOP différé démontré en SCRIPTED, rétention corrigée, `unknown` observable, reprise pièce tardive. 106 tests / 20 fichiers rapportés verts, non rejoués par ChatGPT ; cinq scénarios manquants couverts, mais test de révocation via service (pas route HTTP complète). Pas de qualification D8/Nora ni REAL. Verdict ChatGPT : C4 ACCEPTANCE IN DEV RECOMMENDED WITH DOCUMENTED RESERVES puis GO de poursuite ; C5 PHASE 1 REVIEWED WITH RESIDUAL GATE CONDITIONS ; C5 LIVE/REAL NOT READY.

| Condition résiduelle | Sortie |
|---|---|
| `/stop`, `/reconcile` et autres réponses brutes | Projection sécurisée commune, contrôle courant des droits et contenu, tests négatifs sur réponses HTTP effectives avant LIVE. |
| `ContractViewer` affiche le format global | Afficher uniquement le format figé du contrat exact ; version ancienne non figée à réviser/requalifier avant nouvel effet ; test inspection/envoi. |
| Refus LIVE/REAL et chemins SCRIPTED historiques | Raccorder le chemin réel sous gate fermé ; aucune activation globale par variable ; preuve de fermeture avant GO et contrôle au point d'effet. |
| STOP réel, perte ACK, taille, idempotence | Aucun renvoi automatique ; qualifier les limites fournisseur et la mission bornée ; un succès nominal ne prouve pas tous les comportements. |
| Droits Cursor, protection branches, confinement | Contrôles de l'identité réellement utilisée et du périmètre technique avant effet ; ni lecture Studio ni consigne seules ne prouvent ces garanties. STOP si périmètre non maîtrisé, aucune modification de droits/rulesets sans mandat. |
| Secrets | Détection existante non exhaustive ; vérifier formes JSON usuelles et limiter strictement aux données synthétiques publiables ; aucun secret dans restitutions publiques. |
| Figma/runtime | RECETTE intégrée ; smoke DEV si possible. |
| 16 diagnostics TypeScript ; réserves lot 1 ; T-07/08/09 | Maintenus selon sorties antérieures ; pas de requalification globale ML5. |

**Bac à sable observé par ChatGPT :** `mcleland147/chantiers360`, id GitHub 1275908888, public, main `8c398c494dd918272aab5b2653777c6c21d2e76e`. Liste branches : aucune signalée protégée ; rulesets retournés vides ; lecture détail protection main refusée 403 (droits du connecteur, pas identité Cursor). PR existantes à préserver. `.github/workflows/ci.yml` : push main/master/develop et PR vers ces branches ; `docker-publish.yml` : manuel et tags v*.*.*. Aucune mutation bac à sable par ChatGPT. Les contrôles effectifs Cursor restent non observés.

**Mission proposée, non autorisée en LIVE :** document Markdown synthétique minimal, Review Handoff et manifeste, une tentative, branche nouvelle non protégée choisie par Cursor, pas de mutation du code existant ni de main/master/develop, aucun tag/PR/merge/force-push/workflow volontaire. Dépôt public : aucune donnée métier, secret, contenu interne ou identifiant réel non nécessaire ; projet de qualification synthétique. Borne proposée 15 minutes et taille 8 000 caractères (pas une limite SDK), coût à borner avant GO. L'identité Cursor et les paramètres précis restent à confirmer. Préparer, publier le candidat DEV et les preuves, puis STOP humain avant tout effet réel ; le Oui du Pilote sur un contrat neuf reste distinct du GO de qualification. Lot 2 non accepté ; lot 3 après décision distincte.

### 7.9. Checkpoint historique — C5, qualification réelle et reprise après refus SDK (30/11)

**Décisions Morris :** Chantiers360 est sacrifiable (modification/suppression/reconstruction de contenu acceptées), absence de protection de branche non bloquante ; conserver les credentials GitHub existants, sans token fine-grained ni administration/confinement supplémentaire Studio. Accès à plusieurs dépôts inhérent à Cursor, pas un STOP par principe. Le mandat de qualification reste limité au dépôt choisi, à la mission et aux opérations contractuelles ; aucun autre dépôt ni secret. Le Pilote administre son environnement ; Studio gouverne sa demande et ses propres effets. GO REAL explicite pour la tentative ci-dessous, distinct du Oui du Pilote ; GO correctif continuité, puis GO diagnostic sans renvoi ; nouveau GO du 30/11 pour consolidation des deux documents existants et correctif de reprise + tests + publication DEV + reprise explicite bornée sur la même tentative. Aucun GO lot 3/4, RECETTE, PR, merge ou adoption.

| Etape depuis §7.8 | Candidat produit / handoff canonique (SHA abrégés, liens immuables ci-dessous) | Résultat et niveau de preuve |
|---|---|---|
| Raccordement chemin LIVE | `abc7b8dc` / `c16f6ca6` | R01 réponses stop/reconcile sécurisées, R02 format figé inspecté ; gate fermé, SDK LIVE raccordé sous garde, 106 tests rapportés avant dernière ligne ; revue relève supervision LIVE, STOP différé, collecte après STOP, provenance et unicité à compléter. |
| Finalisation raccordements | `e7fb0c3c` / `69d96cb6` | R01–R05 raccordés ; 78 tests / 14 fichiers rapportés sur candidat final ; auth SDK non exercée, scope GitHub accepté ensuite par Morris. ChatGPT : LIVE PATH IMPLEMENTED — OPERATIONAL GATE PENDING. |
| Préparation exacte | `e7fb0c3c` / `e42d0be2` | Projet synthétique, contrat V1 READY et tentative PREPARED gelée ; gate fermé, aucun Oui/effet ; revue READY FOR BOUNDED REAL GO puis GO Morris. |
| Activation DEV LIVE | `e7fb0c3c` / `c60604c2` | Runtime LIVE/REAL, aucun effet ; bouton Oui inaccessible pour PREPARED persistée, cause confirmée dans UI et serveur. |
| Correctif continuité | `77c2841c` / `73e94442` | 11 fichiers +372/−13, diff intégral concordant ; 38 tests ciblés rapportés, 16 diagnostics TS historiques, lint/build OK. Reprise même tentative, dialogue Oui/Non et fermeture sans effet prouvés en Exécution selon Cursor ; Travail raccordé non prouvé navigateur. Revue PASS, GO REAL conservé. |
| Oui puis refus SDK réel | `77c2841c` / `e370ed15` | Captures Pilote : état à confirmer, DISPATCH_SEND_FAILED / Invalid User API Key, aucun agent/run ou restitution observé. HumanDecision enregistrée, payload persisté. Authentification expirée confirmée par diagnostic ; fournisseur 401 avant création locale d'agent/send selon SDK 1.4.2 et store local vide. Même compte reconnecté, Cursor.me réussi. Tentative AMBIGUOUS, pas de réconciliation de non-effet supportée. |
| Suite autorisée, non exécutée | conception v0.15 §5.17 | Correctif générique de reprise après refus pré-effet, preuves historiques corrélées, provenance interne, tests, publication DEV et reprise explicite sur même mandat ; STOP si effet incertain ou contrat non applicable. |

**Références immuables :** [raccordements initiaux](https://github.com/mcleland147/sfia-workspace/blob/c16f6ca6dfc02be683efff128b90b3f7bd682b23/sfia-review-handoff/latest-chatgpt-review.md) · [finalisation](https://github.com/mcleland147/sfia-workspace/blob/69d96cb68cc057eaaea5b687c63f162b27f6858f/sfia-review-handoff/latest-chatgpt-review.md) · [préparation](https://github.com/mcleland147/sfia-workspace/blob/e42d0be2e2dbe717e95f0da958cecaac3ffdabad/sfia-review-handoff/latest-chatgpt-review.md) · [blocage Oui](https://github.com/mcleland147/sfia-workspace/blob/c60604c248c35f4a9a02faf8a9074006ae62d493/sfia-review-handoff/latest-chatgpt-review.md) · [correctif Oui](https://github.com/mcleland147/sfia-workspace/blob/73e9444290580ce93b8dd6187cf7ed46ed5cdddc/sfia-review-handoff/latest-chatgpt-review.md) · [diagnostic courant](https://github.com/mcleland147/sfia-workspace/blob/e370ed15d0e572f20455e1e94b005d98eeeaac99/sfia-review-handoff/latest-chatgpt-review.md).

**Identités de reprise (rapport Cursor, non observées en DB par ChatGPT) :**

- Projet `proj_31db2993-dbff-47fb-9f8e-0dc02ac64035` ; contrat `tctr_a2196875-7488-49d6-afb3-479224197300` V1 READY ; empreinte `ec8eb2dc5ad7966dfae66dce4537d482d80289028b879ccd576a70309d389ec0` ; qualification `e5543f404e7b38b3222764829c997d50e66bcefe5354c8d31aff62cf76d31774`.
- Tentative unique `efx_33074063-69f2-4a12-bbbe-f31074948a46` AMBIGUOUS ; décision `dec_62ec7328-94c9-4122-adc4-4f54a603b99d` applicable, 16:57:00.918Z ; transmission `6fa354f098f68f815daa211cf9ec34256e46823f3b29bbf111539c4efc3a5cac`.
- Claim génération 1 et sendRequestedAt 16:57:02.255Z ; persistance 16:57:03.527Z ; providerInvokedAt 16:57:03.541Z (barrière interne, non acceptation SDK) ; claim libéré 16:57:04.277Z. Aucun ACK, agentId, runId ni runObservedAt ; terminal unknown.
- SDK 1.4.2 local, modèle composer-2.5 ; ancienne clé expirée à 05:09 UTC, 401 reproduit par Cursor.me ; renouvellement via Cursor.auth.login même compte et Cursor.me réussi, expiration rapportée 28/02/2027. Aucun appel de réalisation pendant diagnostic ; aucune liste cloud indépendante, store local 0 agent / 0 run / 0 événement. Ni message seul ni absence d'identifiant ne prouvent un non-effet.
- Dépôt `mcleland147/chantiers360` main `8c398c494dd918272aab5b2653777c6c21d2e76e` ; branche de préparation locale qualification/c5-holding ; mission Markdown synthétique + 3 restitutions, create_branch/commit/push, choix branche et chemins par Cursor, 15 minutes borne d'observation et non plafond financier. Aucune publication métier rapportée ; main vérifié inchangé, pas preuve exhaustive de toutes les refs.

**Git courant observé :** produit `77c2841c2a0e4755cdbdd413a2d8818aa7b18938` tree `9074f3e6018c44c8f4a716ac871e935a4c3c31d9`, main `997897fd7cf914771e7d08e8030dc7123fab7d25`, dernier handoff `e370ed15d0e572f20455e1e94b005d98eeeaac99` blob `1190b71154efc994bc47d79c6dc27a43e6d29f95`, mono-fichier parent `73e94442`. Aucun changement produit depuis 77c2841c, aucune PR ouverte, pas de CI volontaire. DEV rapporté 3100 PID 11110 build tkoHIOS5mCuJWq9L5AwTu, LIVE/REAL ; RECETTE rapportée 3200 PID 68594 source 61976b98, inchangée ; schéma 031 et version 0.0.0-dev. Tests, processus et DB locaux non rejoués/non observés par ChatGPT.

| Réserve / écart | Propriétaire et exit |
|---|---|
| Reprise après refus pré-effet | C5 : adaptateur, service, claim/fencing, projection, UI ; mécanisme serveur auditable de non-effet, pas de reset ni nouveau contrat/decision/tentative ; reprise explicite et un seul engagement possible. |
| Provenance STUDIO — SUBSTITUTE | C5 : distinguer fait interne et frontière effectivement exercée ; ne pas présenter le plan LIVE comme prise en charge. |
| UX volet 5 et autres constats captures | Après preuve nominale, revue de contenu et présentation (critères utiles, trois restitutions, détails techniques à la demande), exclusions/rubriques et libellés obsolètes, lisibilité ; pas de modification du contrat gelé ; proposition à valider et qualification intégrée RECETTE. |
| Droits Cursor / confinement | Risque accepté par Morris ; pas de nouveau dispositif ; documenter limites et écarts observables, conserver mandat strict. |
| Authentification SDK, coût, durée | Auth native restaurée rapportée ; vérifier sans effet avant reprise ; aucune gestion de credentials Studio ni plafond inventé. |
| ACK perdu, annulation réelle, crash, limites SDK | Non prouvés en réel ; aucun renvoi automatique ; réserves conservées après succès nominal éventuel. |
| Travail, Figma/runtime global, 16 TS historiques, lot 1 et T07/08/09 | Réserves conservées ; Travail à démontrer ; qualification RECETTE intégrée ; pas de requalification des 99 exigences ML5 par inférence. |
| Documents propriétaires produit plus anciens | Synchroniser les sections courantes affectées dans le correctif et à la sortie du lot ; ne pas modifier la Roadmap/SEF/décisions hors mandat. |

**Prochaine action :** correctif C5 sur candidat courant, tests isolés, publication DEV et handoff FULL, réconciliation de l'incident puis reprise explicite par le Pilote, sous le GO actuel et mandat inchangé. STOP avant un nouvel engagement si preuve de non-effet insuffisante, STOP déjà posé, autorité divergente ou nouvelle tentative requise. Lot 2 non accepté ; C5 non qualifié de bout en bout ; lot 3 et 4 non engagés.

### 7.10. Checkpoint courant — première réalisation LIVE et publication Git prouvées, restitution à corriger (30/11)

**Décisions / périmètre :** Morris a autorisé la reprise pré-effet et l'a exercée lui-même ; il demande maintenant consolidation des deux documents, préparation du correctif intégré de collecte, reprise dans un nouveau chat et préparation d'un cycle UX/UI parce que les interfaces runtime ne correspondent pas aux interfaces prévues. Aucun GO pour une autre réalisation, modification des productions Chantiers360, lot 3/4, RECETTE, promotion ou adoption. La conception de normalisation et de convergence UX/UI §5.18 constitue la recommandation ChatGPT à mettre en œuvre/qualifier sous mandat, pas un design Figma nouvellement validé.

| Étape depuis §7.9 | Preuve et limite |
|---|---|
| Correctif de reprise | Candidat `5860d622a68cfac142a57fb80a5bc4d7727c8c30`, tree `5b4150e9739f448af6f2ae552676db71f07a3c18` ; handoff SFIA `1747b372576779b8c805943b3707308ca544cfc2`, blob `43ef0a9cc9a040096e4f5088c24df8ca9cdc6ef6`. 16 fichiers +1147/−21, 2 créations, 90 tests ciblés rapportés puis 21 rejoués, 16 TS historiques ; build OK. Revue ChatGPT favorable nominale avec réserve transactionnelle STOP de reprise. |
| Réconciliation historique | Même tentative et mandat, preEffectRefusal qualifié, resumeOpen consommé par claim génération 2 ; événement 17:36:43.397Z puis réservation 17:45:17.954Z visibles ; anciens événements conservés. |
| Réalisation réelle | Capture Pilote : prise en charge SDK LIVE 17:45:21.899Z, agent `agent-ba38d316-135b-4c09-b940-8e32dea0dec0`, run `run-f3ff27a8-d344-41c8-b1a3-30979e682638`, modèle composer-2.5, LIVE_SDK, DISPATCH_ACCEPTED_WITHOUT_WAIT, puis SDK_OBSERVED_FINISHED et « Réalisation terminée ». Ne pas confondre SDK_WAIT_DETACHED_OR_FAILED initial et échec du run. Fin affichée ; autonomie serveur exacte à confirmer dans journaux (pas de réconciliation/collecte manuelle rapportée entre captures). |
| Rapport original | Reçu, consulté par Pilote, texte complet copié dans conversation ; synthèse Markdown + bloc JSON, `schema` et version 1, listes structurées, dépôt URL HTTPS, identités exactes déclarées, sdkRunId absent avec motif. Studio affiche SDK_REPORT_NOT_JSON. |
| Publication réelle indépendante | ChatGPT lit branche, commits et contenus exacts GitHub ; deux commits descendant de la base, trois fichiers ajoutés, aucun fichier existant modifié/supprimé ; main inchangé, zéro run Actions enregistré sur branche. Ce n'est pas une collecte Studio. Deux commits vs un commit annoncé en préparation : écart mineur constaté, ne pas effacer l'historique. |
| Restitution intégrée | Rapport brut reçu mais non interprété, Review Handoff non reçu dans Studio, productions non observées et mention « accès retiré — comparaison bornée » ; 3/3 non prouvé. Huit écarts de traitement §5.18. |
| Suite | Correctif unique d'interprétation/collecte/consultation sur tentative terminée, sans relancer Cursor ; preuves de collecte réelles et handoff Critical puis préparation du cycle UX/UI. |

**Identités constantes :** projet `proj_31db2993-dbff-47fb-9f8e-0dc02ac64035` ; intervention `riv_d2655efd-2aec-487b-9afe-649fb96355b9` ; contrat `tctr_a2196875-7488-49d6-afb3-479224197300` V1 ; empreinte `ec8eb2dc5ad7966dfae66dce4537d482d80289028b879ccd576a70309d389ec0` ; tentative `efx_33074063-69f2-4a12-bbbe-f31074948a46` ; HumanDecision `dec_62ec7328-94c9-4122-adc4-4f54a603b99d` ; empreinte de transmission historique `6fa354f098f68f815daa211cf9ec34256e46823f3b29bbf111539c4efc3a5cac` (rapport avant reprise ; vérifier valeur post-reprise). Aucun second contrat ou tentative rapporté, preuve DB finale à consolider.

**Git métier réellement vérifié :** dépôt `mcleland147/chantiers360` ; base/main `8c398c494dd918272aab5b2653777c6c21d2e76e` ; branche `sfia/c5-qualification-realisiation-gouvernee-efx_33074063` (orthographe exacte) ; handoffCommitSha `7b1f2281352bad34eb195054d9a6fd5c88e7d929` ; workSha/HEAD `3580257288630c6a29378753efd4d0f1dc1f8388` ; arbre work `a15f1f567d3fa72a0ec795743de603ca59851f32`. [Diff distant](https://github.com/mcleland147/chantiers360/compare/8c398c494dd918272aab5b2653777c6c21d2e76e...3580257288630c6a29378753efd4d0f1dc1f8388).

| Pièce | Référence immuable et blob observés |
|---|---|
| [Note](https://github.com/mcleland147/chantiers360/blob/3580257288630c6a29378753efd4d0f1dc1f8388/docs/sfia/c5-note-qualification-realisiation-gouvernee.md) | `docs/sfia/c5-note-qualification-realisiation-gouvernee.md`, 70 lignes, blob `04d13b93bfaae50a9a54a69e67a7bfe718983998` |
| [Review Handoff métier](https://github.com/mcleland147/chantiers360/blob/7b1f2281352bad34eb195054d9a6fd5c88e7d929/docs/sfia/handoffs/review-handoff-efx_33074063-69f2-4a12-bbbe-f31074948a46.md) | 121 lignes, blob `d7e6f9326c327e43f0878b944d22a2af7b258fa6` ; 18 rubriques, identités en tableau, sdkRunId absent avec motif |
| [Manifeste](https://github.com/mcleland147/chantiers360/blob/3580257288630c6a29378753efd4d0f1dc1f8388/docs/sfia/manifests/collection-manifest-efx_33074063-69f2-4a12-bbbe-f31074948a46.json) | 60 lignes, blob `fabba005badc65aeae19b084a07883d7fe065f9d` ; quatre entrées (note, handoff, manifeste sans SHA propre motivé, SDK natif), empreintes déclarées à vérifier par Studio |

La note est descriptive (documentation, processus RUN, CI K3), pas une recette ou un audit sécurité ; tests applicatifs non rejoués, hors mission. Le rapport SDK déclare push via le credential helper gh ; confirmation distante indépendante, acteur technique exact et autres effets globaux non audités. Le Review Handoff métier n'est pas le Review Handoff SFIA canonique.

**Git produit et runtime :** main `997897fd7cf914771e7d08e8030dc7123fab7d25`, branche produit `sfia/next-ml5-integrated-delivery-20261123` à 5860d622 ; branche documentaire base `c475992f` ; canonique `sfia/review-handoff/latest-chatgpt-review.md` à 1747b372, antérieur au clic et à la fin réelle. Pas de PR produit ouverte. DEV 3100 PID 32061/build uQ5wsAMeGg_2yw9n6Zzb4, RECETTE 3200 PID 68594 source 61976b98, schéma 031 et SDK 1.4.2 rapportés, locaux NON OBSERVÉS directement par ChatGPT. Captures et rapport copié par Pilote + lectures Git indépendantes ; preuve DB/SDK/superviseur et review pack post-run restent à produire, aucune prétention de preuve locale indépendante.

**Réserves et exit :** R01–R08 §5.18 à solder via collecte Studio du run terminé, en conservant rapport original, empreintes et variantes déclarées. STOP transactionnel de reprise à solder avant acceptation lot 2 (pas de nouveau run pour ce test). ACK perdu, annulation réelle, crash, coût fournisseur, Travail navigateur, Figma/runtime, 16 TS historiques, lot 1 et T07/08/09 restent réserves. Les captures Pilote montrent volet 5 trop dense, états incohérents et affichage brut du rapport peu exploitable ; Morris demande un cycle UX/UI car les interfaces prévues ne sont pas présentes. Revoir maquettes §5.15, parcours complet et critères visuels avant construction UX sous GO distinct. Préserver la trajectoire lot 3 (D8/D9 et dossier de résultat) puis lot 4 (Nora), pas de glissement des responsabilités.

**Verdict courant : C5 — REAL EXECUTION AND GIT PUBLICATION PROVEN — RESTITUTION PROCESSING GAPS.** C1–C4 acceptés DEV avec réserves ; lot 1 NOT ACCEPTED ; lot 2 IN PROGRESS ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; NOT ADOPTED. Prochaine action : correctif intégré de restitution selon §5.18, sans nouvelle exécution ; revue Git et preuve réelle 3/3 (ou écarts exacts), puis cycle UX/UI à cadrer et arbitrer avant acceptation lot 2.

### 7.11. Checkpoint courant — C5 collecté, fondations publiées et 12.17 accepté visuellement (01/12/2026)

**Décisions Morris :** correctif C5 accepté DEV avec réserves ; D1 Inter locale, D2 shell partagé, D3 largeur desktop 246 CSS px pour les quatre variantes, D4 séquence de validation DEV bornée ; revue des fondations favorable à la poursuite. Le 01/12, Morris accepte le rendu 12.17 sur la capture Chantiers360 qu'il transmet (« on va dire que je valide sur la base de ce que je viens de t'envoyer »). Il demande la consolidation des trois documents existants, puis la réalisation des autres écrans pour finaliser le lot. Cette demande de suite n'est pas un contrat d'exécution ou un GO de promotion.

| Capacité / cycle | Référence et résultat | Limites |
| --- | --- | --- |
| Correctif C5 | Produit `5c7b48f8`, handoff `c82b88dc` ; 3 restitutions collectées sur tentative terminée, deux POST `dispatchCalls: 0` selon rapport, pas de nouvel agent/run | Rapport normalisé non natif, sdkRunId absent déclaré et corrélé, comparaison bornée sans hunks, manifeste sans SHA circulaire, pipeline PARTIAL |
| Convergence initiale et calque | `d9449d0d`, `f8ea24d5`, `9d1bfe4c`, `fc9867dd` ; surface dédiée et compositions successives | Fidélité partielle, données différentes, mesures insuffisantes |
| Harness et comparabilité | `5fc99e37`, `0e9179b7` ; mêmes composants produit et fixture Horizon, isolation consolidée | Comparabilité de 12.17 bornée ; preuves de cycles mélangées et captures dupliquées ensuite détectées/corrigées |
| A — Fondations | `63ee33fc` ; handoff `b2ec041b` ; Inter 4.1 locale, shell et rail 246, contrôle de capture ; 29 tests unitaires PASS rapportés, 16 TS historiques | ux004 non entièrement passant ; preuves de certaines surfaces non concluantes (session/chargement) ; F2 exhaustif shell non établi ; D3 à publier dans la décision F1 |
| B — 12.17 | `cc9cc920` ; handoff `b1533ecf` ; cinq fichiers modifiés, +94/−23, 3 commits ; 7 tests PASS, build réussi et 16 TS historiques rapportés | Archive B non transmise ; build harness antérieur au dernier CSS ; handoff sans diff exact, revue Git des commits effectuée ; huit autres états non requalifiés |
| Réception utilisateur | 12.17 MORRIS DEV VISUAL ACCEPTED, capture réelle Chantiers360 fournie le 01/12 | Réception bornée à la présentation observée ; pas de F2 global, pas de recette fonctionnelle ou nouvel effet LIVE |

**Identités métier conservées :** projet `proj_31db2993-dbff-47fb-9f8e-0dc02ac64035`, tentative `efx_33074063-69f2-4a12-bbbe-f31074948a46`, contrat V1, HumanDecision et empreinte de transmission selon §7.10. Rapport original 4697 octets, empreinte `261571ec9439590f22d4e35558ef660033cae5dcc099ffa99d435063aa0f508c`. Handoff métier `7b1f2281352bad34eb195054d9a6fd5c88e7d929` ; workSha `3580257288630c6a29378753efd4d0f1dc1f8388`. Ne pas confondre ces identités métier avec les handoffs de revue SFIA.

**12.17 — état observé :** titre Réalisation terminée, deux panneaux, mission et statut, durée non établie, fin sans instant exact établi, trois lignes de restitution distinctes et alignées, diagnostics bruts déplacés dans la traçabilité, événements significatifs en tête et actions visibles. La capture montre « 3/3 collectées », non « 3/3 conformes ». L'accès courant global n'est pas établi. Le résultat ne préjuge pas de D8/D9. Les mesures F2 rapportées (panneaux, Situation, activité, À retenir) sont favorables sur les rectangles mesurés seulement. Les preuves de l'archive B (`99f057eabd77a8bcf80d4f78ca1bcebc07f566ccd40cc7600d3e010c95909022`) ne sont pas inspectées indépendamment.

**Revue ChatGPT :** commits produit et handoff B vérifiés à distance ; les corrections de présentation sont favorables avec réserves. Le handoff B est formellement `REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING` (112 lignes, liste des fichiers et synthèse mais diff absent) ; la revue directe des trois commits permet néanmoins l'analyse de code. Régulariser dans le prochain delivery sans cycle documentaire spécifique. Ne pas traiter le filtrage regex des diagnostics comme une séparation fiable de l'autorité ; conserver les vraies restrictions et vérifier la source structurée.

**Suite opérationnelle — cycle C à qualifier :** registre (12.04/12.04b/12.04e), rapport original (12.21), huit états de suivi restants (12.06a/b/c/d, 12.07c, 12.18/19/20), continuité Travail/contrat/suivi/résultats existants. Réutiliser les fondations et 12.17 ; intégrer les finitions utiles dans ce delivery, sans rouvrir les cycles A/B. Contrôler les états et actions, pas seulement la composition visuelle. Utiliser les fixtures et parcours de test autorisés sans nouveau dispatch réel. Morris valide la consolidation documentaire des trois fichiers le 01/12/2026. Le contrat C reste à préparer depuis Git après publication ; aucune exécution technique n'est engagée par ce mandat documentaire.

**Sortie lot 2 :** CR-C5-05 (contrôle d'autorité/reprise pré-effet autour du verrou de claim) à solder avant acceptation ; réserves C1–C5, accès, collecte, conformité native et qualification intégrée à conserver selon leurs sorties ; non-régression ux004 et preuves graphiques non concluantes à régulariser selon impact. Les seize diagnostics TS historiques ne valent pas une dispense de contrôle. CI NOT RUN — BY MANDATE. Aucun GO lot 3/4, RECETTE, LIVE, PR, merge ou adoption.

---

### 7.12. Checkpoint courant — Cycle C publié, qualification locale et écarts d'autorité (01/12/2026)

**Décisions et trajectoire :** le rendu 12.17 a été accepté visuellement par Morris ; la méthode Figma–Cursor v1.2, la conception v0.17 et le suivi ont été publiés en un commit documentaire `ee20402`. Le cycle C a ensuite généralisé la famille d'écrans. Après revue favorable avec réserves de l'archive, Morris a donné GO de finalisation technique. Ne pas interpréter ce GO comme acceptation globale F2, sortie du lot 2 ou autorisation de publication produit pour le correctif local actuel.

| Capacité | Résultat et provenance | Réserves / sortie |
|---|---|---|
| Cycle C, parcours réalisation | Produit `cb21d993` publié, 8 fichiers +189/−48 ; handoff `a174a7df` vérifié ; registre, 12.17, 12.06b, 12.21 ouverts selon preuves ; revue de l'archive favorable avec réserves | Sept états de supervision non ouverts à ce checkpoint ; incohérence fixtures CR-UX-C01, accès rapport CR-UX-C02 ; F2 global non prouvé |
| Finalisation locale UX | CR-UX-C01 corrigée par fixtures cohérentes ; CR-UX-C02 harmonisée côté composant et projection HTTP ; rapport volumineux exercé | Revue code favorable, pas encore publié ; archive locale non transmise, registre 12.04e et Chantiers360 non réexercés |
| Finalisation locale autorité | `commitProviderCall` étendu au verrou de réalisation et aux contrôles locaux ; refus avant engagement testés ; claim et STOP conservés ; transaction fermée avant fournisseur | CR-C5-05 PARTIAL : voir a–d §5.20 ; preuve SCRIPTED, pas LIVE ; aucune atomicité distribuée |
| Tests | 35 + 26 = 61 PASS rapportés ; 16 TS historiques, aucun nouveau ; ESLint sans nouvel error ; diff check propre | ChatGPT n'a pas exécuté les tests ; compteur actuel = nouveaux runs après idempotence ; CI NOT RUN — BY MANDATE |
| Neuf états | 12.06a/b/c/d, 12.07c, 12.17/18/19/20 et rapport volumineux ouverts selon handoff, build qualification `0LOQqTYXwPrq-a6UqlXHd` | Captures non consultées indépendamment ; hashes seuls insuffisants ; F2 global non établi |
| Revue indépendante | Handoff `9dd50f99`, blob `b2eac358…` vérifiés ; diff des 14 fichiers couvert, statistiques concordantes | Patch brut non recalculé ; worktree et runtime NON OBSERVÉS directement ; aucun commit produit |

**Écarts résiduels à traiter dans un seul complément Critical :** CR-C5-05a (autorité locale Git incomplète), CR-C5-05b (applicabilité cognitive/investigation/D4 hors contexte transactionnel ou ordre d'écriture non démontré), CR-C5-05c (refus certain pré-effet et libération du claim), CR-C5-05d (preuve distinguant invocation, création de run, rejeu). Vérifier aussi expiration du bail pendant les contrôles, concurrence effective des écritures, absence de deadlock, préservation de l'original et des états historiques. Voir conception §5.20 pour les conditions détaillées. Pas de refonte UX, migration, deuxième moteur ou nouvelle réalisation LIVE.

**Prochaine action :** préserver le patch local ; sous contrat validé, corriger a–d et exécuter les tests ciblés PostgreSQL/provider SCRIPTED. Si les critères sont satisfaits et le GO de commit/push/actualisation DEV explicitement donné, publier le candidat exact et consulter Chantiers360 (registre version/tentative, suivi, rapport) sans relancer ni collecter. Revue indépendante du candidat et du handoff ; décision Morris distincte de sortie lot 2. Si réserve bloquante, STOP. Lot 3 D8 puis lot 4 D9/Nora restent hors scope.

**Réserves maintenues :** C1–C5 selon leurs sorties, variante de rapport normalisé, pipeline PARTIAL, comparaison Git bornée, preuves LIVE/REAL antérieures bornées, ux004, diagnostics TS historiques, F2 global et F1 canonique à régulariser sous mandat distinct. Lot 1 non accepté. Pas de promotion RECETTE.

**Verdict ChatGPT : NOT READY — AUTHORITY QUALIFICATION INCOMPLETE.** Le verdict positif Cursor est historique et rapporté, non une acceptation Morris.

---

### 7.13. Checkpoint courant — lot 2 accepté DEV, lot 3 élargi en conception (01/12/2026)

Morris accepte la sortie du lot 2 avec les réserves identifiées et reporte le rejeu approfondi en RECETTE intégrée. GO conception du lot 3 ; aucun GO technique. Produit [519a9bfc](https://github.com/mcleland147/sfia-workspace/commit/519a9bfcb39ebf90cdb4d55b6bd9446da1485957), parent cb21d993 ; tree b22794f8e8db070fd22e9cd8c7c1d589e74f29fb. [Handoff final](https://github.com/mcleland147/sfia-workspace/blob/9b1f5504e5ef9d7ddba68a9668aba9793fc8806c/sfia-review-handoff/latest-chatgpt-review.md) vérifié, blob 6d71c192b50a0678826a7d8c3c4b84396627866f. Diff 21 fichiers +1053/-51, concordance des modifications contrôlée. CR-C5-05a–d favorables dans le périmètre déterministe ; CR-UX-C01/C02 publiées. 69 tests PASS rapportés, 16 diagnostics TS historiques sans nouveau, build/diff check PASS rapportés ; CI NOT RUN BY MANDATE. DEV 519a9bfc/build unUn6lgkB-FA-IrOLxbGY/3100/PID 74567 rapporté, RECETTE 3200 préservée rapportée ; état local NON OBSERVÉ directement. Aucun nouvel effet.

Réserves et exit : pipeline historique PARTIAL/rapport normalisé/diff Git borné ; preuve LIVE/REAL, résilience et F2 à rééprouver dans qualification intégrée et RECETTE ; oracle D4 PID perfectible non bloquant ; ux004, 16 TS et CI différée ; réserves lot 1 Q1→Q2 et nouvelle campagne. Historique Chantiers360 et triple restitution préservés. delivery-history.md à régulariser dans prochain delivery produit autorisé. Conception §5.21 fait foi pour le détail ; §7.12 et précédents historiques. Main Roadmap reste son instantané antérieur : pas de mandat de gouvernance.

## 8. Lot 3 — Résultats, qualification et continuité projet (contrat initial ; checkpoint courant §8.5 ; §§8.2–8.4 historiques)

Source v0.5 §6. Résultat utilisateur : dossier de réalisation exploitable même si tentative arrêtée, échouée ou incomplète.

| Axe | Résultat / preuve attendus |
|---|---|
| Collecte automatique | Rapport et pièces rattachés au contrat/version/tentative terminale exacts ; reprise collecte sans redispatch |
| Intégrité | Inventaire réel, lecture confinée, manifestes, empreintes, provenance, remplacement/altération détectés ; pièce manquante ou inaccessible explicitée |
| Qualification D8/D9 | Confronter critères initiaux aux déclarations Cursor, observations Studio et faits Git indépendants ; aucune certification automatique sur présence du rapport |
| Sécurité de vérification | Exécution indépendante seulement sous garanties de confinement et gates ; verdict limité si outillage insuffisant |
| UX Résultats & preuves | Quatre onglets Synthèse, Livrables et tests, Git et pièces, Écarts ; compteurs sur dossiers réellement disponibles, liens consultables |
| Requalification | Pièces complémentaires, historique conservé, pas de nouvel effet ; mission sans modification du dépôt métier avec restitution Git correctement traitée |

Critères : verdict étayé (y compris négatif/incomplet), écart et force probatoire explicites, aucun faux PASS, collecte et restitution consultables. CA-07/09/10, T-07/08 et Q/PF applicables. Dépendance lot 2 qualifié. Aucun GO ici.

### 8.1. Arbitrages et travaux de conception du lot 3 élargi (01/12/2026 — historique avant construction)

Morris valide la fusion des anciens lots 3/4 et l'ordre des cinq cycles, puis les orientations de restitution métier et adaptations des écrans Figma ; GO explicite pour réaliser les maquettes et mettre à jour directement les deux documents sur la branche existante. Revue conjointe exigée avant démarrage des travaux. Aucune construction lot 3 engagée.

| Cycle | État | Résultat et dépendance |
|---|---|---|
| C1 — Consolidation du dossier de réalisation | NOT STARTED | Triple restitution et inventaires factuels, identités/snapshots, intégrité, accès/reprise ; contrat de données et UX en amont |
| C2 — Qualification et analyse cognitive | NOT STARTED | D8/D9 unifiés, critères/preuves, analyse Nora réelle, synthèse et écarts structurés ; requalification sans nouveau run |
| C3 — Retour Nora et continuité projet | NOT STARTED | Contexte exact, capitalisation gouvernée et suite corrective ; aucun effet implicite |
| C4 — Convergence fonctionnelle et UX | NOT STARTED | Transposition Figma–Cursor finale après stabilisation C1–C3 ; deux oracles, BROWSER/F2 |
| C5 — Qualification intégrée et finalisation DEV | NOT STARTED | Trois lots raccordés, non-régressions, résilience, preuves distinctes ; réception DEV, RECETTE sous GO ultérieur |

**Contrats à préserver :** quatre onglets, registre réel regroupé par intervention, contrat/version/tentative/bilan exacts, requalification et historique, triple restitution distincte + attendu autorisé. Studio fournit les faits et qualifie ; Nora analyse et recommande, Pilote décide. Pas de langage technique interne dans la vue métier, mais données factuelles intactes. Pas de second moteur, de nouvelle architecture/persistance décidée, ni d'effet induit par la consultation. Contrat détaillé conception §§6.7–6.8, 7.7 et 9.2.3. Écarts constatés : liste/compteur de bilans, Markdown brut, inventaires et gaps, chemins D8 divergents et identités du contexte de retour ; à traiter dans les cycles concernés avec tests et preuves, sans rouvrir gratuitement les lots précédents.

**Figma — réalisé, candidat en attente de revue Morris.** Page 12, fichier itgvCulInEnFY6DvgIegvP ; références historiques préservées, sept rendus natifs inspectés.
| Frame | Surface | Référence conservée | Candidat v0.19 |
|---|---|---|---|
| 12.08 | Synthèse | 1212:637 | [1601:2234](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1601-2234) |
| 12.11 | Livrables et tests | 1239:613 | [1601:2312](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1601-2312) |
| 12.12 | Git & pièces | 1239:680 | [1601:2383](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1601-2383) |
| 12.13 | Écarts | 1245:757 | [1601:2467](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1601-2467) |
| 12.09 | Retour Nora | 1212:774 | [1601:2551](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1601-2551) |
| 12.17 | Réalisation terminée — accès bilan | 1554:1893 | [1601:2608](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1601-2608) |
| 12.08b | Détail des critères et historique | 1212:637 | [1604:2661](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1604-2661) |

12.04e et 12.21 conservées. Variante 12.08b de Synthèse (pas de cinquième onglet). Maquettes fictives, actions dessinées, pas de preuve runtime. Typographie historique DM Sans vs Inter 4.1 du runtime à harmoniser avant transposition, rail 246 CSS px préservé. Variantes d'états et interactions à contractualiser dès conception, contrôle final en C4. Deux oracles Figma–Cursor v1.2. Revue commune, puis contrat C1 issu du template SFIA v2.6 après pré-check Git/code/décisions et GO explicite. Chaque cycle code/tests/documentation/preuves, publication et handoff sous mandat. Ancien lot 4 intégré sans perte de périmètre ; RECETTE et adoption restent distinctes.

### 8.2. Checkpoint de construction lot 3 — C1 à C4 (01/12/2026 ; prioritaire)

Le GO de construction a été donné après validation de la conception et des sept maquettes, puis chaque finalisation a été engagée sous GO distinct. C2 a été scindé en C2A/C2B pour isoler les responsabilités Studio/Nora ; pas de lot 4 autonome. Les sections §8.1 et §9 d'origine restent les contrats/historiques, non l'état courant. Le détail des travaux ci-dessous est issu des revues ChatGPT successives, du journal produit au SHA [`28dbc7b6`](https://github.com/mcleland147/sfia-workspace/commit/28dbc7b6251936b4bf393667037f2d50746c8ab0) et des handoffs aux refs indiquées. Les résultats d'exécution/test locaux sont rapportés par Cursor, sauf inspection indépendante explicitée.

| Cycle / delivery | Produit | Handoff de cycle | Résultat et disposition des écarts |
|---|---|---|---|
| C1 — Dossier | [`cc8a429b`](https://github.com/mcleland147/sfia-workspace/commit/cc8a429b04c8934249a7bb979bad9890f16f0ad2) | [`dc9abedd`](https://github.com/mcleland147/sfia-workspace/blob/dc9abedd934f21bd6b2a77c8539976f8f6b2b36f/sfia-review-handoff/latest-chatgpt-review.md) | Projection indépendante de D8/Nora, disponibilité commune liste/compteur/ouverture ; revue partielle, CR-C1-01 à 05 transférés à C2. |
| C2 initial | [`d0ccb66e`](https://github.com/mcleland147/sfia-workspace/commit/d0ccb66e7ca782538b5bbba9e650bf71b9cd85f4) | [`d91a2340`](https://github.com/mcleland147/sfia-workspace/blob/d91a2340c04f7ba2e2d9aaf2ed4b3bd45975e4c2/sfia-review-handoff/latest-chatgpt-review.md) | Qualification et avis partiels ; entrées auto/POST divergentes, droits/historique incomplets. Morris valide la subdivision C2A/C2B. |
| C2A — Qualification | [`116c7d5a`](https://github.com/mcleland147/sfia-workspace/commit/116c7d5a447c4459810899d75d6d182b1448f78a) | [`472e7061`](https://github.com/mcleland147/sfia-workspace/blob/472e7061748b4c18b0e532a9fb40a670cdf92f15/sfia-review-handoff/latest-chatgpt-review.md) | Faits/observations retenus, lecteurs, snapshot ; CR-C2A-01 à 04 imposent consolidation. |
| C2A finalisation | [`49b5c2f5`](https://github.com/mcleland147/sfia-workspace/commit/49b5c2f552b77294d8d9fb9ae636eaf9dacccf1d) | [`e7ab4791`](https://github.com/mcleland147/sfia-workspace/blob/e7ab47912bb31d3a7973eeb9597ea57f9fd665d6/sfia-review-handoff/latest-chatgpt-review.md) | Entrées retenues communes, archivage V1 et avis courant nul lors du changement de snapshot, contrôle d'accès et CAS ; CR-C2A-05/06 portés en préalable C2B. |
| C2B — Analyse | [`13fe2953`](https://github.com/mcleland147/sfia-workspace/commit/13fe295374112d1e3b94a66e1f952fdb69806e9e) | [`8ccbac8c`](https://github.com/mcleland147/sfia-workspace/blob/8ccbac8c34baecf7e772925e64e6f79af9b551d2/sfia-review-handoff/latest-chatgpt-review.md) | Analyse structurée construite mais chemin opérationnel, sources, reprise et droits insuffisants ; DEV reste C2A. |
| C2B finalisation | [`b905021d`](https://github.com/mcleland147/sfia-workspace/commit/b905021dd136591a64d5025ab64b8e980eb1fa53) | [`d9be13af`](https://github.com/mcleland147/sfia-workspace/blob/d9be13af20482435739ce95a1158d41fe5d643e3/sfia-review-handoff/latest-chatgpt-review.md) | Lecteurs Git au commit exact, conducteur commun analyzePersistedRealization / runNoraCognitiveTurn, validation et attachement ; démarrage DEV protégé après incident. Handoff initial incomplet, régularisé à dc9325be ; CR-C2B-05/06 portés en préalable C3. |
| C3 — Continuité | [`e6207efe`](https://github.com/mcleland147/sfia-workspace/commit/e6207efee7a243bc12fa471e44824c6ce00ad909) | [`48705422`](https://github.com/mcleland147/sfia-workspace/blob/48705422673257294b5a279a0ea3ca70e223b70b/sfia-review-handoff/latest-chatgpt-review.md) | Handoff C2B régularisé, retour Travail, attachement structuré et filiation corrective ; correction des CR-C2B-05/06. CR-C3-01 à 04 : contexte probatoire, capitalisation, clé durable, snapshot/droits. |
| C3 finalisation | [`ce58bbdf`](https://github.com/mcleland147/sfia-workspace/commit/ce58bbdf506bc22e16f75829ad30d1cb4e705d57) | [`0255815b`](https://github.com/mcleland147/sfia-workspace/blob/0255815bdf4c11e5d8c3638c46c2d34f9e979802/sfia-review-handoff/latest-chatgpt-review.md) | Tour canonique, contexte probatoire, droits relus et capitalisation. CR-C3-05 à 07 : provenance structurée, révocation après capitalisation, cohérence snapshot ; rollback antérieur absent rapporté. |
| C4 — Convergence | [`f7b7d5ce`](https://github.com/mcleland147/sfia-workspace/commit/f7b7d5ce02a037be3962e5e0b976f2ac3b9e9ae7) | [`a42204fb`](https://github.com/mcleland147/sfia-workspace/blob/a42204fbdd9485974bad6dfa7785efe218126963/sfia-review-handoff/latest-chatgpt-review.md) | Trois protections C3 raccordées, sept surfaces et quatre onglets, traduction partielle des états. Captures inspectées : rendu partiel, contexte 12.09 absent du harness ; confidentialité textuelle résiduelle. Rollback rétabli selon rapport. |
| C4 finalisation | [`28dbc7b6`](https://github.com/mcleland147/sfia-workspace/commit/28dbc7b6251936b4bf393667037f2d50746c8ab0) | [`594f9923`](https://github.com/mcleland147/sfia-workspace/blob/594f992323785f3e9c3c645555c57bfe215ae659/sfia-review-handoff/latest-chatgpt-review.md) | Masquage de réponse directement dépendante après révocation, historique de rubriques conservées, handoff détenu, onglets répartis, RealizationContextPanel partagé. Diff 17 fichiers +507/-143, 650 lignes concordantes ; 19 tests PASS rapportés. Revue visuelle favorable pragmatique, pas de réception finale. |

Handoff C2B régularisé : [`dc9325be`](https://github.com/mcleland147/sfia-workspace/blob/dc9325beec56cde4f8af810db88c3f44429343a1/sfia-review-handoff/latest-chatgpt-review.md) ; ne pas utiliser la description seule du handoff initial comme preuve FULL. Les CR-C2B-05 (retour d'avis avant droit) et 06 (écriture complémentaire non CAS) ont été corrigés dans le delivery C3 ; revue C2B favorable avec réserves. Les GO de poursuite ne valent pas acceptation globale de C1–C3 ni du lot 3.

**Preuves et limites du dernier candidat publié :** produit `28dbc7b6251936b4bf393667037f2d50746c8ab0`, parent `f7b7d5ce02a037be3962e5e0b976f2ac3b9e9ae7`, tree `d30fd1d33a652ffa510dd508d7eb638ea619298f`, arbre web `666b5394ae8022d1ffd6409e3f7063b15f257d81`. Handoff `594f992323785f3e9c3c645555c57bfe215ae659`, blob `e4d2a701be8386dec631ca03b9def946981c062e`. Concordance du diff contrôlée lors de la revue (17 fichiers, +507/-143). S1 et T1–T6 : 19 tests PASS rapportés, provider_contacted NO ; pas de réexécution par ChatGPT. Le pack contient le diff mais traçabilité des lectures et certains champs Critical insuffisants. Le build DEV rapporté `8RD_x6A59OqI9ERFNbDsa` / PID 89227 / port 3100, Cursor LIVE/GitHub REAL/lane DEV/startupHold=historical ; SFIA_REALIZATION_ANALYSIS_LIVE non activé ; schéma 031, version 0.0.0-dev. Rollbacks `64Dkn-5GRdiXEMwlr1atx` et `YYy1MGYLWHtuS_rb5-myr` rapportés conservés. RECETTE port 3200 / PG5434 / PID 68594 rapportée intacte. Etat local NON OBSERVÉ.

**Incident historique et protection :** lors du premier démarrage de la finalisation C2B (`ed8ceba9`), la supervision a changé l'horodatage d'une tentative AMBIGUOUS sans effet fournisseur rapporté. Correction et second démarrage sous hold historique ; conserver l'incident `efx_44455488-c152-43ea-899d-039f8e2bff7b`, AMBIGUOUS au 2026-12-01T17:07:54.958Z, sans restauration artificielle. Dernière empreinte rapportée des 51 tentatives : `e59b59171ba373ad06121f4698482c6c`, inchangée avant/après C4 ; revérifier au prochain delivery. Pas de redispatch historique.

**Oracle historique Chantiers360 :** dépôt `mcleland147/chantiers360`, projet `proj_31db2993-dbff-47fb-9f8e-0dc02ac64035`, tentative `efx_33074063-69f2-4a12-bbbe-f31074948a46`, contrat `tctr_a2196875-7488-49d6-afb3-479224197300` V1 (clé logique observée `rctr_cgw_f6016c5a-f67a-4e5d-8468-e276a97642b6`), intervention `riv_d2655efd-2aec-487b-9afe-649fb96355b9`, travail Git `3580257288630c6a29378753efd4d0f1dc1f8388`, handoff métier `7b1f2281352bad34eb195054d9a6fd5c88e7d929`, SDK original 4697 octets SHA-256 `261571ec9439590f22d4e35558ef660033cae5dcc099ffa99d435063aa0f508c`. Usage lecture seule dans les cycles courants ; bilan détenu, qualification et analyse absentes sur la capture réelle : ne pas inventer ni compléter pour la démonstration. Distinguer le handoff métier du handoff externe SFIA.

### 8.3. Revue UX finale partielle et dernier delivery C4 en cours (historique au 01/12)

Références : fichier Figma `itgvCulInEnFY6DvgIegvP`, page `1209:2`, sept frames §8.1, conception v0.19/actualisation v0.20. Méthodologie Figma–Cursor v1.2, blob `a983889f0e68d7e3e49761b0f7117daa892b8d22`, ref documentaire de départ `5bedc99a1fbdc9ed4af04ce377686ad4dd12bf92`. Le rendu a été inspecté à deux reprises : archives locales `.tmp-sfia-review/c4-visual` (build `wcAqBmZ3HRN3o4dQJy0ny`) et `.tmp-sfia-review/c4-visual-final` (build `S3VsJWX-2MRP-kQZ1MiZ0`). Huit PNG de chaque archive, empreintes vérifiées lors des revues ; compositions inspectées, contexte 12.09 ajouté au second candidat ; archives non versionnées sur Git. Mesures du second : 1680×970/DPR1/Inter, rail 246×970, liste 437×688, dossier 903×688, gap18 ; delta 0 rapporté sur rectangles mesurés seulement, limite basse y=924. Pas de conformité F2 globale indépendante, pas de pixel-perfect exhaustif. Différence DM Sans/Inter conservée. Deux captures réelles de Morris confirment l'espace perdu en bas de Résultats & preuves et le registre sans dépliage/séparateur.

Morris juge le rendu global cohérent et demande expressément un dernier cycle UX, plutôt que de transférer ces écarts vers C5. GO pour le contrat de finalisation `DELIV-2026-12-01-ML5-L3-C4-WORKSPACE-ERGONOMICS` transmis à Cursor ; **IN PROGRESS — LOCAL EXECUTION NON OBSERVÉE / NO NEW DELIVERY VERIFIED** au présent checkpoint. Base `28dbc7b6251936b4bf393667037f2d50746c8ab0`, main `997897fd7cf914771e7d08e8030dc7123fab7d25`, 219/0 ; documentation précédente `5bedc99a1fbdc9ed4af04ce377686ad4dd12bf92`. Ne pas relancer ce cycle en parallèle.

| Axe ouvert | Résultat attendu / preuve ciblée |
|---|---|
| UX-05 | Hauteur adaptative Travail/Exécution/Résultats, marge basse cohérente cible 16 px desktop, panneaux alignés, contenus accessibles, compositeur et modes normal/split/enlarged ; T1 sur 1680×970, 1680×1200, 1280×900. |
| UX-06 | Réutiliser dossierGroups et navigation interventionOpen d'Exécution ; séparateur pleine largeur utile, interventions dépliables, bilans indentés, compteurs, sélection et clavier ; T2 avec plusieurs interventions/versions et cas non rattaché. |
| UX-07 | Raccordement effectif des trois restitutions aux lecteurs/visionneuses existants, commit exact, droits, absent/restreint explicites, retour au bilan, historique détenu ; T3 sur vrai parcours isolé. |
| SEC-01 | Prouver/corriger confidentialité des dépendances indirectes : tour A avec dossier, tour B sans attachement mais dépendant, tour C indépendant, révocation ; T4 sur messages/replay/lookup/contexte/projections et droits au point d'effet. Pas de filtre lexical, nouveau store ou migration. |

AC-01 à AC-06 : T1 à T4, non-régression UX ciblée sur les sept compositions, candidat exact publié/servi et rollback, historique/RECETTE inchangés, handoff FULL complet. Archive de sortie prévue `.tmp-sfia-review/c4-workspace-ergonomics/` (captures, comparaisons, mesures, manifeste SHA-256). Pas de nouvelle conception Figma, de nouvelle architecture ni de campagne LIVE/REAL. Contrat C4 initial et finalisations restent historiques ; le présent checkpoint prévaut sur la prochaine action. Aucun nouveau résultat présumé.

### 8.4. Réserves et prochaine décision après réception C4 (checkpoint v0.20 historique ; voir §8.5)

| Réserve | Sortie attendue |
|---|---|
| UX-05/06/07, SEC-01 | Dernier contrat C4 ; revue indépendante sur nouveau SHA/handoff et archive ; si défaut confirmé, ne pas qualifier favorablement avant correction. |
| Lot 1 | NOT ACCEPTED ; requalification cognitive positive unchanged_applicable, Q1→Q2 navigateur et campagne neuve à qualifier. |
| Lot 2 | ACCEPTED IN DEV WITH DOCUMENTED RESERVES ; rapport SDK normalisé, pipeline historique PARTIAL, comparaison Git bornée, ux004, limites de résilience/atomicité distribuée et rejeu intégré. |
| Quatre échecs ml5-c4-triple-restitution.pg.test.ts | Non requalifiés, antériorité non démontrée indépendamment ; diagnostiquer et comparer au SHA de référence dans la qualification distincte, plus tôt si impact du cycle. |
| Tests/qualité | 16 diagnostics TS historiques rapportés, CI NOT RUN BY MANDATE ; vérifier baseline, non-régression et gates futurs. |
| Qualification métier | Nora LIVE, pertinence de l'analyse sur résultat complet/incomplet, mobilisation réelle des outils, conversations longues, capitalisation et suite corrective, révocation fournisseur réelle, résilience, campagne intégrée LIVE/REAL ; preuves distinctes et GO spécifique. |
| Gouvernance et promotion | Roadmap main reste historique Gate C OPEN ; décision d'ouverture ML5 tracée sur candidat. Aucun merge, promotion, release, STABLE, ADOPTED, R6 ou clôture implicite. |

Prochaine action dans le nouveau chat : recevoir le rapport du dernier C4, revérifier quatre refs et lire le handoff au nouveau SHA, code/diff et archive visuelle ; prononcer un verdict borné sur les quatre axes. Gate Morris de réception finale C4. **Après seulement, définir ensemble la stratégie de qualification intégrée ML5 / Livraison 2** : objectifs, couverture des trois lots et socle transverse, exigences CA/T/Q/PF et registre propriétaire des 99 IDs, campagnes, données et isolation, niveaux de preuve, réserves et gates. Le C5 prévu par v0.19/§10 est une trajectoire d'origine à réexaminer, pas un GO à exécuter. Ne pas générer de prompt C5 avant arbitrage. RECETTE et R6 distincts.

### 8.5. Checkpoint post-C4 — 02/12/2026

**État courant.** Les deux derniers deliveries sont publiés et revus. Morris juge la convergence UX générale satisfaisante après observation du DEV ; aucun cycle autonome de finition supplémentaire. La réception globale du lot 3 demeure ouverte. Le présent checkpoint actualise les §§8.3–8.4 sans réécrire leurs constats historiques.

| Delivery | Candidat / parent | Handoff canonique | Résultat et revue |
|---|---|---|---|
| DELIV-2026-12-01-ML5-L3-C4-WORKSPACE-ERGONOMICS | [c1be7469](https://github.com/mcleland147/sfia-workspace/commit/c1be74692d3056d666984875edc70210cf8f5acb) / 28dbc7b6 | [60ff2f4f](https://github.com/mcleland147/sfia-workspace/blob/60ff2f4f3e45b1e79b4317098bde389bbb025827/sfia-review-handoff/latest-chatgpt-review.md), blob e1c83afe93d200f40702603de1a62a1ed02b12d1 | 15 fichiers, +663/−51, 10 tests PASS rapportés. Hauteur utile et registre dépliable favorables ; R01 et R02 identifiés en revue Critical. |
| DELIV-2026-12-02-ML5-L3-C4-FINAL-CORRECTION | [d265611b](https://github.com/mcleland147/sfia-workspace/commit/d265611b19508401df2f53b9808bb6dc04ba4c82) / c1be7469 | [b99d942c](https://github.com/mcleland147/sfia-workspace/blob/b99d942cea8b39341a68b115fd3e3f375f88fbbc/sfia-review-handoff/latest-chatgpt-review.md), blob d876aeaa7fe99fe68ace116e93c7114aa21cef09 | 12 fichiers modifiés, +328/−53, 12 tests PASS rapportés. R02 soldé au niveau déterministe ; R03 favorable et accepté visuellement par Morris ; R01 partiel. |

Les publications produit et handoff ont été vérifiées indépendamment lors des revues correspondantes puis refs recontrôlées au 02/12. Le dernier pack FULL comporte 753 lignes, avec diff exploitable. Les résultats d'exécution des tests, mesures et identités runtime restent rapportés par Cursor, sauf observations visuelles de Morris. Pas de conformité visuelle globale indépendante.

| ID | Nature / gravité | État | Condition de sortie |
|---|---|---|---|
| C4-R01 | Fonctionnel / confidentialité, HIGH dans la revue initiale | CONFIRMED OPEN — DEFERRED pour recette nominale (Morris, 02/12) | Un contrôle commun effectif dans Exécution et Résultats & preuves : identité projet/tentative/dépôt/chemin/commit, dernière projection de droits disponible, suppression du corps devenu non consultable, tests de changement de sélection et révocation. Pas de fuite reproduite. Condition de fermeture technique conservée, non prérequis à la recette nominale en contexte de droits communs/stables. |
| C4-R02 | Confidentialité transitive | CLOSED AT DETERMINISTIC SCOPE | Préserver le test de chaîne longue, le replay, le stockage et l'indépendance des préparations ; réserves LIVE et historique distinctes. |
| C4-R03 | UX — indentation | MORRIS VISUAL ACCEPTANCE | Acceptation de l'alignement horizontal confirmée par Morris le 02/12. Pas de nouvelle intervention hors régression démontrée. |
| C4-R04 | UX — espacement vertical | OPEN — NON BLOQUANT | Réduire l'espace titre/carte conformément au contrat Figma ciblé. Préserver indentation, comportement et lisibilité ; cause à confirmer (hauteur minimale et espacements hérités). Aucun cycle autonome, décision Morris. |

**Éléments de preuve du dernier candidat :** lecture autorisée simulée CORPS-VALIDATION à 9a7c2d1e4b80, deux lectures successives et bilan distinct res-006 au commit ab12cd34ef56 ; refus honnête sans dépôt lié. Le code confirme identité structurée et jeton anti-réponse tardive, mais la revue des deux consommateurs révèle R01. Pour R02, chaîne transitive après sortie de la source initiale de la fenêtre, sans acquis réintroduisant artificiellement l'identifiant ; vérification du contexte, persistance, masquage, replay, stockage et préparation indépendante. Pour R03, padding calculé auparavant 0, désormais 38 CSS px ; delta titre/carte rapporté 0, mesures sur 1680×970 et 1280×900. Chantiers360 en lecture seule : titre/carte à x343, hauteur dossier 718 px, marge 16 px. Capture Morris confirme l'indentation, puis signale R04. Pas de nouvelle campagne F2 globale.

**DEV rapporté :** branche produit sfia/next-ml5-integrated-delivery-20261123 ; SHA d265611b19508401df2f53b9808bb6dc04ba4c82, parent c1be7469, arbre 1e153f3e0d07b4437e1fa74943e1810a6e3fa68a, arbre web d962f889d8c24a5df30264f94345d75241edc832. URL locale http://127.0.0.1:3100, PID 21264, build DLs9abZnsJOcVhTkY-dAz ; Cursor LIVE/GitHub REAL configurés ≠ appel fournisseur prouvé. RECETTE :3200 PID 68594 rapporté inchangé, source/build effectifs à contrôler au prochain gate ; séparation DEV/RECETTE maintenue selon rapport. Schéma DEV 031, version 0.0.0-dev, NO RELEASE. Empreinte historique rapportée 51 tentatives, e59b59171ba373ad06121f4698482c6c ; incident efx_44455488-c152-43ea-899d-039f8e2bff7b AMBIGUOUS au 2026-12-01T17:07:54.958Z. Rollback précédent rapporté : sfia-dev-runtime-rollback-blJO5cMXqVEPS3HLDeQkI ; rollbacks 8RD, 64Dkn et YYy conservés. Archive locale .tmp-sfia-review/c4-final-correction/ ; mesures API Figma mais PNG natif absent. Processus, archives, rollback et DB NON OBSERVÉS directement par ChatGPT.

**Réserves transférées :**

- Corps GitHub réel non ouvert ; preuves de lecture navigateur simulées au commit exact. R01 reste un écart connu à corriger, pas une simple réserve REAL.
- Nora LIVE non appelée ; analyse cognitive post-réalisation et continuité réelle à qualifier.
- Tours historiques sans mobilizedAttemptIds non reconstruits ; qualifier et décider d'un traitement si nécessaire.
- Quatre échecs de triple restitution non requalifiés ; antériorité non démontrée indépendamment.
- 16 diagnostics TypeScript rapportés ; vérifier leur identité et portée, pas seulement leur nombre. CI NOT RUN — BY MANDATE, aucun verdict CI ou PR readiness.
- Lot 1, Lot 2, Livraison 1 et ML1–ML4 : réserves historiques conservées dans leurs sources propriétaires.

**Arbitrage et suite :** fin des cycles autonomes de finition UX. Intégrer R04 au prochain cycle approprié selon Morris ; intégrer également R01 dans la phase de qualification/correction proposée, avant validation de l'invariant. Aucun nouveau GO technique ni réception globale déduits. La préparation documentaire de la qualification produit [ML1–ML5](../../validation-qualite/qualification-integree/dossier-preparation-qualification-integree.md) précède la définition conjointe de la stratégie, incluant la sortie R5 et la préparation R6, la fiabilisation documentaire, RECETTE et l'intégration. Le C5 d'origine demeure non engagé, à réarbitrer ; aucun lancement automatique. Conserver la double publication source DEV et Review Handoff pour les deliveries explicitement autorisés.

## 9. Lot 3 — Volet Retour Nora et continuité projet (ancien lot 4 intégré — contrat de conception, état courant §8.5)

Source v0.5 §7. Résultat utilisateur : retour dans Travail contextualisé par le résultat exact, sans recopier manuellement les informations déjà détenues.

| Axe | Résultat / preuve attendus |
|---|---|
| Déclenchement | Après collecte/qualification, dossier exact fourni avec états, références, preuves et contexte ; indisponibilité/reprise explicites |
| Analyse cognitive réelle | Nora consulte effectivement rapport SDK, Review Handoff Git, productions et pièces déterminantes ; confronte contrat, D8/D9 et contexte ; restitue synthèse et avis au Pilote, distinction avis cognitif vs synthèse déterministe |
| Restitution | Résultat attendu atteint ou non, acquis, écarts, limites, impacts, recommandations ; avis consultatif lié à version du dossier |
| Navigation | Retour depuis résultat vers Travail sur le contrat/tentative/dossier exacts, sans nouvelle autorisation |
| Capitalisation | Acquis, Journal, documents, points ouverts, trajectoire selon propriétaires et preuves ; pas de déclaration Cursor transformée en acquis vérifié |
| Continuité corrective | Nouveau contrat rattaché à la même intervention après réalisation initiale, fondé sur écarts vérifiés ; pas de dispatch sans décision ; clôture intervention par Pilote |

Critères : analyse Nora LIVE pertinente sur résultat complet et incomplet, lecture réelle des pièces, reprise contextualisée, aucune décision/effet automatique indu. CA-08/09/10, T-09/10 et Q/PF applicables. Aucun GO ici.

## 10. Qualification intégrée ML5 / Livraison 2 et réserves transverses

**Actualisation v0.21 :** scénario directeur d'origine ci-dessous, non autorisé à l'exécution ; checkpoint §8.5 et dossier de préparation de qualification ML1–ML5 avant arbitrage de stratégie. Conserver les exigences et réserves sans présumer du découpage final.

Référentiel v0.6 §12 : 99 exigences ML5 et scénarios CA/T/Q/PF à réconcilier individuellement. Aucun taux global ou PASS des 99 IDs n'est déduit de ce document. Le registre propriétaire doit être actualisé sous mandat adapté (la copie documentaire présente des instantanés de versions et une divergence de disponibilité du registre sur la branche produit ; vérifier le fichier réellement propriétaire à chaque reprise).

Scénario directeur : projet fictif isolé inspiré de Pilotage 360, demande réelle Nora, plusieurs sources, V1/V2, discussion sans création, inspection/autorisation exacte, transmission et réalisation LIVE sous GO, suivi/reconnexion, collecte et qualification D8/D9, avis Nora, reprise contextualisée et correction filiée si pertinente. Préserver les projets historiques. Exercices négatifs : version/qualification obsolète, refus, double clic/perte ACK, fermeture/redémarrage, STOP effets partiels, source indisponible, rapport incomplet/contradictoire, preuve insuffisante, Git hors mandat, requalification sans redispatch, isolation inter-Pilotes/projets. Distinguer UNIT / PG / API / BROWSER / F2 / Nora LIVE / Cursor LIVE / REAL.

| Réserve / dépendance | Propriétaire / sortie |
|---|---|
| Mismatch mode plan/adaptateur, workspace et limites SDK | Lot 2, avant tout Cursor LIVE ; administration Cursor et droits MCP/Git sous responsabilité Pilote hors Studio |
| Transmission complète, SDK et supervision | Lot 2 |
| Git AtelierFlux, gitScope, tests D9 (92 autres tests non rejoués dans consolidation cycle 2) | Lot 2 pour les effets concernés, vérifier sans présumer cause commune |
| D8 indépendant et confinement des vérifications | Lot 3 ; aucun faux PASS |
| Avis Nora réel et capitalisation | Lot 3 C2/C3 |
| F2 et UX globale | 12.17 MORRIS DEV VISUAL ACCEPTED ; cycle C publié, revue favorable avec réserves ; neuf états ouverts sur harness local selon rapport, dernier cycle non inspecté visuellement par ChatGPT ; qualification RECETTE conservée ; F2 global NOT PROVEN. |
| CR-C5-05 | Qualifiée sur périmètre déterministe, lot 2 accepté DEV avec réserves ; §7.13 et conception §5.21 ; rejeu intégré/RECETTE et limites de preuve conservés. |
| Filtrage restrictions/diagnostics | Corrigé au cycle C ; provenance structurée et restrictions conservées. |
| CR-UX-C01/C02 | Corrections publiées à 519a9bfc ; revue code favorable, preuves runtime intégrées à compléter selon §7.13. |
| ux004 et preuves non concluantes | Cycle C / qualification intégrée selon impact ; exercer les parcours réels concernés. |
| Handoff B incomplet | Limite historique conservée ; handoff final vérifié, concordance des changements avec le diff distant contrôlée §7.13. Pas de recopie rétroactive. |
| 16 diagnostics tsc historiques | Dette connue ; comparer avant/après, aucune régression nouvelle ; sortie transverse à arbitrer selon impact |
| Allocation cognitive, FinOps, activité Nora, continuité D3 et Journal | Réserves transverses ; traiter blocage pertinent, pas de nouveau moteur ni ouverture générale |
| WEB LIVE, dictée, administration | Hors périmètre immédiat, statuts précédents conservés |
| Livraison 1 / MaintiPlan / AtelierFlux / autres UAT | Ne pas clôturer par inférence ; voir Roadmap candidate et PV propriétaires |
| R6 / RECETTE / promotion | Gates distincts ; aucune adoption ni release automatique |

Le résultat technique, la conformité du livrable et l'atteinte de l'objectif métier sont distincts. Une réalisation non conforme peut avoir correctement parcouru le processus gouverné.

## 11. Mode de maintien de ce suivi

A chaque reprise : vérifier les quatre refs, lire SEF, Roadmap main et candidate, décisions applicables, conception courante, handoff canonique et code au SHA exact ; corréler candidat local/HEAD/build. Local inaccessible = NON OBSERVÉ. Ajouter un checkpoint factuel (date, lot/cycle, produit/handoff, résultats, niveaux de preuve, réserves/propriétaire/exit, décisions Morris, prochaine action) ; ne pas écraser les preuves historiques. Ne pas multiplier les documents ou cycles de recopie.

Pour Cursor : guide de routage Git §4.3.0b + template v2.6 §2.0.H et §5, profil Standard par défaut/Critical justifié ; ENV-01 et product versioning ; Review Pack mono-cycle Light/Full, réinitialisé, créations intégrales et modifications exactes ; handoff required/publish-in-cycle, mono-fichier FF, relecture distante et retour branche. Le rapport d'un STOP doit exposer le delta local exact. L3 handoff n'est pas un push produit. Les GO de publication produit de lot 1 restent bornés à sa branche et à ses conditions, sans PR/CI distante/merge ; lot 2 nécessite un mandat distinct. ChatGPT revoit, Morris décide.

### Sources prioritaires

- [SEF v0.2](https://github.com/mcleland147/sfia-workspace/blob/997897fd7cf914771e7d08e8030dc7123fab7d25/projects/sfia-studio-next/governance/SEF.md), [Roadmap main](https://github.com/mcleland147/sfia-workspace/blob/997897fd7cf914771e7d08e8030dc7123fab7d25/projects/sfia-studio-next/governance/roadmap.md), [Roadmap candidate au checkpoint](https://github.com/mcleland147/sfia-workspace/blob/04c3f57915ff4feda9bbb6fad58ba0d9b1b7c765/projects/sfia-studio-next/governance/roadmap.md).
- [Conception v0.5 immuable](https://github.com/mcleland147/sfia-workspace/blob/04c3f57915ff4feda9bbb6fad58ba0d9b1b7c765/projects/sfia-studio-next/construction/convergence-realisation-gouvernee-et-resultats.md), [contrat d'acceptation](../../validation-qualite/contrats-acceptation/contrat-acceptation-cognition-et-realisation-gouvernee.md), [registre ML5](../../validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md), [as-built historique](../as-built/ml5-as-built-cursor-realization.md), [Pilotage 360](../../validation-qualite/recettes/recette-utilisateur-ml5-pilotage-360-20261124.md), [AtelierFlux](../../validation-qualite/recettes/recette-metier-ml5-integree-atelierflux-20261128.md).
- Sous projects/sfia-studio-next/ : governance/environnements-recette-et-promotions.md, governance/product-versioning.md, governance/product-naming-conventions.md ; décisions 2026-11-04-r4-architecture-exit, 2026-11-07-convergence-ux-parcours-fondations-fidelite, 2026-11-12-qualification-semantique-nora-mobilisation-capacites ; conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md ; architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md ; architecture-technique/conducteur-cognitif-et-production-nora.md ; ux-ui/methodologie-contrat-figma-cursor.md et protocole-fidelite-figma-runtime.md.
- [Guide de routage v1.4](https://github.com/mcleland147/sfia-workspace/blob/997897fd7cf914771e7d08e8030dc7123fab7d25/method/sfia-fast-track/core/sfia-cycle-routing-guide.md), [template SFIA v2.6](https://github.com/mcleland147/sfia-workspace/blob/997897fd7cf914771e7d08e8030dc7123fab7d25/prompts/templates/sfia-cycle-execution-template.md).

**Limites du checkpoint :** refs et handoffs distants consultés, historique complété par les revues et décisions conversationnelles du chantier ; tests et DB non rejoués par ChatGPT, worktree et serveur locaux non observés directement ; images locales non vérifiables par leurs seuls hashes. Les preuves historiques restent à leur candidat d'origine. Le GO du 30/11 n'est pas une preuve d'exécution. Le document est publié en D1 sur la branche documentaire existante sous GO explicite Morris du 30/11, création d'un seul fichier, sans modification de main, branche produit, Roadmap, SEF, décision, code, PR ou merge. Actualisation §7.12 : patch local du handoff relu et comparé aux propriétaires distants ; empreinte brute non recalculée, tests et captures locales non inspectés indépendamment. Aucun SHA de commit produit attribué au patch.

**Actualisation du mandat documentaire — 30/11 :** Morris autorise la consolidation directe de la conception v0.6 (D2 contenu validé) et du présent suivi (D1 factuel) sur `docs/next-openai-studio-convergence-20261126`, base initiale `7e59f327`, conception publiée à `541c3185`. Nouvelle consolidation v0.7 autorisée sur les deux mêmes fichiers, base `022e7a50`, conception publiée à `8f160c10` : axes 1–3 validés, ajout axe 5, règle transverse de blocages. Aucun autre fichier, code, main, branche produit, handoff, PR, CI, merge ou promotion dans ce mandat. Roadmap candidate reste un instantané antérieur ; le présent checkpoint prévaut pour ce suivi ML5, sa synchronisation nécessite un mandat adapté. Les statuts historiques sont conservés comme tels.

**Consolidation v0.8 — 30/11 :** Morris autorise la mise à jour des deux documents existants, base `e0b0d0e5`, conception publiée à `90e99438` : axe 4, triple restitution, analyse d'impact lot 1 et interfaces lots 2–4. Même mandat borné, aucun autre fichier ni effet technique.

**Consolidation v0.9 — 30/11 :** Morris valide les 17 maquettes Figma et autorise la consolidation des deux documents existants, base `7f244a5c`, conception publiée à `d83863b9` ; mandat borné inchangé.

**Consolidation v0.10 — 30/11 :** Morris valide les cinq cycles séquentiels et autorise la consolidation des deux documents existants, base `5786e46d`, conception publiée à `b65e92d8` ; mandat documentaire borné inchangé.

**Consolidation v0.11 — 30/11 :** GO explicite Morris pour les deux documents existants sur `docs/next-openai-studio-convergence-20261126`, base `07851087` ; C1 accepté DEV avec réserves, dépôt seul/volet 5/format v1 et qualification graphique reportée. Aucun autre fichier ni branche dans ce mandat documentaire.

**Consolidation v0.12 — 30/11 :** Morris autorise les deux mêmes documents, base `717ea1f1`, pour tracer l'acceptation C2 avec réserves et GO C3. Aucun autre fichier ni branche dans ce mandat.

**Consolidation v0.13 — 30/11 :** Morris autorise les deux mêmes documents, base `9d08db3c`, pour tracer l'acceptation C3 avec réserves et GO C4. Aucun autre fichier ni branche dans ce mandat.

**Consolidation v0.14 — 30/11 :** choix explicite Morris du bac à sable Chantiers360 et GO de poursuite ; interprétation ChatGPT de l'acceptation C4 avec réserves et du mandat documentaire borné aux deux documents existants, base `f9223c89`.

**Consolidation v0.15 — 30/11 :** GO explicite Morris pour consolider les deux documents existants depuis `e5dbdca3` et préparer le correctif de reprise. Mandat documentaire borné à la branche `docs/next-openai-studio-convergence-20261126`, aucun autre fichier, code, main, branche produit, handoff, PR, CI, merge ou promotion.

**Consolidation v0.16 — 30/11 :** Morris demande mise à jour des deux documents depuis `c475992f`, prompt correctif et prompt de reprise nouveau chat, incluant la préparation du cycle UX/UI. Mandat documentaire limité à cette branche et ces deux fichiers ; aucun autre changement Git, code, PR, merge ni promotion.

**Actualisation du mandat documentaire — 01/12/2026 :** Morris valide l'intégration directe des amendements conception v0.18 (D2) et suivi §7.12 (D1) dans les deux fichiers existants, sur `docs/next-openai-studio-convergence-20261126`, base `ee20402aff8504f6b6e15024534842e2a485530d`, sans modification de main, branche produit, gouvernance, code ou runtime.

**Consolidation v0.19 — 01/12/2026 :** GO Morris pour adaptation Figma et intégration directe des deux documents existants depuis `7356ee5c044169edf2d45f3bd7742aa82f7d9f21` sur la branche documentaire. Aucun autre fichier, code, PR, merge, CI volontaire, promotion ou GO technique.

**Consolidation v0.20 — 01/12/2026 :** Morris autorise la consolidation directe des deux documents existants, sur `docs/next-openai-studio-convergence-20261126`, base `5bedc99a1fbdc9ed4af04ce377686ad4dd12bf92`, pendant l'exécution du dernier C4. Portée factuelle et orientations UX déjà exprimées ; aucun nouveau choix normatif, autre fichier, code, main, branche produit, handoff, Figma, PR, CI volontaire, merge ou promotion. Relecture distante et diff requis. Les états et décisions antérieurs sont historiques.

**Consolidation v0.21 — 02/12/2026 :** mandat documentaire Morris borné à ces deux documents et au dossier de préparation à la qualification intégrée, branche `docs/next-openai-studio-convergence-20261126`, base `7cd807f7bf6b9d2ba96614137a895965567f9301`. R01/R04 ouverts ; aucun effet produit, main, handoff, gouvernance, Figma, PR, merge, CI volontaire ou promotion. Relecture distante et diff requis.

**Prochaine action :** instruire avec Morris la stratégie sur la base du dossier de qualification ML1–ML5, sans lancer de cycle autonome UX ni nouveau C5/R6 ou RECETTE. Réception globale du lot 3 encore à décider.

**Statuts finaux : LOT 1 NOT ACCEPTED ; LOT 2 ACCEPTED IN DEV WITH DOCUMENTED RESERVES ; LOT 3 OPEN — C1–C3 IMPLEMENTED, C4 CORRECTIVE CANDIDATE PUBLISHED / UX GENERALLY ACCEPTED WITH RESIDUAL R04 / R01 OPEN, FINAL ACCEPTANCE PENDING ; INTEGRATED QUALIFICATION NOT STARTED / STRATEGY TO ARBITRATE ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; NOT ADOPTED.**
