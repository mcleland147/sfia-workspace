# Review Pack FULL — TRA-01 — allocation cognitive et activité LIVE

Date: 15/12/2026
Verdict: COGNITIVE ALLOCATION AND LIVE ACTIVITY — CORRECTED — READY FOR INDEPENDENT REVIEW

B1 OPEN. B2 OPEN. TRA-01 IN PROGRESS. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. N08 NOT RUN. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Instruction pour la revue

Relire ce handoff, le diff `2eb6a818..b299a9ca7`, les preuves agrégées des trois tours et les corrections. Ne pas déclarer B2 résolu. Ne pas lancer N08. Prochaine capacité : réception des corrections sur DEV, puis cycle FinOps dédié, qualification intégrée TRA-01, puis N08 sous les gates applicables.

## Git

Dépôt public mcleland147/sfia-workspace. Branche feat/next-observability-finops.
Base de ce lot : `2eb6a818aaeca71e6e50e4b1af6743db71a03299`.
Code servi : `ce18319298f7d5921a57e88ec8fd2f26e235c14c`.
Note de build : `b299a9ca7c29a6aae37d453ef4e0dde263acc410`.
Arbre web servi : `5c55334e0408d9633c4988257a07debd5d543174`.
BUILD_ID DEV : `3LxvyHa-4vNmgMOPMu-gV`. Port 3100. Schéma 033. Version 0.0.0-dev.
Push fast-forward. Aucune PR. Aucun merge. RECETTE inchangée : source `31c982319230c38560a4b65e46d7a6f1978c0ec6`, BUILD `3gfTFBfm5MbMCKmnkIlks`, port 3200, schéma 032.
Aucune migration. Aucune nouvelle émission fournisseur. L'enveloppe de campagne précédente reste épuisée et protégée. Aucun fichier de session de qualification n'est armé.

## Trois tours — lecture seule

Projet de synchronisation Notion, fenêtre 15/12/2026 09:25–09:40 UTC. Les réponses sont jugées cohérentes par Morris. L'usage exclusif de Luna medium n'est pas un défaut. Aucun corps de message, prompt ou payload fournisseur n'est reproduit ici.

| Tour | Travail | Admission | Proposition | Requêtes additives | Segment | Entrée | Sortie | Cache | Raisonnement | Coût estimé USD |
|---|---|---|---|---|---|---|---|---|---|---|
| T1, travail repris, historique du 14/12 inclus | cgw_d609e263-0503-4d19-8e00-3a3671cff8c5 | RESOURCE_CONTINUITY_HOLD | aucune | 6 sur le travail, dont 3 le 15/12 | — | 182 024 cumulés | 5 130 | 108 407 | 2 250 | 0,011011 |
| T2 investigation | cgw_374e7cbf-1714-48c7-b035-ee6863f00112 | RESOURCE_CONTINUITY_DEFAULT | aucune | 13 | 0 pour les 13 | 892 661 | 15 630 | 796 926 | 6 643 | 0,025358 |
| T3 trajectoire, sans outil | cgw_9d3d3a80-da82-4100-9ad4-8faca3554349 | RESOURCE_CONTINUITY_DEFAULT | aucune | 1 | 0 | 30 957 | 4 137 | 16 830 | 1 420 | 0,003650 |

Les trois lignes sont des observations CONTRIBUTION. Aucune ligne ATTACHMENT_PROBE sur ces travaux. Modèle demandé : gpt-6-luna, effort medium. Modèle appliqué non attesté.

T1 le 15/12 seulement, trois contributions : entrée 21 787, 22 928 et 26 223 ; sortie 319, 344 et 2 197. Le reste du cumul T1 appartient au 14/12 et ne doit pas être attribué au tour du matin.

T2 réconcilie l'affichage : 892 661 + 15 630 = 908 291, 13 requêtes, un seul segment. Les horodatages du ledger sont groupés à 09:32:44 UTC, au moment de l'écriture. La durée conversationnelle affichée de 2 min 46 correspond à la fenêtre des consultations, pas à une somme de durées fournisseur : duration_ms n'est pas renseigné.

T3 n'a que les événements d'objectif et d'admission. Aucune consultation d'outil. La durée de 37 secondes indiquée par Morris n'est pas une durée de ledger.

## Allocation

Aucune des trois admissions ne contient de modèle proposé. L'état des travaux n'a pas de proposedCognitiveModel. Ce n'est pas un maintien explicitement qualifié.

- T1 : RESOURCE_CONTINUITY_HOLD. La ressource déjà admise est conservée, sans nouvelle proposition.
- T2 et T3 : RESOURCE_CONTINUITY_DEFAULT. Ressource initiale Luna medium. Absence de proposition.
- Aucune proposition refusée, aucune proposition admise puis utilisée, sur ces trois travaux.

La qualification de rattachement n'est pas en cause ici : ces travaux n'ont pas de sonde de rattachement comptée.

Continuité : une disposition CONTINUE sans changement de couple admis ne marque plus la production complète et n'ouvre pas de segment. Le travail reste ouvert par le statut terminal déjà en place. Un couple admis différent ouvre toujours le segment suivant. Le Runner conserve la boucle d'outils. Pas de segmentation systématique.

Les trois travaux observés sont COMPLETE avec suffisance SUFFICIENT et aucun travail restant. Le couplage n'a donc pas clos ces trois tours à tort. Le correctif empêche le cas CONTINUE avec la même ressource.

B2 reste OPEN. La pertinence d'une allocation adaptative n'est pas démontrée. N08 reste le cadre de la qualification plus complexe. Aucun appel de classification n'a été ajouté pour fabriquer une preuve.

## Efficience de T2

Treize requêtes, toutes Luna medium, toutes segment 0. Le cache de chaque requête reprend presque toute l'entrée de la requête précédente. La croissance non cachée est le delta d'outil, de l'ordre du millier de tokens, sauf la première requête qui porte le contexte initial. La dernière requête produit la synthèse : 7 823 tokens de sortie et 3 858 de raisonnement. Coût estimé total 0,025358 USD, parce que la lecture de cache est tarifée au prix cache du catalogue interne, pas au prix d'entrée plein.

| n | Entrée | Sortie | Cache | Raisonnement | USD estimé |
|---|---|---|---|---|---|
| 1 | 30 470 | 266 | 16 830 | 92 | 0,001665 |
| 2 | 31 720 | 185 | 30 467 | 22 | 0,000522 |
| 3 | 32 627 | 522 | 31 717 | 54 | 0,000669 |
| 4 | 40 343 | 493 | 32 624 | 24 | 0,001345 |
| 5 | 47 651 | 590 | 40 340 | 25 | 0,001430 |
| 6 | 56 587 | 589 | 47 648 | 31 | 0,001665 |
| 7 | 67 153 | 652 | 56 584 | 99 | 0,001949 |
| 8 | 80 629 | 565 | 67 150 | 63 | 0,002302 |
| 9 | 87 139 | 617 | 80 626 | 81 | 0,001766 |
| 10 | 92 856 | 1 622 | 87 136 | 1 090 | 0,002254 |
| 11 | 102 451 | 1 479 | 92 853 | 1 143 | 0,002628 |
| 12 | 110 506 | 227 | 102 448 | 61 | 0,001944 |
| 13 | 112 529 | 7 823 | 110 503 | 3 858 | 0,005219 |

La répétition de contexte est celle du protocole SDK, couverte par le cache observé. Ce n'est pas une duplication applicative. Une source de conception a été consultée en limité puis en complet. Ce n'est pas une raison de couper le nombre de sources ni les budgets. Aucune refonte du contexte n'est faite dans ce lot. Le volume ne démontre pas une inefficience.

## Activité — REC-01, REC-02, REC-03

REC-01. Le titre d'opération utilise la largeur restante et peut revenir à la ligne. Une source affiche son état sans compression, puis son titre sur le reste de la ligne.

REC-02. Chaque opération qui a un détail est un bouton replié. Le dépliage est indépendant. Afficher la suite reste disponible au-delà de huit sources. L'état de dépliage est conservé quand les événements LIVE se mettent à jour, tant que le composant n'est pas démonté. L'historique utilise la même chronologie. Le bandeau global n'est pas retiré.

REC-03. S'il n'y a aucune opération d'outil et qu'un objectif attesté existe, une seule ligne est affichée : l'objectif, et la mention qu'aucune consultation d'outil n'a eu lieu. Pas d'étapes inventées. Le fait d'allocation est distinct : ressource initiale sans proposition, maintien sans nouvelle proposition, ou proposition admise. Si les codes manquent et qu'aucune proposition n'est enregistrée, le libellé est « Aucune proposition de changement enregistrée ».

Vérification navigateur, session Pilote A DEV, données historiques du projet Adaptive S3. Le projet Notion appartient à la session GitHub et n'est pas ouvert par cette session de test : l'écran répond projet introuvable, sans mutation. Avant correction, la chronologie listait des centaines d'opérations déjà dépliées au titre. Après correction, les opérations à détail sont repliées, un clic réel en ouvre une seule, les autres restent fermées, et la ligne d'allocation est visible. À 390 px, la page et la chronologie ne débordent pas horizontalement (390/390 et 257/257). Aucun envoi, aucune dictée.

Le cas sans outil de T3 est prouvé par le test unitaire sur un objectif attesté. Il n'a pas été réouvert dans le navigateur de cette session.

## Tests

46 tests PASS : activity-labels, allocation Luna-first, statut terminal du conducteur. Le build Next de qualify:start réussit. Les avertissements eslint préexistants ne sont pas des erreurs. Les suites FinOps ne sont pas rejouées : ce lot ne modifie pas le ledger, le moteur de coût ni l'écran Consommation.

## Hors périmètre conservé

REC-04 à REC-07, chantier tarifaire, refonte du ledger, nouvelle campagne, nouveau moteur, changement de politique d'admission, N08. La doctrine n'est pas modifiée. La roadmap signalait encore l'ensemble 3 et Consommation et coûts comme non commencés : ces deux mentions sont obsolètes et sont notées comme telles.

## Diff complet

Intervalle `2eb6a818aaeca71e6e50e4b1af6743db71a03299..b299a9ca7c29a6aae37d453ef4e0dde263acc410`. 10 fichiers, +231 / −49. Les espaces en fin de ligne du patch ont été retirés pour la publication.

```
diff --git a/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md b/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
index 0ab750ddd..4699f024b 100644
--- a/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
+++ b/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
@@ -12,7 +12,7 @@ Réserves non levées : lectures complémentaires LIVE et profondeur réelle des

 [Arbitrage Morris §6](../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md#6-arbitrage-morris--réception-du-correctif-et-reprise-de-la-campagne). Aucun changement des clauses normatives d'admission, de sécurité, d'autorité ou de FinOps. Les suivis de versions ci-dessous sont historiques.

-> **Suivi as-built — 15/12/2026, allocation dans le tour.** Un travail nominal v0.2 démarre sur Luna medium. Si Nora continue et propose un autre couple admis, le segment suivant du même tour s'exécute sur ce couple avant le travail restant. Le modèle ne change pas au milieu d'une invocation fournisseur. Une réponse complète ne crée pas d'invocation supplémentaire. Une proposition d'effort seul est conservée. Un couple refusé sans maintien suspend le travail sans substitution. Ce comportement est prouvé par les tests du conducteur substitué. Il n'est pas prouvé en qualification naturelle. Le catalogue, le ledger et l'autorité sont inchangés. Candidat local non publié. Ce paragraphe ne modifie pas le contrat validé.
+> **Suivi as-built — 15/12/2026, allocation dans le tour.** Un travail nominal v0.2 démarre sur Luna medium. Si Nora continue et propose un autre couple admis, le segment suivant du même tour s'exécute sur ce couple avant le travail restant. Continuer avec le même couple laisse le travail ouvert et la production en cours, sans segment supplémentaire : le Runner a déjà tenu la boucle d'outils. Le modèle ne change pas au milieu d'une invocation fournisseur. Une réponse complète ne crée pas d'invocation supplémentaire. Une proposition d'effort seul est conservée. Un couple refusé sans maintien suspend le travail sans substitution. Les tests du conducteur substitué prouvent ce mécanisme. La recette naturelle du 15/12 montre trois travaux Luna medium sans proposition enregistrée : un maintien de ressource déjà admise, deux ressources initiales. Cela ne prouve pas une qualification adaptative. B2 reste OPEN. Le catalogue, le ledger et l'autorité sont inchangés. Ce paragraphe ne modifie pas le contrat validé.

 > **Suivi as-built — 04/12/2026, parcours intégré.** Une URL découverte ne déclenche plus de segment, même si la qualification dit CONTINUE. Le modèle du parent ne change pas dans le Runner en cours. Une proposition admise est demandée au fournisseur lorsque le même travail est poursuivi. Terra high n'est pas émis. La recherche scriptée et l'ouverture refusée se terminent sans seconde génération. CT-10/11 restent différés. Ce paragraphe ne modifie pas le contrat validé.

diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md
index 0ad4afa1c..b27416ec1 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md
@@ -14,6 +14,8 @@ Le présent état, consolidé le 15/12/2026 sur la branche candidate sous GO doc
 - Deux tours LIVE antérieurs sur Adaptive S3 : `tcmd_eb5245f6-e6d7-4913-80a8-98352349ff27` et `tcmd_3798f73f-54f7-4efd-910c-1f908d04eccb` (finalités réelles, refus Git local à l'opération, aucune mission exercée). Contributions rapportées 81 590 tokens d'entrée et 2 398 de sortie. Ne pas assimiler cette preuve ciblée à une couverture exhaustive du candidat final. [Handoff F1–F6](https://github.com/mcleland147/sfia-workspace/blob/3369d5b66617e915f42a9022b9c2b5dba8620081/sfia-review-handoff/latest-chatgpt-review.md), [consolidation UX](https://github.com/mcleland147/sfia-workspace/blob/1f42a8826d7d4ed1d623253749c7bff436f1d0f8/sfia-review-handoff/latest-chatgpt-review.md), [clôture finale](https://github.com/mcleland147/sfia-workspace/blob/95e9abc4f2ef0680298b814fdd7997baa8a1e153/sfia-review-handoff/latest-chatgpt-review.md) (40 tests ciblés rapportés PASS, navigateur 390 px et reduced motion, sas/visionneuse non réexercés, pas de nouveau LIVE dans ce dernier cycle).
 - Source de réception `10aba7bcc7dd1a26e491b15fb8e48003daacc3b6`, arbre web `691368e4728b14e5d319baf629447d33107bfd6b`, BUILD_ID `EVg2G8B15XPmywuvspghK`. La livraison dictée ultérieure conserve la capacité ; ne pas confondre ce build de réception et le build DEV courant.

+**Complément de restitution — 15/12/2026.** Chaque opération de la chronologie est repliée par défaut et se déplie seule. Un travail sans consultation d'outil affiche son objectif attesté. Le fait d'allocation distingue une ressource initiale sans proposition, un maintien sans nouvelle proposition, et une proposition admise. Ce complément ne rouvre pas la réception de l'ensemble 2 et ne change pas le contrat validé.
+
 **Réserves de réception :** cohérence des bornes temporelles API/historique, missions réelles, sas/visionneuse, résilience réseau et couverture LIVE-Q01–16 non exhaustive ; limite non streamée avant tout outil. Le défaut de restitution du brouillon V3 est distinct. Voir [registre et conditions de sortie](suivi-construction.md#registre-des-réserves-et-exits). Le contrat fonctionnel validé reste inchangé ; les sections §17–24 et les mentions NO BUILD GO ci-dessous sont historiques. Aucune nouvelle exigence normative, réouverture UX ou preuve ADOPTED.

 | Champ | Valeur |
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
index 5e6d1466c..edf082122 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
@@ -4,7 +4,21 @@

 Le présent état, consolidé le 15/12/2026 sur la branche candidate sous GO documentaire Morris, supersède le [checkpoint de reprise du 14/12](https://github.com/mcleland147/sfia-workspace/commit/e859104b8fa6ee6a375e6da4f677154b284841d8) et les anciens statuts de construction/réception ci-dessous. Le checkpoint séparé reste conservé ; pas de cherry-pick ni de merge de ses anciens états. Main reste `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d` ; base de cette consolidation `51c45be5afd4dfda502d8ca39c0b08968e6748e9`. Le changement est documentaire, sans nouveau mandat technique, modification de doctrine, PR, merge, promotion, émission fournisseur ou adoption.

-**TRA-01 IN PROGRESS — CANDIDATE ONLY / NOT MERGED / GLOBAL ACCEPTANCE NOT PRONOUNCED.** Ensemble 1 IMPLEMENTED WITH RESERVES ; ensemble 2 MORRIS FINAL ACCEPTANCE WITH RESERVES (DEV) ; dictée FUNCTIONALLY RESTORED ; ensemble 3 IMPLEMENTED locally, deterministic validation reported, LIVE not proven, source not published ; qualification intégrée NOT RUN. B1 OPEN ; B2 OPEN until natural qualification ; N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
+**TRA-01 IN PROGRESS — CANDIDATE ONLY / NOT MERGED / GLOBAL ACCEPTANCE NOT PRONOUNCED.** Ensemble 1 IMPLEMENTED WITH RESERVES ; ensemble 2 MORRIS FINAL ACCEPTANCE WITH RESERVES (DEV) ; dictée FUNCTIONALLY RESTORED ; ensemble 3 livré sur DEV puis corrigé pour la restitution ; recette naturelle Morris favorable sur trois réponses, allocation adaptative non démontrée. B1 OPEN ; B2 OPEN ; N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
+
+La roadmap du 15/12 indique encore « ensemble 3 NOT STARTED » et « Consommation et coûts NOT STARTED ». Ces deux statuts sont obsolètes : l'ensemble 3 est construit et une partie FinOps est livrée. Les corrections FinOps REC-04 à REC-07, le chantier tarifaire et la refonte du ledger restent hors de ce lot. N08 n'est pas commencé.
+
+### Recette naturelle — 15/12/2026, 09:25–09:40 UTC
+
+Projet de synchronisation Notion. Lecture seule, aucune émission. Morris juge les trois réponses cohérentes. Luna exclusif n'est pas un défaut.
+
+| Tour | Travail | Admission | Requêtes additives | Entrée | Sortie | Cache | Coût estimé USD |
+|---|---|---|---|---|---|---|---|
+| T1 reprise, dont historique du 14/12 | cgw_d609e263 | HOLD | 6 sur le travail, 3 le 15/12 | 182 024 cumulés | 5 130 | 108 407 | 0,011011 |
+| T2 investigation | cgw_374e7cbf | DEFAULT | 13, un seul segment | 892 661 | 15 630 | 796 926 | 0,025358 |
+| T3 trajectoire, sans outil | cgw_9d3d3a80 | DEFAULT | 1 | 30 957 | 4 137 | 16 830 | 0,003650 |
+
+Les chiffres affichés de T2 (908 291, 892 661, 15 630, 13 requêtes, 1 segment) concordent avec le ledger additif. Le cache suit le contexte précédent ; le coût reste faible. Une source a été lue en limité puis en complet. Pas de duplication applicative corrigée. Aucune proposition de modèle ou d'effort n'est persistée. L'activité distingue désormais ce fait, replie chaque opération, et montre l'objectif attesté d'un travail sans outil.

 | Lane | Source servie rapportée | BUILD_ID / accès | Schéma / dernier PID rapporté |
 |---|---|---|---|
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index d58f2e8fb..4f43d9b3e 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,13 @@
+## ÉTAT COURANT — 15/12/2026 — recette naturelle et activité
+
+Source servie `ce18319298f7d5921a57e88ec8fd2f26e235c14c`. Arbre web `5c55334e0408d9633c4988257a07debd5d543174`. BUILD_ID `3LxvyHa-4vNmgMOPMu-gV`. DEV `http://127.0.0.1:3100`, schéma 033. RECETTE non modifiée. Version `0.0.0-dev`. NO RELEASE.
+
+Trois travaux réels du projet de synchronisation Notion ont été lus sans nouvel appel fournisseur. La qualité des réponses est favorable selon Morris. L'usage exclusif de Luna medium n'est pas un défaut. Les trois admissions n'enregistrent aucune proposition : la première maintient la ressource déjà admise, les deux suivantes appliquent la ressource initiale. L'absence de proposition n'est pas une qualification explicite du maintien. B2 reste OPEN. N08 n'est pas lancé.
+
+Une continuation avec la même ressource laisse le travail ouvert et la production en cours, sans ouvrir un segment supplémentaire. Un changement admis ouvre toujours le segment suivant. L'investigation du dépôt tient dans un seul segment : treize requêtes fournisseur, cache croissant, coût estimé faible. Une relecture limitée puis complète d'un document n'est pas une duplication de contexte à corriger.
+
+L'activité replie le détail de chaque opération. Un travail sans outil affiche son objectif attesté et le fait qu'aucune consultation n'a eu lieu. Le fait d'allocation distingue ressource initiale, maintien et proposition admise.
+
 ## ÉTAT COURANT — 15/12/2026 — restitution séparée du rattachement

 La qualification de rattachement n'est plus la réponse au Pilote. Elle reste comptée. Le traitement métier suit, et un COMPLETE sans texte métier n'est plus déclaré réussi. Le détail FinOps reprend la période, le projet et le modèle de la synthèse. Les deux tours LIVE précédents étaient des rattachements à contenu vide, pas une preuve de réponse.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 1d079a002..91f012316 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -4,7 +4,9 @@

 Le présent état, consolidé le 15/12/2026 sur la branche candidate sous GO documentaire Morris, supersède le [checkpoint de reprise du 14/12](https://github.com/mcleland147/sfia-workspace/commit/e859104b8fa6ee6a375e6da4f677154b284841d8) et les anciens statuts de construction/réception ci-dessous. Le checkpoint séparé reste conservé ; pas de cherry-pick ni de merge de ses anciens états. Main reste `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d` ; base de cette consolidation `51c45be5afd4dfda502d8ca39c0b08968e6748e9`. Le changement est documentaire, sans nouveau mandat technique, modification de doctrine, PR, merge, promotion, émission fournisseur ou adoption.

-**TRA-01 IN PROGRESS — CANDIDATE ONLY / NOT MERGED / GLOBAL ACCEPTANCE NOT PRONOUNCED.** Ensemble 1 IMPLEMENTED WITH RESERVES ; ensemble 2 MORRIS FINAL ACCEPTANCE WITH RESERVES (DEV) ; dictée DEV et RECETTE rétablies fonctionnellement (retours Morris) ; ensemble 3 NOT STARTED ; qualification intégrée NOT RUN. B1/B2 OPEN ; N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
+**Note du 15/12/2026, après la recette naturelle.** Les mentions « ensemble 3 NOT STARTED » et « Consommation et coûts NOT STARTED » de ce checkpoint sont obsolètes. L'ensemble 3 est livré sur le candidat DEV. Une partie de Consommation et coûts est livrée ; REC-04 à REC-07, le tarif et le ledger restent pour un cycle FinOps dédié. B2 reste OPEN. N08 NOT RUN. Cette note ne modifie pas la doctrine ni les sections historiques.
+
+**TRA-01 IN PROGRESS — CANDIDATE ONLY / NOT MERGED / GLOBAL ACCEPTANCE NOT PRONOUNCED.** Ensemble 1 IMPLEMENTED WITH RESERVES ; ensemble 2 MORRIS FINAL ACCEPTANCE WITH RESERVES (DEV) ; dictée DEV et RECETTE rétablies fonctionnellement (retours Morris) ; ensemble 3 livré sur DEV, allocation adaptative non démontrée ; qualification intégrée NOT RUN. B1/B2 OPEN ; N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

 | Ordre | Capacité | État / prochaine preuve |
 |---|---|---|
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
index 1600fef84..6e46a52b4 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
@@ -69,6 +69,7 @@ export function ActivityChronology(props: {
   live?: boolean;
 }) {
   const [shown, setShown] = useState<Record<string, number>>({});
+  const [openSteps, setOpenSteps] = useState<Record<string, boolean>>({});
   const view = projectActivityPresentation({
     active: Boolean(props.live),
     startedAt: props.startedAt,
@@ -79,50 +80,72 @@ export function ActivityChronology(props: {
     <div className="fig-nora-activity-chronology" data-testid="nora-activity-chronology">
       {view.steps.length > 0 ? (
         <ol className="fig-nora-activity-steps">
-          {view.steps.map((step) => (
-            <li key={step.key} data-state={step.state}>
-              <span className="fig-nora-activity-step-time">
-                {step.offsetMs != null ? formatElapsed(step.offsetMs) : ""}
-              </span>
-              <span className="fig-nora-activity-step-mark">{stepMark(step, Boolean(props.live))}</span>
-              <span className="fig-nora-activity-step-copy">
-                <span className="fig-nora-activity-step-title">{step.title}</span>
-                {step.description ? (
-                  <span className="fig-nora-activity-step-detail">{step.description}</span>
-                ) : null}
-                {step.details.length > 0 ? (
-                  <ul className="fig-nora-activity-step-sources">
-                    {step.details.slice(0, shown[step.key] ?? 8).map((detail) => (
-                      <li key={detail.key}>
-                        <span className="fig-nora-activity-coverage">{coverageLabel(detail.coverage)}</span>
-                        {detail.title}
-                      </li>
-                    ))}
-                    {step.details.length > (shown[step.key] ?? 8) ? (
-                      <li>
-                        <button
-                          type="button"
-                          className="fig-nora-live-activity-more"
-                          onClick={() =>
-                            setShown((current) => ({
-                              ...current,
-                              [step.key]: (current[step.key] ?? 8) + 8,
-                            }))
-                          }
-                        >
-                          Afficher la suite ({step.details.length - (shown[step.key] ?? 8)})
-                        </button>
-                      </li>
-                    ) : null}
-                  </ul>
-                ) : null}
-              </span>
-            </li>
-          ))}
+          {view.steps.map((step) => {
+            const expandable = Boolean(step.description) || step.details.length > 0;
+            const open = openSteps[step.key] === true;
+            return (
+              <li key={step.key} data-state={step.state} data-open={open ? "1" : "0"}>
+                <span className="fig-nora-activity-step-time">
+                  {step.offsetMs != null ? formatElapsed(step.offsetMs) : ""}
+                </span>
+                <span className="fig-nora-activity-step-mark">{stepMark(step, Boolean(props.live))}</span>
+                <span className="fig-nora-activity-step-copy">
+                  {expandable ? (
+                    <button
+                      type="button"
+                      className="fig-nora-activity-step-toggle"
+                      aria-expanded={open}
+                      data-testid={`nora-activity-step-${step.key}`}
+                      onClick={() =>
+                        setOpenSteps((current) => ({ ...current, [step.key]: !current[step.key] }))
+                      }
+                    >
+                      <span className="fig-nora-activity-step-title">{step.title}</span>
+                      <span aria-hidden>{open ? "▴" : "▾"}</span>
+                    </button>
+                  ) : (
+                    <span className="fig-nora-activity-step-title">{step.title}</span>
+                  )}
+                  {open && step.description ? (
+                    <span className="fig-nora-activity-step-detail">{step.description}</span>
+                  ) : null}
+                  {open && step.details.length > 0 ? (
+                    <ul className="fig-nora-activity-step-sources">
+                      {step.details.slice(0, shown[step.key] ?? 8).map((detail) => (
+                        <li key={detail.key}>
+                          <span className="fig-nora-activity-coverage">{coverageLabel(detail.coverage)}</span>
+                          <span className="fig-nora-activity-source-title">{detail.title}</span>
+                        </li>
+                      ))}
+                      {step.details.length > (shown[step.key] ?? 8) ? (
+                        <li>
+                          <button
+                            type="button"
+                            className="fig-nora-live-activity-more"
+                            onClick={() =>
+                              setShown((current) => ({
+                                ...current,
+                                [step.key]: (current[step.key] ?? 8) + 8,
+                              }))
+                            }
+                          >
+                            Afficher la suite ({step.details.length - (shown[step.key] ?? 8)})
+                          </button>
+                        </li>
+                      ) : null}
+                    </ul>
+                  ) : null}
+                </span>
+              </li>
+            );
+          })}
         </ol>
       ) : null}
       {view.resources ? (
         <div className="fig-nora-activity-resources" data-testid="nora-activity-resources">
+          {view.resources.allocationFact ? (
+            <p><span>Allocation</span><span>{view.resources.allocationFact}</span></p>
+          ) : null}
           {view.resources.proposedModel ? (
             <p><span>Ressource proposée</span><span>{view.resources.proposedModel}</span></p>
           ) : null}
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index a19829f90..171322150 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -1000,8 +1000,8 @@

 .fig-nora-activity-steps li {
   display: grid;
-  grid-template-columns: 3.2em 16px minmax(0, 1fr);
-  gap: 8px;
+  grid-template-columns: 3.4em 16px minmax(0, 1fr);
+  gap: 10px;
   align-items: start;
 }

@@ -1021,6 +1021,22 @@
 .fig-nora-activity-step-title {
   font-size: 13px;
   font-weight: 600;
+  min-width: 0;
+  overflow-wrap: anywhere;
+}
+
+.fig-nora-activity-step-toggle {
+  display: flex;
+  align-items: flex-start;
+  justify-content: space-between;
+  gap: 12px;
+  width: 100%;
+  padding: 0;
+  border: 0;
+  background: transparent;
+  color: inherit;
+  text-align: left;
+  cursor: pointer;
 }

 .fig-nora-activity-step-detail,
@@ -1033,6 +1049,27 @@
   list-style: none;
   margin: 4px 0 0;
   padding: 0;
+  display: flex;
+  flex-direction: column;
+  gap: 6px;
+}
+
+.fig-nora-activity-step-sources li {
+  display: flex;
+  align-items: flex-start;
+  gap: 8px;
+  min-width: 0;
+}
+
+.fig-nora-activity-coverage {
+  flex: 0 0 auto;
+  white-space: nowrap;
+}
+
+.fig-nora-activity-source-title {
+  flex: 1 1 auto;
+  min-width: 0;
+  overflow-wrap: anywhere;
 }

 .fig-nora-activity-resources {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
index 7a9901de4..d25db3bd3 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
@@ -928,9 +928,29 @@ export type ActivityPresentation = {
     requestedModel: string | null;
     appliedModel: string | null;
     effortLabel: string | null;
+    /** Fact about the proposal, not a claim that Nora judged the couple. */
+    allocationFact: string | null;
   } | null;
 };

+function allocationFactFromAdmission(
+  detail: Record<string, unknown> | null | undefined,
+): string | null {
+  const codes = Array.isArray(detail?.reasonCodes)
+    ? detail.reasonCodes.filter((code): code is string => typeof code === "string")
+    : [];
+  if (codes.includes("RESOURCE_CONTINUITY_ADMITTED")) return "Proposition admise";
+  if (codes.includes("RESOURCE_CONTINUITY_HOLD")) {
+    return "Maintien de la ressource déjà admise, sans nouvelle proposition";
+  }
+  if (codes.includes("RESOURCE_CONTINUITY_DEFAULT")) {
+    return "Ressource initiale, aucune proposition de changement";
+  }
+  const proposed = detailString(detail, "proposedModel");
+  if (!proposed) return "Aucune proposition de changement enregistrée";
+  return null;
+}
+
 function stepState(status: string | null | undefined): ActivityPresentationStep["state"] {
   const value = (status || "").toUpperCase();
   if (value === "FAILED" || value === "DENIED") return "failed";
@@ -1059,6 +1079,19 @@ export function projectActivityPresentation(input: {
     description = currentPurpose && currentPurpose !== orientation ? currentPurpose : null;
   }

+  if (steps.length === 0 && orientation) {
+    steps.push({
+      key: "cognitive-without-tools",
+      offsetMs: null,
+      state: input.active ? "current" : "done",
+      title: orientation.slice(0, 160),
+      description: "Travail cognitif sans consultation d'outil",
+      cognitiveTitle: null,
+      cognitivePurpose: orientation,
+      details: [],
+    });
+  }
+
   if (!input.active) {
     for (const step of steps) {
       if (step.state !== "current") continue;
@@ -1101,6 +1134,7 @@ export function projectActivityPresentation(input: {
         requestedModel: detailString(admission.detail, "modelRequested"),
         appliedModel: detailString(admission.detail, "modelApplied"),
         effortLabel: EFFORT_LABEL[(detailString(admission.detail, "admittedEffort") || "").toLowerCase()] || null,
+        allocationFact: allocationFactFromAdmission(admission.detail),
       }
     : null;

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
index 6ea986e11..3249c5593 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
@@ -2232,11 +2232,13 @@ export async function runNoraCognitiveTurn(
         ) &&
         (nextCouple.modelRequested !== policy.modelRequested ||
           nextCouple.effortRequested !== policy.effortRequested);
-      const continueWork =
+      // CONTINUE keeps the work open. Only an admitted resource change opens
+      // another segment. The Runner already held the tool loop.
+      const workContinues =
         !technicalFailure &&
         !technicalBoundary &&
-        reply.qualification?.workDisposition === "CONTINUE" &&
-        admittedChange;
+        reply.qualification?.workDisposition === "CONTINUE";
+      const continueWork = workContinues && admittedChange;
       const usage = usageFromReply(reply);
       const remainder = segmentTokenRemainder({
         replyUsesDurableIncorporation,
@@ -2249,7 +2251,7 @@ export async function runNoraCognitiveTurn(
         work,
         reply,
         segmentIndex,
-        continueWork,
+        workContinues,
       );
       return {
         replyText: reply.content,
diff --git a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
index e3496efb7..33324167a 100644
--- a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
@@ -671,3 +671,61 @@ describe("projectNoraActivityBadge", () => {
     ).toBe("Terminé");
   });
 });
+
+describe("cognitive allocation facts and tool-less work", () => {
+  it("states that a default admission is not a qualified hold", () => {
+    const view = projectActivityPresentation({
+      active: false,
+      events: [
+        {
+          sequence: 1,
+          phase: "allocation.admission",
+          nature: "OBSERVED",
+          status: "COMPLETED",
+          detail: {
+            admittedModel: "gpt-6-luna",
+            admittedEffort: "medium",
+            reasonCodes: ["RESOURCE_CONTINUITY_DEFAULT"],
+          },
+        },
+      ],
+    });
+    expect(view.resources?.allocationFact).toBe(
+      "Ressource initiale, aucune proposition de changement",
+    );
+  });
+
+  it("states a hold of the already admitted resource", () => {
+    const view = projectActivityPresentation({
+      active: false,
+      events: [
+        {
+          sequence: 1,
+          phase: "allocation.admission",
+          nature: "OBSERVED",
+          status: "COMPLETED",
+          detail: { admittedModel: "gpt-6-luna", reasonCodes: ["RESOURCE_CONTINUITY_HOLD"] },
+        },
+      ],
+    });
+    expect(view.resources?.allocationFact).toMatch(/sans nouvelle proposition/);
+  });
+
+  it("shows one attested cognitive step when no tool was consulted", () => {
+    const view = projectActivityPresentation({
+      active: false,
+      events: [
+        {
+          sequence: 1,
+          phase: "nora.objective",
+          nature: "OBSERVED",
+          status: "COMPLETED",
+          detail: { objective: "Challenger l'architecture de synchronisation" },
+        },
+      ],
+    });
+    expect(view.steps).toHaveLength(1);
+    expect(view.steps[0]?.description).toBe("Travail cognitif sans consultation d'outil");
+    expect(view.steps[0]?.title).toMatch(/architecture/);
+  });
+});
```
