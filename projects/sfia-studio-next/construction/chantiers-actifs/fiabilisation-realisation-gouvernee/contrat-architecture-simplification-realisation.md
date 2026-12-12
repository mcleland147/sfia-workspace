# Contrat d'architecture fonctionnelle et technique — Simplification de la réalisation gouvernée

| Repère | Valeur |
|---|---|
| Date | 2026-12-12 |
| Version documentaire | 0.1 — première analyse validée par Morris |
| Statut | DOCUMENTED — principe, périmètre et cartographie initiale VALIDATED BY MORRIS ; dispositions détaillées à arbitrer |
| Rattachement | R5 / ML5 / finalisation N05–N06 ; continuité N07 |
| Source d'analyse | `85835e4f7e8a8ba9b704168289eabbda0d274860` sur `fix/next-governed-realization` |
| Main de référence | `c2fd6f0551ae396d07a6e1d108a7b906b1702a43` |
| Handoff d'entrée | `6f4df6e0ce1ba54d99b68d026f31aa07cbece7ab` |
| Mandat | Morris autorise la création et publication de ce dossier sur Git ; inventaire détaillé à soumettre avant sa publication ; construction non autorisée |

Ce dossier est un contrat de conception candidat, non une nouvelle doctrine normative. Il trace l'analyse initiale approuvée le 12/12/2026, sans convertir les hypothèses, dispositions proposées ou preuves attendues en décisions d'implémentation. Il ne modifie ni SEF, ni Roadmap, ni règles fonctionnelles validées. Il sera complété dans ce même fichier après revue de l'inventaire et accord Morris.

## 1. Résultat utilisateur et motivation

Le Pilote exprime une mission, Nora prépare un contrat complet et proportionné, le Pilote confirme une version exacte, Studio la transmet dans un contexte de lancement intelligible, Cursor réalise le travail autorisé, Studio supervise et restitue les résultats, Nora les exploite avec le Pilote.

Incident déclencheur : réalisation documentaire Procura, contrat V2, RECETTE au SHA d'analyse, build DT6oOOjTFvMJi3tN12JjD. Le lancement et la supervision observée sont favorables. Rapport SDK reçu le 12/12 à 10:43:56, empreinte préfixe 79b6a8e4960b06ca. Cursor déclare avoir créé uniquement le guide INTEGRATION-GUIDE.md en non suivi sur la branche de base, sans branche dédiée, commit ni push, en invoquant une autorisation distincte encore attendue. La publication n'est pas démontrée ; le retour partiel est cohérent. Le fichier local, la décision exacte et le texte transmis persisté restent non observés directement. La causalité complète n'est pas établie. Le collecteur n'est pas démontré responsable de cette absence de publication.

Le contrat contient des restrictions formulées au stade de préparation ; la projection de lancement actuelle cite l'identifiant de décision sans en expliciter la portée opérationnelle. La simplification ne doit pas se réduire à un correctif de texte : elle vise les responsabilités concurrentes et les contrôles historiques inutiles, sans perdre les capacités existantes.

## 2. Décisions Morris et limites

- Principe directeur validé : Studio ne pense pas à la place de Nora, ne décide pas à la place du Pilote et ne réalise pas à la place de Cursor.
- Macro-lot de simplification de la réalisation gouvernée validé dans la finalisation N05–N06.
- Analyse d'impact obligatoire avant toute suppression ou fusion : consommateurs directs et indirects, flux, états, données, API, UX, tests, reprise, sécurité et preuves.
- Première cartographie et analyse validées comme base de travail ; aucun GO de suppression détaillée ni de construction.
- Une confirmation applicable au contrat doit suffire pour ses opérations prévues, sans confirmation métier redondante à périmètre inchangé. Permissions techniques et restrictions réelles restent distinctes.
- Aucune perte de capacité, aucune régression d'autorité, aucune réécriture historique. Simplifier le moteur, pas le produit.
- Publication de l'inventaire détaillé après validation Morris ; mandat Cursor seulement après ce gate.

## 3. Périmètre

IN : préparation et projection du contrat, admission, applicabilité, autorisation, transmission, contrôles Git redondants, collecte et dépendances vers Résultats & preuves. Examiner les interfaces de supervision et de reprise, sans refonte de ces mécanismes sains.

OUT : refonte générale de Nora, authentification ou isolation, refonte UX, migration/persistance structurante, réécriture de l'historique, reconstruction du moteur, construction complète de N07, correction spécifique S2 (écart historique non bloquant sur décision Morris), release et adoption.

Aucune nouvelle couche d'autorité, aucun moteur cognitif concurrent, aucun second collecteur, aucune abstraction gratuite. Une migration ou un changement de frontière de sécurité nécessiterait un arbitrage distinct.

## 4. Architecture fonctionnelle cible — proposition

| Responsabilité | Propriétaire | Contrat de responsabilité |
|---|---|---|
| Préparation | Nora | Comprendre, définir mission, limites, sources, opérations, critères et résultats proportionnés |
| Confirmation | Pilote / Studio | Le Pilote décide ; Studio matérialise la décision sur la version exacte, sans effet avant confirmation |
| Engagement et transmission | Studio | Contrôles techniques indispensables, intégrité, autorité effective, engagement unique, texte fidèle et contexte applicable |
| Réalisation et supervision | Cursor / Studio | Cursor exécute et déclare ; Studio observe, conserve et permet l'interruption et la reprise de suivi |
| Réception et exploitation | Studio / Nora / Pilote | Studio réceptionne et rend accessibles les pièces ; Nora les analyse ; Pilote décide |

Il s'agit de responsabilités, pas de cinq nouveaux services. Réutiliser les propriétaires et flux existants. Le contrat porte la mission et ses restrictions ; HumanDecision porte l'autorisation ; tentative et observations portent ce qui s'est passé ; preuves portent ce qui est constaté ; Nora conduit la confrontation au contrat ; le Pilote accepte ou diffère.

Le contrat textuel n'est pas un sandbox. Préserver les permissions réelles, l'isolation Pilote/projet, les restrictions opposables, les contrôles au point d'effet et la séparation des identités Studio/GitHub/Cursor. Ne pas inférer les credentials de Cursor à partir des droits de Studio. Les règles D6/D7/D9 applicables restent en vigueur jusqu'à arbitrage formel de leur portée.

## 5. Cartographie initiale as-built et dispositions candidates

Chemins code relatifs à web/src/domains/execution sauf indication. Les propositions ne sont pas un ordre de suppression.

| Mécanisme / propriétaire observé | Disposition candidate | Dépendance / condition |
|---|---|---|
| Outil Nora, bridge, préparation, realization-continuity | Conserver/rationaliser | V1 suffisante, révision proportionnée, titres distincts, consignes non dupliquées ; intégrité des versions |
| technical-contract, empreintes et persistance | Conserver | Contrat exact inspecté, historique, API et visionneuse |
| mandate-applicability: mandateCitesCurrentQualification | Supprimer après inventaire | Fonction retourne toujours ok:true ; vérifier consommateurs et oracles avant retrait |
| qualificationInspectionRef | Simplifier sans casser | Hash contractId/version/fingerprint ; readiness ignorée ; référence utilisée par UI, plan, confirmation et reprise |
| Applicabilité au prepare/authorize/dispatch/engagement | Rationaliser | Un seul propriétaire de règle, contrôles temporels utiles conservés face aux races |
| cursor-authority / D6 HumanDecision | Conserver | Pilote/projet/tentative, kind/state, fingerprint, restrictions actives |
| git-mandate et préconditions D9 | Rationaliser sous arbitrage | Une mission autorisée, pas de raisonnement concurrent ; conserver cibles, permissions et preuves réelles |
| projectCursorTransmission | Simplifier | Expliciter décision effective, périmètre exact et restrictions ; aucune mutation du contrat |
| cursor-claim / claim-lease | Conserver | Claim atomique, intention d'envoi durable, fencing, impossibilité de redispatch aveugle |
| cursor-attempt-service / cursor-sdk-adapter / observation / superviseur | Conserver les garanties | Identité run, ACK, événements, STOP, réconciliation, fin naturelle/erreur/annulation |
| triple-restitution / restitution-format | Simplifier | Rapport brut indépendant ; références Git exploitables et corrélées ; lecture historique compatible |
| cursor-autonomous-restitution | Réexaminer | Dossier et qualification, claim partagé, reprise au boot, dépendances D8/N07 |
| D8 preuves et analyse | Conserver dossier factuel, rationaliser qualification automatique | Provenance, distinction disponibilité/conformité, analyse Nora, décision Pilote |

Constats code à la ref d'analyse :
- mandate-applicability.ts L13–31 : empreinte de version inspectée ; L115–120 : contrôle de citation de qualification toujours positif.
- cursor-attempt-service.ts L375–440, L540–622, L1180–1306, L1440–1540 : vérifications d'applicabilité réparties entre étapes ; ne pas assimiler chaque répétition à une redondance inutile.
- technical-contract.ts L156–182 : projection de lancement avec identifiants, mais pas de formulation de l'autorisation effective.
- cursor-attempt-service.ts L1305–1440 : reprise pré-effet qualifiée, reconstruction et comparaison de l'empreinte de transmission, claim et intention d'envoi.
- cursor-claim.ts : acquisition atomique et persistance sous contrôle du propriétaire.
- cursor-attempt-service.ts L177–205 : collecte terminale puis pipeline autonome ; triple-restitution.ts L304 et cursor-autonomous-restitution.ts L704 : claim de restitution partagé ; ce couplage interdit une suppression isolée sans analyse.
- triple-restitution.ts L342–417 : dépendance de collecte à des références interprétables issues du format structuré ; absence de publication de la mission documentaire distincte de ce risque.
- cursor-autonomous-restitution.ts L1652–1731 : reprise au démarrage sans redispatch ; préserver ses fonctions utiles.

## 6. Analyse d'impact initiale

| Changement | Risque de rupture | Garantie/exit |
|---|---|---|
| Retrait de qualification historique | Contrat obsolète exécutable ou bouton disparu | Current version, intégrité, décision et parcours navigateur |
| Simplification autorité | Effet sans accord, restriction ignorée, confusion de projet | Refus sans décision applicable, contrôle au point d'effet, tests négatifs |
| Simplification Git | Mauvaise cible, identité ou effet hors mandat | Cible inspectée, accès réel, exclusions, erreur fournisseur explicite |
| Nouvelle projection de lancement | Empreinte historique incompatible ; reprise pré-effet bloquée | Texte persisté immuable ; compatibilité explicite ou arrêt sûr documenté ; jamais de renvoi après effet incertain |
| Réduction contrôles concurrents | Double envoi ou écrasement | Claim, fencing, locks, intention durable, preuve de courses |
| Refonte état/run | Suivi perdu, faux STOP | Identités et dernières observations, reprise, distinction demandé/confirmé |
| Suppression format v1 obligatoire | Git non identifiable | Références minimales vérifiables : dépôt, SHA, chemin selon livrable ; format à arbitrer, historique lisible |
| Suppression manifeste/handoff systématiques | Dossier ou preuves absents | Livrables proportionnés, compatibilité historique, références utiles à Nora |
| Suppression pipeline autonome | Collecte bloquée, bilan absent, reprise boot perdue | Cartographier claim partagé, triggers, D8/N07, transitions, conserver les fonctions factuelles |
| Découplage SDK/Git | Fuite de données ou rapport inaccessible | Corrélation, sécurité contenu, limites de taille, contrôles d'accès distincts |

Ne pas reclasser automatiquement les contrats ou résultats historiques. Préserver les acquisitions D1–D5 et C1–C4 ; C2–C4 LIVE à qualifier. V2 analyse historique accessible ; S2 non bloquant sans PASS global ; C1 admission navigateur et lancement favorable ; supervision nominale favorable au périmètre observé ; CA07 NOT RUN.

## 7. Contrat de non-régression

- Préparation V1, révision V2 proportionnée, titres/consignes, contrat historique consultable.
- Refus/annulation sans effet ; confirmation sur version exacte ; une seule transmission ; version obsolète, restriction, mauvais Pilote/projet, changement concurrent et STOP avant envoi refusés.
- Analyse sans publication, document avec publication, développement avec fichiers publiés ; vérifier le mandat réel et ses exclusions, pas seulement la présence de texte.
- Activités progressives, état de run établi, STOP demandé/confirmé distincts, fin naturelle/erreur/annulation.
- ACK perdu, échec pré-effet attesté, crash après claim, reconnexion, redémarrage : reprise sûre sans redispatch aveugle ; ancienne projection de transmission lisible.
- Rapport Markdown accessible même sans Git ; référence Git et contenu consultables si effectivement produits ; erreurs/absence/attente inconnue distinguées ; lecture autorisée et révocation, contenu sensible rejeté.
- Dossier de résultat et provenance disponibles à Nora pour N07, aucune conformité ou acceptation inventée.
- Tests intégrés PostgreSQL et provider SCRIPTED, parcours navigateur authentifié isolé, campagne précédente 127 PASS rapportée à préserver/adopter selon garanties ; build ; preuves LIVE limitées sous gates séparés. Les fixtures ne démontrent pas la qualité cognitive LIVE.

## 8. Gate et méthode d'inventaire

Avant construction, inventorier consommateurs directs et indirects de chaque candidat à suppression, appels API, projections UI, stockage/états, callbacks/boot, reprise, preuves et tests. Pour chaque disposition : responsable, dépendance actuelle, capacité protégée, remplacement ou absence de besoin, migration/compatibilité, test discriminant et STOP. Les dépendances non observées restent explicites. Une recherche sur main ne suffit pas pour garantir l'exhaustivité du candidat. Ne pas confondre inventaire statique et preuve runtime.

Ordre : dossier initial publié → inventaire et propositions détaillées en lecture seule → revue et validation Morris → mise à jour de ce dossier sous GO → arbitrages normatifs D6/D7/D9/D8 nécessaires → mandat Cursor intégré SFIA v2.6 sous GO → construction DEV et preuves → revue → promotion RECETTE distincte → qualification fonctionnelle et CA07 → réception N05–N06 et gates Git → N07.

Dette/exit : aucune suppression de garanties sans preuve ; conserver compatibilité historique jusqu'à exit explicite ; pas de nouvelle dette sans propriétaire et échéance de sortie. Aucun rejeu S2 spécifique ; préserver le guide local déclaré sans suppression ni relance automatique.

## 9. Sources et état

SEF v0.2 (SEF-01/05/06/07/11 et §10), Roadmap (checkpoint normatif 09/12 distinct de l'avancement candidat), décisions 05/12 exclusivité cognitive Nora, 06/12 RECETTE/autorité, 09/12 sortie N05 ; convention de nommage ; conception fonctionnelle réalisation opérationnelle, intégration Git, résultats et preuves ; architecture conducteur cognitif et contrat technique ; suivi-macro-lot.md §§25–29 ; handoff de promotion 6f4df6e0 ; code au SHA d'analyse. Les captures Morris et les rapports Cursor sont des observations rapportées, non des preuves locales indépendamment réexécutées. Les schémas PNG de vision ne sont pas revendiqués comme lus.

N05 accepté avec réserves historiquement sur main ; finalisation en cours sur candidat. N06 réception non prononcée. N07 différé. R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

**État du dossier :** SIMPLIFICATION PRINCIPLE VALIDATED — INITIAL ARCHITECTURE ANALYSIS DOCUMENTED — DETAILED IMPACT INVENTORY PENDING REVIEW. Aucun code, données, runtime, main ou handoff modifiés par cette contribution documentaire.
