# Contrat d'architecture fonctionnelle et technique — Simplification de la réalisation gouvernée

| Repère | Valeur |
|---|---|
| Date | 2026-12-12 |
| Version documentaire | 0.2 — arbitrages détaillés validés par Morris, inventaire statique approfondi |
| Statut | VALIDATED SPEC — orientations fonctionnelles et dispositions d'architecture validées par Morris le 12/12/2026 ; cible implémentée en DEV au périmètre revu ; clôture de construction avec réserves, voir §17 ; qualification RECETTE à réaliser |
| Rattachement | R5 / ML5 / finalisation N05–N06 ; continuité N07 |
| Source d'analyse | `85835e4f7e8a8ba9b704168289eabbda0d274860` sur `fix/next-governed-realization` |
| Main de référence | `c2fd6f0551ae396d07a6e1d108a7b906b1702a43` |
| Handoff d'entrée | `6f4df6e0ce1ba54d99b68d026f31aa07cbece7ab` |
| Mandat | Morris valide les arbitrages détaillés et autorise la mise à jour directe des dossiers d'architecture et spécifications associées sur la branche candidate ; revue documentaire puis GO technique distinct |

As-built DEV 12/12/2026, convergence des consommateurs : le contrat exact de la tentative fixe les attentes `expected`, `not_planned` et `unknown`. Un rapport Markdown corrélé est exploitable sans JSON v1. L'accès au rapport ne dépend pas des droits Git. Une production Git reste soumise au dépôt, au SHA et au chemin qui ont été vérifiés. Aucun verdict métier n'est créé à la réception. Cette note ne modifie pas les arbitrages validés.

Ce dossier est le contrat de conception de référence du macro-lot sur la branche candidate. Il trace la première analyse puis les arbitrages validés le 12/12/2026. La V0.1 reste accessible au commit 1d2d37e6. Les §10–16 consolident l'inventaire, les dispositions validées et les conditions d'entrée en construction ; ils priment sur les formulations candidates de la première analyse. Les preuves et détails techniques à vérifier ne sont pas déclarés acquis. SEF, Roadmap et décisions historiques restent inchangés. Les précisions D6–D9 sont synchronisées dans les spécifications fonctionnelles et contrats techniques du même commit, sans promotion de baseline main.

## 1. Résultat utilisateur et motivation

Le Pilote exprime une mission, Nora prépare un contrat complet et proportionné, le Pilote confirme une version exacte, Studio la transmet dans un contexte de lancement intelligible, Cursor réalise le travail autorisé, Studio supervise et restitue les résultats, Nora les exploite avec le Pilote.

Incident déclencheur : réalisation documentaire Procura, contrat V2, RECETTE au SHA d'analyse, build DT6oOOjTFvMJi3tN12JjD. Le lancement et la supervision observée sont favorables. Rapport SDK reçu le 12/12 à 10:43:56, empreinte préfixe 79b6a8e4960b06ca. Cursor déclare avoir créé uniquement le guide INTEGRATION-GUIDE.md en non suivi sur la branche de base, sans branche dédiée, commit ni push, en invoquant une autorisation distincte encore attendue. La publication n'est pas démontrée ; le retour partiel est cohérent. Le fichier local, la décision exacte et le texte transmis persisté restent non observés directement. La causalité complète n'est pas établie. Le collecteur n'est pas démontré responsable de cette absence de publication.

Le contrat contient des restrictions formulées au stade de préparation ; la projection de lancement actuelle cite l'identifiant de décision sans en expliciter la portée opérationnelle. La simplification ne doit pas se réduire à un correctif de texte : elle vise les responsabilités concurrentes et les contrôles historiques inutiles, sans perdre les capacités existantes.

## 2. Décisions Morris et limites

- Principe directeur validé : Studio ne pense pas à la place de Nora, ne décide pas à la place du Pilote et ne réalise pas à la place de Cursor.
- Macro-lot de simplification de la réalisation gouvernée validé dans la finalisation N05–N06.
- Analyse d'impact obligatoire avant toute suppression ou fusion : consommateurs directs et indirects, flux, états, données, API, UX, tests, reprise, sécurité et preuves.
- Première cartographie et dispositions détaillées validées en contenu ; suppression effective conditionnée à la fermeture de leurs dépendances et aux preuves ; aucun GO de construction.
- Une confirmation applicable au contrat doit suffire pour ses opérations prévues, sans confirmation métier redondante à périmètre inchangé. Permissions techniques et restrictions réelles restent distinctes.
- Aucune perte de capacité, aucune régression d'autorité, aucune réécriture historique. Simplifier le moteur, pas le produit.
- Inventaire approfondi validé en orientation et publication autorisée ; exhaustivité des consommateurs non démontrée, à fermer avant édition technique. Revue documentaire et mandat Cursor séparés.

## 3. Périmètre

IN : préparation et projection du contrat, admission, applicabilité, autorisation, transmission, contrôles Git redondants, collecte et dépendances vers Résultats & preuves. Examiner les interfaces de supervision et de reprise, sans refonte de ces mécanismes sains.

OUT : refonte générale de Nora, authentification ou isolation, refonte UX, migration/persistance structurante, réécriture de l'historique, reconstruction du moteur, construction complète de N07, correction spécifique S2 (écart historique non bloquant sur décision Morris), release et adoption.

Aucune nouvelle couche d'autorité, aucun moteur cognitif concurrent, aucun second collecteur, aucune abstraction gratuite. Une migration ou un changement de frontière de sécurité nécessiterait un arbitrage distinct.

## 4. Architecture fonctionnelle cible — orientations validées

| Responsabilité | Propriétaire | Contrat de responsabilité |
|---|---|---|
| Préparation | Nora | Comprendre, définir mission, limites, sources, opérations, critères et résultats proportionnés |
| Confirmation | Pilote / Studio | Le Pilote décide ; Studio matérialise la décision sur la version exacte, sans effet avant confirmation |
| Engagement et transmission | Studio | Contrôles techniques indispensables, intégrité, autorité effective, engagement unique, texte fidèle et contexte applicable |
| Réalisation et supervision | Cursor / Studio | Cursor exécute et déclare ; Studio observe, conserve et permet l'interruption et la reprise de suivi |
| Réception et exploitation | Studio / Nora / Pilote | Studio réceptionne et rend accessibles les pièces ; Nora les analyse ; Pilote décide |

Il s'agit de responsabilités, pas de cinq nouveaux services. Réutiliser les propriétaires et flux existants. Le contrat porte la mission et ses restrictions ; HumanDecision porte l'autorisation ; tentative et observations portent ce qui s'est passé ; preuves portent ce qui est constaté ; Nora conduit la confrontation au contrat ; le Pilote accepte ou diffère.

Le contrat textuel n'est pas un sandbox. Préserver les permissions réelles, l'isolation Pilote/projet, les restrictions opposables, les contrôles au point d'effet et la séparation des identités Studio/GitHub/Cursor. Ne pas inférer les credentials de Cursor à partir des droits de Studio. Les précisions de portée validées aux §13–14 et synchronisées en D6/D7/D8/D9 n'abolissent pas les restrictions ni les contrôles d'accès réels.

## 5. Cartographie initiale as-built et dispositions à consolider par les §10–16

Chemins code relatifs à web/src/domains/execution sauf indication. La cartographie initiale est conservée ; les dispositions détaillées validées sont au §11. Ce n'est pas un ordre de suppression sans preuve.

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

Ordre : dossier initial publié → inventaire approfondi → arbitrages Morris validés → mise à jour V0.2 et synchronisation D6/D7/D8/D9 → revue de la publication par Morris → mandat Cursor intégré SFIA v2.6 sous GO distinct (Critical proposé) → fermeture des dépendances locales avant première édition → construction DEV et preuves → revue → promotion RECETTE distincte → qualification fonctionnelle et CA07 → réception N05–N06 et gates Git → N07.

Dette/exit : aucune suppression de garanties sans preuve ; conserver compatibilité historique jusqu'à exit explicite ; pas de nouvelle dette sans propriétaire et échéance de sortie. Aucun rejeu S2 spécifique ; préserver le guide local déclaré sans suppression ni relance automatique.

## 9. Sources et état

SEF v0.2 (SEF-01/05/06/07/11 et §10), Roadmap (checkpoint normatif 09/12 distinct de l'avancement candidat), décisions 05/12 exclusivité cognitive Nora, 06/12 RECETTE/autorité, 09/12 sortie N05 ; convention de nommage ; conception fonctionnelle réalisation opérationnelle, intégration Git, résultats et preuves ; architecture conducteur cognitif et contrat technique ; suivi-macro-lot.md §§25–29 ; handoff de promotion 6f4df6e0 ; code au SHA d'analyse. Les captures Morris et les rapports Cursor sont des observations rapportées, non des preuves locales indépendamment réexécutées. Les schémas PNG de vision ne sont pas revendiqués comme lus.

N05 accepté avec réserves historiquement sur main ; finalisation en cours sur candidat. N06 réception non prononcée. N07 différé. R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

**État du dossier :** SIMPLIFICATION ARCHITECTURE ORIENTATIONS VALIDATED. L'implémentation DEV du lot est tracée au §31 du suivi. Ce paragraphe historique décrivait l'état avant le GO de construction. Aucune donnée RECETTE ni main modifiés par la conception.

As-built du lot de construction : `mandateCitesCurrentQualification` retirée ; identité inspectée et `assertCurrentGitAuthority` conservées ; transmission explicite du Oui après vérification ; fence `sfia-git-piece` pour une référence dépôt/commit/chemin sans manifeste. Qualité LIVE, publication réelle et CA07 restent hors de ce lot.

## 10. Consolidation de l'inventaire — état et limites

Source technique immuable : 85835e4f7e8a8ba9b704168289eabbda0d274860 ; arbre web 0725428814af02a897bf7b5d72f9d8f68400cc88. Le commit documentaire initial 1d2d37e6 possède le même arbre web. Arborescences Git récursives sans troncature : 459 fichiers sous src, 484 sous tests, 94 sous scripts (416/480/81 fichiers de code respectivement). Recensement des chemins, puis lecture des principaux propriétaires, API, consommateurs et suites discriminantes. Ce nombre ne signifie pas que chaque fichier a été analysé. La recherche globale de tous les consommateurs a atteint une limite de l'outil Git ; exhaustivité NON DEMONTRÉE, notamment références indirectes, scripts anciens et tests hors sélection. Ne pas traiter une absence de résultat comme une preuve d'absence.

Le contrat documentaire V2 de Procura a bien été engagé après confirmation en RECETTE ; le rapport original est consultable. Cursor déclare ne pas avoir créé de branche/commit/push, invoquant une nouvelle autorisation. La collecte nominale d'une future production Git reste à prouver, et non déclarée en défaut sur ce seul incident. Le texte effectivement envoyé, la HumanDecision exacte, les données locales et le guide non suivi restent NON OBSERVÉS directement. Pas de relance ou de correction locale automatique.

## 11. Dispositions validées et dépendances techniques

| Disposition | Propriétaires / consommateurs constatés | Action autorisable au futur lot / garde de sortie |
|---|---|---|
| Préserver la préparation cognitive | conversation/cursor-contract-production-tool, nora-adapter, service, nora-contract-bridge ; execution/nora-contract-prepare, contract-preparation-decision, realization-continuity, technical-contract et fingerprint | Clarifier les instructions destinées à l'exécution après confirmation, sans augmenter systématiquement leur densité ; conserver V1 suffisante, V2 proportionnée consolidée, titres intervention/contrat distincts, consignes non dupliquées, filiation, propriétaire du tour |
| Supprimer le contrôle sans effet | mandate-applicability::mandateCitesCurrentQualification (retour ok:true), appels dans service, oracles et imports à fermer | Retirer seulement cette règle résiduelle et ses branches mortes après inventaire inverse ; ne pas supprimer l'applicabilité réelle |
| Maintenir l'identité inspectée | qualificationInspectionRef ; API GET/POST contracts ; ContractViewer ; page.tsx (Travail) ; CursorRealizationSurface ; prepare/authorize ; plan/tentative persistés | Conserver la référence et sa compatibilité, notamment inspectedQualificationRef exigée par authorize (HTTP 400 si absente). Ne pas imposer un renommage global ni un nouveau protocole. Rationaliser seulement la qualification redondante |
| Préserver l'admission réelle | contract-execution-admission, mandate-applicability, technical-contract-server-ready, restitution-obligations, cursor-authority, decisions/authority, cursor-attempt-service, realization-continuity | Maintenir version courante, fingerprint, statut DRAFT/READY admis, intervention ouverte, décision applicable et restrictions ; inventorier READY historique et consommateurs avant retrait d'un chemin ; obligations v1 compatibles, non imposées aux nouvelles préparations |
| Confirmation unique | page.tsx et CursorRealizationSurface ; API authorize appelle déjà dispatch après Oui ; prepare/release/dispatch conservés | Réutiliser l'orchestration : pas de deuxième clic, pas de nouveau moteur ; annulation/release sans décision, Non sans effet, erreur d'envoi ne réécrit pas le Oui |
| Contrôle d'engagement | cursor-attempt-service::assertEngagementStillAuthorized, commitProviderCall ; cursor-claim, claim-lease, locks DB | Mutualiser la règle si utile, garder ses réévaluations temporelles indispensables ; restrictions/révocation/version/concurrence/STOP vérifiés au moment pertinent ; pas de réduction d'autorité |
| Transmission explicite | technical-contract::projectCursorTransmission ; cursor-attempt-service ; cursor-sdk-adapter | Conserver octets contrat, ajouter contexte de lancement dérivé de la HumanDecision réellement applicable, préciser que la condition préalable est satisfaite pour le périmètre confirmé seulement. Aucune expansion de mandat, ni neutralisation générale de STOP. Traiter ancien texte/empreinte et reprise pré-effet sans réécriture |
| Frontière Git déléguée | execution/git-mandate ; service ; Cursor SDK ; intégration GitHub lecture | Nora définit le mandat, Pilote confirme ; Cursor vérifie ses capacités réelles et la base avant écriture ; Studio ne déduit pas les droits de Cursor de son intégration GitHub et ne crée pas de seconde autorisation métier ; erreurs et divergences visibles |
| Frontière Git directe Studio | execution/effect-service, effect-authority::assertCurrentGitAuthority ; conversation-publication-authority, conversation-publication-mandate-guards ; routes git/publications, git/merge | Hors simplification des effets Cursor : conserver les contrôles d'autorité, cibles, permissions et distinction publication/PR/merge propres à Studio ; tests négatifs de non-régression |
| Supervision et résilience | cursor-claim, claim-lease, cursor-pre-effect, cursor-sdk-adapter, cursor-live-supervisor, attempt-observation, realization-activity, workspace-resolver | Préserver claim/fencing, intention d'envoi, ACK, agent/run, STOP, réconciliation, persistance incrémentale, confinement existant (cwd ≠ sandbox OS), supervision backend. Pas de nouveau superviseur ni streaming |
| Réception SDK et Git | triple-restitution, restitution-format, restitution-obligations, git-mandate, cursor-handoff, integrations/resource-service ; API restitution/handoff | Rapport brut indépendant du parse et du Git ; références minimales dépôt/commit immuable/chemin corrélées à la tentative ; handoff et manifeste facultatifs selon contrat ou production constatée ; vérifier accès, contenu, empreintes et divergence ; historique v1 lisible ; réutiliser collecteur, pas de parse libre arbitraire |
| Pipeline terminal | cursor-attempt-service::ensureTerminalRestitution ; cursor-autonomous-restitution::claimRestitutionPipelineAtomic, restitutionBootAction ; triple-restitution ; instrumentation-node ; attempt-observation::restitutionCollectionConcluded | Séparer responsabilité factuelle et qualification sans supprimer le claim partagé, CAS, reprise au boot ou conclusion ; traitement partiel/idempotent conservé ; pas de relecture systématique de dossiers conclus, récupération bornée des pièces Git inaccessibles/not_observed |
| Dossier D8 et continuité N07 | realization-dossier, studio-qualification, cursor-qualify, d8-evidence-read/tools-sdk, realization-analysis, realization-continuity-context ; RealizationBilan, RealizationContextPanel, page.tsx ; API qualification/continuity | Dossier accessible avant avis métier. Préserver qualifications/historique existants et références sélectionnées ; vérifications objectives Studio, analyse de conformité Nora, décision Pilote ; ne pas fabriquer de verdict ni remplacer des données historiques |

Chemins du tableau relatifs à web/src/domains sauf UI et routes. Les symboles sont des points de repère as-built, pas des prescriptions de nouveaux noms permanents.

### 11.1. Interfaces API à protéger

Sous /api/projects/{projectId}/realization : contrats (collection et détail), interventions (liste et clôture), tentatives (liste et détail), prepare, authorize, release, dispatch, reconcile, stop, restitution, handoff, qualification, continuity et captures. Ces 17 routes forment les interfaces repérées. Les deux parcours Travail et Exécution utilisent notamment prepare/authorize/release/dispatch ; lecture, reprise et preuve utilisent les autres routes. Toute modification d'un contrat API est intégrée avec tous les consommateurs ; aucune suppression de route ni modification incompatible présumée nécessaire. Ne pas modifier par ricochet les API Git directes.

### 11.2. Données et liens à préserver

technicalContracts, realizationInterventions, humanDecisions, effectAttempts, realizationHandoffs, realizationQualifications et leurs références. Conserver contractId/key/version/fingerprint, instructionFingerprint, inspectedQualificationRef/qualificationRef, decisionId, attemptId, workspaceKey/cwd, transmissionText/Fingerprint, mode, agentId/runId, sendRequestedAt et claim/generation ; conserver résultats, disponibilité historique et courante, provenance, accès, références immuables, dossierVersion/qualificationId et historique. Les identifiants de qualification ne doivent pas devenir une condition artificielle de disponibilité du dossier ; vérifier leurs consommateurs et garder une compatibilité explicite. Aucun changement de schéma/persistance structurante autorisé par cette conception.

### 11.3. Couplages critiques établis

- Le POST authorize enchaîne dispatch dans la même requête après Oui (ligne 54 à la ref d'analyse). Ne pas réintroduire une dépendance à un deuxième fetch navigateur.
- La transmission persistée précède l'appel SDK. Certaines reprises pré-effet reconstruisent le texte et comparent l'empreinte enregistrée ; tout changement de projection doit conserver les octets historiques et la sûreté de reprise (reprise conforme ou arrêt sûr motivé, jamais renvoi aveugle).
- Le boot appelle la reprise de superviseurs et de restitutions. resumeAuthorizedAttemptsWithoutEffect est limité au mode SCRIPTED et refuse STOP ou envoi potentiellement effectué ; ne pas élargir à LIVE.
- triple-restitution importe le claim de cursor-autonomous-restitution ; ensureTerminalRestitution appelle collecte puis pipeline. Le pipeline persiste dossier/observations et qualifications sous CAS. Supprimer l'ensemble ferait perdre concurrence, reprise ou accès au dossier.
- restitutionBootAction distingue états terminaux conclus et traitements inachevés ; les conditions de conclusion doivent être cohérentes entre pipeline, observation et UI.
- Le collecteur conditionne les productions individuelles à la référence du manifeste et au commit. Une référence directe minimale exploitable doit pouvoir servir sans manifeste imposé ; le mécanisme de transport exact reste à choisir dans l'existant au gate de fermeture, sans nouveau moteur. Une déclaration de publication n'est pas une preuve de publication.

## 12. Matrice de reprise et contrat de preuves

| Scénario | Invariant / résultat observable |
|---|---|
| Annulation de consultation / Non | Aucun appel fournisseur ; annulation sans HumanDecision d'exécution, refus enregistré lorsque explicite |
| Double Oui ou dispatch concurrent | Au plus un engagement, même version/mandat, résultat idempotent |
| Révision ou restriction avant effet | Autorisation ancienne inapplicable ; refus sans provider call |
| Crash après claim, avant ACK, ACK perdu | Pas de redispatch aveugle ; retrouver identité/état si possible ; incertitude explicite |
| Échec pré-effet attesté | Reprise bornée selon preuve et autorité, empreinte compatible ; cas historique exercé |
| Navigation fermée / redémarrage | Reprise d'observation et collecte utile sans nouvel effet LIVE ; état terminal conclu non rejoué |
| STOP avant envoi / avant identité / pendant run | Respect du STOP et de la course, demande durable, application dès identité si admissible, confirmation uniquement observée |
| Fin naturelle, erreur, annulation concurrente | Dernier fait fiable et effets partiels conservés |
| Lecture fournisseur lente / perte observation | Dernier état établi ; STOP admissible visible ; activités persistées avant fin |
| Analyse sans Git | Rapport original consultable ; absence non prévue distinguée de manquante |
| Documentation avec Git, sans handoff/manifeste exigé | Publication bornée réellement observée et guide consultable à SHA/chemin ; preuve de référence minimale, pas seulement JSON v1 |
| Développement avec production et références multiples | Livrables proportionnés, aucun effet non autorisé ; pas de campagne LIVE redondante si preuves déterministes suffisantes |
| Référence erronée, mauvaise identité, secret, accès révoqué | Refus ou limite factuelle ; pas de fuite ni preuve fabriquée ; SDK autorisé reste indépendant de Git |
| Collectes concurrentes et reprise | Un seul propriétaire actif, aucune perte/duplication, récupération des pièces admissibles |
| Dossier avant avis Nora, puis continuité | Dossier factuel disponible, pièces sélectionnables, analyse/qualification historique lisible, aucun verdict inventé, N07 alimentable |

Suites repérées (noms existants, pas nouvelles conventions) :
- PostgreSQL : ml5-cursor-dispatch, ml5-contract-authority-requalification, contract-continuity-simplification, contract-readiness-continuity, ml5-c1-restitution-destination, ml5-c4-triple-restitution, ml5-c21-autonomous-restitution, ml5-c22-restitution-cas, live-supervision-progress, studio-c2b-realization-analysis, studio-realization-analysis-finalization, studio-qualification-rights, ml5-qualification-requalify, ml5-c5-qualification-gate.
- Unitaires : ml5-integral-transmission, ml5-technical-contract, ml5-contract-readiness, mandate-documentary-freshness-removed, ml5-restitution-obligations, contract-admission-composition, governed-realization-remediation, ml5-cursor-claim-anti-duplicat, ml5-c13-live-supervisor, realization-dossier, realization-followup.
- Navigateur : tests/qualify/c24-director-two-realizations.spec.ts et c24-browser-live-smoke.spec.ts repérés ; choisir les parcours réellement adaptés au harness isolé, sans activer login de test sur DEV nominal/RECETTE. Scripts historiques et routes Git directes à fermer dans l'inventaire inverse. Les suites sont recensées ou examinées, non réexécutées lors de cette contribution.
- Réutiliser la campagne 127 PASS rapportée, qualifier les oracles devenus obsolètes et conserver les garanties : diff explicite, preuve discriminante, test de non-régression, build et navigateur au périmètre adapté. Un test SCRIPTED n'est pas une preuve LIVE ; CA07 distinct sous GO.

## 13. Arbitrages fonctionnels validés — 12/12/2026

Morris : « Ta proposition est cohérente. Je valide les arbitrages que t'as proposés. » et autorise leur publication directe. Les orientations sont VALIDATED SPEC sur candidat, pas IMPLEMENTED ni ADOPTED.

| Arbitrage | Portée et exclusions |
|---|---|
| Autorité D6 | RG-GOV-024 à 026 et 028 maintenues ; RG-GOV-027 précisée : contrôles au point d'effet selon le propriétaire, pas de requalification cognitive ou autorisation Git métier parallèle pour le même mandat. Changement matériel requiert toujours une décision applicable |
| Réalisation D7 | RG-REAL-013/014 précisées : un Oui sur version exacte, transmission avec autorité effective ; préconditions techniques vérifiées par leur propriétaire, contrôles d'intégrité et de sécurité Studio maintenus |
| Git D9 | RG-GIT-025 à 028 : mandat délégué à Cursor distinct des effets Git directement portés par Studio ; préconditions réelles de la bonne identité restent exigées au point pertinent ; pas de preuve de credentials Cursor déduite d'une session Studio ; pas d'élargissement, merge implicite ou suppression de protections |
| Résultats D8 | RG-PRV-005/009 : réception et vérifications objectives applicatives distinctes du jugement métier de Nora ; dossier disponible sans verdict, preuves et historiques conservés, acceptation Pilote ; pas de second moteur d'analyse |

Les textes R2 historiques et les décisions de gouvernance antérieures restent lisibles. Les précisions de portée synchronisées dans les quatre spécifications fonctionnelles s'appliquent à la cible du présent lot sur la branche candidate ; elles ne certifient pas le runtime actuel et ne donnent aucun droit d'effet extérieur supplémentaire.

## 14. Architecture d'intégration et responsabilité des résultats

Trois axes d'un seul macro-lot :
1. Admission/transmission : supprimer uniquement les résidus démontrés, rationaliser les règles redondantes, produire une instruction opérationnelle dès V1, rendre le Oui intelligible à Cursor ; aucun nouveau clic.
2. Frontières Git : un contrat délégué, confirmation unique, capacités et erreurs réelles constatées par Cursor ; contrôles D9 propres aux lectures et effets directs Studio préservés.
3. Réception : rapport natif indépendant, références minimales vérifiées, collecte proportionnée, dossier factuel indépendant d'un avis de conformité ; Nora conduit l'analyse et Pilote décide. Pas de qualification automatique métier concurrente pour les nouvelles réalisations ; ne pas supprimer les vérifications factuelles ou la continuité historique.

Concurrence, supervision, STOP, persistance et isolation sont des invariants de l'intégration, non des chantiers de refonte. Pas de nouveaux services obligatoires, tables, état concurrent, mécanisme d'autorité, collecteur, parseur arbitraire, migration ni reconfiguration LIVE. Les noms permanents suivent la convention validée. Un choix de transport ou de compatibilité non résolu ne doit pas introduire une abstraction gratuite.

## 15. Gate d'entrée en construction et sortie

La revue documentaire de Morris précède le prochain mandat. Profil Critical proposé (autorité, reprise, collecte et continuité D8). Le futur contrat SFIA v2.6 sera un seul mandat intégré : fermeture de l'inventaire local avant la première édition, puis construction, tests, synchronisation architecture as-built et preuves dans la même capacité, sans micro-cycle documentaire supplémentaire si aucun nouvel arbitrage requis.

Avant édition, Cursor doit vérifier Git local (HEAD/base, index/worktree, FF depuis le HEAD documentaire autorisé), retrouver tous les imports directs/dynamiques, appels API/UI, écritures/lectures DB, champs/états, callbacks/boot, tests/scripts et chemins des fonctions à supprimer/fusionner. Inventorier les consommateurs inverses de mandateCitesCurrentQualification, qualificationInspectionRef, READY/readiness, restitutionBlockedReasons, projectCursorTransmission, claimRestitutionPipelineAtomic, restitutionBootAction, qualifyFromStudioFeed et qualifications/dossiers ; vérifier les dépendances partagées avec Git direct et continuité Nora. Fournir dans le pack la matrice finale mécanisme → consommateurs → disposition → garantie → test/exit, et le périmètre exact des changements. Aucun retrait avant fermeture. Si dépendance non résolue affectant autorité, persistance, contrat/API ou capacité, STOP avant édition concernée et retour Morris ; pas de contournement.

La preuve de sortie doit démontrer les trois axes, l'absence de régression des garanties conservées et la simplification réelle : règles/branches mortes effectivement retirées, aucune nouvelle mécanique concurrente, analyse du diff et des consommateurs, build, tests intégrés et navigateur isolé si possible. C1–C4 LIVE et collecte nominale restent à qualifier en RECETTE après GO de promotion. Source DEV complète publiée sur branche autorisée, SHA/arbre vérifiés et handoff FULL mono-cycle requis selon template v2.6. Aucun LIVE, effet métier, nouvelle tentative, changement RECETTE, migration, PR/merge, release ou ADOPTED sans GO approprié. Préserver le fichier local déclaré et les preuves S2/V2.

## 16. Traçabilité documentaire

V0.2 : arbitrages et inventaire approfondi validés en orientation, publication directe autorisée par Morris après la première revue. Dossiers associés : architecture conducteur cognitif, contrat technique Travail avec Nora, spécifications D6/D7/D8/D9 et suivi du macro-lot. Aucun nouveau gate méthodologique ; fermeture technique de l'inventaire exigée par SEF-05 dans le lot. Main, SEF, Roadmap et décisions historiques non modifiés. Le statut de l'exhaustivité, de la dernière tentative locale, du runtime et des preuves LIVE demeure explicite. Revue du dossier puis GO de construction distinct attendus.

## 17. Consolidation as-built — sortie de construction et frontières de qualification

CLOTURE DE CONSTRUCTION AVEC RÉSERVES — 12/12/2026. Morris valide la consolidation documentaire et demande la préparation de la promotion RECETTE et de la reprise fonctionnelle dans un nouveau chat. Pas de preuve LIVE nouvelle, pas de réception N05–N06, pas de merge ni ADOPTED. Le registre est clos pour le suivi des corrections DEV de ce lot ; les limites de preuve restent ouvertes en qualification, et un écart observé peut rouvrir l'entrée concernée.

Source technique : [d7ee47c5](https://github.com/mcleland147/sfia-workspace/commit/d7ee47c50eaa0afa68ae907fcf4ba34ec06bf31f), arbre web `498edf90919d6144ff8eb0fa4159a5bbae50c6d2` ; main `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`. Handoff [ae1ae3c6](https://github.com/mcleland147/sfia-workspace/blob/ae1ae3c60ce456ab80bdf35f21007c4bf2ec5607/sfia-review-handoff/latest-chatgpt-review.md), blob `3228123bce21e0a0936a68603d4dd1e0279dc4de`. Revue ChatGPT favorable pour le gate de promotion RECETTE avec réserves. 199 PASS sur 25 suites (14 PostgreSQL, 11 unitaires) et build PASS rapportés par Cursor, non réexécutés par ChatGPT ; navigateur authentifié NOT RUN. RECETTE précédente rapportée `85835e4f` / BUILD_ID `DT6oOOjTFvMJi3tN12JjD`, non observée localement.

Les §§10–16 conservent les arbitrages et le contrat de conception V0.2 ; les mentions d'entrée en construction sont historiques. Cette consolidation ne modifie aucun arbitrage normatif.

| Responsabilité | Fonctionnement as-built au périmètre revu |
|---|---|
| Nora / Pilote / engagement | Une confirmation sur version exacte ; contrôle applicatif au point d'effet, transmission explicite du Oui sur le périmètre autorisé ; pas de seconde autorisation métier générale, pas de réintroduction des obligations v1. Reprise admissible pré-effet : texte historique et empreinte conservés jusqu'à l'adaptateur ; pas de redispatch incertain. |
| Git direct et délégué | Autorité Git directe Studio conservée ; Cursor exécute les opérations du mandat sous permissions réelles. Rapport original et références minimales sfia-git-piece si publication effective ; compatibilité v1, union par dépôt/SHA/chemin, refus de sélection ambiguë, existence distincte de provenance/conformité. |
| Protection de consultation | Dépôt retourné ≠ droit courant ; contrôles access=current sur collecte, projection, handoff, lectures D8 et qualification. Rapport SDK autorisé indépendant des droits Git ; retrait des contenus protégés des réponses HTTP dont dispatch terminal, verdict historique null si non autorisé ; SDK_ONLY ne confère pas d'accès workspace. Filtre commun avant troncature, confinement et contrôles spécifiques conservés. Stockage historique préservé. |
| Dossier factuel | Rapport Markdown exploitable si corrélé et non rejeté ; rejet/restrictions opposables. Attentes exactes expected/not_planned/unknown ; fichier seulement identifié non assimilé à une consultation. Collecte enregistrée distincte de conclusion via restitutionCompletedAt ; reprise bornée, pas de nouveau run. Dossier accessible sans qualification préalable, version factuelle et continuité existantes. |
| Cognition | Aucun verdict métier automatique à réception ; observation technique de correspondance sans satisfaction heuristique ; qualification historique non réécrite sans nouvel avis. Nora interprète les faits, le Pilote décide. N07 complet hors périmètre. |

Aucune nouvelle couche structurante d'autorité, deuxième collecteur/superviseur ou migration dans les corrections de fermeture. Les garanties d'engagement, STOP, idempotence, persistance et droits effectifs restent opposables. La preuve du comportement réel demeure distincte du fonctionnement statique et des tests SCRIPTED.

Registre de suivi : [registre des anomalies](registre-anomalies-simplification-realisation.md) §8 ; [suivi du macro-lot](suivi-macro-lot.md) §36. Réserves de qualification : les quatre parcours intégrés demandés ne sont pas individuellement démontrés dans le dernier pack ; le nouveau test exerce REMOVED → withdrawn avec lien conservé, handoff injecté, POST dispatch réel et outils D8, mais pas toutes les variantes de manifeste/production/continuité ; OAuth GitHub réel, Nora LIVE, publication et collecte Git réelles, navigateur authentifié et CA07 restent à qualifier. Les scénarios mixtes, interruption/reprise du pipeline et changement de version factuelle disposent de preuves partielles/rapportées, pas d'une fermeture exhaustive indépendante. Filtre de secrets borné, non exhaustif. Handoff publié et vérifié mais FULL incomplet (REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING) ; revue complétée par Git. Aucune fuite réelle reproduite, aucun runtime local observé par ChatGPT.

Dette mineure non bloquante proposée par ChatGPT : (1) helper `gitSourceAccessIsCurrent()` ajouté mais non utilisé dans le diff examiné ; propriétaire intégration Git, sortie lors d'une maintenance utile (réutilisation ou retrait après vérification des consommateurs) ; (2) journal D8 `read_studio_qualification` pouvant indiquer CONSULTED alors que le payload indique FOUND/consulted=false ; propriétaire D8, impact traçabilité, sortie alignement du journal sur la réponse et test ciblé lors d'une maintenance utile, à requalifier si impact constaté en RECETTE. Aucun correctif préventif supplémentaire demandé à ce gate.

**Gate suivant :** mise à disposition RECETTE du SHA technique immuable sous ENV-01, rollback et conservation des données ; qualification N05–N06 sur usage nominal, nouveaux contrats/révisions et historique en lecture seule. Pas de promotion STABLE, pas de réception/adoption anticipée.
