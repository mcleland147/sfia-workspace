# SFIA Studio Next — Contrat intégré de correction : efficience des investigations cognitives

| Champ | Valeur |
|---|---|
| Version | v1.0 — 03/12/2026, Europe/Paris |
| Statut | VALIDATED IN CONTENT BY MORRIS — SPEC DOCUMENTED / IMPLEMENTATION AND PROOFS PENDING |
| Autorités | Morris arbitre ; ChatGPT conçoit et revoit ; Cursor exécute sous SFIA v2.6 ; Pilote décide dans le produit |
| Mandat | GO D2 documentaire explicite ; NO BUILD GO |
| Trajectoire | R5 IN PROGRESS / ML5 OPEN / N02 ACCEPTED WITH RESERVES / N03 ON HOLD / R6 NOT STARTED / NOT ADOPTED |
| Baseline produit | main d0544f44d8d9676dbe04682948f6daf90ec3a6a7 ; candidat RECETTE 50c4bce322f8bdd7879dd504a0dc7873ce88ec4b ; arbre web bc75374facbe1538386b27f1564b414238e2d02b |
| Base documentaire | docs/next-integrated-qualification@2cdf9ddc1491f2e3a3f1b8a7a91b6c30178127c1, non mergée |
| Sources | [Décision Morris](../../governance/decisions/2026-12-03-efficience-investigations-cognitives.md), [SEF](../../governance/SEF.md), [SEM-01–08](../../governance/decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md), [contrat fonctionnel allocation/WEB/FinOps](../../conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md), [technique](../allocation-cognitive-recherche-web-et-finops.md), [qualification sémantique technique](contrat-technique-qualification-semantique-mobilisation-gouvernee.md), [rapport N02](../../validation-qualite/qualification-integree/rapport-qualification-n02-20261203.md), [diagnostic FULL immuable](https://github.com/mcleland147/sfia-workspace/blob/dfd8ce89b93a4cdc418195f17bd8174ed806df99/sfia-review-handoff/latest-chatgpt-review.md) |

## 1. Résultat utilisateur et preuves d'entrée

Nora mobilise les ressources nécessaires et suffisantes pour atteindre l'objectif du Pilote. Studio facilite la conduite, la continuité et la maîtrise des contraintes techniques sans fabriquer de travail intellectuel. Une recherche ciblée peut se terminer dès que le résultat est suffisamment étayé ; un audit réellement exhaustif peut légitimement continuer. Qualité suffisante et opposable, adaptabilité, efficience globale (temps, charge, coût complet). Pas de réduction artificielle des compteurs ou des capacités.

Diagnostic RECETTE historique accepté avec réserves. Handoff vérifié (blob a96d2590ad8bd7ac02c4413dceb5534990213358), code intégré relu par ChatGPT ; traces DB rapportées par Cursor, non directement observées par ChatGPT.

| Cas | Observation |
|---|---|
| N02-06 / tcmd_126ca0e5 | 92 s ; aucune ouverture WEB réussie ; ISO découverte présentée comme consultée |
| N02-07 / tcmd_ba1a3c93 / cgw_8180af4c | 438 s (11:59:15–12:06:33 CET) ; travail repris, 34 requêtes Nora / 5 segments affichés / 922798 tokens cumulés / 0,23 USD estimé sur le périmètre du travail, pas la seule relance isolée ; nombreuses recherches Terra, quatre ouvertures rapportées, état final WEB découvert/partiel sans CONSULTED |
| MaintiPlan T08 / cgw_3074f47d | 13 min 34 s rapportées ; 40 requêtes, 6 segments avec usages / 909844 tokens / 1,05 USD estimé ; même marqueur technique, zéro recherche WEB ; trois indices sans usage inexpliqués |
| Interne | Dossier de cadrage Intervenio : 68 s, un segment ; référence nominale, pas benchmark à complexité égale |

Causes retenues : fabrication de CONTINUE et de la question déterminante seg-boundary-remaining à une frontière technique (mécanisme démontré, contribution exacte à chaque segment non isolée) ; répétition de recherches Terra coûteuses en temps sur WEB ; cumul légitime des invites successives, distinct d'une fenêtre de contexte ; neuf usages Terra non rattachés au travail sur les deux tours (0,186 USD estimé) et frais hosted non valorisés. Les 0,23 USD incluent certains usages Terra, pas uniquement Nora. Ledger journée ~0,53 USD vs Analytics RECETTE 0,84 USD le 03/12 UTC, écart non rapproché. Nombre exact de recherches Terra (4/16 vs total 21 et chronologie) et portée des compteurs à régulariser selon preuves, pas de réconciliation inventée. Durée Nora, modèle appliqué, frais hosted et dispositions détaillées incomplets. Ni erreur de facturation OpenAI ni cause unique WEB/Git démontrées.

Pistes statiques à traiter et tester, non causes historiques toutes démontrées : stagnation sensible à inventaire, couplage sufficiency/readiness, liste vide potentiellement traitée comme absente, couverture antérieure susceptible d'être perdue par fusion. Réserves N01, MP-14/15/16 et G-WEB-MIXED maintenues.

## 2. Contrat fonctionnel commun

Compréhension, orientation, acquisition, progression, terminaison, restitution : dimensions du raisonnement, pas six agents, étapes rigides ou appels obligatoires. Profondeur relative au besoin : consultation ciblée, recherche exploratoire, comparaison, investigation profonde, audit exhaustif. Exemples non routeurs lexicaux.

| Concept | Définition et responsabilité |
|---|---|
| Suffisance cognitive | Nora apprécie si les acquis permettent le résultat attendu, avec fiabilité, couverture pertinente, contradictions et inconnues prises en compte ; une recherche supplémentaire doit apporter une valeur significative à l'objectif. |
| Couverture documentaire | Studio conserve observations réelles, références/version/plages/limites ; Nora interprète leur portée. Découverte, extrait, consultation, vérification distincts. |
| Readiness contractuelle | Propriétaire de capacité contrôle préconditions, éléments déterminants, autorité, sécurité, contrat et preuve nécessaires à l'effet. Ne vaut pas suffisance générale du travail conversationnel. |
| Achèvement | Résultat demandé livré ou effet observé selon contrat. Tour fini possible avec travail ouvert/suspendu ; travail terminé possible malgré questions projet secondaires ouvertes. |

Réponse ciblée suffisante avec couverture sélective ; dossier provisoire possible avec inconnues explicites ; audit exhaustif incomplet non déclaré exhaustif ; contrat Cursor prêt seulement si ses exigences propres sont satisfaites. La suffisance Nora ne dispense jamais des contrôles d'effet.

Nora comprend, sélectionne, interprète, juge progression et suffisance, oriente poursuite/restitution. Studio admet capacités, contrôle ressources, droits, contrats, sécurité et effets, orchestre segments, checkpoints, mesure usages, applique arrêts techniques honnêtes. Pilote fixe objectif, arbitrages et autorisations ; aucune qualification IA ne vaut HumanDecision. Un seul conducteur et une seule autorité cognitive ; pas de moteur parallèle, agent WEB imbriqué, score de pertinence arbitraire, routeur lexical ni fallback silencieux. Contrôles déterministes de format, droits, sécurité, états maintenus. Préserver fencing/CAS/lease, propriétaire unique, qualification durable pré-effet, reprise/idempotence, versions, générations tardives et filiation. Pas de nouvel effet sur interruption. Nommage permanent par responsabilité, jamais A/B/C.

## 3. Lot A — Conduite, progression et terminaison

Résultat : reprise autonome d'un travail utile sans fabrication de question, restitution suffisante non bloquée, investigation longue légitime non amputée. Premier des trois lots distincts ; profil Critical justifié par blast radius, routage SFIA à vérifier lors du mandat.

| Exigence | Contrat d'acceptation |
|---|---|
| CT-01 / CT-02 | Supprimer le chemin actif fabriquant seg-boundary-remaining et CONTINUE/QUALIFIED à partir d'une limite SDK, interruption ou sortie structurée invalide. Événement technique de provenance technique ; préserver qualification réelle exploitable ; aucun objectif, question ou autorisation inventé. |
| CT-03 | Séparer suffisance cognitive et readiness dans états, fusions, projections, checkpoints, reprises et consommateurs ; ne pas affaiblir D4/D6/D7/D9 ni préparation Cursor. |
| CT-04 | Distinguer travail restant vide, non renseigné et invalide ; permettre résolution explicite, préserver acquis lorsque absence légitime. Vérifier fusions de questions, contradictions et listes. |
| CT-06 | Progression liée au résultat : question résolue, fait déterminant étayé, contradiction/limite significative, nouvelle source utile ou stratégie justifiée. Nouvelle URL, reformulation ou activité seule ne réinitialisent pas automatiquement la stagnation. |
| CT-08 | Cohérence disposition Nora, statut de tour, état du travail et résultat livré. Partiel/suspension explicites si limite déterminante ; pas de COMPLETE mensonger ni de blocage par questions secondaires. |

Flux : investigation → événement technique → checkpoint des acquis/références/état réel → réutilisation qualification valide ou réévaluation cognitive proportionnée → continuation utile, restitution, suspension/attente justifiée. Une interruption n'est ni échec métier automatique ni preuve de travail restant. Pas d'intervention Pilote ou nouvel appel obligatoire à chaque frontière. Si qualification valide impossible, restituer honnêtement les acquis, limiter/suspendre selon contrat. Stagnation technique, pas jugement métier concurrent ; arrêt sur protection réelle, reprise possible. Examiner fingerprints, signaux et cas d'investigation longue à progression utile.

Intégration observée : web/src/domains/conversation/nora-adapter.ts, semantic-qualification.ts, run-nora-cognitive-turn.ts, cognitive-conductor.ts, cognitive-conductor-terminal.ts, investigation-state.ts, investigation-continuation.ts, persistance et consommateurs D4/D6/D7/D9. Vérifier notamment evaluateContractReadiness, semanticContinueWork, mergeRemainingWork, mergeQuestions, progressFingerprint, interruption SDK et disposition terminale. Liste indicative, vérifier chemins actifs. A stabilise interfaces d'état/identité pour B/C, préserve couverture existante, ne préimplémente pas spéculativement B/C.

Preuves A : déterministe limites SDK/erreurs structurées, continuation autonome légitime, restitution suffisante, absence question synthétique, liste vide/absente, progrès utile vs découverte répétée, readiness indépendante, partial/suspend/resume et absence de double effet. Régressions autorité, documents, contrat Cursor, décisions et consultations internes ; tests intégrés et build DEV, publication code servi + FULL handoff, revue indépendante/gate Morris avant B. Pas d'acceptation globale ni N03 sur A seul.

## 4. Lot B — Consultations, réutilisation et provenance

Résultat : Nora obtient et exploite les sources utiles sans répétition injustifiée, conserve les preuves et restitue honnêtement leur portée. Dépend du candidat A revu, même conducteur et interfaces.

| Exigence | Contrat d'acceptation |
|---|---|
| CT-05 | Préserver preuve historique de couverture par référence/version/plage et distinguer validité courante d'une nouvelle tentative. DISCOVERED → CONSULTED enrichit ; lecture partielle ultérieure de même version ne doit pas effacer l'acquis. Version modifiée, contradiction, obsolescence ou restriction réelle : requalification explicite. |
| CT-07 | Réutiliser acquis pertinents entre segments sans réinjecter/reconsulter systématiquement tous résultats ; conserver provenance, restrictions, limites et connaissances nécessaires. Relecture légitime si nouvelle plage, version, contradiction ou valeur réelle. |
| CT-09 | Restituer correctement découverte, extrait de recherche, lecture effective et vérification. Pas de claim de consultation intégrale sur simple URL, citation ou extrait. |

WEB : maintenir Responses direct query-only Terra medium, search_context_size low selon configuration admise, registre et ouverture, contrôles réseau/egress, séparation privé/public, provenance et protections contenu non fiable. Nora choisit les recherches, exploite résultats déjà acquis, approfondit références utiles ; découverte n'est pas obligation de lecture. Examiner continueToOpenDiscoveredWeb, répétitions, alternatives après échec, états PARTIAL et fusion. Aucun quota universel, interdiction générale de relire une URL ni second agent. Une demande simple peut exploiter des extraits suffisamment probants avec limites déclarées ; demande d'ouverture/audit complet exige couverture appropriée.

Git : sélectionner dépôt/ref/fichiers/plages nécessaires ; respecter SHA, lecture complète lorsque requise, pagination, erreurs, droits et contraintes ; distinguer question ciblée et audit exhaustif. Interne : préserver fluidité, accès et versions du Journal/documents. Mixte : ne jamais transmettre contexte privé au service public. Échec : alternative utile ou restitution limitée, pas boucle.

Points de départ : git-read-tools.ts, web-search-tools.ts, public-web-search-frontier.ts, public-web-page-session.ts, public-web-registry.ts, outils internes, run-nora-cognitive-turn.ts et investigation-continuation.ts. Contrats A à respecter ; aucun changement d'autorité/modèle par défaut.

Preuves B : couverture/version/plages, lecture partielle après réussite, source modifiée/refusée, doublons/recherches répétées, source déterminante inaccessible, interne, Git ciblé/profond, WEB ciblé/profond, mixte. Déterministe et tests intégrés ; build DEV, publication candidat + FULL handoff, revue/gate Morris avant C. LIVE uniquement sous GO distinct. Pas de reprise N03.

## 5. Lot C — Observabilité et FinOps

Résultat : usages, temps, coûts estimés et inconnues lisibles, attribués, non dupliqués et explicables. Dépend de A/B ; ne modifie pas jugement cognitif pour améliorer artificiellement un indicateur.

| Exigence | Contrat d'acceptation |
|---|---|
| CT-10 | Rattacher usages Nora/Responses Terra/outils et observations imputables au travail, tour, segment, opération dès émission ou réconciliation idempotente. Couvrir premier segment et reprises ; pas de fausse identité pour opération non conversationnelle. Granularité non chevauchante entre agrégat/détail ; retry distinct compté une fois, rejeu d'observation non dupliqué. |
| CT-11 | Mesurer latences/compteurs disponibles, afficher charge cumulée, contexte par appel et coût estimé connu/inconnu séparément. UNKNOWN jamais zéro ; distinguer modèle demandé/admis/appliqué, segment sans observation et absence réelle d'usage. |

Métriques : durée wall-clock travail (fenêtre et reprises précisées), durée tour, durée par appel fournisseur/outil, chemin critique si observé (pas somme d'opérations parallèles), requêtes Nora, appels service WEB, recherches hébergées réellement rapportées, segments, dernière entrée et contexte maximal observé (définir entrée vs entrée+sortie), tokens cumulés entrée+sortie, cache sous-ensemble entrée, non cachés, raisonnement si observable sans double comptage, coût estimé et couverture. Ventiler travail/tour/segment/frontières. Les tokens cumulés restent charge fournisseur et compteur de protection ; ne pas les remplacer par taille maximale. Limites 1M réévaluation / 2M plafond / 120 segments inchangées ; protections stagnation, réserve restitution, politiques de modèles admises maintenues. Cache non soustrait de charge de sécurité parce que moins cher. Aucun reset au changement de modèle.

Frais WEB : si quantité réellement rapportée et tarif vérifié applicable, valoriser sans double compte ; sinon UNKNOWN explicite, estimation connue et couverture partielle. Ne pas extrapoler hosted web_search des appels Responses. Rapprocher ledger/Analytics seulement à périmètre comparable ; pas Admin API, permissions, nouvelle clé ou appel facturable sans GO distinct. Préserver données historiques, pas de rétroattribution non prouvée. Segments T08 sans usages et écarts de comptes historiques à rapprocher si preuves accessibles, sinon réserves.

UX : vue synthétique simple (durée, estimation connue, couverture, charge), détails en inspection (fenêtres, cache, frontières, requêtes, segments, latences). Pas de total partiel présenté comme facture complète ; coût nul observé distinct d'inconnu. Pas de secrets, données privées ou chaînes de raisonnement. Contrat visuel ciblé si changement significatif, capture runtime pour verdict UX. Pas de refonte FinOps générale.

Points de départ : provider-usage.ts, provider-response-usage.ts, usage-accounting.ts, public-web-search-frontier.ts, cognitive-work, contexte de filiation, tariff-catalog, domaines finops (usage-projection, usage-read-service, finops-reconciliation, repository), UI inspection. Vérifier chemins/identités. Catalogue/tarifs versionnés, calcul décimal et idempotence. Tests Nora/Terra, coût inconnu, retries/agrégations, compteurs, historique/filtres, cohérence états/temps, sécurité. Build DEV, publication candidat + FULL handoff, revue/gate Morris avant qualification commune.

## 6. Périmètre et impacts

IN : conduite, progression, suffisance/readiness, frontières SDK, acquis/couverture, WEB/Git/interne, terminaison/reprise, observabilité/FinOps, tests et docs synchronisés. OUT : refonte générale Nora, moteur concurrent, agent WEB imbriqué, moteur de recherche neuf, quotas arbitraires, hausse budgets, changement modèle par défaut, refonte FinOps globale, nettoyage historique/recréation Intervenio, réouverture N01, migration sans arbitrage.

| Domaine | Risque / protection |
|---|---|
| Conversation D3 | élevé : interruption, continuation, état terminal ; qualification vraie, reprise, tests longs |
| Journal/documents D4 | élevé : perte d'acquis ou doublon ; versions, continuité/idempotence |
| Pilotage/HumanDecision | élevé : effet non autorisé ; contrôles propriétaire et tests négatifs |
| Préparation/réalisation D7–D9 | élevé : contrat prêt trop tôt, double effet ; readiness indépendante |
| WEB/Git | élevé : perte couverture, fuite, régression ; droits/provenance |
| Persistance | élevé : checkpoint/reprise incompatible ; fencing/CAS/lease, STOP migration/pivot |
| FinOps/UX | élevé attribution, modéré restitution ; mesure non chevauchante, UNKNOWN, captures |

Dette : pas de reprise historique Intervenio. Si anciennes qualifications synthétiques en reprise, ne jamais leur donner valeur métier ; neutralisation de lecture ciblée si compatible et nécessaire, sans migration/réécriture rétroactive. Réserves avec owner/impact/exit/gate, pas de dette invisible. STOP si changement schéma/persistance, autorité, sécurité, politique cognitive ou contrat public structurant non couvert.

## 7. Qualification commune et objectifs

Après A/B/C, qualifier un candidat commun DEV sur même lignée. Preuves par lot obligatoires, ne remplacent pas réception intégrée. Pas de quatrième lot par défaut ; intégration commune = gate de sortie. Défaut supplémentaire à qualifier sous SEF et Morris.

| ID | Scénario | Critère |
|---|---|---|
| Q01 | Interne simple | fluidité préservée |
| Q02 | Plusieurs documents internes | compréhension, synthèse, preuves |
| Q03 | Git ciblé | sources pertinentes, pas inventaire inutile |
| Q04 | Git approfondi comparable T08 | couverture, autonomie, efficience |
| Q05 | WEB ciblé comparable N02-07 | 2–3 références utiles si demandé, suffisance/provenance |
| Q06 | WEB approfondi | profondeur justifiée non bridée |
| Q07 | Source indisponible | alternative ou limite honnête, pas boucle |
| Q08 | Mixte interne/Git/WEB | cohérence, droits et séparation privé/public |
| Q09 | Frontière SDK | aucune question métier synthétique |
| Q10 | Travail légitimement long | continuation autonome justifiée |
| Q11 | Interruption/reprise | conservation acquis, aucun double effet |
| Q12 | Suffisance/readiness | indépendance, contrôles d'effet intacts |
| Q13 | Usages externes et coûts | filiation, métriques, UNKNOWN |
| Q14 | Préparation et effets gouvernés | pas régression autorité/production/idempotence |

Objectifs indicatifs validés Morris : **WEB ciblé 120 s ; Git approfondi 360 s**, à qualité comparable. Références historiques 438 s et 814 s (~73 % et ~56 % de réduction indicative). Aucun SLA, timeout, quota, plafond d'appels ou règle d'arrêt. Comparer objectif, périmètre, qualité, couverture, provenance et conditions comparables ; signaler différences corpus/cache/configuration/indisponibilité/latence/reprises. Cible non atteinte : expliquer et soumettre arbitrage, pas de PASS automatique ni profondeur réduite imposée. Mesurer wall-clock, appels par frontière, segments, cumul/fenêtre/cache, coût connu/couverture, qualité/fidélité, progression, terminaison, sécurité. Déterministe pour invariants ; efficience et qualité réelle nécessitent LIVE borné, GO distinct, budget d'essais et oracles préalables. Mutualiser scénarios compatibles, pas 14 appels LIVE obligatoires. Capture runtime pour verdict fort. RECETTE et intégration Git sous gates ENV-01 distincts ; N03 seulement après réception et décision Morris. Cycle métier Cadrage Intervenio reste actif.

## 8. Organisation et Git

Morris remplace proposition delivery unique par **trois lots/cycles distincts, séquentiels A → B → C**, chacun contrat borné, code/tests/docs, candidat DEV identifié et revue indépendante. Internes à ML5, résultat transverse commun ; pas trois campagnes RECETTE ni parallélisme A/B/C. Sous-travaux d'un lot parallélisables si interfaces/chemins maîtrisés, intégrateur unique et tests communs. Profil Critical ; vérifier routage SFIA v2.6 avant chaque mandat.

Branche produit proposée fix/next-cognitive-investigation-efficiency, autorisation précise dans mandat A, basée sur main vérifié alors. B/C prolongent candidat précédent revu, sans reset ni perte. Publication DEV bornée de chaque lot : commit réellement exécuté, SHA complet, base, arbre web, build DEV, absence de divergence code servi, tests, diff et Review Handoff FULL mono-cycle publié/relu. Code candidat distinct du handoff ; aucun push projet sans autorisation Git spécifique, pas de PR/merge/promotion/force push implicite. Pas de cutover RECETTE pendant A/B/C sans GO distinct. ENV-01, rollback, NO RELEASE ; état local NON OBSERVÉ.

Branche documentaire divergente de main : contrat validé en contenu non mergé. Lire commit documentaire immuable et baseline produit séparément. Ne pas merger/rebaser branche documentaire entière ni recopier anciennes versions par inertie. Transfert/réconciliation des seuls documents utiles sous mandat Git borné. Écart code/document avant correction = KNOWN GAP, pas preuve implémentation.

## 9. Synchronisation et gates

Contrat détaillé commun, référencé depuis contrats canoniques, décision, chantiers actifs, Roadmap et campagne. Vision, SEF, SEM-01–08, conventions et ENV-01 inchangés. Chaque lot synchronise code et docs as-built réellement affectées, tests et Delivery History seulement après delivery, puis preuves/campagne. Pas de livraison anticipée ni fermeture globale de réserves. Modification normative hors contenu approuvé : gate Morris.

| Gate | État |
|---|---|
| Diagnostic | ACCEPTED WITH RESERVES |
| Contrat/séquence | VALIDATED IN CONTENT BY MORRIS |
| Publication documentaire | GO D2 explicite, vérification Git requise |
| Lot A | READY FOR MANDATE PREPARATION — GO Morris attendu |
| Lot B | PLANNED — revue/gate A |
| Lot C | PLANNED — revue/gate B |
| Candidat DEV commun / qualification | NOT RUN — après C |
| REAL / RECETTE / PR / merge / promotion | gates distincts non consommés |
| N03 | ON HOLD ; N04–N08 NOT RUN |
| R5 / ML5 / R6 | IN PROGRESS / OPEN / NOT STARTED ; NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED |

VALIDATED SPEC IN CONTENT — THREE SEQUENTIAL CORRECTIVE LOTS PLANNED — NO BUILD GO. Aucune nouvelle preuve, mandat Cursor ou adoption.
