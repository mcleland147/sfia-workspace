# Review Pack FULL — N05–N06 continuité Nora et restitutions

Date et heure : 2026-12-12 22:54 CET
Cycle : 8 — Delivery / implémentation
Profil : Standard
Typologie : EVOL — correctif de finalisation
Méthode : SFIA v2.6
CKC : cycle 8, guidance cognitive uniquement. Fallback : baseline SFIA v2.6.

## Git Truth

Dépôt : mcleland147/sfia-workspace
Workspace : /Users/morris/Projects/sfia-wt-next-governed-realization
Branche : fix/next-governed-realization
HEAD local : fe90fc85f78f63b28f8304b36d36c40509042930
HEAD distant : fe90fc85f78f63b28f8304b36d36c40509042930
Push : fast-forward 33c4cb39..fe90fc85
Base du lot : 33c4cb396523defa52de4ac1e1b2e4cd33638304
Main et merge-base : c2fd6f0551ae396d07a6e1d108a7b906b1702a43
Arbre web : 9b2f0d15e62d9e87ea42922db40fa0ca04d7cafb
Commit : fix(next): let Nora read the recorded contract and known restitutions
Index : 24 fichiers, +440 / -18. Le diff intégral est en fin de pack.
Non suivi exclu : .tmp-sfia-review/

## Sources lues pour ce correctif

Chemin réellement exécuté : mission-continuity.ts cognitiveContinueFromFacts, service.ts continuation post-persistance, nora-adapter.ts assemblage des outils, cognitive-policy.ts allowlist, contract-read-tools.ts, cursor-contract-production-tool.ts, cursor-attempt-service.ts listCursorAttempts et presentLiveForConsultation, d8-evidence-read.ts lecteurs SDK, handoff et production, types CursorExecutionPlan et TripleRestitution.

Présentation : RealizationFollowup.tsx, realization-presentation.ts, ContractViewer.tsx, RealizationContextPanel.tsx.

Documents mis à jour après lecture de leur état courant : architecture §19, suivi §§37–38, registre §§9–10, delivery-history, roadmap, couverture, qualification intégrée, conducteur Nora, contrat de production native, contrat Travail avec Nora, spécifications réalisation et résultats.

Publisher : scripts/sfia/publish-review-handoff.sh.

## Cause établie de 24-R3

Au SHA 33c4cb39, cognitiveContinueFromFacts appelait generateNoraReply sans toolScope. Les faits transmettaient l'enregistrement, l'identifiant, la version, le statut et l'empreinte. list_project_contracts et read_project_contract ne s'attachent que si toolScope.projectId est présent et que la politique les autorise. La continuation connaissait donc la version et ne pouvait pas ouvrir son texte. Ce n'était pas une absence du lecteur : le lecteur existait et n'était pas fourni à cet appel.

## Chemin de lecture avant / après

Avant : faits applicatifs, puis generateNoraReply sans outils. Nora pouvait demander le texte au Pilote.

Après : le service passe l'identité serveur du Pilote, du projet, de la préparation et du tour. cognitiveContinueFromFacts pose continuationReadOnly et ce toolScope. L'adaptateur attache seulement list_project_contracts et read_project_contract. Il n'attache pas submit_cursor_contract_production, ni les outils D4, Git, web, historique, spécialiste ou découverte. Le plafond reste 64 000 caractères et le budget partagé. Aucune lecture n'est forcée si le texte est déjà connu. Aucune nouvelle version n'est enregistrée par cet appel.

## Corrections

A. Continuité contractuelle. continuation-access.ts qualifie lecture oui, enregistrement non, pour toute continuation. Le câblage est dans mission-continuity.ts, service.ts et nora-adapter.ts.

B. Connaissance des restitutions. La description de submit_cursor_contract_production et la consigne de préparation disent que Studio ajoute le rapport SDK et le Review Handoff, sans recopier leur texte et sans les interdire. projectDeliverables distingue le livrable projet. Une demande de ne pas modifier le code métier n'exclut pas le handoff. Le collecteur n'est pas modifié. read/mutate/none ne redeviennent pas des catégories de décision.

C. Continuité factuelle. Une conversation ordinaire, qui n'est pas la continuation post-persistance, reçoit list_project_realizations et read_recorded_realization. La liste donne l'identité, le statut, le contrat et la disponibilité, sans le texte. La lecture d'une tentative nommée passe par les lecteurs D8 existants, après vérification que la tentative appartient au projet. Plusieurs tentatives ne sont pas départagées. Disponible n'est pas conforme, et conforme n'est pas accepté. N07 n'est pas implémenté.

D. Présentation. L'absence de manifeste n'affiche plus « Manifeste non distingué ». Un manifeste historique enregistré reste visible. Le libellé de format ne présente plus le manifeste comme le format nominal. Les trois rubriques restent. Le compositeur n'est pas modifié.

## Preuves

Tests ciblés, base PostgreSQL de test isolée, adaptateurs scriptés : 13 fichiers, 130 tests PASS.

Fichiers : nora-continuity-finalization, contract-read-tools, ml5-nora-contract-bridge, governed-realization-remediation, ml5-integral-transmission, ml5-restitution-obligations, ml5-c12-d8-evidence-read, mission-continuity, nora-restitution-resource-continuity, contract-continuity-simplification, ml5-c4-triple-restitution, ml5-cursor-dispatch, ml5-c13-d8-evidence-confine.

La preuve d'accès n'est pas une réponse préécrite. continuationConsultationAccess refuse l'enregistrement quand la continuation est en lecture. realizationDiscoveryItem expose la disponibilité sans le texte du rapport, sans le handoff et sans le manifeste. Le lecteur read_project_contract reste celui déjà éprouvé par contract-read-tools.

next build : PASS. Typecheck du build : PASS. BUILD_ID local Zp-mcuqXtC9nv_8YGNAB1, non servi. Le processus DEV n'a pas été redémarré.

tsc --noEmit du dépôt entier signale des erreurs préexistantes dans des tests hors de ce lot. Aucune erreur dans src/ ni dans le test ajouté. Le build Next, qui typechecke le produit, passe.

## Documents as-built

delivery-history, roadmap, architecture §20, suivi §39, registre §11, couverture, qualification intégrée, conducteur, contrat de production native, contrat Travail avec Nora, spécifications réalisation et résultats. Réception N05–N06 non prononcée.

## Arbitrages S6 et S7

S0 PASS. S1 PASS avec anomalie de préparation des restitutions. S2 PASS avec anomalie de continuité post-persistance. S3 PASS fonctionnel, Morris. S4 LIVE EXECUTION AND RESTITUTION BEHAVIOR PROVEN sur 33c4cb39 : efx_94f3c0da-f756-4294-8644-5151f4f6a06e, tctr_9f996409-6b63-45a4-8583-a6730ab7a5bc version 2, handoff af5c4879e98fe4cc10f6536c56a1da9e3e6094e9. S5 GIT PRODUCTION AND TRIPLE RESTITUTION BEHAVIOR PROVEN sur 33c4cb39 : efx_f0794e2e-6c6b-45eb-b894-858eef5239da, tctr_1ae64eff-1826-4447-af1d-fb5d677b4afb version 2, commit 900750a8175a703578b1013754236b80039f26ac. Ces preuves sont des preuves d'entrée. Elles ne sont pas des exécutions de fe90fc85. Elles n'ont pas été relancées.

S6 DEFERRED BY MORRIS. CA07 LIVE NOT RUN. STOP n'est pas modifié. Ce n'est pas une capacité LIVE prouvée et ce n'est pas une condition de réception immédiate.

S7 PASS — validation utilisateur Morris : fermeture, réouverture, actualisation et rafraîchissement. Conservation rapportée par l'utilisateur. Aucune vérification DB indépendante.

## Identité source, build, runtime

Source DEV publiée : fe90fc85f78f63b28f8304b36d36c40509042930
Arbre web : 9b2f0d15e62d9e87ea42922db40fa0ca04d7cafb
Build local non servi : Zp-mcuqXtC9nv_8YGNAB1
DEV : 127.0.0.1:3100, PID 64071, next dev, non redémarré
RECETTE inchangée : 127.0.0.1:3200, PID 99001, next start, SHA 33c4cb396523defa52de4ac1e1b2e4cd33638304, BUILD_ID kaMb7HMwVkTSmHPAwUC6M
Version : 0.0.0-dev. Classe NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Fake / Real Qualification

Preuves déterministes sur les chemins corrigés, avec les adaptateurs scriptés et une base de test isolée. Frontières OpenAI/Nora, Cursor SDK et GitHub : aucun nouvel appel métier. PostgreSQL de test seulement. Nora LIVE sur ce candidat : NOT RUN, retest utilisateur après une promotion RECETTE distincte. Cursor LIVE : aucun nouveau dispatch.

## Réserves

S4-OBS-02, fraîcheur fournisseur, non rouverte. Compositeur authentifié non rejoué ; le CSS du compositeur n'est pas modifié. La qualification de conformité, l'arbitrage des écarts et le workflow de réception restent N07. S7 n'a pas de vérification DB indépendante. CA07 LIVE NOT RUN.

## Décisions Morris requises

Revue de ce candidat. Réception DEV. GO de promotion RECETTE, distinct. Retests Nora ciblés après promotion. Pas de réception N05–N06 dans ce lot. Pas de PR, merge, release ou adoption.

## Verdict

N05–N06 FINAL CORRECTIONS IMPLEMENTED — NORA CONTRACT CONTINUITY ALIGNED — DEV SOURCE PUBLISHED — READY FOR CHATGPT REVIEW

Statut : READY WITH RESERVES

Review pack content coverage :
- Created files full content : yes
- Modified sections complete : yes
- Useful diff included : yes
- Synthesis only : no
- Review pack verdict : complete

Les trois fichiers créés et toutes les modifications sont dans le diff intégral ci-dessous. Un fichier nouveau y figure en contenu complet.

## Diff intégral 33c4cb39..fe90fc85

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index 442b2ead..a11a38be 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -1,3 +1,7 @@
+# Note factuelle — 12/12/2026 — lecture après enregistrement
+
+La continuation qui suit un enregistrement reçoit les lecteurs de contrat du projet. Elle ne reçoit pas l'outil qui enregistre une autre version. La préparation sait que Studio ajoute le rapport SDK et le Review Handoff : elle ne recopie pas leur texte et ne les interdit pas. Une conversation ordinaire peut lister les réalisations du projet et lire un résultat déjà disponible. Cette disponibilité n'est pas une conformité.
+
 # Note factuelle — 12/12/2026 — dossier sans verdict préalable

 Nora peut recevoir le rapport d'une réalisation qui n'a pas encore d'avis métier. Une révocation Git ne retire pas ce rapport. Elle retire les pièces Git et l'analyse qui peut les citer. Voir le suivi §33.
diff --git a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md
index b84593f7..4e806cc7 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Contrat technique de production contractuelle native Nora / Studio

+## Lecture après enregistrement — 12/12/2026
+
+La continuation qui suit la persistance utilise `list_project_contracts` et `read_project_contract` sur le projet du tour. Elle ne reçoit pas `submit_cursor_contract_production`. Le plafond de lecture reste 64 000 caractères. La préparation sait que le rapport SDK et le Review Handoff sont ajoutés par Studio.
+
 ## ÉTAT COURANT — 06/12/2026 — N05 reçu avec réserves, remédiation avant N06

 **État de réalisation — 06/12/2026.** D7 natif : Nora choisit et produit le contenu via l'opération typée `submit_cursor_contract_production`, sans seconde intention globale ni investigation obligatoire. Studio admet durablement l'opération avant écriture, vérifie la propriété du tour et le fencing transactionnel, matérialise et versionne. V1 et V2 EquipLoans observées en DEV. READY et reprise d'attente sortent du parcours nominal ; Exécuter ouvre une confirmation Oui/Non. C5 et l'armement SDK de campagne retirés du chemin nominal ; préflight MCP bloquant retiré. Autorité du Pilote sur la version exacte, mandat, droits, restrictions opposables, STOP, idempotence et restitution restent. Aucun retour à une qualification cognitive obligatoire. Procura V1 : ouverture de la confirmation, refus tracé et nouvelle proposition après refus observés en RECETTE. Aucun dispatch réel prouvé ou demandé. Les états historiques READY/C5 et les rapports restent lisibles à leur SHA ; ne pas en faire des règles actuelles.
diff --git a/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md b/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md
index 2098a150..02f4d4d9 100644
--- a/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Contrat technique intégré de réalisation : Travail avec Nora

+> As-built DEV 12/12/2026 : la continuation après enregistrement relit le contrat par les lecteurs existants et n'en enregistre pas un autre. Une conversation ordinaire découvre les tentatives du projet avant de lire un résultat. Le manifeste absent n'est plus affiché comme une exigence. Voir le suivi §39. Réception non prononcée.
+>
 > **Cible validée par Morris — 12/12/2026 (non implémentée).** Le [contrat d'architecture V0.2](../../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md) fixe la simplification de D7 : Travail avec Nora et Exécution conservent leurs parcours actuels et convergent sur une confirmation unique de la version exacte, suivie de l'engagement par l'API existante. Ne pas supprimer la référence inspectée encore obligatoire dans prepare/authorize, la libération de consultation, les contrôles d'autorité au point d'effet ou la reprise sans redispatch. Le texte intégral et l'empreinte historiques restent conservés ; la projection de lancement rend le Oui applicable explicite, sans élargir le mandat. Le rapport original, les productions accessibles et le dossier de résultats restent consultables indépendamment d'un verdict métier, avec continuité Nora et historique. Cette cible précise le contrat existant sans prétendre modifier son as-built ni ouvrir un nouveau chantier UX.

 As-built 12/12/2026. La transmission indique, après vérification de la décision, que le Oui couvre les opérations prévues par cette version. Le dossier factuel se sélectionne sans qualification préalable. Un rapport Markdown corrélé reste lisible si le parseur v1 est incomplet. Un contrat sans obligations communes de restitution peut être proposé à l'exécution. La confirmation humaine reste obligatoire. Le rapport original reste lisible sans production Git. Les trois rubriques restent visibles. Une pièce non prévue porte le libellé « Non prévu ». Un second contrat de la même intervention ne peut pas prendre un titre déjà porté. Les exclusions Git persistées sont affichées.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/realisation-operationnelle-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/realisation-operationnelle-gouvernee.md
index 712c1696..bc7b50a6 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/realisation-operationnelle-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/realisation-operationnelle-gouvernee.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Spécification fonctionnelle R2

+> As-built DEV 12/12/2026 : après enregistrement, Nora peut relire la version exacte. Elle connaît le rapport SDK et le Review Handoff comme restitutions habituelles, sans les interdire et sans en faire un livrable projet. Le manifeste n'est pas une exigence d'affichage lorsqu'il est absent. Voir le suivi §39. Réception non prononcée.
+>
 > As-built DEV 12/12/2026 : la transmission porte la portée du Oui après vérification. Le dossier de réception est disponible sans verdict métier. Voir le suivi §33. Le LIVE n'est pas qualifié.
 >
 > **Précision de portée validée par Morris le 12/12/2026 — cible du candidat.** [Contrat d'architecture V0.2](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md), §§11–15. RG-REAL-013/014 : le Pilote confirme la version exacte une seule fois ; Studio conserve la décision, les contrôles applicatifs d'engagement, l'idempotence, STOP et les droits réels. La transmission communique fidèlement le contrat et le contexte d'autorisation applicable ; une exigence de confirmation préalable déjà satisfaite ne doit pas bloquer à nouveau les opérations couvertes. Les préconditions d'exécution sont vérifiées par leur propriétaire ; Cursor constate les capacités de son environnement et remonte les écarts. Les restrictions, changements matériels, isolation et absence d'élargissement de mandat restent opposables (RG-REAL-016/018). Réception proportionnée : original SDK accessible indépendamment de Git, références minimales vérifiables des livrables, handoff/manifeste seulement selon le besoin ou l'observation, historique et reprise conservés. Disponibilité ≠ conformité. Ne pas confondre cible et as-built.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md b/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
index 474aee1e..d8e398cf 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Spécification fonctionnelle R2

+> As-built DEV 12/12/2026 : une conversation ordinaire peut identifier les réalisations du projet et consulter un rapport, un Review Handoff ou une production déjà disponibles. Plusieurs tentatives ne sont pas départagées. Disponible n'est pas conforme, et conforme n'est pas accepté. La qualification de conformité reste N07. Voir le suivi §39.
+>
 > As-built DEV 12/12/2026 : le rapport original reste consultable sans JSON v1 et sans droit Git. Un fichier identifié mais non consultable ne complète pas le dossier. Le verdict historique n'est pas exposé sans le droit de ses sources. Voir le suivi §35. Le LIVE n'est pas qualifié.
 >
 > **Précision de portée validée par Morris le 12/12/2026 — cible du candidat.** [Contrat d'architecture V0.2](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md), §§11–15. RG-PRV-005/009 : D8 conserve le dossier factuel, l'origine des observations, les références vérifiées, les droits, les contradictions, les limites, la version et l'historique. Studio reçoit, protège, rend accessible et effectue les contrôles objectifs ; le dossier est consultable même sans avis de conformité. Nora conduit la confrontation argumentée aux attentes contractuelles et propose la suite ; le Pilote décide de l'acceptation. Pas de qualification métier automatique concurrente pour les nouvelles réalisations, ni de suppression du pipeline technique indispensable à la collecte, à la concurrence, à la reprise et à la continuité N07. Les avis historiques restent lisibles et ne sont pas requalifiés rétroactivement. Les règles d'origine, de sécurité, de divergence et d'acceptation humaine restent opposables.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md
index b0b8a314..fb992631 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md
@@ -326,3 +326,17 @@ Base technique ea1e7eb96202a1ef7c7b80a20d58d11f7a481a3e ; revue ChatGPT statique
 - 24-R3 : le fait applicatif ajouté au message peut être remplacé par la continuation Nora. Vérifier l'accès réel aux faits et à la version enregistrée dans la continuation existante, corriger la cause et tester ; ne pas simuler un discours Nora via une note fixe. UX-01/02 et S4 déjà traités en code restent à vérifier selon les preuves disponibles ; pas de refonte.

 Preuves ciblées : nouveau contrat d'analyse avec handoff publiable et aucune production métier ; mission avec livrables ; contrat sans Git métier mais restitution attendue ; refus et restrictions explicites ; handoff Markdown référencé, collecté et distinct ; handoff absent ; rapport indépendant ; historique inchangé ; pagination des lecteurs réels avec budget résiduel, version divergente et suite ; restitution post-persistance. Tests existants à ajuster aux arbitrages, sans supprimer les oracles utiles. Pas de test LIVE métier imposé dans le mandat engineering ; NOT RUN explicite et retest RECETTE après GO. Code, tests, docs as-built et Review Pack FULL complets publiés, deux branches distinctes (engineering/projet, non deux mandats produit). Aucun merge, promotion, release, adoption ni N07.
+
+## 20. Continuité de Nora et connaissance des restitutions (12/12/2026)
+
+**Disposition courante de ce lot, non reçue.** La cause de 24-R3 est établie sur le chemin exécuté au SHA `33c4cb39` : `cognitiveContinueFromFacts` appelait `generateNoraReply` sans `toolScope`. Les faits de version étaient transmis. `list_project_contracts` et `read_project_contract` ne s'attachent que lorsqu'un projet est dans la portée. La continuation connaissait donc l'enregistrement et ne pouvait pas ouvrir le texte.
+
+As-built : la continuation reçoit l'identité serveur du Pilote, du projet et de la préparation. Elle peut lire la version enregistrée par ces lecteurs, dans le plafond de 64 000 caractères et le budget partagé. Elle ne reçoit pas l'outil qui enregistre une version. Aucune lecture n'est imposée lorsque le texte est déjà connu. Aucun contrat n'est recopié d'office dans le contexte.
+
+La préparation connaît le fonctionnement nominal : Studio ajoute le rapport SDK et le Review Handoff publié sur Git. Nora ne recopie pas leur texte et ne les interdit pas. Une demande de ne pas modifier le code métier n'exclut pas le handoff. Un seul livrable projet n'exclut pas les restitutions habituelles. `projectDeliverables` distingue ce livrable. Une restriction explicitement exprimée par le Pilote reste opposable. Aucune exclusion n'est inventée à partir du type de travail. Le collecteur n'est pas modifié.
+
+Une conversation ordinaire peut lister les réalisations du projet, puis lire le rapport SDK, le Review Handoff ou une production d'une tentative nommée, par les lecteurs D8 existants. Plusieurs tentatives ne sont pas départagées. Un contrat préparé, une tentative terminée, un rapport disponible, une production accessible, la conformité et l'acceptation humaine restent distincts. La qualification de conformité, l'arbitrage des écarts et le workflow de réception restent N07 et ne sont pas construits.
+
+Le manifeste n'est plus présenté comme une exigence lorsqu'aucun manifeste n'est enregistré. Un manifeste historique reste visible. Les trois rubriques restent : rapport Cursor, Review Handoff, productions Git.
+
+S0 à S5 et S7 sont des preuves d'entrée sur `33c4cb39`, pas des exécutions de ce candidat. S6 et CA07 LIVE sont différés par Morris et ne sont pas une condition de ce lot. STOP n'est pas modifié. RECETTE `33c4cb39` n'est pas modifiée. Réception N05–N06 non prononcée.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
index c075b3a8..673c4882 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
@@ -156,3 +156,16 @@ Références : décision du 12/12 §5, contrat d'architecture §19, handoff 067c
 | UX-01/02, S1/S4 | Corrections en code à confirmer sur parcours ; fraîcheur fournisseur non démontrée. Retests ciblés, pas de nouveau superviseur. |

 LECT-01/02 : plafond 64k et pagination implémentés statiquement, réserves ci-dessus. Review Pack précédent incomplet malgré publication distante conforme ; prochain pack FULL doit couvrir toutes créations et modifications, y compris tests et docs. Aucun statut de clôture anticipé.
+
+## 11. Continuité post-persistance et restitutions connues — 12/12/2026
+
+Preuves d'entrée sur `33c4cb39` : S0 PASS ; S1 PASS avec préparation des restitutions discordante ; S2 PASS avec 24-R3 ; S3 PASS Morris ; S4 et S5 comportements LIVE prouvés sur les tentatives citées au suivi §39 ; S7 PASS utilisateur, sans vérification DB indépendante. S6 / CA07 LIVE DEFERRED BY MORRIS, NOT RUN. STOP inchangé.
+
+| Entrée | Cause et correction de ce lot |
+|---|---|
+| 24-R3 | La continuation transmettait la version et n'attachait pas `read_project_contract`, parce que `generateNoraReply` n'avait pas de `toolScope`. La continuation reçoit maintenant l'identité du projet et les lecteurs existants. L'outil d'enregistrement n'est pas attaché. Le plafond reste 64 000 caractères. |
+| Préparation | La consigne disait de ne pas ajouter les obligations de restitution. Nora inventait alors des exclusions qui contredisaient le handoff matérialisé ensuite. La préparation connaît le rapport SDK et le Review Handoff comme dus, sans recopier leur texte et sans les interdire. `projectDeliverables` distingue le livrable projet. |
+| Continuité factuelle | Les lecteurs D8 exigeaient un `attemptId` déjà fourni. Une conversation ordinaire peut lister les réalisations du projet puis lire une tentative nommée. Aucune tentative n'est choisie en cas d'ambiguïté. La disponibilité n'est pas la conformité. N07 n'est pas construit. |
+| Présentation | L'absence de manifeste n'affiche plus une exigence. Un manifeste historique enregistré reste visible. Les trois rubriques restent. |
+
+Réception N05–N06 non prononcée. S4-OBS-02 reste une réserve. Aucun rejeu des réalisations S4 et S5.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index 619d7505..c0b0ede7 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -857,4 +857,16 @@ As-built du candidat DEV : lecture 64 000, obligations stables, fait applicatif

 HEAD technique ea1e7eb96202a1ef7c7b80a20d58d11f7a481a3e ; arbre web e4c0a85a1931e7bd9fe2b245eb1ee3bb58eab185 rapporté. Code distant vérifié ; handoff 067c4b2e8250d4b06a8d8c9dcdafa80bba696c44, blob 376781c63d919dd4dc3fcf66acabae1ccb480f96 ; contenu FULL incomplet, revue complétée par lecture des sources Git. Build PASS rapporté, DEV next dev port 3100, PID 64071 ; build local TrhClwhsnhDdBkYDwafbK non servi. RECETTE d7ee47c5 inchangée rapportée ; Nora/Cursor LIVE et compositeur authentifié NOT RUN sur candidat. État local NON OBSERVÉ ChatGPT.

+## 39. Qualification S0–S7 et correctif de continuité — 12/12/2026
+
+RECETTE sert `33c4cb396523defa52de4ac1e1b2e4cd33638304`, BUILD_ID `kaMb7HMwVkTSmHPAwUC6M`, port 3200, schéma 032. Cette promotion est antérieure à ce lot et n'est pas rejouée. DEV reste le port 3100.
+
+Preuves d'entrée, liées à `33c4cb39`, pas à ce candidat : S0 PASS. S1 PASS avec anomalie de préparation des restitutions. S2 PASS avec anomalie de continuité post-persistance. S3 PASS fonctionnel, validé par Morris. S4 LIVE EXECUTION AND RESTITUTION BEHAVIOR PROVEN, dépôt `mcleland147/chantiers360`, tentative `efx_94f3c0da-f756-4294-8644-5151f4f6a06e`, contrat `tctr_9f996409-6b63-45a4-8583-a6730ab7a5bc` version 2, handoff `af5c4879e98fe4cc10f6536c56a1da9e3e6094e9`. S5 GIT PRODUCTION AND TRIPLE RESTITUTION BEHAVIOR PROVEN, tentative `efx_f0794e2e-6c6b-45eb-b894-858eef5239da`, contrat `tctr_1ae64eff-1826-4447-af1d-fb5d677b4afb` version 2, commit `900750a8175a703578b1013754236b80039f26ac`. S7 PASS — Morris a fermé, rouvert, actualisé et rafraîchi l'application ; conservation rapportée par l'utilisateur, sans vérification DB indépendante. Ces réalisations ne sont pas relancées.
+
+S6 DEFERRED BY MORRIS. CA07 LIVE NOT RUN. Le fonctionnement STOP existant est conservé. Ce n'est pas une condition de réception immédiate, et ce n'est pas une capacité LIVE prouvée.
+
+Ce lot corrige la cause établie de 24-R3 : la continuation avait les métadonnées et pas les lecteurs. Elle peut maintenant lire la version enregistrée et ne peut pas en enregistrer une autre. La préparation connaît les obligations habituelles sans les recopier ni les interdire. Une conversation ordinaire peut identifier une réalisation existante et consulter un résultat déjà disponible, sans qualification de conformité. Le manifeste n'est plus une exigence d'affichage lorsqu'il est absent. [Architecture §20](contrat-architecture-simplification-realisation.md). [Registre §11](registre-anomalies-simplification-realisation.md).
+
+Réserves maintenues : fraîcheur fournisseur S4-OBS-02, compositeur authentifié non rejoué, qualification de conformité réservée à N07. R5 IN PROGRESS. ML5 OPEN. N05 FINALIZATION IN PROGRESS. N06 RECEPTION NOT GRANTED. N07 DEFERRED. N08 NOT RUN. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Réception non prononcée.
+
 Verdict ChatGPT : DEV CANDIDATE REVIEWED — TARGETED CORRECTIONS REQUIRED BEFORE RECEPTION. Morris valide le mandat unique : Nora définit les travaux, actions Git et productions nécessaires, sans catégories de mandat ni contrôles sémantiques de compatibilité. Rapport SDK et handoff obligatoires, productions selon mission. [Décision §5](../../../governance/decisions/2026-12-12-restitutions-obligatoires-et-lecture-progressive.md), [architecture §19](contrat-architecture-simplification-realisation.md), [registre §10](registre-anomalies-simplification-realisation.md). Ce checkpoint remplace les dispositions de séparation des mandats du §37. Le correctif qui suit retire les incompatibilités de catégorie et sépare la collecte du handoff. L'instruction de lancement demande ensuite `role: review-handoff`. Les anciens contrats ne font pas l'objet d'un adaptateur. Un seul correctif intégré : mandat/restitutions, lecteurs, post-persistance, tests et preuves. GO construction DEV et publication source candidate + handoff engineering ; réception, promotion, PR et merge séparés. R5 IN PROGRESS ; ML5 OPEN ; N06 RECEPTION NOT GRANTED ; N07 DEFERRED ; NO RELEASE ; NOT ADOPTED.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 75eadac5..af21a975 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 12/12/2026 — continuité Nora et préparation des restitutions
+
+La continuation après enregistrement peut relire la version exacte par les lecteurs de contrat existants, sans outil d'écriture. La préparation connaît le rapport SDK et le Review Handoff comme obligations habituelles, sans en recopier le texte et sans les interdire. Une conversation ordinaire peut identifier les réalisations du projet et consulter un résultat déjà disponible, sans le qualifier. Le manifeste n'est plus présenté comme une exigence lorsqu'il est absent. Version `0.0.0-dev`. NO RELEASE. Le SHA de ce candidat est celui du commit de ce lot. RECETTE sert `33c4cb39`, BUILD_ID `kaMb7HMwVkTSmHPAwUC6M`, port 3200, et n'est pas modifiée. DEV port 3100. S6 / CA07 LIVE DEFERRED BY MORRIS. STABLE NOT AVAILABLE. NOT ADOPTED.
+
 ## ÉTAT COURANT — 12/12/2026 — référence transmise du Review Handoff

 L'instruction réellement envoyée à Cursor demande la référence Git du Review Handoff avec `role: review-handoff`, y compris sans livrable projet, et des blocs distincts pour les livrables. Le collecteur existant lit ce rôle. Aucune couche de rétrocompatibilité des anciens contrats. Version `0.0.0-dev`. NO RELEASE. Le SHA de ce candidat est celui du commit de ce lot. RECETTE observée inchangée : `d7ee47c5`, BUILD_ID `ZXv-czGJ0corKYJr7uemN`, port 3200. DEV port 3100. Cursor LIVE NOT RUN. STABLE NOT AVAILABLE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 1b869a47..51962b23 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Living Roadmap

+## ÉTAT COURANT CANDIDAT — 12/12/2026 — corrections de continuité Nora
+
+N05 FINALIZATION IN PROGRESS. N06 RECEPTION NOT GRANTED. N07 DEFERRED. N08 NOT RUN. R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. S0–S5 et S7 sont des preuves d'entrée sur `33c4cb39`. S6 / CA07 LIVE DEFERRED BY MORRIS, NOT RUN. Ce candidat donne à la continuation la lecture du contrat enregistré, fait connaître les restitutions habituelles au moment de la préparation, et permet d'identifier une réalisation existante sans la qualifier. RECETTE `33c4cb39` / `kaMb7HMwVkTSmHPAwUC6M` n'est pas modifiée. Réception non prononcée. [Suivi §39](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md). Cette ligne est candidate.
+
 ## ÉTAT COURANT CANDIDAT — 12/12/2026 — finalisation N05–N06 après qualification S1–S4

 N05 ACCEPTED WITH RESERVES (historique, PR #701 intégrée) — FINALIZATION IN PROGRESS ; N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED ; N07 DEFERRED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED. Candidat RECETTE rapporté d7ee47c5 / ZXv-czGJ0corKYJr7uemN, port 3200 ; S0 conforme selon Morris, S1–S4 observés avec réserves. S5–S7 ouverts. [Suivi §37](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md). [Décision Morris](decisions/2026-12-12-restitutions-obligatoires-et-lecture-progressive.md) : conserver les trois restitutions, rapport SDK et handoff obligatoires, productions Git selon mission ; lecture textuelle commune 64k progressive ; fusion/250k/campagne transport abandonnées. [Architecture §18](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md) et [registre §9](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md) : instruction de lancement alignée sur `role: review-handoff`, candidat non reçu. Publication source DEV et handoff engineering, revue puis gate de réception/promotion distinct. Aucune clôture ni promotion induite. Cette mise à jour est candidate, pas intégrée à main ; le checkpoint main du 09/12 ci-dessous reste historique.
diff --git a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
index a283c414..bb41791a 100644
--- a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
+++ b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement

+## Checkpoint — 12/12/2026 — continuité Nora et restitutions connues
+
+La continuation lit le contrat enregistré sans outil d'écriture. La préparation connaît le rapport SDK et le Review Handoff sans les interdire. Une conversation ordinaire identifie une réalisation existante et consulte un résultat disponible, sans verdict de conformité. Le manifeste absent n'est plus une exigence d'affichage. 130 tests ciblés PASS. Build de production PASS, BUILD_ID local `Zp-mcuqXtC9nv_8YGNAB1`, non servi. S6 / CA07 LIVE NOT RUN, différé par Morris. Réception N05–N06 non prononcée.
+
 ## Checkpoint — 12/12/2026 — droits Git courants

 Un dépôt `withdrawn` n'ouvre plus les contenus Git. Le rapport SDK reste consultable. Le verdict protégé n'est plus un champ structuré. Le workspace filtre avant troncature. Une référence seulement identifiée ne rend pas le dossier complet. 199 PASS sur 25 suites. Build PASS. Navigateur authentifié NOT RUN. RECETTE `85835e4f` / `DT6oOOjTFvMJi3tN12JjD` inchangée.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index a3708cf3..cd2b7ee4 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

+## ÉTAT COURANT — 12/12/2026 — corrections de continuité, réception non prononcée
+
+S0 PASS. S1 PASS avec anomalie de préparation des restitutions. S2 PASS avec anomalie de continuité post-persistance. S3 PASS fonctionnel, Morris. S4 et S5 comportements LIVE prouvés sur `33c4cb39`, non rejoués. S6 DEFERRED BY MORRIS, CA07 LIVE NOT RUN. S7 PASS, validation utilisateur de la conservation, sans vérification DB indépendante. Ce lot corrige la lecture post-persistance, la connaissance des restitutions habituelles, la découverte factuelle des réalisations et l'affichage du manifeste. Il ne qualifie pas la conformité. N05 FINALIZATION IN PROGRESS. N06 RECEPTION NOT GRANTED. N07 DEFERRED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Le checkpoint du 09/12 ci-dessous reste historique.
+
 ## ÉTAT COURANT — 09/12/2026 — N05 intégré sur main, CI post-merge verte ; préparation N06 sans GO

 N05 ACCEPTED WITH RESERVES — SORTIE DE PHASE VALIDÉE PAR MORRIS ; E4 ACCEPTED WITH RESERVES BY MORRIS — macro-lot réceptionné ; RECETTE CANDIDATE ACCEPTED WITH RESERVES (c664fdd9, build bSNjwhFFCJnGOdOop14uv) ; GITHUB APP RECETTE ALIGNMENT CONFIRMED (Morris + ChatGPT) ; N05 INTEGRATION COMPLETE — MERGED ON MAIN — POST-MERGE CI PASSED ; N06 NOT AUTHORIZED / NOT RUN ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
diff --git a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
index b2d9d58f..3a404a1e 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
@@ -376,7 +376,7 @@ export function ContractViewer(props: {
                           );
                         })}
                         <div data-testid="contract-restitution-format">
-                          <p className="fig-cv-engagement-label">Format et manifeste</p>
+                          <p className="fig-cv-engagement-label">Format de restitution</p>
                           {(() => {
                             const stored = c.acceptance?.commonObligations?.restitutionFormatText ?? "";
                             const reading = restitutionFormatReading(stored);
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationContextPanel.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationContextPanel.tsx
index 30e82a17..653c57c3 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationContextPanel.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationContextPanel.tsx
@@ -26,7 +26,7 @@ export function RealizationContextPanel(props: {
       <p className="fig-kicker">CONTEXTE JOINT</p>
       <h2 className="fig-inspector-title">Bilan sélectionné</h2>
       <p className="fig-travail-viewer-meta">
-        Bilan, manifeste et références vérifiables accessibles selon les droits.
+        Bilan et références vérifiables accessibles selon les droits.
       </p>
       <div className="fig-inspector-rule" aria-hidden />
       <div className="fig-dossier-context-stack">
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
index 1f592912..667f3f85 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
@@ -378,12 +378,16 @@ export function RealizationFollowup(props: Props) {
                   </li>
                 ))}
               </ul>
-              <h4>Manifeste de collecte</h4>
-              <ul className="fig-followup-files">
-                {manifestRefs.length === 0 ? <li>Manifeste non distingué dans les références collectées.</li> : manifestRefs.map((item) => (
-                  <li key={item.path}><span>{item.path}</span><span>{item.reason}</span></li>
-                ))}
-              </ul>
+              {manifestRefs.length > 0 ? (
+                <>
+                  <h4>Manifeste enregistré</h4>
+                  <ul className="fig-followup-files">
+                    {manifestRefs.map((item) => (
+                      <li key={item.path}><span>{item.path}</span><span>{item.reason}</span></li>
+                    ))}
+                  </ul>
+                </>
+              ) : null}
               <h4>Référence native au rapport SDK</h4>
               <ul className="fig-followup-files">
                 {nativeRefs.length === 0 ? <li>Aucune référence native distincte des fichiers Git.</li> : nativeRefs.map((item) => (
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
index 65fcb61b..5c12e37a 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
@@ -225,7 +225,6 @@ export function restitutionReading(kind: "sdk" | "handoff" | "git"): { title: st
       "Référence exacte d'un artefact qui reste dans son outil.",
       "Branche, commit et push sont autorisables, pas exécutés d'office.",
       "Aucun autre distant, aucune branche protégée, aucune pull request, aucun merge, aucun force-push.",
-      "Le manifeste identifie chaque élément. Le rapport porte sa référence.",
     ],
   };
 }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
index 50c858d5..c76bccc8 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
@@ -325,6 +325,8 @@ export type CognitivePolicy = {
     | "consult_cognitive_guidance"
     | "list_project_contracts"
     | "read_project_contract"
+    | "list_project_realizations"
+    | "read_recorded_realization"
   >;
   budgets: BudgetLimits;
   reasonCodes: string[];
@@ -531,6 +533,8 @@ export function buildCognitivePolicy(
     "consult_cognitive_guidance",
     "list_project_contracts",
     "read_project_contract",
+    "list_project_realizations",
+    "read_recorded_realization",
   ];

   const reasonCodes = [
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/continuation-access.ts b/projects/sfia-studio-next/web/src/domains/conversation/continuation-access.ts
new file mode 100644
index 00000000..cda956e7
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/conversation/continuation-access.ts
@@ -0,0 +1,14 @@
+/**
+ * The post-persistence reply may read the recorded contract.
+ * It must not receive the tool that records another version.
+ */
+export function continuationConsultationAccess(input: {
+  projectId?: string | null;
+  allowRecord: boolean;
+}): { readContract: boolean; recordContract: boolean } {
+  const project = Boolean(input.projectId?.trim());
+  return {
+    readContract: project,
+    recordContract: project && input.allowRecord,
+  };
+}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
index 61716e31..b0711c21 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
@@ -133,7 +133,7 @@ export function buildCursorContractProductionTool(journal: CursorContractProduct
   return tool({
     name: "submit_cursor_contract_production",
     description:
-      "Record the technical mission for Cursor. This call is the only preparation. Do not also emit intent d7.prepare_cursor_contract. interventionTitle names the subject or the coherent set of work. title names the precise realization. Identical titles are acceptable when they are accurate. On a new intervention, send interventionTitle. On a revision or a second contract in the same intervention, resend the existing intervention title unchanged unless the pilot asks to rename it. Studio does not rename an existing intervention from a revision. On a first version, productionInstruction is already operationally sufficient: result, perimeter, sources, constraints, criteria and useful proofs already established. When the instruction has several constraints, steps or criteria, structure it with Markdown headings, paragraphs and lists. A short instruction can stay one paragraph. Do not impose a fixed outline. Match density to the real complexity. A short instruction can be complete. Do not wait for a later revision to include known facts. Do not invent missing facts. Do not add generic restitution obligations. On a revision, start from the applicable contract (read it when that text is not already known) and return the complete consolidated content this persistence requires. Keep objective, expected result, sources, Git mandate, restrictions, criteria, proofs, stops and reversibility the pilot did not ask to change. Change what was explicitly requested and its necessary consequences. Do not restructure or enrich unrelated parts. Do not drop an applicable requirement merely because the new request does not repeat it. A genuinely broader change may be made; explain its scope to the pilot. This is one complete version, not a patch and not a summary of editing the contract. realizationSources lists references Cursor must consult; documents you only read do not belong there. An internal project document uses documentProposal and d4.create_document or d4.revise_document, not this tool. A file an external executor must create in a repository is a technical mission, distinct from that internal document and from a Git publication. Also record the verifiable result, proofs, needed capabilities, needed permissions, and whether Git is required. stopConditions and reversibilityLimits are mission-specific only. Do not restate Studio invariants: a pilot STOP, loss of turn ownership, or the absence of automatic rollback. Studio adds those guarantees once. publicationOps lists planned Git operations and must be omitted when they are not established; an empty list means none are planned and is not inferred from prose. excludedPublicationOps lists operations explicitly excluded. branchChoice=delegated lets the executor name the branch; branchChoice=imposed requires workBranch. baseSha is a known 40-hex commit, otherwise omit it. A named branch is not the branch later observed. A needed permission is not a granted permission. gitNeed says whether the mission needs Git. gitEffect=read consults or works from the repository. gitEffect=mutate changes the business repository. gitNeed=not_required means Git is not needed. Excluding a remote publication does not set gitNeed=not_required: state that exclusion in exclusions or willNotDo. An authorizable operation is not an effective authorization. When more than one contract exists, pass contractId or contractKey of the one to revise. Without that reference Studio does not choose a contract. Set realizationOperation to revise when the mission should be recorded or updated. If no contract exists yet, do not invent an identifier: Studio records version 1. An explicit key that does not exist is not turned into a new mission. Use new_mission for an independent mission and same_intervention for a distinct contract in the current intervention. preparationContinuity=resume records the open draft and does not replace its mission. preparationContinuity=revise replaces that preparation with the complete content of this call. preparationContinuity=new starts another contract even in the same intervention. Omit it only when you are not making that distinction. applicability=unchanged_applicable confirms the exact current contract remains applicable and does not create a version. Once the pilot confirms this exact version, the operations named in the contract do not require a second business authorization. Exclusions, restrictions and stop conditions remain. Do not write into the mission that a covered Git operation still needs a separate authorization after that confirmation. This call captures arguments only and does not write the version. Do not tell the pilot that a version was recorded. Studio records a DRAFT after it still owns the turn. This call does not authorize or dispatch.",
+      "Record the technical mission for Cursor. This call is the only preparation. Do not also emit intent d7.prepare_cursor_contract. interventionTitle names the subject or the coherent set of work. title names the precise realization. Identical titles are acceptable when they are accurate. On a new intervention, send interventionTitle. On a revision or a second contract in the same intervention, resend the existing intervention title unchanged unless the pilot asks to rename it. Studio does not rename an existing intervention from a revision. On a first version, productionInstruction is already operationally sufficient: result, perimeter, sources, constraints, criteria and useful proofs already established. When the instruction has several constraints, steps or criteria, structure it with Markdown headings, paragraphs and lists. A short instruction can stay one paragraph. Do not impose a fixed outline. Match density to the real complexity. A short instruction can be complete. Do not wait for a later revision to include known facts. Do not invent missing facts. Studio always adds the SDK report and the Git Review Handoff. Do not copy their texts and do not forbid their publication. A request not to change business code does not exclude the handoff. projectDeliverables=false means no business deliverable; the handoff remains required. projectDeliverables=true means a business deliverable, distinct from the handoff. Do not invent an exclusion from the kind of work. On a revision, start from the applicable contract (read it when that text is not already known) and return the complete consolidated content this persistence requires. Keep objective, expected result, sources, Git mandate, restrictions, criteria, proofs, stops and reversibility the pilot did not ask to change. Change what was explicitly requested and its necessary consequences. Do not restructure or enrich unrelated parts. Do not drop an applicable requirement merely because the new request does not repeat it. A genuinely broader change may be made; explain its scope to the pilot. This is one complete version, not a patch and not a summary of editing the contract. realizationSources lists references Cursor must consult; documents you only read do not belong there. An internal project document uses documentProposal and d4.create_document or d4.revise_document, not this tool. A file an external executor must create in a repository is a technical mission, distinct from that internal document and from a Git publication. Also record the verifiable result, proofs, needed capabilities, needed permissions, and whether Git is required. stopConditions and reversibilityLimits are mission-specific only. Do not restate Studio invariants: a pilot STOP, loss of turn ownership, or the absence of automatic rollback. Studio adds those guarantees once. publicationOps lists planned Git operations and must be omitted when they are not established; an empty list means none are planned and is not inferred from prose. excludedPublicationOps lists operations explicitly excluded. branchChoice=delegated lets the executor name the branch; branchChoice=imposed requires workBranch. baseSha is a known 40-hex commit, otherwise omit it. A named branch is not the branch later observed. A needed permission is not a granted permission. gitNeed says whether the mission needs Git. gitEffect=read consults or works from the repository. gitEffect=mutate changes the business repository. gitNeed=not_required means Git is not needed. Excluding a remote publication does not set gitNeed=not_required: state that exclusion in exclusions or willNotDo. An authorizable operation is not an effective authorization. When more than one contract exists, pass contractId or contractKey of the one to revise. Without that reference Studio does not choose a contract. Set realizationOperation to revise when the mission should be recorded or updated. If no contract exists yet, do not invent an identifier: Studio records version 1. An explicit key that does not exist is not turned into a new mission. Use new_mission for an independent mission and same_intervention for a distinct contract in the current intervention. preparationContinuity=resume records the open draft and does not replace its mission. preparationContinuity=revise replaces that preparation with the complete content of this call. preparationContinuity=new starts another contract even in the same intervention. Omit it only when you are not making that distinction. applicability=unchanged_applicable confirms the exact current contract remains applicable and does not create a version. Once the pilot confirms this exact version, the operations named in the contract do not require a second business authorization. Exclusions, restrictions and stop conditions remain. Do not write into the mission that a covered Git operation still needs a separate authorization after that confirmation. This call captures arguments only and does not write the version. Do not tell the pilot that a version was recorded. Studio records a DRAFT after it still owns the turn. This call does not authorize or dispatch.",
     parameters: CursorContractProductionArgsSchema,
     execute: async (args: CursorContractProductionArgs) => {
       journal.submissions.push({
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts b/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
index b49e688f..fc02afba 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
@@ -328,7 +328,7 @@ export function applicativeFactsForNora(input: {

 /**
  * One continuation after the turn's operations. Reuses generateNoraReply.
- * No tools: the facts are already observed, and this call must not open a new effect.
+ * Contract reading is available. Recording another version is not.
  * When the caller still holds the same cognitive work, its already counted
  * resources bind the existing emission guard. Absent resources mean this
  * invocation is not that work.
@@ -342,6 +342,13 @@ export async function cognitiveContinueFromFacts(input: {
   workResources?: Parameters<typeof generateNoraReply>[0]["workResources"];
   usageIdentity?: Parameters<typeof generateNoraReply>[0]["usageIdentity"];
   durableEmission?: Parameters<typeof generateNoraReply>[0]["durableEmission"];
+  /** Server identities. Enables contract reading. Does not enable a new version. */
+  consultation?: {
+    pilotId: string;
+    projectId: string;
+    preparationId: string;
+    operationId: string;
+  } | null;
 }): Promise<Awaited<ReturnType<typeof generateNoraReply>>> {
   if (input.cognitiveWorkId && !input.workResources) {
     const { unavailableQualification } = await import("./semantic-qualification");
@@ -370,7 +377,7 @@ export async function cognitiveContinueFromFacts(input: {
       `${APPLICATIVE_FACTS_MARKER} (non négociables — ne pas les contredire)\n` +
       `${input.factsBlock}\n\n` +
       `Produis une restitution fidèle à ces faits. N'affirme aucun effet absent de cette liste. ` +
-      `Si contract recorded=true, la version citée est enregistrée : ne demande pas de la retransmettre et n'affirme pas qu'elle est absente. ` +
+      `Si contract recorded=true, la version citée est enregistrée : les outils de lecture peuvent l'ouvrir. Ne demande pas de la retransmettre et n'enregistre pas une autre version. ` +
       `Si des étapes restent dans l'intention, propose la suite sans réexécuter les effets confirmés.`,
     contextSnippets: input.contextSnippets,
     cognitiveWorkId: input.cognitiveWorkId ?? null,
@@ -379,8 +386,17 @@ export async function cognitiveContinueFromFacts(input: {
     usageIdentity: input.usageIdentity,
     durableEmission: input.durableEmission ?? null,
     finalizationOnly: Boolean(input.cognitiveWorkId),
+    continuationReadOnly: true,
     boundedSpecialist: true,
     specialistMaxTurns: 2,
+    toolScope: input.consultation
+      ? {
+          pilotId: input.consultation.pilotId,
+          projectId: input.consultation.projectId,
+          preparationId: input.consultation.preparationId,
+          operationId: input.consultation.operationId,
+        }
+      : undefined,
   });
   if (input.cognitiveWorkId && input.usageIdentity?.ownerPilotId) {
     const usageKnown =
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index b2513f9a..4390d4d6 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -17,6 +17,7 @@ import {
   type D4ToolScope,
 } from "./d4-read-tools";
 import { buildNoraGitReadTools } from "./git-read-tools";
+import { continuationConsultationAccess } from "./continuation-access";
 import { emitObs, newAttemptId } from "@/lib/observability";
 import { isStudioError } from "@/lib/http-errors";
 import { fixtureSemanticQualify } from "./fixture-semantic-qualify";
@@ -133,8 +134,10 @@ export type NoraGenerateInput = {
     workId: string;
     ownerToken: string;
   } | null;
-  /** Final restitution may spend the existing reserve. It does not open tools. */
+  /** Final restitution may spend the existing reserve. It may read a recorded contract. It does not record another version. */
   finalizationOnly?: boolean;
+  /** Post-effect continuation. Reads the recorded contract. Does not record another version. */
+  continuationReadOnly?: boolean;
   /** Probe and restitution keep a short SDK loop. */
   boundedSpecialist?: boolean;
   specialistMaxTurns?: number;
@@ -1298,6 +1301,7 @@ async function runLiveWithToolsInner(
       budget: sharedToolBudget,
       sourceJournal,
     };
+    if (input.continuationReadOnly !== true) {
     const attachedD4 = await buildNoraD4Tools(scope);
     tools = attachedD4.filter((candidate) => {
       const name = (candidate as { name?: unknown }).name;
@@ -1348,12 +1352,20 @@ async function runLiveWithToolsInner(
       });
       tools = [...tools, ...webTools];
     }
-    // C18 — typed contract production tool (project-scoped turns).
+    }
+    // C18 — contract production is a write. A post-persistence reply only reads.
     if (input.toolScope?.projectId) {
-      tools = [...tools, buildCursorContractProductionTool(contractProdJournal)];
+      const consultation = continuationConsultationAccess({
+        projectId: input.toolScope.projectId,
+        allowRecord: input.finalizationOnly !== true && input.continuationReadOnly !== true,
+      });
+      if (consultation.recordContract) {
+        tools = [...tools, buildCursorContractProductionTool(contractProdJournal)];
+      }
       if (
-        policy.toolAllowlist.includes("list_project_contracts") ||
-        policy.toolAllowlist.includes("read_project_contract")
+        consultation.readContract &&
+        (policy.toolAllowlist.includes("list_project_contracts") ||
+          policy.toolAllowlist.includes("read_project_contract"))
       ) {
         const { buildProjectContractReadTools } = await import("./contract-read-tools");
         const contractReads = buildProjectContractReadTools({
@@ -1366,7 +1378,25 @@ async function runLiveWithToolsInner(
         });
         tools = [...tools, ...contractReads];
       }
+      if (
+        input.finalizationOnly !== true &&
+        input.continuationReadOnly !== true &&
+        (policy.toolAllowlist.includes("list_project_realizations") ||
+          policy.toolAllowlist.includes("read_recorded_realization"))
+      ) {
+        const { buildRealizationDiscoveryTools } = await import("./realization-discovery-tools");
+        const discovery = buildRealizationDiscoveryTools({
+          pilotId: input.toolScope.pilotId,
+          projectId: input.toolScope.projectId,
+          budget: sharedToolBudget,
+        }).filter((candidate) => {
+          const name = (candidate as { name?: unknown }).name;
+          return typeof name === "string" && policy.toolAllowlist.includes(name as (typeof policy.toolAllowlist)[number]);
+        });
+        tools = [...tools, ...discovery];
+      }
     }
+    if (input.continuationReadOnly !== true) {
     if (
       policy.toolAllowlist.includes("search_conversation_history") ||
       policy.toolAllowlist.includes("read_conversation_messages")
@@ -1493,6 +1523,7 @@ async function runLiveWithToolsInner(
       });
       tools = [...tools, ...d8Tools];
     }
+    }
     if (
       input.toolScope?.operationId?.startsWith("d8-nora") &&
       process.env.SFIA_REALIZATION_ANALYSIS_LIVE !== "1"
@@ -1601,7 +1632,7 @@ async function runLiveWithToolsInner(
     "- Contrat technique Cursor : appeler submit_cursor_contract_production lorsque le Pilote demande de préparer ou d'actualiser un contrat d'exécution. Ne pas répéter cette demande comme intent d7.prepare_cursor_contract. Pas pour une discussion, une explication, une négation, un conseil ou un document interne. Préparer n'autorise pas et ne lance pas Cursor.",
     "- L'outil porte l'instruction intégrale, les critères, le résultat attendu et, s'il y a lieu, l'opération et la clé. Sans cet appel, Studio ne crée pas de contrat. replyDraft seul ne crée rien. Un document interne reste d4.create_document ou d4.revise_document. Une publication Git reste d7.prepare_publication, d7.dispatch_publication ou d7.merge_publication.",
     "- Titre : interventionTitle nomme le sujet ou l'ensemble de travaux. title nomme la réalisation précise. Les deux peuvent être identiques s'ils sont justes. Une nouvelle intervention envoie interventionTitle. Une révision ou un second contrat dans la même intervention renvoie le titre d'intervention existant, sauf demande explicite de le changer. Studio ne renomme pas une intervention existante depuis une révision.",
-    "- Première version : productionInstruction est déjà suffisante pour la mission. Résultat, périmètre, sources, contraintes, critères et preuves utiles déjà établis. Quand l'instruction comporte plusieurs contraintes, étapes ou critères, structure-la avec des titres, des paragraphes et des listes Markdown. Une instruction courte peut rester un paragraphe. N'impose pas de plan fixe. La densité suit la complexité réelle. Une instruction courte peut être complète. N'attends pas une révision pour intégrer un fait déjà connu. N'invente pas ce qui manque. N'ajoute pas d'obligations génériques de restitution.",
+    "- Première version : productionInstruction est déjà suffisante pour la mission. Résultat, périmètre, sources, contraintes, critères et preuves utiles déjà établis. Quand l'instruction comporte plusieurs contraintes, étapes ou critères, structure-la avec des titres, des paragraphes et des listes Markdown. Une instruction courte peut rester un paragraphe. N'impose pas de plan fixe. La densité suit la complexité réelle. Une instruction courte peut être complète. N'attends pas une révision pour intégrer un fait déjà connu. N'invente pas ce qui manque. Studio ajoute toujours le rapport SDK et le Review Handoff publié sur Git. Ne recopie pas leur texte. Ne les interdis pas : une demande de ne pas modifier le code métier n'exclut pas le handoff. projectDeliverables=false signifie aucun livrable projet ; le handoff reste dû. projectDeliverables=true signifie un livrable projet, distinct du handoff. N'invente pas d'exclusion à partir du type de travail.",
     "- Révision : pars du contrat applicable (relis-le si son texte n'est pas déjà connu) et renvoie le contenu consolidé complet que la persistance exige. Conserve objectif, résultat, sources, mandat Git, restrictions, critères, preuves, arrêts et réversibilité que le Pilote ne demande pas de changer. Modifie ce qui est demandé et ses conséquences nécessaires. Ne restructure pas et n'enrichis pas les parties sans rapport. Ne retire pas une exigence applicable seulement parce que la nouvelle demande ne la répète pas. Une évolution réellement plus large est possible : explique sa portée au Pilote. Ce n'est ni un patch ni le récit de l'édition du contrat.",
     "- stopConditions et reversibilityLimits sont propres à la mission. Ne répète pas les garanties Studio : STOP du Pilote, perte de propriété du tour, absence de rollback automatique. Studio les ajoute une fois.",
     "- Une fois le Pilote confirmé sur cette version, les opérations prévues par le contrat ne demandent pas une seconde autorisation métier. Ne les formule pas comme encore interdites après cette confirmation. Les exclusions et les conditions d'arrêt restent.",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
new file mode 100644
index 00000000..8baad0ec
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
@@ -0,0 +1,192 @@
+/**
+ * Read-only discovery of realizations already stored for the current project.
+ * Lists identities. Reads one named attempt through the existing D8 readers.
+ * Availability is not conformance and not human acceptance.
+ */
+
+import { z } from "zod";
+import { tool } from "@openai/agents";
+import { listCursorAttempts } from "@/domains/execution/cursor-attempt-service";
+import {
+  readHeldProduction,
+  readRealizationHandoffReport,
+  readSdkOriginalReport,
+  type D8EvidenceScope,
+} from "@/domains/proofs/d8-evidence-read";
+import { TEXT_READ_MAX_CHARS } from "./text-read-window";
+
+const PAGE = 20;
+
+const NOT_CONFORMANCE =
+  "Disponible n'est ni conforme au contrat, ni accepté par le Pilote. Un contrat préparé n'est pas une tentative terminée.";
+
+type ListedAttempt = Awaited<ReturnType<typeof listCursorAttempts>>[number];
+
+export function realizationDiscoveryItem(row: ListedAttempt) {
+  const triple = row.live.tripleRestitution;
+  const productions = (triple?.productionRefs ?? []).filter(
+    (item) =>
+      item.reason !== "MANIFEST_SELF_REFERENCE" &&
+      item.reason !== "MANIFEST_SELF_REFERENCE_WITHOUT_SHA" &&
+      item.reason !== "SDK_NATIVE_REFERENCE" &&
+      Boolean(item.path?.trim()),
+  );
+  return {
+    attemptId: row.attemptId,
+    status: row.status,
+    contractId: row.plan.contractId ?? null,
+    contractVersion: row.plan.contractVersion ?? null,
+    contractFingerprint: row.plan.contractFingerprint ?? null,
+    preparedOnly: row.status === "PREPARED",
+    terminal: row.status === "COMPLETED" || row.status === "CANCELLED",
+    sdkReportAvailable: Boolean(row.live.sdkOriginalReport?.originalText?.trim()) || triple?.sdk?.availability === "accessible" || triple?.sdk?.availability === "received",
+    reviewHandoffAvailable: Boolean(triple?.handoffMarkdown?.trim()) || triple?.handoff?.availability === "accessible" || triple?.handoff?.availability === "received",
+    productionPaths: productions.map((item) => item.path),
+    updatedAt: row.updatedAt,
+    distinction: NOT_CONFORMANCE,
+  };
+}
+
+export async function listProjectRealizations(input: {
+  pilotId: string;
+  projectId: string;
+  offset?: number;
+}) {
+  const rows = await listCursorAttempts({ pilotId: input.pilotId, projectId: input.projectId });
+  const ordered = [...rows].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));
+  const start = Number.isFinite(input.offset) ? Math.max(0, Math.floor(input.offset ?? 0)) : 0;
+  const slice = ordered.slice(start, start + PAGE);
+  const remaining = Math.max(0, ordered.length - (start + slice.length));
+  return {
+    total: ordered.length,
+    offset: start,
+    returned: slice.length,
+    remaining,
+    coverage: remaining === 0 ? ("COMPLETE" as const) : ("PAGE" as const),
+    ambiguous: ordered.length > 1,
+    note: ordered.length > 1
+      ? "Plusieurs réalisations existent. N'en retiens pas une sans identifiant. Lis seulement l'identifiant désigné."
+      : ordered.length === 1
+        ? "Une seule réalisation est enregistrée pour ce projet."
+        : "Aucune réalisation n'est enregistrée pour ce projet.",
+    items: slice.map(realizationDiscoveryItem),
+  };
+}
+
+async function owned(input: { pilotId: string; projectId: string; attemptId: string }) {
+  const rows = await listCursorAttempts({ pilotId: input.pilotId, projectId: input.projectId });
+  return rows.find((row) => row.attemptId === input.attemptId) ?? null;
+}
+
+export async function readRecordedRealization(input: {
+  pilotId: string;
+  projectId: string;
+  attemptId: string;
+  part: "sdk" | "handoff" | "production";
+  path?: string;
+  offset?: number;
+  maxChars?: number;
+  expectedSha256?: string;
+  budget?: { remainingChars: number };
+}) {
+  const row = await owned(input);
+  if (!row) {
+    return {
+      found: false,
+      reason: "ATTEMPT_NOT_IN_PROJECT",
+      distinction: NOT_CONFORMANCE,
+    };
+  }
+  const item = realizationDiscoveryItem(row);
+  if (input.part === "production" && !input.path?.trim()) {
+    return {
+      found: true,
+      ...item,
+      coverage: "INDEX" as const,
+      note: item.productionPaths.length > 1
+        ? "Plusieurs productions existent. Indique le chemin à lire. Aucun chemin n'est choisi à ta place."
+        : item.productionPaths.length === 0
+          ? "Aucune production projet n'est enregistrée pour cette tentative."
+          : "Indique ce chemin pour en lire le texte.",
+    };
+  }
+  if (input.part === "production" && input.path && !item.productionPaths.includes(input.path)) {
+    return {
+      found: true,
+      attemptId: row.attemptId,
+      coverage: "NOT_FOUND" as const,
+      reason: "PRODUCTION_NOT_ON_ATTEMPT",
+      productionPaths: item.productionPaths,
+      distinction: NOT_CONFORMANCE,
+    };
+  }
+  const budget = {
+    remainingCalls: 4,
+    remainingChars: input.budget?.remainingChars ?? TEXT_READ_MAX_CHARS,
+  };
+  const scope: D8EvidenceScope = {
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    attemptId: input.attemptId,
+    budget,
+  };
+  const request = {
+    charOffset: input.offset ?? 0,
+    maxChars: input.maxChars,
+    expectedSha256: input.expectedSha256,
+  };
+  const reading =
+    input.part === "sdk"
+      ? await readSdkOriginalReport(scope, request)
+      : input.part === "handoff"
+        ? await readRealizationHandoffReport(scope, request)
+        : await readHeldProduction(scope, input.path!.trim(), request);
+  if (input.budget) input.budget.remainingChars = budget.remainingChars;
+  return {
+    found: true,
+    attemptId: row.attemptId,
+    contractId: item.contractId,
+    contractVersion: item.contractVersion,
+    part: input.part,
+    distinction: NOT_CONFORMANCE,
+    reading,
+  };
+}
+
+export function buildRealizationDiscoveryTools(scope: {
+  pilotId: string;
+  projectId: string;
+  budget?: { remainingChars: number };
+}) {
+  const listTool = tool({
+    name: "list_project_realizations",
+    description:
+      "List realizations already stored for the current project. Read only. Returns attempt id, status, contract version and whether an SDK report, a Review Handoff or a project production is available. Availability is not conformance and not human acceptance. A prepared contract is not a finished attempt. One page is not the whole list. When several attempts exist, do not pick one: read only an attempt id the pilot named, or say which identities exist.",
+    parameters: z.object({
+      offset: z.number().int().min(0).optional(),
+    }),
+    execute: async (args: { offset?: number }) => listProjectRealizations({ ...scope, ...args }),
+  });
+  const readTool = tool({
+    name: "read_recorded_realization",
+    description:
+      "Read one already stored result of one named attempt in the current project. Read only. part=sdk reads the SDK report, part=handoff reads the Review Handoff, part=production reads one project file and requires path. Does not dispatch, does not collect again, and does not judge conformance or acceptance. A later page repeats attemptId, part and expectedSha256.",
+    parameters: z.object({
+      attemptId: z.string().min(3).max(200),
+      part: z.enum(["sdk", "handoff", "production"]),
+      path: z.string().min(1).max(500).optional(),
+      offset: z.number().int().min(0).optional(),
+      maxChars: z.number().int().min(1).max(TEXT_READ_MAX_CHARS).optional(),
+      expectedSha256: z.string().min(16).max(128).optional(),
+    }),
+    execute: async (args: {
+      attemptId: string;
+      part: "sdk" | "handoff" | "production";
+      path?: string;
+      offset?: number;
+      maxChars?: number;
+      expectedSha256?: string;
+    }) => readRecordedRealization({ ...scope, ...args }),
+  });
+  return [listTool, readTool];
+}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index b77ac319..43de0e02 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -5699,6 +5699,14 @@ export async function postUserMessageAndNora(
             conversationId: reserved.conversationId,
             turnId: reserved.commandId,
           },
+          consultation: ctx.project?.id
+            ? {
+                pilotId,
+                projectId: ctx.project.id,
+                preparationId,
+                operationId: reserved.commandId,
+              }
+            : null,
         });
         const restitutionUsable =
           continued.status === "COMPLETE" &&
diff --git a/projects/sfia-studio-next/web/tests/unit/nora-continuity-finalization.test.ts b/projects/sfia-studio-next/web/tests/unit/nora-continuity-finalization.test.ts
new file mode 100644
index 00000000..67d4df93
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/nora-continuity-finalization.test.ts
@@ -0,0 +1,85 @@
+import { describe, expect, it } from "vitest";
+import { continuationConsultationAccess } from "@/domains/conversation/continuation-access";
+import { buildCursorContractProductionTool } from "@/domains/conversation/cursor-contract-production-tool";
+import { realizationDiscoveryItem } from "@/domains/conversation/realization-discovery-tools";
+import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
+import type { CursorLiveProjection } from "@/domains/execution/types";
+
+describe("post-persistence contract access", () => {
+  it("lets a continuation read the recorded contract and refuses another version", () => {
+    expect(continuationConsultationAccess({
+      projectId: "prj_1",
+      allowRecord: false,
+    })).toEqual({ readContract: true, recordContract: false });
+    expect(continuationConsultationAccess({
+      projectId: "prj_1",
+      allowRecord: true,
+    })).toEqual({ readContract: true, recordContract: true });
+    expect(continuationConsultationAccess({
+      projectId: "  ",
+      allowRecord: true,
+    })).toEqual({ readContract: false, recordContract: false });
+  });
+
+  it("tells preparation that the handoff stays required", () => {
+    const tool = buildCursorContractProductionTool({ submissions: [] });
+    expect(tool.description).toContain("Review Handoff");
+    expect(tool.description).toContain("projectDeliverables=false");
+    expect(tool.description).not.toContain("Do not add generic restitution obligations");
+  });
+});
+
+describe("recorded realization discovery", () => {
+  it("exposes availability without the report text, a manifest, or a conformance verdict", () => {
+    process.env.STUDIO_LANE = "DEV";
+    const policy = buildCognitivePolicy("Que dit la réalisation précédente ?");
+    expect(policy.toolAllowlist).toContain("list_project_realizations");
+    expect(policy.toolAllowlist).toContain("read_recorded_realization");
+
+    const live = {
+      sdkOriginalReport: { originalText: "RAPPORT-SECRET-S4" },
+      tripleRestitution: {
+        sdk: { availability: "accessible", provenance: "sdk" },
+        handoff: { availability: "received", provenance: "git" },
+        productions: { availability: "accessible", provenance: "git" },
+        handoffMarkdown: "HANDOFF-SECRET",
+        productionRefs: [
+          { path: "procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md", commitSha: "a".repeat(40), availability: "accessible" },
+          { path: "manifest.json", commitSha: "b".repeat(40), availability: "received", reason: "MANIFEST_SELF_REFERENCE" },
+        ],
+      },
+    } as CursorLiveProjection;
+    const item = realizationDiscoveryItem({
+      attemptId: "efx_f0794e2e",
+      status: "COMPLETED",
+      fingerprint: "fp",
+      correlationKey: "ck",
+      decisionId: null,
+      refused: false,
+      plan: {
+        kind: "CURSOR_EXECUTION",
+        contractId: "tctr_1",
+        contractKey: "approval",
+        contractVersion: 2,
+        contractFingerprint: "c".repeat(64),
+        instructionFingerprint: "d".repeat(64),
+        workspaceCwd: "/tmp/none",
+        effectProviderMode: "SCRIPTED",
+        mcpRequired: [],
+      },
+      live,
+      createdAt: "2026-12-12T00:00:00.000Z",
+      updatedAt: "2026-12-12T00:00:00.000Z",
+    });
+    expect(item.sdkReportAvailable).toBe(true);
+    expect(item.reviewHandoffAvailable).toBe(true);
+    expect(item.productionPaths).toEqual(["procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md"]);
+    expect(item.preparedOnly).toBe(false);
+    expect(item.terminal).toBe(true);
+    const serialized = JSON.stringify(item);
+    expect(serialized).not.toContain("RAPPORT-SECRET-S4");
+    expect(serialized).not.toContain("HANDOFF-SECRET");
+    expect(serialized).not.toContain("manifest.json");
+    expect(item.distinction).toMatch(/ni conforme/);
+  });
+});
```
