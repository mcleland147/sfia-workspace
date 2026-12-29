# SFIA Studio Next — PV de recette E1-B : Orion et nouveau SAS

Date des essais : 28/12/2026, Europe/Paris. Consolidation factuelle ChatGPT sur GO Morris, après les essais utilisateur. Périmètre ML5 / R5 / E1, sans ouverture E2.

**E1-B — RECETTE PARTIELLEMENT FAVORABLE, NON ACCEPTÉE. ORION-001 REPRODUIT SUR UN AUTRE PROJET. E1 NOT ACCEPTED. E2 NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO MERGE. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.** Aucun verdict de réception positive n'est déduit des succès isolés.

## 1. Identité, sources et niveau de preuve

- Branche candidate `fix/next-ml5-consolidation-e1-a` ; candidat essayé, HEAD Git distant vérifié : `ab711211c84835ced0f6e3cd4f7eaa0dafb8f524` ; commit code `092e9e87d65c0825a6ea56c25706af9ed677fc63` ; arbre web `c441868718b21378454f5edb0a5926cdd1e82eb5`. Base `main@dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de`. Candidate non intégrée.
- [Handoff E1-B figé](https://github.com/mcleland147/sfia-workspace/blob/6cf4a51c7ccec89cf6ca9410d5ca9f4f44148e17/sfia-review-handoff/latest-chatgpt-review.md), blob `39f9b5df4d3f44f070aaaa354fd4cb638bb8bbc6` : lu depuis Git. [As-built E1](../../architecture-technique/e1-continuite-cognitive-as-built.md), [contrat de continuité](../../conception-fonctionnelle/continuite-cognitive-et-fonctionnelle-du-projet.md), [ENV-01](../../governance/environnements-recette-et-promotions.md), [exclusivité cognitive](../../governance/decisions/2026-12-05-exclusivite-cognitive-nora.md), [efficience](../../governance/decisions/2026-12-03-efficience-investigations-cognitives.md) et [SEM](../../governance/decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md).
- Builds rapportés par Cursor : DEV :3100 `CRXucuEgz6bfdgffZvgLt` ; RECETTE :3200 `1janoHxvRInEbxu7KbH16` ; schéma 035, Nora LIVE/Git REAL/Cursor LIVE. Compteurs RECETTE **au cutover avant essais** : 37 projets, 208 préparations, 5 sources, 1298 messages. Backup cutover `recette-pre-ml5-e1b-20261228T205108Z.dump`, SHA-256 `1c1fe58cc9feb9e0cb777dffeeae02b29512a610602e217a528197066fa7d28f` ; restore isolé rapporté. Ce ne sont pas les compteurs après les essais utilisateur. L'historique delivery indique encore les builds du premier cutover : réserve à réconcilier.
- Qualification technique rapportée : CI 66/66, navigateur 13/13 (F10 SAS et Travail), activité 48/48, TypeScript PASS ; 16 échecs unitaires hors CI identiques à la baseline `f21e863e`. Smoke sans tour métier ; LIVE cognitif NOT RUN avant livraison. Les tests déterministes ne prouvent pas la frontière fournisseur réelle.
- Preuves nouvelles : captures de la recette Morris dans la conversation de qualification du 28/12 (Orion : reprise, activité, Journal, décisions, acquis dépliés ; SAS et nouveau projet : nom, PJ avant/pendant/après, transfert, Journal, tours 15 s, 48 s et 32 s). Les captures sont des preuves UI utilisateur ; pas de copie des images dans Git, pas de trace DB/log indépendante par ChatGPT ; les identités runtime proviennent du handoff, pas d'un endpoint inspecté pendant les tests. Les identifiants des tours, erreurs internes nouvelles et causes précises sont à corréler par Cursor **en lecture seule** avant correction. Aucun effet technique par ce PV.

## 2. Orion — reprise d'un projet existant

Avant E1-B, deux interruptions avaient été observées, dont le tour de retour arrière : 33 s, Partiel, après consultation du sujet à 8 s, modèle appliqué non attesté et notices répétées/jargon. Le handoff corrèle les incidents historiques à `replyDraft invalid_type` ; payload exact masqué. E1-B a corrigé une condition de continuation du conducteur, avec preuve déterministe ; ce constat ne qualifie pas encore la cause du nouvel incident.

Reprise manuelle « Peux-tu reprendre ma dernière demande là où tu t'es arrêtée ? » : réponse terminée en 01:13, modèle appliqué gpt-6-luna. Consultations : Déploiement et contraintes opérationnelles (9 s), Projet Orion — contexte initial (15 s, vérification de référence obsolète), Budget et compléments de cadrage (21 s). A 52 s, activité Capitalisation marquée en échec : « L'enregistrement de la mise à jour du sujet a échoué », avec Acquis et Sujet enregistrés et un refus. Le résultat visible est mixte, pas un échec total ni une capitalisation entièrement réussie.

**Acquis UI :**
- Réponse pertinente sur la procédure retenue : sauvegarde, anciens équipements disponibles, responsable infrastructure décide si échec des tests/anomalie critique, réinstallation/restauration/vérification du service ; anticipation à Lyon (20 min). Rappel cohérent du pilote 4 sites, 10 jours ouvrés, budgets 40 k€ et 180 k€, généralisation différée. Nora indique ne pas avoir relu les notes.
- Sous-sujet Déploiement effectivement actualisé, acquis du retour arrière et critères à dix jours dépliables et complets ; plus de point ouvert affiché dans le contexte.
- Attribution Pilote/Nora et présentation de la décision antérieure 5 → 10 jours ouvrés correctes ; distinction choix retenu et lecture Nora. Pas de nouvelle réception de D6 globale.

**Réserves :**
- Le parent « Projet Orion — contexte initial » et le sous-sujet Budget affichent encore comme actuels des points devenus obsolètes (répartition, critères, modalités techniques et retour arrière « restent à préciser »). Le sujet parent a été consulté mais la mise à jour effective n'est pas attestée ; établir quel effet a été proposé/refusé. Ne pas écraser le passé ni cascader systématiquement.
- La décision historique 5 → 10 jours peut légitimement conserver son contexte d'époque ; ne pas la modifier rétrospectivement. Aucun enregistrement distinct du nouvel arbitrage explicite de retour arrière n'est observé dans l'onglet Décisions. Analyser admissibilité et éventuelle provenance du message initial, distinct du message de reprise. L'ouverture de chacun des liens exacts n'a pas été vérifiée.
- La réponse conversationnelle réussie n'efface pas l'échec d'écriture. La fermeture du point et l'intégrité de la mémoire sont à vérifier contre les lignes persistées.

## 3. Nouveau SAS — Renouvellement des postes informatiques — pilote en agence

| Étape observée | Résultat |
| --- | --- |
| Premier message : 3 agences, 1 pilote, critères restant à définir | 10 s, réponse Terminée, dénomination proposée, aperçu pertinent, aucun critère inventé. |
| « Oui, ce nom me convient. » | 8 s, Terminée, gpt-6-luna ; nom exact réutilisé sans répétition, champ Nom « Exprimé ». Le bouton Créer le projet reste disponible malgré un point ouvert ; aucune création auto observée. Le texte en bas dit périmètre confirmé alors que le champ reste « Proposé, non confirmé » : incohérence secondaire à qualifier, pas d'autorité déduite. |
| Envoi de deux TXT dans le SAS | Cartes de pièces avant envoi ; message optimiste pendant le travail à 3 s : noms/type/envoi en cours dans le texte brut entre crochets ; après la réponse : cartes nom, picto, type gris. Compositeur vidé. Morris demande les mêmes cartes dès l'envoi et pendant le travail. |
| Lecture des pièces et mise à jour de l'aperçu | 33 s Terminée, gpt-6-luna ; lecture des deux fichiers à 5 s ; synthèse exacte des apports. A 25 s : capitalisation marquée en échec, deux acquis et une question refusés, sujet enregistré. Ne pas assimiler lecture/aperçu à écriture durable réussie. |
| Action explicite Créer le projet | Projet actif sous nom confirmé ; conversation conservée ; les deux TXT sont transférés, visibles comme Exploitables et ouverts avec leur contenu d'origine. Journal : sujet, synthèse, acquis, question ouverte ; pas de cycle ouvert, recommandation déploiement release (non décision). |
| Premier tour de Travail : principaux éléments à clarifier | 15 s, Terminée, contexte et points utiles correctement restitués, sans consultation de fichier affichée ni nouvel effet visible. Le point demeure ouvert. |
| Tour critères mesurables | 48 s Terminée ; consultation du sujet à 6 s, capitalisation à 29 s : Acquis, Point ouvert et Sujet enregistrés. Journal : acquis complet nouveau, synthèse actualisée et question désormais centrée sur retour arrière. |
| Tour arbitrage de retour arrière et validation | **32 s, Partiel, aucune réponse Nora. ORION-001 REPRODUIT.** Voir section 4. |

Données des pièces : `recette-postes-01-perimetre.txt` (505 o) : 72 postes, Lille 18 / Nantes 24 / Bordeaux 30, Lille pilote, budget 90 000 EUR dont 24 000 EUR pour le pilote, généralisation conditionnée à la réussite et à une décision ultérieure du responsable projet. `recette-postes-02-contraintes.txt` (552 o) : interventions hors ouverture, sauvegarde configurations, restitution applications/données professionnelles ; responsable support valide le résultat ; critères, durée et retour arrière à définir. Nora a correctement distingué les informations rapportées par les documents de leur vérification indépendante.

**Distinction des deux chemins de capitalisation (précision Morris, confirmée par le code) :** pendant la discussion du SAS, des effets D4 ont échoué. Lors de la création, `initial-context-consolidation.ts` réalise une consolidation cognitive distincte sur le fil de préparation, l'aperçu et la connaissance existante, et mobilise `maybeCapitalizeFromExchange` avec références autorisées. Le Journal créé peut donc être correctement reconstitué malgré les refus du tour précédent. Ce n'est pas la preuve que les refus du SAS ont été réparés, ni qu'il s'agit de deux moteurs D4 indépendants ; vérifier les traces et le propriétaire partagé. Préserver la valeur du passage SAS → projet, éliminer seulement les redondances démontrées.

Tour critères : « Le pilote sera considéré comme réussi si les 18 postes de Lille sont opérationnels, si tous les utilisateurs retrouvent leurs applications et leurs données professionnelles, et si aucun incident bloquant n'est constaté pendant les cinq jours ouvrés suivant le déploiement. Les modalités de retour arrière restent à définir. » Le point ouvert passe de la question composite à « Quels événements déclencheront le retour arrière, qui en sera responsable et quelles étapes permettront de restaurer les postes, applications et données nécessaires à la reprise du travail ? ». Les acquis précédents restent visibles (72 postes, budget, contraintes, validation) malgré une synthèse plus focalisée sur Lille ; aucune perte durable démontrée. La réponse contient toutefois « sujet D4 » (jargon interne). Dans le Journal immédiatement après création, l'ancienne formulation du point ouvert se terminait par une virgule (« Le responsable support devra valider le résultat, ») ; l'origine stockage/affichage est non établie.

## 4. Reproducteur bloquant — nouveau projet, retour arrière

Message exact envoyé par Morris après le tour critères, sans PJ, aucun cycle ouvert :

> Nous retenons le processus de retour arrière suivant.
>
> Les anciens postes seront conservés et leurs configurations sauvegardées avant le déploiement.
>
> En cas d'incident bloquant empêchant un utilisateur de travailler, le responsable support décidera du retour arrière. Celui-ci consistera à remettre en service l'ancien poste, à restaurer les applications et les données professionnelles, puis à vérifier la reprise effective de l'activité.
>
> Le responsable support validera également les résultats du pilote à l'issue des cinq jours ouvrés d'observation.

Capture finale à ~22:58 (conversation, `image(20261228-215831).webp`) :
- 00:00 préparation et rattachement réussis.
- 00:07 consultation « Périmètre et contraintes du renouvellement des postes », motif consolider critères et modalités de retour arrière.
- 00:12 activité avec ! « Retour arrière du pilote », motif « Retrouver la référence exacte du message qui précise le retour arrière et la validation du pilote. »
- 00:32 Partiel ; « La réponse de Nora n'a pas pu être achevée. Aucune réponse n'a été écrite à sa place. Vous pouvez reprendre votre échange. »
- Une seule notice ; gpt-6-luna / moyen admis, modèle appliqué non attesté. Aucun résultat de capitalisation ou décision visible après la recherche ; le point demeure affiché. Aucun constat DB indépendant sur les mutations.
- **Attendu :** réponse naturelle sur la décision explicite, capitalisation durable de la procédure et de ses critères, résolution ou réduction justifiée du point ouvert, décision durable si qualifiée selon D6, provenance exacte du message Pilote, conservation des critères et contexte ; aucune généralisation ni ouverture de cycle automatique.
- **Hypothèses ouvertes :** référence du message courant non exposée ou non résolue ; erreur outil/historique ; sortie structurée invalide/validation SDK ; terminaison/budget/continuation ; échec D4/D6. Seule la récurrence de l'interruption est prouvée visuellement. Le 32 s ne constitue pas un timeout démontré (d'autres tours ont abouti en 33, 48 et 73 s). Ne pas rejouer le tour sur le projet Morris pour altérer sa preuve.

## 5. Matrice consolidée (E1-B, LIVE UI Morris)

| ID | Résultat / niveau | Suite corrective ou retest |
| --- | --- | --- |
| ORION-001 | **FAIL bloquant** : récurrence inter-projets à 32 s ; reprise Orion réussie mais manuelle | Corréler traces & cause réelle, prouver reprise/terminaison sur vraie frontière, corriger la chaîne unique. |
| ORION-002 | **PASS ciblé** : une seule notice claire sur nouveau tour interrompu | Préserver, pas de fausse réponse ni notice doublée ; vérifier SAS/Travail. |
| ORION-003 | **FAIL** : parent et Budget obsolètes malgré déploiement mis à jour | Actualiser les synthèses courantes pertinentes semantiquement, pas de cascade mécanique. |
| ORION-004 | **PASS avec réserve** : création, sources, sujet/acquis/point ouvert et contexte transférés | Vérifier indépendamment SAS en échec vs consolidation initiale réussie ; preuve DB et provenance. |
| ORION-005 | **PASS** : confirmation sans répétition, nom exact Exprimé | Non-régression, pas d'inférence Studio. |
| ORION-006 | **PASS ciblé UI** : SAS envoi, vidage et PJ après réponse ; émission Travail réussie | F10 reload/ACK, rejet/rejeu et carte optimiste dans les deux parcours ; pas de preuve UI exhaustive Travail en cours. |
| ORION-007 | **PASS ciblé UI** : durées visibles 10/8/33/15/48/73 s ; pas de nouvelle dérive observée | Vérifier arrêt/persistance après reload et reprise, sans nouveau chronomètre ni SLA inventé. |
| ORION-008 | **PASS ciblé** : attribution Pilote/Nora dans Journal | Référence exacte et rôle lors de la reprise à vérifier. |
| ORION-009 | **PASS ciblé** : effets Acquis/Sujet/Point ouvert distingués, y compris refus | Garder les résultats mixtes honnêtes. |
| ORION-010 | **NON PROUVÉ / réserve majeure** : décision antérieure lisible, nouveau choix retour arrière non attesté | Vérifier D6 décision Pilote vs fait externe/recommandation, provenance et idempotence ; aucun changement d'autorité. |
| ORION-011 | **PASS ciblé** : acquis dépliables complets, question retour arrière entière | Ancienne question finit par virgule : ORION-017 ; vérifier contenu durable, aperçu vs texte complet. |
| ORION-012 | **NOT RUN** : PDF volumineux | Test ciblé navigateur/DEV, recette Morris si nécessaire. |
| ORION-013 (nouveau) | **FAIL majeur** : deux acquis + question refusés dans le SAS ; Orion également mise à jour partiellement refusée | Identifier codes d'erreur, cause/propriétaire et portée ; distinguer la relance de consolidation initiale ; conserver les effets déjà acquis sans duplication. |
| ORION-014 (nouveau) | **FAIL UX** : pièces en texte pendant traitement, cartes correctes après ACK/réponse | Réutiliser carte compacte dès envoi, même rendu SAS/Travail, statut transitoire honnête ; pas de nouvelle abstraction réseau. |
| ORION-015 (nouveau) | **FAIL UX/editorial** : « sujet D4 » dans réponse Pilote, précautions répétées dans Journal | Langage métier, attribution et niveau de preuve concis ; pas de regex de classification ni perte de provenance. |
| ORION-016 (nouveau) | **Réserve UI** : texte « périmètre confirmé » versus champ proposé | Vérifier cohérence des statuts, sans inventer confirmation. |
| ORION-017 (nouveau) | **Réserve intégrité/UX** : question créée se terminant par virgule | Établir si le texte durable est incomplet ou la projection tronquée ; ne pas reconstruire le contenu manquant. |

Numérotation ORION-013 à 017 créée dans ce PV pour rattacher les nouveaux constats au registre existant. Priorité P0 : ORION-001 ; P1 : ORION-003/010/013 ; P2 : ORION-014/015/016/017, à traiter tant que compatible avec correction simple ; ORION-012 reste un retest. Tous les PASS sont limités aux observations et ne constituent pas ADOPTED.

## 6. Revue indépendante ciblée du code et axes E1-C proposés

Faits Git au candidat :
- `web/src/app/preparations/[preparationId]/page.tsx` lignes 695–721 et `web/src/app/projects/[projectId]/page.tsx` lignes 3513–3541 construisent explicitement `optimisticContent` en ajoutant la description des pièces au texte du message `PENDING_LOCAL`. Cause du défaut de présentation identifiée sur les deux parcours ; ne pas modifier la soumission HTTP ni les garanties du pending.
- `web/src/domains/conversation/run-nora-cognitive-turn.ts` distingue encore frontière technique et échec de qualification ; `cognitive-conductor.ts` contient la réévaluation bornée E1-B. `nora-adapter.ts` capture la forme de `replyDraft` (sans payload) et garde SDK. Les sources ne suffisent pas à établir le chemin réellement pris par le nouvel incident ; corrélation indispensable.
- `web/src/domains/conversation/service.ts` appelle `maybeCapitalizeFromExchange` en lui transmettant notamment `reserved.userMessageId`, propositions et sources réellement consultées, fence propriétaire ; `web/src/domains/knowledge/service.ts` contrôle les identifiants de provenance, portée et sources effectivement lues. La présence d'un ID côté service n'établit pas à elle seule sa disponibilité dans le contexte cognitif. `initial-context-consolidation.ts` appelle le même propriétaire mais sur son propre passage initial.

**Proposition de périmètre E1-C, à contractualiser dans le mandat Cursor :** fiabiliser de bout en bout les tours qui résolvent une question et capitalisent une décision, avec localisation des causes et correction minimale ; lecture seule des traces RECETTE avant tout effet ; couverture SAS, création, Travail, Journal, décisions, pièces et reprise. Nora demeure seule autorité cognitive, Studio exécute et garantit intégrité/permissions/identités/observabilité. Supprimer mécanismes superflus s'ils sont démontrés inutiles ; aucun moteur, routeur, retry indépendant, cascade, mot-clé métier, budget artificiellement relevé ou changement de modèle par défaut. Ne pas ajouter de couche de normalisation si contrat existant peut être simplifié. Préserver les résultats partiels réels et l'idempotence. Capturer les erreurs sans secrets ni payloads sensibles. Vérifier la vraie frontière SDK sur projet isolé DEV avec mandat LIVE borné ; ne pas confondre simulation et preuve réelle. Publication DEV puis éventuelle livraison RECETTE sous mandat technique distinct et gates ENV-01 ; protéger la recette en cours. Retest Morris sur un candidat identifié, uniquement après revue. Aucun E2 ni promotion avant stabilisation E1.

## 7. Conclusion et réserves portées

Cette recette démontre une progression fonctionnelle réelle du SAS, des pièces, du Journal et de la capacité à mettre à jour un point partiellement résolu, ainsi que la présentation honnête d'une interruption. Elle démontre aussi que la résolution complète d'un point avec arbitrage explicite peut encore se terminer sans réponse. E1-B reste non accepté ; l'incident ne doit pas être contourné par une reprise manuelle comme stratégie nominale. Réserves techniques E1-B (16 unitaires baseline, cookies same-host, build historique, preuve PDF, payload historique masqué) et réserves Atlas héritées non fermées. Pas d'acceptation par ce PV. Prochaine décision : mandat E1-C correctif, qualification technique, revue indépendante, puis recette Morris ; E2 après réception E1 et décision explicite.
