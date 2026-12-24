# Note factuelle — 24/12/2026 — erreur HTTP de sonde et relance déjà autorisée

Une génération Responses en erreur HTTP, sans usage mesuré, ne transforme plus la sonde de rattachement en `cognitive_usage_unknown` avant la relance SDK déjà prévue par `maxRetries`. Les plafonds, délais et ressources ne changent pas. Un timeout reste une interruption distincte.

# Note factuelle — 08/12/2026 — une enveloppe pour les deux Runners

Nora et le spécialiste partagent les 300 000 caractères, les 100 lectures Git et les 50 lectures internes. L'enfant n'a pas le web et ne dépense pas la réserve de restitution. Les plafonds ne changent pas.

# Note factuelle — 08/12/2026 — page Git et commit observé

`read_git_file` retourne au plus 64 000 caractères, ou moins si la demande ou le JSON du résultat dépasse le budget. Atteindre la fin d'une page ne veut pas dire que le fichier entier a été lu. La couverture complète vient de l'union des plages sur le même commit. La page suivante relit ce commit, pas la branche si elle a bougé. Un SHA annoncé sans lecture préalable n'est pas une continuation. Le SHA de blob n'est pas un commit. Aucune hausse de budget.

# Note factuelle — 08/12/2026 — lecture Git paginée

`read_git_file` retourne au plus 64 000 caractères de texte, ou moins si la demande ou le budget restant est plus petit. La page indique l'offset suivant. La note suivante corrige la couverture et la continuation : la fin d'une page isolée n'est pas une lecture intégrale, et la suite reste sur le commit déjà observé.

# Note factuelle — 08/12/2026 — admissions simultanées

E1 autorise deux générations cognitives sous les plafonds déjà arbitrés. Aucune hausse de budget. La réserve de restitution reste fermée à une branche enfant. Les états PARTIAL, UNKNOWN et UNRECONCILED ne sont pas effacés par une mesure ultérieure.

# Note factuelle — 08/12/2026 — calibration de consultation

Morris autorise, pour ce candidat DEV, 100 appels Git, 50 lectures internes et 300 000 caractères partagés sur les trois profils opérationnels, et 64 000 caractères par lecture de document interne. Les dispositions antérieures de ce contrat, y compris l'absence de hausse de budget comme objectif d'efficience, restent l'historique. Elles ne sont pas réécrites. Cette note décrit uniquement la capacité livrée.

# SFIA Studio Next — Contrat de transformation : efficience des investigations cognitives

## État courant — 24/12/2026 — identités de révisions conservées

`search_project_resources` et l’index documentaire transmis à Nora exposent les identités des révisions AVAILABLE conservées, y compris les plus anciennes. Le contenu reste lu par `read_project_document_revision`. Les budgets 64 000 / 300 000 restent inchangés. Candidat de finalisation B, non réceptionné.

## État précédent — 24/12/2026 — mode d’investigation LIVE

Le mode `TARGETED|EXHAUSTIVE|OPEN` est de nouveau porté par la sortie structurée LIVE et persisté sur le travail cognitif. Les budgets de consultation restent inchangés. Candidat DEV du macro-lot B, non réceptionné.

## État précédent — 08/12/2026 — consultation et délégation

Acquis à 7d4e83af : 100 appels Git, 50 internes, 300 000 caractères partagés sur chaque profil opérationnel, D4 défaut/max 64 000 caractères avec pagination ; 32 tours SDK, contexte récent 12 000 tokens, seuils 1M/2M/120, réserve 12 000 et TEST_BOUNDARY distinct inchangés. Usage d'un seul côté PARTIAL et incertitude antérieure conservée sur le chemin restitution ; rejeu DUPLICATE testé. Git textuel reste 8 000 caractères sans offset à ce SHA. Morris confirme le 08/12 les trois tests naturels de réception du candidat [7d4e83af](https://github.com/mcleland147/sfia-workspace/commit/7d4e83afb91c42eef13a8162c72d16ac29a07ce1) (investigation Git, documents internes dont une révision longue, Exécuter puis Non). Réception fonctionnelle ciblée avec réserves. [Handoff 92372e8a](https://github.com/mcleland147/sfia-workspace/blob/92372e8aeb906173850fbf1145356de9f97532e8/sfia-review-handoff/latest-chatgpt-review.md), blob 03888ee59fdde6dac0f5a8b8e74b3c7d6253d593, et diff distant vérifiés. Les résultats techniques restent rapportés par Cursor, pas réexécutés par ChatGPT ; aucune preuve de dispatch ni clôture globale N05.

Lecture Git IN C — E2 : défaut et maximum 64 000 caractères par lecture textuelle, demande plus petite respectée, offset/continuation explicites, longueur et couverture exactes, bornage sur volume partagé, SHA commit et blob distincts, continuation sur la même version vérifiée. Vérifier la capacité du service GitHub, préserver permissions et PDF/autres formats. Pas de hausse du budget global ni refonte Git. Tester court, >8k, >64k, dernière page, offset invalide, ref mobile/version, droits et concurrence E3 ; E4 vérifie le parcours réel.

Morris valide la solution C bornée : Nora + un seul spécialiste actif simultanément, missions successives possibles, Runners natifs Agents SDK indépendants dans le même tour, registre volatile, lecture seule et droits existants, consolidation par Nora seule, protection et persistance principale communes. Perte du résultat intermédiaire non consolidé au crash acceptée si acquis durables et consommations certaines/incertaines protégés. Pas de nouvelle DB, worker, orchestration générale, UI, mémoire, refonte D7/FinOps ni reprise autonome enfant. Approche A de confirmation inchangée ; pas de nouveau gate humain. STOP si complexité structurante non couverte. Nora apprécie la suffisance, Studio protège accès, couverture, identité et concurrence. Exigences CT inchangées. [Décision Morris](../../governance/decisions/2026-12-08-delegation-cognitive-parallele.md) · [Dossier architecture](../../construction/chantiers-actifs/delegation-cognitive-parallele/dossier-architecture.md) · [Suivi macro-lot](../../construction/chantiers-actifs/delegation-cognitive-parallele/suivi-macro-lot.md). C non implémentée ; preuve d'efficience à produire.

## État de preuve CT-05 à CT-09 — réception et nouvelle campagne (05/12/2026)

Nora choisit les sources, leur approfondissement et la suffisance au regard du besoin ; Studio garantit accès, extraction, provenance, sécurité, limites, continuité et honnêteté des effets. Une couverture PARTIAL peut permettre une réponse COMPLETE/SUFFICIENT ; la lecture intégrale n'est requise que si le besoin l'exige. Une découverte n'est pas une ouverture, une ouverture n'est pas une preuve de pertinence, la couverture n'est pas la suffisance et un incident d'outil n'est pas automatiquement l'échec du résultat. Privilégier des passages exploitables et une lecture ciblée de références prometteuses sans quotas, workflow imposé ni multiplication artificielle des recherches. Distinguer faits sourcés, raisonnements, recommandations et limites ; une référence obsolète n'est pas une exigence actuelle. L'interruption technique conserve les extraits et conclusions réellement consolidées, sans inventer de conclusion ni relance automatique.

CT-05 : représentation et couverture observées, réserve PDF ; CT-06 : profondeur utile plutôt que nombre d'URL ; CT-07 : continuité du même travail observée en LIVE, sessions progressives prouvées sur transport substitué selon le handoff ; CT-08 : résultat COMPLETE en DEV et restitution honnête sous interruption ; CT-09 : distinction découverte/extrait/lecture effective, limites déclarées. Ces éléments constituent un état de preuves, pas une réécriture des exigences CT. Sur DEV, réponse COMPLETE en un seul segment, sept requêtes fournisseur affichées, 136 s de durée de générations, 179 434 tokens cumulés affichés (171 542 entrée, 7 892 sortie), 0,06 USD estimés avec couverture partielle, frais WEB non déterminés, Luna medium demandé (modèle appliqué UNVERIFIED). Trois observations Terra visibles, sans preuve de succès de chacune. Ce n'est ni une mesure exhaustive du temps de bout en bout, ni une validation comparative d'efficience. Le résultat métier a été accepté par Morris. Dans Assistant de conduite, rattachement indépendant du travail de maintenance puis reprise du même travail pour la note : LIVE observé sur le périmètre de cet essai, travail USB-C préservé. Le premier tour avait atteint max_turns=8 ; le deuxième a produit une note de 15 711 caractères. [Diagnostic](https://github.com/mcleland147/sfia-workspace/blob/bbaec8495cdeec8b9ae5f0b385a6c7a93298a463/sfia-review-handoff/latest-chatgpt-review.md).

Réserves non levées : lectures complémentaires LIVE et profondeur réelle des sources, couverture PDF avant troncature (KNOWN GAP), activité de consultation parfois « Non abouti » malgré résultat COMPLETE (opérations ≠ lectures réussies), échecs Terra historiques, limite de huit tours analyse maintenue, CT-10/11 FinOps différés et modèle appliqué UNVERIFIED ; Git LIVE, délégation LIVE, comparaison mono/multi et qualification intégrée D7 restent à instruire proportionnellement. Les tests de lecture et restitution (41), rattachement/non-régression (33), garde de ressources (14) sont rapportés verts ; pas de nouveau test navigateur du libellé WEB. Maintien de l'admission et des limites 2M/1M/120, maxTurns 2/8/8, egress et parseur ; pas de nouvelle politique de retry ni relèvement de plafond. Condition de sortie : preuves observées au parcours pertinent de la nouvelle campagne, correction uniquement si impact réel ; exactitude de provenance et sécurité/autorité restent des invariants.

[Arbitrage Morris §6](../../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md#6-arbitrage-morris--réception-du-correctif-et-reprise-de-la-campagne). Les données d'entrée et la qualification antérieure demeurent historiques. Nouvelle campagne NOT RUN ; N03 ON HOLD.

| Champ | Valeur |
|---|---|
| Version | v2.1 — 04/12/2026, Europe/Paris ; réajustement du pilotage (§§7–9), invariants inchangés |
| Statut | VALIDATED IN CONTENT BY MORRIS — DOCUMENTED CANDIDATE / EXECUTABILITY AND PROOFS PENDING |
| Autorités | Morris arbitre ; ChatGPT conçoit et revoit ; Cursor exécute sous SFIA v2.6 ; Pilote décide dans le produit |
| Mandat | GO D2 du 04/12 borné aux cinq documents ; NO BUILD GO |
| Trajectoire | R5 IN PROGRESS / ML5 OPEN / N02 ACCEPTED WITH RESERVES / N03 ON HOLD / R6 NOT STARTED / NOT ADOPTED |
| Baseline produit | main d0544f44d8d9676dbe04682948f6daf90ec3a6a7 ; candidat RECETTE 50c4bce322f8bdd7879dd504a0dc7873ce88ec4b ; arbre web bc75374facbe1538386b27f1564b414238e2d02b |
| Base documentaire | `fix/next-cognitive-investigation-efficiency@a7f3bae3d36623182d0fcdfc054eb1501488f8d6`, non mergée ; code `7391b90a` inchangé |
| Sources | [Décision Morris](../../governance/decisions/2026-12-03-efficience-investigations-cognitives.md), [SEF](../../governance/SEF.md), [SEM-01–08](../../governance/decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md), [contrat fonctionnel allocation/WEB/FinOps](../../conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md), [technique](../allocation-cognitive-recherche-web-et-finops.md), [qualification sémantique technique](contrat-technique-qualification-semantique-mobilisation-gouvernee.md), [rapport N02](../../validation-qualite/qualification-integree/rapport-qualification-n02-20261203.md), [diagnostic FULL immuable](https://github.com/mcleland147/sfia-workspace/blob/dfd8ce89b93a4cdc418195f17bd8174ed806df99/sfia-review-handoff/latest-chatgpt-review.md) |

> **Révision du 04/12 :** [décision de convergence](../../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md), [conducteur aligné](../conducteur-cognitif-et-production-nora.md), [étude de faisabilité](convergence-openai-studio/conception-conduite-cognitive-et-delegation.md). [Contrat v1.0 historique immuable](https://github.com/mcleland147/sfia-workspace/blob/a7f3bae3d36623182d0fcdfc054eb1501488f8d6/projects/sfia-studio-next/architecture-technique/nora/contrat-efficience-investigations-cognitives.md). Les exigences CT, objectifs et réserves sont conservés ; la conduite native et le macro-lot de transformation remplacent les dispositions d'implémentation et de séquencement historiques pour les travaux futurs. Pas de preuve nouvelle.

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

Complément Equipéo DEV du 03/12 : [rapport](../../validation-qualite/qualification-integree/rapport-essai-live-web-equipeo-20261203.md), [diagnostic FULL ultérieur](https://github.com/mcleland147/sfia-workspace/blob/7e4cdd3c742b1ec4f0e18a347f95dc22408498a6/sfia-review-handoff/latest-chatgpt-review.md). Échec de restitution perçu ~12 min, tour serveur COMPLETE à 19:36:47 CET après environ 14 min 20 s, réponse persistée 14 685 caractères, travail OPEN/CONTINUE malgré SUFFICIENT ; 6 segments, 664 865 tokens cumulés dans enveloppe, 30 requêtes selon diagnostic. Le cliché UI initial (25 requêtes, 1 066 810 tokens somme des lignes, 589 s et 0,61 USD estimés partiels) n'est pas le total final ni une facture. Cause réseau précise inconnue, qualité de réponse non évaluée ; pas de benchmark apparié. Q06 échec utilisateur, efficience non validée. A/B reçus avec réserves de construction ; acquis C maintenus, CT-10/11 finalisation différée. Pas de reprise N03 ni nouveau LIVE.

## 2. Contrat fonctionnel commun

Compréhension, orientation, acquisition, progression, terminaison, restitution : dimensions du raisonnement, pas six agents, étapes rigides ou appels obligatoires. Profondeur relative au besoin : consultation ciblée, recherche exploratoire, comparaison, investigation profonde, audit exhaustif. Exemples non routeurs lexicaux.

| Concept | Définition et responsabilité |
|---|---|
| Suffisance cognitive | Nora apprécie si les acquis permettent le résultat attendu, avec fiabilité, couverture pertinente, contradictions et inconnues prises en compte ; une recherche supplémentaire doit apporter une valeur significative à l'objectif. |
| Couverture documentaire | Studio conserve observations réelles, références/version/plages/limites ; Nora interprète leur portée. Découverte, extrait, consultation, vérification distincts. |
| Readiness contractuelle | Propriétaire de capacité contrôle préconditions, éléments déterminants, autorité, sécurité, contrat et preuve nécessaires à l'effet. Ne vaut pas suffisance générale du travail conversationnel. |
| Achèvement | Résultat demandé livré ou effet observé selon contrat. Tour fini possible avec travail ouvert/suspendu ; travail terminé possible malgré questions projet secondaires ouvertes. |

Réponse ciblée suffisante avec couverture sélective ; dossier provisoire possible avec inconnues explicites ; audit exhaustif incomplet non déclaré exhaustif ; contrat Cursor prêt seulement si ses exigences propres sont satisfaites. La suffisance Nora ne dispense jamais des contrôles d'effet.

Nora comprend, sélectionne, interprète, juge progression et suffisance, oriente poursuite/restitution. Studio admet capacités, contrôle ressources, droits, contrats, sécurité et effets, héberge le Runner et les reprises techniques nécessaires, mesure usages, applique arrêts techniques honnêtes. Nora conduit nativement ; aucune seconde appréciation intellectuelle ni continuation imposée par Studio. Délégation facultative Agents as Tools initialement read-only, Nora consolide. Pilote fixe objectif, arbitrages et autorisations ; aucune qualification IA ne vaut HumanDecision. Une seule conduite cognitive principale et une seule autorité cognitive ; pas de moteur parallèle, réintroduction du worker WEB historique, score de pertinence arbitraire, routeur lexical ni fallback silencieux. Contrôles déterministes de format, droits, sécurité, états maintenus. Préserver fencing/CAS/lease, propriétaire unique, qualification durable pré-effet, reprise/idempotence, versions, générations tardives et filiation. Pas de nouvel effet sur interruption. Nommage permanent par responsabilité, jamais A/B/C.

## 3. Conduite, progression et terminaison — exigences CT maintenues

Les lots A/B/C du 03/12 sont historiques ; conserver leurs résultats, réserves et preuves (version v1.0 immuable), ne pas les rejouer par inertie. Le nouveau nominal est la conduite native de Nora. Les continuations applicatives sont réservées aux frontières techniques ou métier nécessaires.

| Exigence | Contrat d'acceptation v2.0 |
|---|---|
| CT-01 / CT-02 | Aucun chemin actif fabriquant seg-boundary-remaining, CONTINUE/QUALIFIED, objectif, question ou autorisation à partir d'une limite SDK, interruption ou sortie invalide. Événement technique de provenance technique ; qualification réelle préservée, limite honnête. |
| CT-03 | Suffisance Nora distincte de readiness D7 ; conserver identités, révisions, snapshot compatible, filiation, preuves et contrôles propriétaires, notamment READY/fingerprint/mandat. Aucun effet induit. |
| CT-04 | Distinguer travail restant vide, non renseigné et invalide lorsqu'il est utile à la reprise ; résolution explicite et acquis préservés. Pas de travail restant artificiel ni réinjection systématique. |
| CT-06 | Progression appréciée par Nora (question résolue, fait étayé, contradiction/limite significative, source utile ou stratégie justifiée). Studio observe et applique protections techniques contre répétitions et consommation ; aucune poursuite imposée par nombre d'URL, inventaire, fingerprint ou activité. Retrait conditionnel de l'empreinte cognitive et relances redondantes après preuve. |
| CT-08 | Cohérence disposition Nora, statut de tour/travail, état de production et résultat livré. Résultat suffisant restitué même si readiness refusée ; partiel/suspension honnête si limite déterminante ; pas de COMPLETE mensonger, OPEN actif sans exécuteur, ni blocage par questions secondaires. Résultat durable récupérable sans nouvel appel. |

Une frontière technique n'est ni échec métier automatique ni preuve de travail restant. Reprise admissible avec revalidation, checkpoint minimal et résultat partiel utile ; aucun appel ou intervention Pilote obligatoire à chaque frontière. Une sortie invalide ne fabrique pas un résultat ; validation de structure et refus explicites. D3/D7 conservent leurs données utiles au premier socle ; recentrer readiness sur contrats applicables sans affaiblir les gardes. SEM, fencing/CAS/lease, qualification durable pré-effet et idempotence préservés.

Preuves : limites SDK, erreurs structurées, question synthétique absente, progression utile vs découverte répétée, suffisance/readiness indépendantes, reprise, effet non dupliqué, résultat terminal retrouvé, demandes simples/complexes et production intégrale. Audit des chemins actifs et consommateurs, pas de retrait avant preuve équivalente.

## 4. Consultations, réutilisation et provenance

| Exigence | Contrat d'acceptation v2.0 |
|---|---|
| CT-05 | Préserver preuve historique référence/version/plage et validité courante. DISCOVERED → CONSULTED enrichit ; lecture partielle ultérieure de même version ne doit pas effacer l'acquis. Nouvelle version, contradiction, obsolescence ou restriction : requalification explicite. |
| CT-07 | Exploiter les acquis et continuité native pendant le run, reprendre références utiles aux frontières réelles ; pas de réinjection/relecture systématique. Relecture légitime si nouvelle plage, version, contradiction ou valeur réelle. |
| CT-09 | Restitution fidèle : découverte, extrait, lecture effective et vérification distincts. Aucun claim de consultation intégrale sur simple URL, citation ou extrait. |

WEB : maintenir Responses direct query-only Terra medium, search_context_size low selon configuration admise, registre et ouverture, egress et séparation privé/public, provenance et contenu non fiable. Nora choisit les lectures ; découverte n'est pas obligation. Aucun quota universel, interdiction générale de relire une URL ni worker WEB historique. Une demande simple peut exploiter des extraits suffisamment probants avec limites déclarées ; demande d'ouverture/audit complet exige couverture appropriée. Git : dépôt/ref/SHA/fichiers/plages/pagination, droits, erreur et périmètre réels. Interne : fluidité, Journal/documents et versions. Mixte : aucune donnée privée vers public. Échec : alternative utile ou limite honnête. Preuves B historiques à préserver et rejouer selon impact ; CT-05/07/09 restent applicables à toute délégation admise.

Délégation cognitive facultative Agents as Tools : première capacité interne/Git read-only, contexte minimal, scope/outils et ressources admis côté Studio, corrélation parent/enfant, résultats sourcés et limites. Pas d'écriture enfant, délégation récursive par défaut, agent par domaine, orchestration généralisée ni nouvelle autorité. Nora conserve consolidation et suffisance. Lectures indépendantes parallélisables si compatibilité et protections prouvées. Le service WEB reste un outil technique, pas un agent.

## 5. Observabilité, ressources et FinOps

| Exigence | Contrat maintenu / portée de transformation |
|---|---|
| CT-10 | Filiation usages Nora/Responses Terra/outils et observations imputables au travail, tour, invocation/segment historique, opération ; premier appel et reprises. Granularité non chevauchante agrégat/détail, retry distinct compté une fois, rejeu idempotent. Acquis C conservés, finalisation globale différée ; adapter seulement ce qui est nécessaire à la conduite et aux délégations. |
| CT-11 | Latences/compteurs disponibles, charge cumulée, contexte par appel, coût estimé connu/inconnu séparés ; UNKNOWN jamais zéro ; demandé/admis/appliqué distincts, absence d'observation distincte d'absence réelle d'usage. Acquis maintenus, finalisation différée. |

Admission et protection aux frontières techniques réelles, notamment frontière d'émission existante avant émission et outils propriétaires avant opération. Enveloppe cumulative parent/enfants, réservation/concurrence, consommation connue/inconnue, annulation et réconciliation ; pas de reset ni seconde comptabilité. Le SDK peut reporter usages enfants au parent : prouver non-duplication, attribution et scope, isolation ALS/hints, refus de ressource et propagation d'annulation. Réserve de restitution utile et dépassement en vol résiduel qualifiés. 1M réévaluation / 2M plafond administratif restent références historiques ; 120 segments et limites locales existantes maintenus tant que protection équivalente non prouvée et calibration non arbitrée. Aucun changement arbitraire de seuil/maxTurns ou conversion segments→requêtes ; aucun changement du modèle initial admis. Une limite réelle ne fabrique pas une question métier et ne déclenche pas une relance automatique.

Métriques : wall-clock du travail/tour et chemin critique si observé, pas somme des durées concurrentes ; appels fournisseur/outils/WEB réellement observés et segments historiques distincts ; contexte maximum entrée ou entrée+sortie défini, cumul entrée+sortie, cache sous-ensemble entrée, non cachés et raisonnement sans double compte ; estimation et couverture. Cache non soustrait de la charge de protection. Frais hosted valorisés seulement avec quantité rapportée et tarif applicable vérifié, sinon UNKNOWN ; ledger/Analytics comparables seulement à périmètre équivalent. Pas d'Admin API, permission/clé nouvelle, appel facturable non autorisé, rétroattribution non prouvée ou refonte FinOps. UX existante et inspection : coût estimé partiel non facture, durée et charge réelles, pas de secrets, données privées ou chaînes de raisonnement. Réserves CT-10/11 historiques restent ouvertes.

## 6. Périmètre et impacts

IN : conduite native, délégation adaptative read-only, progression/suffisance/readiness, protection équivalente, acquis/couverture, WEB/Git/interne, terminaison/reprise/restitution, observabilité nécessaire, tests et docs. OUT : moteur concurrent, worker WEB historique, délégation mutative, moteur de recherche neuf, quotas arbitraires, hausse budgets, changement modèle par défaut, finalisation/refonte FinOps globale, nettoyage historique/recréation Intervenio, réouverture N01, migration sans arbitrage.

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

Vérifier ponctuellement la viabilité du socle natif mono-agent reçu techniquement (2–3 demandes LIVE DEV sous GO distinct), puis construire la délégation adaptative sur la même lignée. Les preuves locales restent proportionnées ; la qualification cognitive intégrée et la comparaison pertinente se réalisent en fin de macro-lot sur la cible suffisamment complète. [Décision de pilotage §5](../../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md). Les Q01–Q14 restent les oracles existants ; ajouter les preuves discriminantes d'admission cumulative, isolation, annulation, résultat durable, délégation facultative, comparaison et exit. Pas de quatrième correctif A/B/C ; réception intégrée distincte. Les preuves historiques ne sont pas automatiquement transférées à la cible.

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

Macro-lot unique ML5 « conduite cognitive autonome et délégation adaptative » : socle natif simplifié reçu techniquement avec réserves, vérification LIVE ponctuelle, puis construction de la délégation adaptative et convergence des responsabilités Nora/Studio, domaines D1–D9, allocation, continuité et simplification ; qualification intégrée/comparaison de la cible et exit des mécanismes remplacés en fin de macro-lot. Même architecture et lignée, pas de découpage documentaire ou correctif empirique ; frontières de livraison à préciser selon risque et preuves dans mandat distinct. Les anciens A/B/C conservent leurs réceptions historiques, CT-10/11 différés. Profil et routing selon SFIA v2.6 au mandat ; pas de GO de construction.

Branche candidate `fix/next-cognitive-investigation-efficiency`, code de référence `7391b90a`, base documentaire avant alignement `a7f3bae3d36623182d0fcdfc054eb1501488f8d6`. Pas de reset ni merge de l'ancienne branche documentaire. Publication technique uniquement sous mandat Git spécifique : commit exécuté, SHA/base/arbre web/build DEV vérifiés, tests/diff, Review Pack et Handoff FULL mono-cycle publié/relu selon SFIA v2.6. Aucun cutover RECETTE, PR, merge ou promotion induit. ENV-01, rollback, NO RELEASE ; état local NON OBSERVÉ. Écart code/cible KNOWN GAP jusqu'à preuve.

## 9. Synchronisation et gates

Décision du 04/12, conducteur aligné, étude de conception et Roadmap cohérents. Vision, SEF, SEM-01–08, conventions et ENV-01 inchangés. Chaque livraison synchronise code et docs as-built affectées, tests et Delivery History après delivery, puis preuves proportionnées ; campagne intégrée en fin de macro-lot. Aucune clôture de réserves anticipée. Modification normative au-delà du contenu approuvé : gate Morris.

| Gate | État |
|---|---|
| Diagnostic historique et A/B/C | ACCEPTED WITH RESERVES ; A/B reçus pour continuation, acquis C conservés, finalisation CT-10/11 différée |
| Orientations et contrat de transformation | VALIDATED IN CONTENT BY MORRIS 04/12 |
| Alignement documentaire | GO D2 borné, candidat non mergé ; vérification Git requise |
| Exécutabilité | Faisabilité statique favorable avec conditions ; preuve locale non acquise |
| Mandat de construction | NOT AUTHORIZED ; GO distinct |
| Vérification ponctuelle mono-agent | NOT RUN ; 2–3 demandes DEV sous GO distinct, pas de campagne ni réception comparative préalable |
| Délégation et qualification intégrée | NOT RUN ; comparaison qualité/efficience, sécurité et retrait effectif |
| REAL / RECETTE / PR / merge / promotion | gates distincts non consommés |
| N03 | ON HOLD ; N04–N08 NOT RUN |
| R5 / ML5 / R6 | IN PROGRESS / OPEN / NOT STARTED ; NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED |

**VALIDATED IN CONTENT — DOCUMENTED CANDIDATE — EXECUTABILITY AND BEHAVIOR PROOF PENDING — NO BUILD GO.**
