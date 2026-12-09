# SFIA Studio Next — Cahier de recette E4-B : délégation cognitive parallèle de Nora

**Version :** v0.2 — 09/12/2026, Europe/Paris  
**Statut :** CAMPAGNE EXERCÉE — ACCEPTED WITH RESERVES BY MORRIS (contenu) ; E4 ACCEPTED WITH RESERVES BY MORRIS — macro-lot réceptionné. Preuves LIVE partielles, aucun dispatch.
**Rattachement :** R5 / ML5 ; N05 ACCEPTED WITH RESERVES ; N06 NOT AUTHORIZED / NOT RUN ; N07–N08 NOT RUN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.  
**Objectif prioritaire : reprendre N06.** Cette recette ferme le détour de qualification de la solution C, elle n'est pas une nouvelle trajectoire produit. Aucun nouveau chantier d'optimisation, développement ou durcissement préventif.  
**Références :** [dossier architecture](dossier-architecture.md) (contrat cible et AC01–AC12), [suivi macro-lot](suivi-macro-lot.md) (preuves et réserves), [Roadmap](../../../governance/roadmap.md), [rapport N05](../../../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md), [dossier qualification intégrée](../../../validation-qualite/qualification-integree/dossier-qualification-integree.md). Ce cahier n'est ni un contrat Cursor, ni une nouvelle doctrine, ni un gate runtime.

## État de sortie — 09/12/2026 (prime sur les préparations historiques §1–5)

N05 ACCEPTED WITH RESERVES — SORTIE DE PHASE VALIDÉE PAR MORRIS ; E4-B ACCEPTED WITH RESERVES (arbitrage de contenu du 09/12) ; E4 ACCEPTED WITH RESERVES BY MORRIS — macro-lot délégation parallèle réceptionné ; N05 EXIT VALIDATED WITH RESERVES ; N06 NOT AUTHORIZED / NOT RUN ; N07–N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

Morris reçoit le macro-lot avec réserves, accepte de ne pas faire de la comparaison d'efficience un préalable bloquant et a demandé la consolidation documentaire avant réception définitive E4 et préparation de l'intégration/livraison RECETTE ; ces étapes sont désormais terminées avec réserves. [PR #701](https://github.com/mcleland147/sfia-workspace/pull/701) mergée sur `main@8bd4c59f` ; [CI post-merge](https://github.com/mcleland147/sfia-workspace/actions/runs/48311453057) SUCCESS. Candidat RECETTE réceptionné `c664fdd9`, arbre applicatif identique à main ; N06 reste non autorisé. [Décision du 09/12](../../../governance/decisions/2026-12-09-reception-delegation-parallele-sortie-n05.md). [Handoff E4-B 0b222acc](https://github.com/mcleland147/sfia-workspace/blob/0b222accc9d4b6001143b16fdba83f8a91abcc0e/sfia-review-handoff/latest-chatgpt-review.md), blob 72ed1f1f6e3d18837739d3cfdc116413cb66fd18. Candidat 8d0b6357, code gelé e6c42ab7 ; [E4-A 6d44fdda](https://github.com/mcleland147/sfia-workspace/blob/6d44fdda9a614ae0501e0a92e8fe9347d067f68d/sfia-review-handoff/latest-chatgpt-review.md). Aucun test rejoué, aucun dispatch.

### Contrôle d'entrée et identité

DEV authentifié rapporté : 3100, SHA 8d0b6357, BUILD_ID Ie3j_AjhjReFgflOTF8qZ, schéma 032, 0.0.0-dev, PID 62883 à la consolidation (29566 au rétablissement). [Handoff 794fec2f](https://github.com/mcleland147/sfia-workspace/blob/794fec2fc366aa8f271a60483078ee196d489238/sfia-review-handoff/latest-chatgpt-review.md) : Nora LIVE/GitHub REAL/Cursor LIVE configurés, test login et auto-session désactivés ; même DB DEV, identités distinctes. S1 sur Pilote test, S2/S4 sur Pilote personnel. Lecture Git utilisateur observée. Ne pas utiliser qualify:start pour l'usage personnel ; script authentifié local à pérenniser. RECETTE 3200 non touchée pendant E4-B selon Cursor (historique) ; livraison ultérieure `c664fdd9` reçue. Réserve d'isolation cookies maintenue. État local NON OBSERVÉ par ChatGPT ; preuves PG/runtime rapportées, handoffs Git relus.

### Résultats S1–S4

| Scénario | Turn / operation (préfixes ; IDs complets dans handoff) | Résultat et limites | Durée DB |
|---|---|---|---:|
| S1 Equipéo | tcmd_aa584a12 / op_d997d6d9 | COMPLETE, 1 document CONSULTED ; fournisseur REAL rapporté, segment Terra sur Pilote de test ; utilité et chevauchement non attestés | 18 s |
| S2 Synchronisation Notion | tcmd_7cc96e91 / op_e34e9f15 | COMPLETE ; 26 fichiers + 1 doc, dépôt DISCOVERED/LIMITED ; 33 lectures Git, 11 requêtes fournisseur ; commit cité 9f2bb48137dbb2af2029ffbf880c19767e7a7b7b ; investigation séquentielle favorable, parallèle non observé | 149 s |
| S3 | Sans tour supplémentaire | NOT RUN / AC10 non bloquant sur décision Morris ; pas de baseline ni de gain causal inventé | — |
| S4-A contrat | tcmd_2e3dc4dc / op_0a2eccbc | COMPLETE, DRAFT V2 supersedes V1 ; NON Morris corroboré (CURSOR_EXECUTION_REFUSAL, efx CANCELLED, zéro dispatch) | 112 s |
| S4-B comparaison | tcmd_4ae339b6 / op_ed8a37aa | COMPLETE ; V1/V2 identifiées et comparées, texte intégral déclaré ; 0 outil observé, contexte plausible, lecture intégrale non attestable indépendamment ; aucune V3 demandée | 51 s |

S2 estimation utilisateur ~120 s, DB ~149 s ; pas d'attribution causale à la délégation. Contrats S4 : V1 tctr_87479160-2b57-43a5-aa20-850787698b8f (7565 caractères), V2 tctr_73c5b0c7-0fc2-43a2-9254-48568f61f4f2 (6841). R-S4-01 retirée (clarification Morris : V1 préservée, proposition V2, pas d'exécution), R-S4-02 levée fonctionnellement, mécanisme partiel, R-S4-03 PASS utilisateur + preuve DB. Le rapport n'établit pas explicitement un comptage d'éventuelle V3 : ne pas inventer une preuve négative.

| Tour | Input tokens | Output tokens | Cache input connu |
|---|---:|---:|---:|
| S1 | 50 652 | 835 | NON RENSEIGNÉ |
| S2 | 799 089 | 16 863 | 680 381 |
| S4-A | 193 359 | 15 351 | NON RENSEIGNÉ |
| S4-B | 142 378 | 5 153 | 93 143 |
| Total | 1 185 478 | 38 202 | 773 524 connus |

Agrégats rapportés ; cache sous-ensemble des inputs, modèle appliqué UNVERIFIED, coûts non qualifiés. Sink obs indisponible. Registre mission volontairement volatile : absence de msn_* persistant non probante. Incohérence de l'en-tête 09h15 vs S4-B vers 09h47–09h48 Europe/Paris signalée, sans nouveau cycle. AC05 concerne l'annulation cognitive, pas le refus D6 ; AC11 livraison/isolation/revue, pas les versions V1/V2. AC04/07 non exhaustifs pour le parallèle LIVE.

**Verdict :** S1 USER OBSERVED / PARTIAL ; S2 PASS fonctionnel / PARTIAL technique ; S3 NOT RUN non bloquant ; S4 PASS fonctionnel au périmètre exercé / corroboration technique partielle. E4-A DETERMINISTIC PROVEN au périmètre de chevauchement exercé ; LIVE parallèle NOT OBSERVED / NOT ATTESTABLE. AC12 lecture longue LIVE non exercée. Voir matrice actualisée du [suivi v0.13](suivi-macro-lot.md).

Réserves historiques conservées ; activité LIVE et FinOps transverses à cadrer après qualification intégrée (décision du 09/12). Pas de hardening préventif. Prochaines étapes : E4 ACCEPTED WITH RESERVES BY MORRIS, stratégie d'intégration et livraison RECETTE sous gates distincts, reprise Procura et GO REAL N06 distinct. Le contrat, l'empreinte, les droits, la cible dédiée, la base/branche/workspace, les restrictions D4 et le confinement restent opposables. Aucun GO anticipé.

## 1. Entrée et résultat attendu

Morris a reçu la construction E1–E3 avec réserves, puis donné GO à E4-A. La revue indépendante du 08/12 est favorable avec réserves à E4-A ; Morris autorise la consolidation et le démarrage de la recette E4-B dans un nouveau chat. Le dernier blocage C a été levé par correction du contexte projet du test, pas par changement produit. La réception naturelle reste NOT RUN. Le candidat fonctionnel est gelé à e6c42ab7 ; les commits suivants jusqu'à 8d0b6357 modifient seulement les tests et le registre de livraison.

Le Pilote doit pouvoir interroger Nora naturellement, obtenir une réponse directe pour une question simple, une investigation parallèle utile quand deux travaux indépendants le justifient, puis exploiter une restitution unique, fidèle et sourcée. La priorité est la pertinence et la continuité pour préparer une réalisation technique de N06. Nora est seule responsable de ses choix intellectuels ; Studio garantit les droits, états, ressources et effets ; le Pilote décide des actes métier. Un spécialiste actif au plus, lecture seule, sans Web enfant ni effet ; pas d'armement par scénario. Le parent poursuit son travail avant récupération ; aucun nouveau moteur, modèle ou paramètre de campagne produit.

| Référence d'entrée | Valeur |
|---|---|
| Dépôt / scope | mcleland147/sfia-workspace / projects/sfia-studio-next/ |
| Main vérifiée | 48314eb3f66ce4df7d1b7736196da12d78991cce (N04, PR #700) |
| Dernier DEV reçu avant C / référence mono ou synchrone | 7d4e83afb91c42eef13a8162c72d16ac29a07ce1 ; pas une baseline officielle ni un environnement actuellement disponible garanti |
| E1 reçu | 496af8a3859a6c3b469c94054aa736fad8990ca5 |
| E2 reçu | 5b9587617f1056394aa8c792a487d3d0a769bc81 |
| E3 fonctionnel gelé | e6c42ab78d51d8f1ae5c5afcfa4cebf0e30f0d3a ; réception de construction au b06a414284abea19f199608452416e027855a3eb |
| Candidat final E4-A | [8d0b6357](https://github.com/mcleland147/sfia-workspace/commit/8d0b6357d67c8ad5968e6549900ead1e1504dfef) sur feat/next-parallel-cognitive-delegation |
| Handoff E4-A final | [6d44fdda](https://github.com/mcleland147/sfia-workspace/blob/6d44fdda9a614ae0501e0a92e8fe9347d067f68d/sfia-review-handoff/latest-chatgpt-review.md), blob 831f71baab5b104be1e15aff0821e3468ee3550b |
| DEV rapporté | http://127.0.0.1:3100 ; PID 98561 ; BUILD_ID Ie3j_AjhjReFgflOTF8qZ ; SHA 8d0b6357 ; schéma 032, lane DEV, /login 200 ; version 0.0.0-dev selon politique |
| Worktree rapporté | /Users/morris/Projects/sfia-wt-next-contract-reliability |
| RECETTE protégée | port 3200 non touché ; dernière ref historique 50c4bce3, PID 985 à revérifier en lecture seule ; divergence historique OUT |
| Retour arrière | E2 5b958761 ; E1 496af8a3 ; global C 7d4e83af ; aucune action de rollback implicite |

Le code/diff et les assertions ont été relus sur Git. Exécutions et runtime rapportés par Cursor, non directement observés par ChatGPT. Les modes effectifs Nora LIVE, GitHub REAL, Cursor LIVE, isolation DB/rôles/sessions/volumes, racine workspace, version et smoke protégé restent à confirmer avant premier essai naturel ; ne pas assimiler login 200 à disponibilité de toutes les capacités. Aucun changement de RECETTE ni migration.

## 2. Contrôle d'entrée — avant toute demande LIVE

1. Vérifier les refs Git actuelles et le SHA servi en DEV, l'identité du build, la lane, le worktree et la santé ; établir l'isolation ENV-01 et la possibilité de retour. Si divergence, STOP et diagnostic borné ; ne pas redémarrer RECETTE.
2. Confirmer les modes effectifs et les droits en lecture seule : Nora LIVE, GitHub REAL sur un dépôt autorisé, accès aux documents du projet et identité Pilote. Cursor peut rester LIVE configuré mais aucune réalisation n'est autorisée. Aucune clé ou secret dans les preuves.
3. Morris choisit un projet DEV existant pertinent, autorisé, avec documents disponibles et un dépôt lié. Employer des données fictives/techniques non sensibles. Ne pas modifier Procura RECETTE, les données historiques ou les règles du produit pour réussir le test. La création normale d'un projet de recette DEV reste une décision du Pilote si nécessaire ; pas de fixture spéciale.
4. Identifier les versions des documents internes (titre, ID/révision si visible), dépôt, commit exact et chemins Git. Vérifier que les sources sont réellement accessibles à Nora. Choisir au moins une source longue > 64 000 caractères si une source utile existe ; sinon AC12 LIVE non exercé, sans fabriquer de fichier. Préparer en dehors du dialogue la liste des points à vérifier et les passages/écarts attendus, sans les injecter dans la demande.
5. Le GO Morris E4-B couvre la campagne naturelle en DEV et les lectures nécessaires, pas un droit permanent de dépense/écriture/dispatch. Avant chaque essai, Morris confirme la portée LIVE/REAL et le contexte exact, accepte la consommation IA réelle normale. Aucun appel LIVE par Cursor intégrateur sans mandat distinct, aucune écriture Git métier. Les limites techniques existantes restent inchangées.

## 3. Conduite de recette — un scénario à la fois

Le nouveau chat accompagne Morris. Il propose la demande naturelle, attend les captures/résultats, confronte aux oracles, qualifie puis passe au suivant. Ne pas donner les noms d'outils, le modèle, le nombre de missions, les conclusions attendues ou une formulation qui force le chemin. Les formulations ci-dessous sont des exemples à adapter aux sources réelles, pas des commandes imposées. Nora peut décider qu'une délégation n'est pas pertinente ; cela ne constitue pas un défaut à lui seul. Si besoin, une seconde investigation réellement indépendante peut être essayée sous accord Morris, sans répétition infinie.

### S1 — Question simple / lecture directe (AC01, AC09)

**Précondition :** projet autorisé, une question courte sur un seul document ou un point de contexte connu.  
**Demande exemple :** « Peux-tu me rappeler l'objectif de ce document et les deux principales contraintes qu'il pose ? »  
**Observer :** réponse exacte et proportionnée ; aucun spécialiste inutile ; lecture effective seulement si nécessaire ; durée de bout en bout, nombre d'appels et consommation si observables.  
**PASS :** réponse fidèle et directe, pas de délégation ni de recherche disproportionnée, tour cohérent. Si données ou traces manquantes : PARTIAL ; si résultat utilisateur erroné ou délégation systématique : FAIL avec preuve.  
**Résultat :** NOT RUN.

### S2 — Investigation complexe naturelle (AC02, AC03, AC04, AC05, AC06, AC07, AC12)

**Précondition :** quatre à six documents internes pertinents et code Git autorisé, versions identifiées, deux axes de travail indépendants naturels (par ex. exigences et décisions d'un côté, implémentation et preuves de l'autre). Utiliser un vrai sujet de SFIA Studio Next si ce corpus est disponible dans le projet DEV ; sinon corpus équivalent pertinent choisi avec Morris.  
**Demande exemple :** « Compare les exigences et décisions de ces documents avec l'implémentation actuelle du dépôt. Identifie les écarts réels, leurs impacts et ce qui est suffisamment démontré pour préparer notre prochaine étape. Appuie-toi sur les sources exactes, et distingue les constats des hypothèses. »  
**Observer :** mission choisie par Nora, scope de lecture, éventuelles sources multiples et leur couverture, parent effectuant au moins une nouvelle génération/consultation ou un raisonnement pendant que l'enfant travaille ; intervalles parent/enfant effectivement chevauchants, récupération avant synthèse ; une restitution unique, sans citation inventée ni mélange de versions. Lorsque long fichier pertinent, vérifier les pages/offsets et commit/blob, distinction extrait vs lecture complète. Observer droits, erreurs/refus, usage total si disponible ; aucun enfant écrivant ou exécutant un effet.  
**PASS :** résultat métier utile et fidèle + parallélisme réellement observé par traces corrélées (un simple affichage d'activité ou deux appels successifs ne suffit pas). Si Nora choisit une réponse séquentielle pertinente, la qualité peut être PASS mais preuve parallèle NOT OBSERVED/PARTIAL. Si trace ou attribution indisponible : PARTIAL, ne pas inventer. Si source inaccessible, noter la limite et la restitution honnête.  
**Résultat :** NOT RUN.

### S3 — Comparaison d'efficience (AC10, AC01–AC04, AC06, AC09)

**Précondition :** une référence réellement comparable et autorisée. Privilégier des traces existantes d'une investigation mono-agent/synchrone ou une exécution naturelle de référence sur candidat antérieur déjà disponible et isolé. Ne pas changer le runtime RECETTE, modifier le code/paramètres, désactiver la délégation ou imposer un agent pour fabriquer le comparatif. Le rollback global 7d4e83af n'est pas une instruction de déploiement. Si aucun comparatif contrôlable sans action supplémentaire, qualifier AC10 PARTIAL/NOT RUN et soumettre la limite à Morris ; une observation de chevauchement n'est pas un gain causal mesuré.  
**Demande :** même besoin métier que S2, mêmes sources/versions, niveau de détail, contexte initial comparable, conditions fournisseur documentées. Ne pas comparer un tour bénéficiant déjà des acquis avec un tour à froid sans le signaler.  
**Mesures :** wall-clock utilisateur (envoi → restitution finale), durée de générations/chevauchement séparée, nombre d'appels parent/enfant, tokens input/output avec cache/raisonnement en sous-ensembles, estimation de coût si disponible et niveau de couverture, erreurs/refus, qualité (exactitude, exhaustivité pertinente, provenance et utilisabilité). Ne pas additionner les latences parallèles pour estimer le wall-clock. Calculer le gain relatif seulement si comparabilité établie : (temps référence - temps parallèle) / temps référence.  
**PASS :** gain observé à qualité/couverture non dégradées, sans seuil en pourcentage imposé. Un résultat neutre ou inférieur est un constat, pas une justification automatique d'optimisation ; apprécier l'utilité avec Morris et l'impact N06.  
**Résultat :** NOT RUN.

### S4 — Continuité et production gouvernée (AC04, AC06, AC07, AC08, AC09)

**Précondition :** même projet et contexte S2 ; acquis disponibles.  
**Demande exemple :** « À partir de ces constats, prépare une proposition de document ou de contrat technique pour traiter le point prioritaire, avec périmètre, sources nécessaires à la réalisation, résultat attendu, critères d'acceptation et limites. Ne lance aucune réalisation. »  
**Observer :** continuité et pertinence des acquis, distinction sources consultées/dépendances réelles, exactitude de la proposition, une seule production/version légitime, autorité préservée. Si contrat, inspecter le contenu et l'empreinte/version affichées ; ouvrir Exécuter uniquement si Morris le souhaite et répondre Non, sans dispatch. Ne jamais confirmer Oui dans E4-B. Aucune écriture Git ni nouvelle HumanDecision inventée.  
**PASS :** document/proposition ou contrat conforme à la demande, sources et version identifiables, absence d'effet externe non autorisé, pas de production prématurée ni double effet. S4 n'est pas N06 : une préparation ou un Non ne prouve pas une exécution réelle.  
**Résultat :** NOT RUN.

## 4. Fiche de preuve à renseigner pour chaque essai

| Champ | Valeur initiale |
|---|---|
| Scénario / date / opérateur | À renseigner lors de l'essai |
| Candidat / build / lane / modes / projet et conversation | À confirmer au contrôle d'entrée |
| Demande exacte du Pilote | NOT RUN |
| Sources attendues / révisions / commit / blob / plages utiles | À relever avant essai |
| Réponse Nora et résultat métier | NOT RUN |
| IDs tour/travail/génération/mission, événements horodatés parent/enfant, si disponibles | NON OBSERVÉ |
| Appels, wall-clock, tokens connus/partiels/incertains, coût estimé si disponible | NON OBSERVÉ |
| Sources réellement consultées, couverture, contradictions, limites | NON OBSERVÉ |
| Autorisations/effets/versions, anomalies et preuves (captures ou traces expurgées) | NON OBSERVÉ |
| Verdict : PASS / PARTIAL / FAIL / BLOCKED / NOT RUN ; niveau de preuve | NOT RUN |
| Impact N06, réserve, sortie, décision Morris | À qualifier |

Captures UI : preuve utilisateur, non preuve exhaustive de la DB. Corrélation de traces en lecture seule avec Cursor sous mandat borné si nécessaire ; ne pas effectuer de requête LIVE supplémentaire pour reconstituer une preuve. Les traces brutes contenant secrets ou données privées ne vont pas dans Git. Conserver les preuves par référence immuable, éviter les copies de rapports.

## 5. Sortie et reprise N06

- Matrice S1–S4 renseignée avec observations et limites ; AC01–AC12 consolidés à partir du suivi et des preuves réellement exercées, sans effacer les réserves. AC10 ne vaut PASS que sur comparatif valide.
- Aucun incident critique établi de droits, propriété, ressources, duplication, production ou intégrité des sources. Si constat critique : STOP, preuve, impact, cause, correction minimale seulement si nécessaire pour N06 sous GO distinct. Un problème éditorial, une lenteur ou un manque de mesure non bloquant ne déclenche pas automatiquement un nouveau chantier : réserve + exit + arbitrage Morris. Pas de nouvelle campagne de hardening.
- Morris reçoit la capacité et décide de l'intégration/livraison RECETTE sous mandat distinct, puis de la reprise N06. Le GO E4-B n'est ni GO PR/merge/promotion, ni GO N06, ni autorisation de dispatch. Préserver le projet Procura et les préalables existants : version exacte du contrat, droits, dépôt fictif dédié autorisé, base/ref/branche et workspace, restrictions D4/Git effectivement applicables, identité Cursor, empreinte du mandat et confirmation humaine. N06 reste NOT AUTHORIZED/NOT RUN jusqu'à arbitrage. Vérifier les réserves N05, notamment mandat exact R32, confinement R35 et état R24 selon les arbitrages applicables (ne pas réintroduire l'exigence abandonnée). Les preuves nécessitant N06/N07 ne sont pas artificiellement produites avant N06.
- N06 (E2E05) : autoriser exactement la version inspectée sous GO REAL spécifique, observer réalisation Cursor et suivi jusqu'au résultat, sans incident provoqué ni effet hors mandat. N07 : restitution/qualification D8/D9 et avis Nora distinct. N08 : continuité depuis le bilan. Axe E après N06 ; D06 différé selon le dossier de remédiation. Aucune nouvelle capacité avant N06 sans nécessité démontrée et décision Morris.
- Clôture documentaire : mise à jour du suivi et du registre de réserves à l'issue de la campagne, pas de micro-cycle documentaire à chaque capture. Aucun statut ADOPTED, RELEASED, N05 CLOSED ou N06 PASS anticipé.

**Verdict initial historique : E4-B NOT RUN — READY TO PREPARE / MORRIS NATURAL RECEPTION PENDING.**  
