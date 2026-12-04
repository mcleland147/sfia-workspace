# SFIA Studio Next — Rapport d'essai LIVE WEB Equipéo — 03/12/2026

**Statut : DOCUMENTED — LIVE WEB USER OUTCOME FAILED — EFFICIENCY NOT VALIDATED — DIAGNOSTIC REQUESTED.**

Date : 3 décembre 2026, Europe/Paris. Autorité : Morris (Pilote de l'essai). Rapport de qualification D1, non normatif, capitalisé après les captures utilisateur. Il ne modifie pas le contrat d'efficience v1.0, les décisions de sécurité ou les critères de réception.

## 1. Objet, contexte et identité

Essai utilisateur DEV borné, après construction A/B/C, pour éprouver le comportement réel de Nora (progression, réutilisation, suffisance, terminaison). Essai de type Q06 WEB approfondi, rapproché de Q05/N02-07 sans équivalence stricte. Projet existant Equipéo, conversation longue, distinct d'Intervenio ; aucun cycle métier Equipéo ouvert visible. Pas de nouvelle campagne N03 ni de modification RECETTE. Une tentative initiale a été refusée avant appel OpenAI, puis une seule investigation LIVE a été lancée après remise en service. Budget indicatif proposé 1 USD, non plafond ni garantie de coût ; aucun autre essai autorisé par cette capitalisation.

| Champ | Valeur |
|---|---|
| Baseline main | d0544f44d8d9676dbe04682948f6daf90ec3a6a7 |
| Branche candidate | fix/next-cognitive-investigation-efficiency |
| Candidat effectivement qualifié | 7391b90ae93b25e12daae7383029458054b1a7f4 |
| Construction | 822bead2eb1a6bdf8b8593737f28eacf2835d259 |
| Arbre web | 35d997da9a083c39a8d2fe50eff27a2abb09a1d8 |
| Build DEV rapporté | WbRA397NzCIeK0Hi_0fLt, port 3100, PID 6952 après remise en service |
| DB DEV rapportée | sfia_next_dev, port 5433, schéma 031 |
| RECETTE rapportée | port 3200, PID 96312, build AuNZFsWq4nk3_01OOf6mV, candidat 50c4bce3 ; non modifiée par les travaux |
| Version | 0.0.0-dev / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED |

Git : identité du candidat, arbre et refs vérifiés à distance. Runtime, DB et états finaux serveur NON OBSERVÉS directement par ChatGPT ; identités issues du handoff de remise en service. Captures utilisateur = preuve de l'affichage, pas export des traces ni preuve de la version servie indépendamment.

## 2. Capital construit et limites avant l'essai

Sources : [contrat v1.0](../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md), [arbitrage initial](../../governance/decisions/2026-12-03-efficience-investigations-cognitives.md), [rapport N02](rapport-qualification-n02-20261203.md), [diagnostic initial](https://github.com/mcleland147/sfia-workspace/blob/dfd8ce89b93a4cdc418195f17bd8174ed806df99/sfia-review-handoff/latest-chatgpt-review.md), [PV MaintiPlan](../recettes/recette-utilisateur-ml5-maintiplan-20261127.md).

| Lot | Candidats successifs (SHA courts) | Disposition |
|---|---|---|
| A CT-01/02/03/04/06/08 | 9cf674d1 → 1f110132 → 4fbae98e | Reçu avec réserves pour poursuite de construction. Séparation frontières techniques/qualification, suffisance/readiness, terminaison, progression ; continuité régularisée en B, preuves déterministes partielles. |
| B CT-05/07/09 | ef419bb8 → 314b827f | Reçu avec réserves pour poursuite de construction. Producteurs de preuves, conservation, réutilisation, provenance, correction confidentialité c14/c19 ; régularisations résiduelles en C. |
| C CT-10/11 | 65fc7aa4 → 7391b90a | Acquis conservés, finalisation restante différée sur arbitrage Morris. Non reçu intégralement ; attribution parent/enfants, mesures et inspection partiellement raccordées. |

Handoffs de référence : [A résiduel b8f2f517](https://github.com/mcleland147/sfia-workspace/blob/b8f2f517abb09a902610d3e9c44b12cb3a8cc234/sfia-review-handoff/latest-chatgpt-review.md), [B finalisation 7fd14855](https://github.com/mcleland147/sfia-workspace/blob/7fd14855fd8a73cf2df0ee199f40884b4fec2fa6/sfia-review-handoff/latest-chatgpt-review.md), [C finalisation dca3397f](https://github.com/mcleland147/sfia-workspace/blob/dca3397f238db33c50078fe610a503cd15576a0e/sfia-review-handoff/latest-chatgpt-review.md), [remise en service DEV REAL 64aebaae](https://github.com/mcleland147/sfia-workspace/blob/64aebaae2e89c25363708730b597e1cd9c8cb5cc/sfia-review-handoff/latest-chatgpt-review.md).

Réserves avant essai : identité Git demandée vs identité unique observée, rattachement automatique tardif, agrégats/détail et compteurs, mesures wall-clock/cache/ventilation et frais hosted inconnus. Deux échecs unitaires historiques et 18 erreurs TypeScript de tests rapportés ; pas de réouverture générale. Inspection FinOps accessible avec données via session Pilote (captures Equipéo), ce qui lève la réserve d'accès dans ces conditions, pas les limites de mesure. Morris préfère à ce stade croiser interface, DB, traces et Analytics OpenAI ; ne pas poursuivre la finalisation FinOps maintenant. Contrat cible inchangé à terme.

## 3. Scénario réellement demandé

Prompt utilisateur (rejoué à l'identique après échec d'admission) :

> J'aimerais que tu réalises une recherche approfondie sur les bonnes pratiques de gestion des interventions de maintenance technique dans les organisations multisites.
>
> Appuie-toi sur des sources publiques fiables et accessibles sur Internet afin d'analyser les sujets suivants :
>
> - La qualification et la priorisation des demandes d'intervention.
> - La distinction entre délai de prise en charge, délai d'intervention et délai de résolution.
> - Les principaux indicateurs de performance permettant de piloter la qualité et l'efficacité des interventions.
> - Les bonnes pratiques de suivi des interventions et de gestion des engagements de service.
>
> J'aimerais que tu confrontes les informations issues de différentes références, que tu identifies leurs convergences et leurs éventuelles différences, puis que tu me proposes une synthèse argumentée des enseignements utiles pour la conception d'une solution de gestion des interventions.
>
> Indique également les références publiques sur lesquelles tu t'appuies, avec leurs liens et les éventuelles limites de ton analyse.

Aucun quota de recherches, limite de durée ou règle de terminaison imposé au modèle par ce prompt. Recherche plus large que N02-07 ; contexte projet différent et historique long. Objectif : observer le comportement naturel, non imposer une réponse courte ou un corpus fixe.

## 4. Observations chronologiques

- Première tentative : interface FAILED / NORA_OPENAI_LANE_GUARD / OPENAI_EXPECTED_FP_MISSING. Message : aucun appel OpenAI, aucune réponse FAKE utilisable. Ne pas la compter comme essai d'efficience.
- Remise en service : handoff 64aebaae, garde ADMISSION_OK, DEV REAL, WEB LIVE activé dans le processus PID 6952, clé dédiée DEV et distincte de RECETTE selon Cursor ; liste modèles non facturable rapportée, pas de génération Cursor. Fichier local conserve interrupteurs WEB à 0 ; un redémarrage non contrôlé peut les désactiver. Aucun changement de code.
- En cours, après environ 4 min selon Morris : activité « Partiel », orientation du travail, 46 sources / 6 consultations / 4 partielles affichées ; pas de synthèse. Liste hétérogène (DOE, IBM, SMRP, références découvertes et une URL partielle). Les compteurs UI ne prouvent pas le nombre d'opérations réseau ni le contenu effectivement lu.
- Après traitement prolongé : bannière « Interruption / reprise » ; « Tentative non résolue — vérifier l'état serveur avant un nouveau tour. Une génération cognitive déjà terminée sans effet métier peut être levée ; un effet métier incertain reste protégé. » Bouton « Vérifier et reprendre », prompt restauré, aucune réponse finale visible. FinOps affiche encore travail « En cours ». Ne pas cliquer/rejouer : état serveur terminal, éventuelle émission tardive et cause d'interruption à établir en lecture seule.
- Captures de chronologie : recherches isolées WEB Terra entre 19:22 et 19:23 ; générations Nora Luna à 19:24/25 ; générations Terra et recherches WEB à 19:30/31, puis générations Terra 19:33 et nouvelles recherches WEB à 19:34. Ces horodatages d'observations ne sont pas des intervalles d'exécution ni un chemin critique ; chronologie partielle. Morris rapporte environ 12 min de traitement. Aucune restitution obtenue. Il décide d'arrêter l'essai.

## 5. Mesures observées (captures FinOps)

| Mesure | Equipéo, au moment de la capture |
|---|---|
| Durée perçue | ~12 min, sans résultat final |
| Durée des générations affichée | 589 s (9 min 49 s) ; pas wall-clock ni temps actif exclusif |
| Requêtes fournisseur observées | 25, agrégation actuelle ; pas nécessairement 25 requêtes Nora |
| Segments identifiés | 6 ; groupe 06 public_web.isolated_search, ne pas déduire le nombre de segments cognitifs réellement exécutés |
| Tokens cumulés | 1,1 M affiché ; 1 066 810 par addition des six lignes de segment |
| Entrée / sortie | Entrée 1 M arrondi ; sortie 46 481 ; entrée maximale observée 29 761 |
| Estimation Studio | 0,61 USD, couverture partielle, frais WEB non déterminés |
| Résultat | aucune synthèse finale visible ; tentative non résolue ; travail En cours dans FinOps |

| Segment affiché | Opération affichée | Modèle/effort demandés | Tokens | Estimation USD arrondie |
|---|---|---|---:|---:|
| 01 | nora.generate_reply | Luna medium | 255830 | 0,18 |
| 02 | nora.generate_reply | Luna medium | 175734 | 0,03 |
| 03 | nora.generate_reply | Luna medium | 242395 | 0,13 |
| 04 | nora.generate_reply | Terra medium | 144865 | 0,11 |
| 05 | nora.generate_reply | Terra medium | 187309 | 0,11 |
| 06 | public_web.isolated_search | Terra medium | 60677 | 0,05 |

Modèles demandés ≠ modèles appliqués confirmés. Compteurs/agrégations et coûts restent partiels. La chronologie contient des observations PARTIAL et UNKNOWN ; pas de somme de lignes pour déduire le nombre de recherches ni le coût final. Aucun montant final de facturation OpenAI pour cet essai n'est établi. 1 066 810 est une somme visible de segments, à rapprocher du ledger et des checkpoints ; ce n'est pas une fenêtre de contexte. Les captures originales restent dans le chat utilisateur, pas de publication de données/screenshots bruts dans Git.

## 6. Comparaison et verdict

| Référence | N02-07 Intervenio RECETTE | Equipéo DEV |
|---|---|---|
| Objectif | WEB ciblé, relance références accessibles | WEB approfondi, demande autonome dans conversation existante |
| Durée | 438 s tour selon diagnostic | ~720 s perçus, aucune restitution |
| Requêtes | 34 Nora recensées sur travail repris, hors Terra séparé | 25 fournisseur affichées, périmètre différent |
| Tokens | 922798 cumulés, travail repris | 1066810 somme affichée |
| Segments | 5 recensés, travail repris | 6 groupes affichés |
| Coût | 0,23 USD estimation partielle du travail | 0,61 USD estimation partielle, provisoire |
| Résultat | réponse utile partiellement sourcée, réserves | aucune réponse finale visible |

T08 MaintiPlan Git : 814 s, 40 requêtes, 909844 tokens, 6 segments avec usages, 1,05 USD estimé ; non rejoué. Interne nominal dossier : 68 s, non benchmark contrôlé. Pas de comparaison stricte du coût, de la qualité, du nombre de requêtes ni du taux de progression. L'augmentation indicative de durée perçue vs N02-07 est ~64 %, non un benchmark apparié. Objectif 120 s validé pour WEB ciblé, pas SLA pour Q06. Le signal est défavorable indépendamment de cette cible : traitement long, charge importante et absence de restitution.

**LIVE WEB USER OUTCOME FAILED.** Efficience A/B non démontrée malgré les corrections techniques et preuves déterministes. Q06 défavorable ; Q05 non requalifié strictement, Q04 Git non exécuté, Q11 reprise non exercée ; Q01–Q14 non globalement reçus. Aucun verdict global READY FOR REAL. Le motif d'arrêt serveur n'est pas établi ; ne pas confondre échec utilisateur et FAILED terminal en DB.

## 7. Questions de diagnostic (hypothèses, pas causes)

Reconstituer la tentative, le travail, le tour, les segments et les émissions à partir des traces persistées, sans nouvel appel. Vérifier si :
- acquisition excessive / requêtes redondantes, absence de progression informationnelle ;
- contraintes/instructions actives de Nora (y compris les deux formulations WEB distinctes), qualification réelle, suffisance, travail restant et transfert de connaissances entre segments ;
- frontière SDK, limite de tours, sortie structurée invalide, réévaluation, continuation technique ou semanticContinueWork, changement de modèle demandé/admis, enveloppe 1M/2M/120, réserve de restitution ;
- interruption UI/transport, échéance HTTP, serveur, lease, checkpoint, réponse tardive, statut du travail et réconciliation, sans action de reprise ;
- coût, attribution et latence par frontière lorsque réellement observables ; cause commune ou distincte de N02/T08, sans extrapolation.

Le code actuel conserve des protections et des chemins de continuation corrigés ; aucune cause n'est démontrée par la seule ressemblance des symptômes. Diagnostic causal read-only sous mandat SFIA v2.6 distinct, aucun correctif ni essai facturable. Attendre la revue et l'arbitrage Morris avant toute nouvelle conception ou modification.

## 8. Disposition opérationnelle Morris et sortie

Morris demande de capitaliser le résultat, conserver les acquis et geler les corrections pour l'instant, puis obtenir un diagnostic Cursor et un chat de reprise. FinOps actuel conservé ; CT-10/11 restent partiels, finalisation à terme différée, pas de nouvelle doctrine. Lot A/B reçus avec réserves de construction uniquement, efficience non validée. N02-A-01/02/03 et MP-14/15/16 restent ouverts ; N01/N02 réceptions historiques inchangées. Aucun nettoyage Intervenio/Equipéo/MaintiPlan, aucune réécriture du ledger, aucun abandon ou rollback implicite de la branche. N03 ON HOLD, N04–N08 NOT RUN, R5 IN PROGRESS, ML5 OPEN, R6 NOT STARTED, V01–V12 DEFERRED, NO RELEASE, NOT ADOPTED.

Prochaine action : diagnostic de l'incident réel sur les preuves existantes, puis revue ChatGPT et décision Morris. Ne pas rouvrir automatiquement A/B/C ou créer un lot D. Pas de nouvelle consommation, correction, reprise de tentative, PR, merge, promotion, RECETTE ou adoption autorisée par le rapport.
