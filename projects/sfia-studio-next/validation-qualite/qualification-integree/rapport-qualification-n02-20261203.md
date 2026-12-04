# SFIA Studio Next — Rapport de qualification N02 : investigation, cadrage durable et efficience cognitive

## Addendum — clôture historique et nouvelle campagne (05/12/2026)

Le présent rapport conserve intégralement les observations et la réception historique au périmètre de son candidat. Morris clôt la séquence ancienne N01/N02 et ne reconduit pas cette réception comme preuve de la cible refondue. Le parcours correspondant est NOT RUN pour la nouvelle campagne. Candidat code `a981d4bf6e309ba46ddde9bfd8d9847baa31c736` (base `main@28b4c93c`), DEV `NNu9ZYGtysgWqqdjQd2XP` et RECETTE `IDaNdVguUqQuRuQIiLmOF`, schéma 031. DEV reçu avec réserves après l'essai « Prototype situations fictives ». RECETTE mise à disposition le 04/12/2026 à 23:55 selon Cursor ; Morris prononce la réception du correctif avec les réserves existantes **sans nouvel essai authentifié ou LIVE en RECETTE**, sur la réception DEV et les preuves de livraison. [Handoff livraison](https://github.com/mcleland147/sfia-workspace/blob/6ce864762bbdcc195f8d4723f582d1b1b2657bf6/sfia-review-handoff/latest-chatgpt-review.md). Aucun nouveau test fournisseur lors du déploiement ; AUTHENTICATED SMOKE NOT RUN.

Sur DEV, réponse COMPLETE en un seul segment, sept requêtes fournisseur affichées, 136 s de durée de générations, 179 434 tokens cumulés affichés (171 542 entrée, 7 892 sortie), 0,06 USD estimés avec couverture partielle, frais WEB non déterminés, Luna medium demandé (modèle appliqué UNVERIFIED). Trois observations Terra visibles, sans preuve de succès de chacune. Ce n'est ni une mesure exhaustive du temps de bout en bout, ni une validation comparative d'efficience. Le résultat métier a été accepté par Morris. Dans Assistant de conduite, rattachement indépendant du travail de maintenance puis reprise du même travail pour la note : LIVE observé sur le périmètre de cet essai, travail USB-C préservé. Le premier tour avait atteint max_turns=8 ; le deuxième a produit une note de 15 711 caractères. [Diagnostic](https://github.com/mcleland147/sfia-workspace/blob/bbaec8495cdeec8b9ae5f0b385a6c7a93298a463/sfia-review-handoff/latest-chatgpt-review.md).

Réserves non levées : lectures complémentaires LIVE et profondeur réelle des sources, couverture PDF avant troncature (KNOWN GAP), activité de consultation parfois « Non abouti » malgré résultat COMPLETE (opérations ≠ lectures réussies), échecs Terra historiques, limite de huit tours analyse maintenue, CT-10/11 FinOps différés et modèle appliqué UNVERIFIED ; Git LIVE, délégation LIVE, comparaison mono/multi et qualification intégrée D7 restent à instruire proportionnellement. Les tests de lecture et restitution (41), rattachement/non-régression (33), garde de ressources (14) sont rapportés verts ; pas de nouveau test navigateur du libellé WEB. Maintien de l'admission et des limites 2M/1M/120, maxTurns 2/8/8, egress et parseur ; pas de nouvelle politique de retry ni relèvement de plafond. Condition de sortie : preuves observées au parcours pertinent de la nouvelle campagne, correction uniquement si impact réel ; exactitude de provenance et sécurité/autorité restent des invariants.

[Arbitrage Morris §6](../../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md#6-arbitrage-morris--réception-du-correctif-et-reprise-de-la-campagne) · [Dossier opérationnel](dossier-qualification-integree.md#reprise-de-la-campagne--nouveau-contexte-de-qualification). Les mentions antérieures de reprise d'Intervenio, d'attente de RECETTE ou de réception N01/N02 sont historiques.

## Addendum — 04/12/2026 : qualité de lecture WEB, RECETTE non remplacée

L'essai Assistant de conduite a montré des extraits de navigation et des PDF ouverts à la page 1 malgré `#page`. Le candidat rend une fenêtre de consultation distincte de la citation, la page désignée lorsqu'elle existe, et une restitution d'interruption qui conserve les extraits sans inventer de conclusion. Les plafonds restent ceux du profil. RECETTE reste sur `4ba2ce87`. N02 n'est pas reçu. N03 reste ON HOLD.

## Addendum — 04/12/2026 : finalisation du rattachement servie en DEV

L'échec du probe réutilise la synthèse d'émission déjà utilisée par le conducteur. Un appel de comptage seul ne prouve pas une génération. Un essai incertain n'est pas enregistré comme un contact confirmé. Les tests du transport substitué échouent si l'appel attendu n'est pas observé. Le candidat est mis à disposition sur le port DEV. RECETTE reste sur `4ba2ce87`. N02 n'est pas reçu. N03 reste ON HOLD.

## Addendum — 04/12/2026 : contrat du probe et récupération, RECETTE non remplacée

L'essai de 16:26 sur le build `QUpBkuhIyHA8kcjAaPrky` a laissé le tour `UNKNOWN` et des choix non utilisables. Le probe exclusif demande désormais le champ `relation`. La récupération technique peut être utilisée sans faire passer le tour en `COMPLETE`. Cette correction n'est pas servie en RECETTE. N02 n'est pas reçu. N03 reste ON HOLD.

## Addendum — 04/12/2026 : comptage du probe, correctif toujours non livré

Le double comptage interne signalé sur le snapshot `8e670269` n'est pas reproduit. Une frontière technique autorisée à trois segments n'exécute qu'un segment. Les jetons du probe et du conducteur sont additionnés une fois. La reprise du travail sélectionné n'ajoute pas le probe une seconde fois. Le travail non choisi n'est pas modifié. Ce contrôle ne remplace pas la recherche WEB dans Intervenio. N02 n'est pas reçu définitivement. N03 reste ON HOLD.

## Addendum — 04/12/2026 : contrôle WEB complémentaire bloqué, correctif non livré

Deux demandes de recherche dans des projets RECETTE existants n'ont pas appelé le Web. Le service était actif. Le probe de rattachement, privé d'outils, a répondu à la demande et le conducteur n'a pas démarré. La correction est sur `fix/next-cognitive-work-attachment`. Elle n'est pas servie. N02 n'est pas reçu définitivement. N03 reste ON HOLD.

## Addendum de continuité — 03/12/2026 (v1.2, réception N02 historique inchangée)

Essai utilisateur DEV WEB approfondi Equipéo du 03/12/2026 sur candidat `7391b90a`, build `WbRA397NzCIeK0Hi_0fLt` : ~12 min perçues, 25 requêtes fournisseur recensées, 6 groupes de segments, 1 066 810 tokens (somme des lignes affichées), 589 s de durée de générations affichée, estimation partielle 0,61 USD, frais WEB inconnus, aucune restitution finale. Interruption/reprise et tentative non résolue côté interface ; état terminal serveur non établi. **LIVE WEB USER OUTCOME FAILED — EFFICIENCY NOT VALIDATED.**

Morris maintient les réceptions A/B avec réserves de construction, conserve les acquis C et diffère la finalisation FinOps ; CT-10/11 restent partiels, contrat cible inchangé. Pas de nouveau delivery ni nouvel essai facturable. Diagnostic ciblé read-only demandé ; revue et arbitrage Morris avant toute correction ou reprise. N01/N02 réceptions historiques maintenues ; N02-A-01/02/03 et MP-14/15/16 ouverts, Git LIVE non rejoué. N03 ON HOLD, R5 IN PROGRESS, ML5 OPEN, R6 NOT STARTED, NO RELEASE, NOT ADOPTED. Pas de modification de données historiques, de code, de RECETTE, de PR/merge/promotion.

[Rapport LIVE WEB Equipéo](rapport-essai-live-web-equipeo-20261203.md). Essai de type Q06, non répétition appariée de N02-07 (Q05) ; pas de nouvelle causalité établie. Les compteurs de requêtes et coûts ne sont pas strictement comparables. L'addendum et le rapport N02 ci-dessous restent historiques.

## Addendum post-diagnostic — 03/12/2026 (v1.1, réception N02 historique inchangée)

Diagnostic accepté avec réserves, [handoff FULL](https://github.com/mcleland147/sfia-workspace/blob/dfd8ce89b93a4cdc418195f17bd8174ed806df99/sfia-review-handoff/latest-chatgpt-review.md). Durées rapportées : N02-06 92 s, N02-07 438 s, MaintiPlan T08 13 min 34 s ; dossier interne v1 68 s. Continuation synthétique démontrée, recherches Terra répétées, charge cumulée distincte d'une fenêtre, usages Terra orphelins et frais hébergés non valorisés. Les 34 requêtes/922798 tokens/0,23 USD couvrent le travail repris, pas la seule relance ; nombre exact de recherches et latence Nora incomplets. Neuf usages non rattachés sur les deux tours, 0,186 USD estimé ; coût complet et rapprochement Analytics 0,84 USD journée restent incomplets. Aucune erreur de facturation fournisseur établie.

Morris accepte le diagnostic avec réserves et valide le [contrat d'efficience v1.0](../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md). Trois lots/cycles distincts séquentiels : A — conduite, progression et terminaison ; B — consultations, réutilisation et provenance ; C — observabilité et FinOps. Revue et gate Morris entre lots ; candidat DEV publié par lot sous GO Git borné + FULL handoff ; qualification commune DEV après C. Objectifs indicatifs validés : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable, jamais des limites d'exécution. Aucun mandat de delivery encore autorisé. Aucun incident n'est déclaré corrigé. Le verdict N02 ACCEPTED WITH RESERVES demeure ; N03 ON HOLD jusqu'à réception des corrections et décision Morris. Les §1–9 ci-dessous conservent les observations initiales et la disposition à la date de réception ; le diagnostic précise les mesures perçues sans effacer ces observations.

| Champ | Valeur |
|---|---|
| Date | 3 décembre 2026 (Europe/Paris) |
| Version | v1.0 — capitalisation de la réception N02 |
| Statut | DOCUMENTED — N02 ACCEPTED WITH RESERVES BY MORRIS / DIAGNOSTIC REQUIRED BEFORE N03 |
| Périmètre | R5 / ML2, ML3, ML4, ML5 ; Intervenio existant en RECETTE |
| Mandat | GO explicite Morris du 03/12 : finaliser N02, capitaliser directement sur Git, puis préparer ensemble un mandat de diagnostic distinct. Aucun GO technique, PR, merge ou promotion. |
| Baseline | main d0544f44d8d9676dbe04682948f6daf90ec3a6a7 ; candidat reçu 50c4bce322f8bdd7879dd504a0dc7873ce88ec4b ; arbre web bc75374facbe1538386b27f1564b414238e2d02b ; branche documentaire docs/next-integrated-qualification, base de ce mandat 731f9527e47d032bc60ea9de2696933497efc532 |
| Sources | [Cahier de campagne](dossier-qualification-integree.md), [préparation](dossier-preparation-qualification-integree.md), [rapport N01](rapport-travaux-n01-20261203.md), [SEF](../../governance/SEF.md), [contrat fonctionnel allocation/WEB/FinOps](../../conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md), [contrat technique](../../architecture-technique/allocation-cognitive-recherche-web-et-finops.md), [PV MaintiPlan](../recettes/recette-utilisateur-ml5-maintiplan-20261127.md). |

## 1. Résultat et décision

N02 a repris le projet Intervenio sans rejouer N01, sans recréation, nettoyage ni reconsolidation rétroactive. Le Pilote a accepté d'ouvrir le cadrage, a approfondi les besoins avec Nora, a reçu un dossier de cadrage durable v1 et a exercé la recherche WEB publique. La source A a été introduite progressivement. L'investigation WEB métier (indicateurs de maintenance) a remplacé l'exemple indicatif PostgreSQL du cahier, afin de ne pas imposer un choix technique prématuré. Les éléments de source B et la règle finale de priorité restent réservés à N03.

Morris considère le résultat fonctionnel relativement satisfaisant hors dernier incident et demande de finaliser N02 avec réserve, de consolider les documents, puis de diagnostiquer l'efficience avant N03. Les deux questions métier restent ouvertes. Le cycle de cadrage du projet demeure actif : la fin du scénario de réception N02 n'est pas une clôture de cycle métier ni une autorisation d'ouvrir la conception fonctionnelle.

## 2. Conditions et limites de preuve

- Dernier état RECETTE connu : 127.0.0.1:3200, build AuNZFsWq4nk3_01OOf6mV, PostgreSQL sfia_next_recette_ml4:5434, schéma 031, d'après le [handoff post-merge](https://github.com/mcleland147/sfia-workspace/blob/71fb75c259f8159b06a7d591602b00a09599ec5b/sfia-review-handoff/latest-chatgpt-review.md). Identité locale actuelle NON OBSERVÉE indépendamment.
- Projet connu proj_5144a000-c54d-4d8d-bca0-0ee80178c1b0, fil conv_c1b3fe4e-1553-4fd7-afdd-c343a6541155, selon handoff. Pas de nouvel accès DB, fournisseur ou runtime par ChatGPT.
- Réception utilisateur : captures et restitution conversationnelle du 03/12. Les observations 01 et 05 s'appuient sur les comptes rendus de revue des archives 8 et 9 dans la conversation ; les archives elles-mêmes ne sont pas réinspectées dans ce mandat. Les autres captures et le tableau de bord OpenAI sont visibles dans l'échange. Aucun identifiant de tour, document, décision, opération, réponse fournisseur ni trace brute non visible n'est inventé. Pas d'archive de captures publiée dans Git.
- Les PASS ci-dessous sont de portée fonctionnelle observée/rapportée, non une nouvelle preuve technique exhaustive, ni une validation de toutes les exigences ML5, ni une clôture des réserves N01.

## 3. Journal des observations N02

| Observation | Résultat et preuve utilisateur | Qualification / limite |
|---|---|---|
| N02-01 — recommandation puis ouverture de cycle | Recommandation cadrage puis conception fonctionnelle conditionnelle ; accord explicite du Pilote pour le cadrage seul ; cycle actif, décision applicable et trajectoire cohérente selon revue conversationnelle de l'archive 8. | Favorable ; ID HumanDecision et persistance non vérifiés ici. Finalité métier durable et mobilisation CKI non démontrées. |
| N02-02 — structuration du cadrage | Nora reprend trois sites, parcours, rôles, priorisation et propose six axes, des résultats de sortie et une question sur les difficultés. Activité COMPLETE ; 2 sources, 4 consultations ; aucun point ouvert encore affiché. | Favorable ; usage effectif CKI non prouvé. |
| N02-03 — enrichissement et capitalisation | Mail/téléphone, manque de visibilité, coordination, historique ; 12 techniciens / environ 200 demandes mensuelles. Trois capitalisations et une mise à jour du sujet affichées DONE ; synthèse existante enrichie ; 2 sources, 4 consultations. | Favorable ; formulations d'acquis proches, distinction révision/doublon non démontrée. Absence de point ouvert à ce stade. |
| N02-04 — challenge et organisation | Nora challenge urgence seule, distingue urgence/impact (1–3), propose l'impact comme départage à urgence égale sans arbitrer les niveaux différents. 2 sources / 2 consultations ; sous-sujet Priorisation des interventions créé sous Parcours de traitement des interventions, synthèse et point ouvert Règle de priorité initiale visibles. | Favorable ; parent sans synthèse globale, texte du point semblant tronqué dans fiche mais complet dans vue globale ; aucune reprise historique demandée. |
| N02-05 — production documentaire | Le Pilote exprime une préférence à urgence égale, laisse combinaison et délais ouverts, demande un dossier. Dossier de cadrage — Intervenio v1 disponible et consultable depuis fil/bibliothèque/visionneuse selon revue conversationnelle archive 9. Révision du point priorité, nouvel acquis et point Délais de prise en charge et de résolution rapportés ; deux points visibles dans les captures ultérieures. | Favorable au périmètre observé ; ID, historique de version et de révision à qualifier notamment en N03 ; analyse structurée des risques encore limitée. |
| N02-06 — WEB initial | Recherche de pratiques de maintenance ; activité COMPLETE, consultation limitée, 15 sources dont dossier interne CONSULTED et 14 WEB DISCOVERED, ouverture externe échouée selon Nora. Réponse utile, pas de SLA fixé ; références présentées avec limite finale. | PARTIAL ; incohérence entre « références ISO consultées » et échec annoncé, découverte ≠ lecture. |
| N02-07 — WEB relance ciblée et FinOps | Une relance demande 2–3 références publiques accessibles. Réponse contextualisée, liens publics et limites explicites ; activité COMPLETE / consultation limitée / historique partiel ; 44 sources, 21 consultations, 4 partielles affichées. 34 requêtes, 5 segments, 922798 tokens cumulés, 0,23 USD estimé, ~10 min perçues. | Résultat métier favorable ; consultations WEB visibles, mais efficience insatisfaisante, coût complet non établi. Diagnostic requis. |

## 4. Continuité et production documentaire

Les sujets existants sont exploités et enrichis sans création systématique. Le nouveau sous-sujet de priorisation et son point ouvert montrent que les capacités de structuration et de création de questions fonctionnent aussi en continuité d'un projet antérieur aux correctifs. La question de priorité n'est pas fermée par la réponse partielle ; le délai reste non arrêté. Le dossier v1 distingue contexte, besoins, parcours, exemples, éléments exprimés, périmètre provisoire et sujets à approfondir. Aucun SLA ni choix technologique définitif n'est décidé. La recherche WEB ultérieure ne vaut pas révision documentaire v2 ; N03 doit exercer contradiction, décision et versioning.

Morris confirme qu'il ne souhaite pas traiter une éventuelle dette de transition des données historiques d'Intervenio. C'est une hypothèse explicative pour certaines redondances, pas une cause établie. Ne pas recréer le projet, nettoyer les acquis ou forcer les écritures à chaque échange. Les sept réserves N01 restent ouvertes, notamment rationalisation des acquis, synthèses parentes, points ouverts et provenance. Pas de fermeture globale à partir de ces observations positives.

## 5. Investigation WEB et qualité épistémique

La relance a produit une réponse exploitable, avec distinction entre première action utile, réparation/achèvement, clôture administrative, attentes et indicateurs candidats. Les cas coupure électrique, fuite et poignée bloquée sont repris. Les seuils de la source externe ne sont pas transposés à Intervenio. La réponse reconnaît une lecture limitée du document technique britannique.

Activité affichée : consultations notamment du Department for Communities (CONSULTED), NASA, Kingston et Nottinghamshire Fire (CONSULTED) ; IBM et GOV.UK (PARTIAL). Le décompte 21 consultations ne prouve pas 21 sites distincts lus intégralement ; 44 sources ne signifie pas 44 appels WEB. Le dossier interne est également présent. L'interface affiche des URL, titres et états, pas une trace complète du fournisseur. Le statut global COMPLETE du tour coexiste avec une activité de consultation limitée et un historique partiel ; le travail FinOps est affiché Abouti. Ces axes ne sont pas assimilés.

Vérification publique indépendante ChatGPT le 03/12 : [Classification of repairs](https://www.communities-ni.gov.uk/articles/classification-repairs) confirme trois classes, délais/objectifs et date d'achèvement sur l'ordre de travaux ; [Tenant Satisfaction Measures — Technical requirements](https://www.gov.uk/government/publications/tenant-satisfaction-measures-technical-requirements) et [Direction to registered providers](https://www.gov.uk/government/publications/tsm-direction/tenant-satisfaction-measures-requirements-direction-to-registered-providers) confirment TP03 comme mesure de satisfaction déclarée, distincte d'un chronométrage opérationnel. Vérification du sens des références, non preuve des passages réellement lus par Nora ni de l'exactitude exhaustive du premier tour ISO/SMRP. Aucune émission de donnée fictive privée inutile n'est démontrée ni exclue par les captures seules.

## 6. Incident d'efficience et couverture FinOps

### 6.1 Mesures du travail N02-07

| Segment affiché | Opération | Ressource demandée | Tokens cumulés | Coût estimé affiché USD |
|---|---|---|---:|---:|
| 01 | nora.generate_reply | Luna / medium | 134102 | 0,00 |
| 02 | nora.generate_reply | Luna / medium | 190556 | 0,06 |
| 03 | nora.generate_reply | Luna / medium | 241192 | 0,09 |
| 04 | nora.generate_reply | Luna / medium | 197581 | 0,04 |
| 05 | nora.generate_reply | Luna / medium | 159367 | 0,03 |
| Total affiché | Travail abouti | 5 segments / 34 requêtes fournisseur observées | 922798 | 0,23 |

Les coûts de lignes sont arrondis (somme affichée 0,22) ; les tokens correspondent au total. Cache compris dans l'entrée, sortie incluse ; ces volumes cumulés ne représentent ni le corpus unique ni des tokens tous facturés au tarif non caché. Ressource demandée ≠ modèle réellement exécuté. Catalogue tarifaire affiché ml5-tariff-catalog-v1-2026-11-26. Le temps ~10 minutes est rapporté par Morris, pas un wall-clock instrumenté. Le résultat est disproportionné pour l'objectif ciblé du tour, sans seuil universel fixé.

### 6.2 Rapprochement OpenAI

Capture Analytics OpenAI du projet SFIA Studio Next — RECETTE : 0,84 USD sur le 03/12 UTC, 1,08 USD sur les 02–03/12 ; organisation 2,85 USD / 100 USD. Les 0,84 USD sont une dépense journalière agrégée, pas le coût isolé de N02-07. Aucun rapprochement par réponse, modèle, outil, fenêtre exacte ou clé n'est disponible ici ; ne pas soustraire 0,23 de 0,84 pour attribuer un coût WEB. L'hypothèse Morris est que l'estimation Studio ne couvre pas tout, notamment la frontière de recherche WEB distincte du modèle Nora. Le contrat technique décrit un service Responses direct query-only Terra medium et une couverture FinOps partielle ; le modèle/service réel et les frais effectivement capturés sur ces tours restent à vérifier. Les coûts de recherche, usages du service, éventuels frais outils et tokens, cache, retries, tarifs et agrégations devront être rapprochés sans compter deux fois ni convertir UNKNOWN en zéro. Aucun accès Admin/Billing, nouvelle permission ou appel facturable autorisé dans ce mandat.

### 6.3 Précédent comparable — Git

Morris rapporte un précédent de consultation Git très longue (~20 min), sans capture retrouvée à ce stade. Un précédent indépendant existe dans le [PV MaintiPlan du 27/11, T08, §§3.2, 5–6](../recettes/recette-utilisateur-ml5-maintiplan-20261127.md) : investigation Git, ~15 min perçues, 40 requêtes, 6 segments Sol medium, 909844 tokens cumulés, 1,05 USD estimé, MP-14/15/16 ouverts dans cette trace. Ne pas assimiler formellement ce précédent au souvenir de Morris ni conclure à une cause commune. Le contrat technique allocation/WEB/FinOps conserve également ces métriques historiques. La consultation interne (Journal, dossier) paraît plus fluide selon les échanges N02 ; pas de benchmark comparatif instrumenté. Le sujet est transverse aux investigations externes, WEB et Git à examiner ensemble lorsque les preuves le permettent.

## 7. Registre des écarts et disposition

| Référence campagne | Constat | Priorité / disposition |
|---|---|---|
| N02-A-01 | Efficience investigation externe : ~10 min, 34 requêtes, 5 segments, 922798 tokens pour une demande ciblée. Précédent Git documenté à rapprocher. | Haute ; OPEN — DIAGNOSTIC REQUIRED BEFORE N03. Cause et reproductibilité non établies. Rattacher à MP-14/15 sans fermeture ni duplication normative. |
| N02-A-02 | Coût complet et attribution : estimation Studio 0,23 USD par travail vs 0,84 USD journée OpenAI ; couverture WEB et ventilation inconnues. | Haute, même diagnostic ; OPEN, différence de périmètre avérée, sous-comptage exact non démontré. Rattacher à MP-16 et réserve FinOps existante. |
| N02-A-03 | Premier tour WEB : ouverture non aboutie ; formulation « consultées » incompatible avec le niveau de preuve affiché. Relance partiellement consultée et limites explicites. | OPEN — à examiner dans le même diagnostic, distinguer fournisseur, lecture, budget, qualification et restitution ; pas d'hallucination démontrée. |
| N02-O-01 | Redondances possibles, parent sans synthèse, texte point ouvert apparemment tronqué, finalité cycle/CKI non démontrés. | Observations non bloquantes, réserves N01 gouvernées ; aucun chantier de migration/reprise. |
| N02-O-02 | Dossier v1 utile, analyse des risques peu explicite ; historique de version, IDs et provenance technique non contrôlés exhaustivement. | Suite fonctionnelle N03 / qualification proportionnée ; pas de nouveau delivery autonome. |

## 8. Suite — préparation du diagnostic, non mandat technique

Morris veut comprendre puis obtenir une solution fiable et stable, sans dégrader le raisonnement, la lecture utile, les capacités et les protections existantes. Priorité utilisateur : latence, puis charge et coût complet. Un résultat correct après un délai disproportionné reste un écart. Aucune limite universelle de requêtes, sources, segments ou troncature arbitraire décidée. Ne pas modifier automatiquement les budgets, modèles, efforts, fournisseur ou sécurité. Ne pas réintroduire un agent cognitif concurrent. Le contrat fonctionnel existant prescrit qualité suffisante, adaptabilité et efficience globale.

Prochain travail à qualifier sous SFIA v2.6 : diagnostic en lecture seule des deux tours WEB N02 et, si traces disponibles, du précédent Git T08 ; comparer à un travail interne nominal. Identifier travail/tour/segments/appels, temps wall-clock et chemin critique, requêtes distinctes et retries, recherches vs ouvertures, ressources demandées/admises/appliquées, contexte unique/répété/cache, progression entre segments, critères de suffisance/arrêt/reprise, erreurs et limites, attribution FinOps Nora/service WEB/Git et coûts connus/inconnus. Inspecter le code, la configuration effective et les preuves applicables avant causalité. Préserver les données et logs ; aucun nouveau LIVE sans mandat distinct, aucune correction avant revue et arbitrage. Les IDs absents et la rétention des traces restent à vérifier. Préparer ensuite un macro-lot de correction si justifié, avec critères de qualité et efficience représentatifs, preuves et réception avant continuation selon arbitrage Morris.

## 9. Verdict

N02 ACCEPTED WITH RESERVES BY MORRIS — observation fonctionnelle favorable hors réserve importante d'efficience ; investigation WEB réussie partiellement dans son parcours global, couverture et coût complet non prouvés. N03–N08 NOT RUN ; N03 en attente du diagnostic et de l'arbitrage de correction/continuation. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / V01–V12 DEFERRED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED. Aucun nouveau delivery. Aucune écriture produit, PR ou merge. Aucun mandat Cursor généré par cette consolidation.
