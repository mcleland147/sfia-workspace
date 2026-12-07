# Review Pack — Exclusivité conversationnelle Nora

Date : 07/12/2026, 18:55 CET.
Cycle : 8 — Delivery. Typologie : RUN correctif. Profil : Standard.
Macro-lot : Exclusivité conversationnelle Nora. Complétion du chantier ouvert sur 085283aa.
Mandat Morris : le Pilote converse uniquement avec Nora. Studio exécute et retourne les résultats. Nora formule la réponse. Aucun texte métier Studio dans le corps conversationnel.

## Git Truth

Repository mcleland147/sfia-workspace.
Branche technique fix/next-contract-reliability-experience.
Base observée 085283aa65fc13ae2d8bc2c76ac4ccc3d5a4760c, alignée sur origin.
origin/main 48314eb3f66ce4df7d1b7736196da12d78991cce.
Branche documentaire docs/next-n05-qualification-consolidated d5684df4c72b8ea75f23f1cf2cbe8226bf44f6b9.
RECETTE fix/next-recette-operational-authority d73083369d622f2b01e1cd879d8fe8a784e7c33f.
Review Handoff précédent 82fd3a9e3cc43423e6c1c99fcada2f26947fe51d, blob 4e722f1accbead85266c7125b21b68a2ba6f7f7f.
Worktree de construction sfia-wt-next-contract-reliability. Worktree servi précédent sfia-wt-next-dev-085283aa. Aucune divergence non qualifiée au départ. Porcelain propre avant le commit.

## Sources

SFIA v2.6 depuis origin/main : routing 3315bbae4757ad42255d16cba47d9e32be2a7842, template f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1.
Gouvernance Next lue depuis le dépôt : SEF, roadmap, nommage, environnements, versioning, décisions du 04, 05 et 06 décembre, vision cible, cadrage et suivi du chantier, contrat technique de production native.
Review Handoff précédent lu. L'arbitrage Morris du 07/12 prévaut sur les anciennes restitutions propriétaires.

## Parcours avant

Après la génération de Nora, service.ts ajoutait encore au corps persisté :
- une phrase de refus documentaire ;
- la poursuite cognitive limitée au document AVAILABLE, puis les composeurs ;
- une fence documentaire réinjectée ;
- composePilotageEffectRestitution ;
- composeKnowledgeEffectRestitution ;
- une note d'activité manquée ;
- composePublicationEffectRestitution ;
- appendDocumentEffectAck.
intent-conduction.ts écrivait une phrase de projet créé et un accusé documentaire.
resumeMissionAfterPublicationAuthorize écrivait une restitution de publication composée par Studio.
listMessages projetait les suivis techniques de mission en phrases présentées comme Nora.

## Parcours après

Le corps persisté est le texte de Nora.
S'il n'y a pas de résultat d'opération à lui rendre, ce texte est sa première production.
S'il y en a, un seul appel cognitiveContinueFromFacts reçoit le bloc de faits du tour, sans outil, donc sans nouvel effet. Sa réponse, si elle est complète, remplace le corps.
Si cet appel n'aboutit pas, le texte antérieur reste, restitutionPending est posé sur la projection existante, et l'interface affiche un bandeau distinct. L'effet déjà réalisé n'est pas rejoué.
Les cartes de contrat, l'activité et les documents restent hors du corps.

## Compositions

Supprimées du parcours conversationnel :
- composePilotageEffectRestitution ;
- composeKnowledgeEffectRestitution et knowledgeEffectConversationLines ;
- composePublicationEffectRestitution et ses retraits lexicaux ;
- appendDocumentEffectAck, composeDocumentTurnMessage, formatDocumentEffectAck, reconcileNarrationWithDocumentEffect, hasCompetingTransactionalClaim ;
- appendMissionAck, composeCanonicalMissionRestitution, formatMissionAck ;
- projectMetierMissionMessage ;
- la phrase de refus documentaire, la note d'activité et la réinjection de fence dans le corps.

Conservées hors conversation :
- pilotageEffectActivityFacts et knowledgeEffectActivityFacts, pour l'activité ;
- publicationWriteGate et le type PublicationEffectView ;
- isTechnicalMissionAssistantContent, pour reconnaître un suivi technique historique sans le réécrire en phrase Nora ;
- serializeProposalFence, pour l'intégrité des propositions dans les tests et le parseur, plus dans le corps ;
- le journal d'outils, l'admission, le fencing, l'idempotence.

listMessages ne réécrit pas la base. Un message retenu pour confidentialité ou un suivi technique de mission est renvoyé avec un systemNotice et un contenu vide. L'interface l'affiche comme information système.

## Retour des résultats

applicativeFactsForNora regroupe, en lignes clé=valeur, le document, le pilotage, la capitalisation, la publication, le contrat et un échec d'inscription d'activité.
cognitiveContinueFromFacts réutilise generateNoraReply. Le transport substitué reconnaît le marqueur de faits et produit une restitution à partir de ces lignes. Ce n'est pas une preuve de formulation LIVE.
La reprise après autorisation de publication utilise le même appel. Sans texte de Nora, aucun message assistant n'est ajouté.
La poursuite après création de projet fait de même.

## Interruption

Aucun texte Nora : pas de bulle, bandeau « La réponse de Nora a été interrompue. Vous pouvez reprendre votre échange. »
Nora a parlé, puis la poursuite échoue : sa phrase reste, le bandeau « La restitution de Nora n'a pas intégré le résultat de l'opération. Vous pouvez reprendre votre échange. » est séparé. L'effet confirmé reste.

## Preuves

Déterministes : typecheck CI sans erreur. Tests unitaires des anciens composeurs retargetés vers les faits et l'activité : 76 passés. Un test de portefeuille, statusForOwnedProject, échoue déjà hors de ce diff.
PostgreSQL isolé sfia_next_e2e, transport substitué :
- conversation simple : le corps persisté est exactement le replyDraft du transport ;
- création documentaire : le document V1 est en base, le corps contient documentId, revisionId et revisionNumber=1 issus de cette ligne, et ne contient pas les anciennes annexes ;
- poursuite refusée par STUDIO_NORA_FACTS_CONTINUE=fail : le document reste unique, le texte antérieur de Nora reste, restitutionPending est vrai, un second message ne recrée pas ce document ;
- ouverture de cycle : le corps contient la ligne pilotage et pas une phrase Studio ;
- publication non lancée : le corps contient la ligne publication et pas une annonce de succès ;
- production de contrat, transport SDK substitué du test existant : le corps persisté est « Le contrat {id} est prêt, version 1. », égal à la réponse du second appel, et le contrat V1 est en base. Aucun dispatch Cursor.
Navigateur isolé :3101, session de test locale, compositeur déverrouillé sans forcer le DOM. Le premier envoi n'affiche pas les annexes Studio. Le second, réponse HTTP UNKNOWN, affiche le bandeau d'interruption et conserve le message du Pilote. Captures tests/e2e/artifacts/nora-ownership/.
Quatre tests de révision documentaire de ml4-chat-first et intent-continuity échouent encore : le sceau de titre refuse une proposition dont le titre de heading est l'identifiant du document. Ce sceau n'a pas été assoupli. La création V1, elle, est prouvée.

## Fake / Real

La formulation des preuves est celle du transport substitué ou du SDK de test. Elle démontre que les faits matérialisés arrivent à la frontière cognitive et que le corps persisté est cette réponse. Elle ne prouve pas la qualité LIVE. Aucun essai Nora LIVE n'a été lancé par l'intégrateur.

## Candidat

Tip 7ba76ff7b577b3bfd120612db52737fd52ae704d.
Parent 7ba3f0da32ce85b341c1e2d4ae51691990d11a6d.
Parent de celui-ci 085283aa65fc13ae2d8bc2c76ac4ccc3d5a4760c.
URL https://github.com/mcleland147/sfia-workspace/commit/7ba76ff7b577b3bfd120612db52737fd52ae704d
Arbre 83c017b16eb7c735c6ff77f59fa96caaeb572b91.
Arbre web 784b2ee477032bfa12dc06a4ad6f3f0b80b4326b.
Arbre web/src fe0736418f50356131c6d92b175a9be4a56d3b14.
Build yjQkz7K96qR7t7RuvA6g4.
PID 38400. cwd /Users/morris/Projects/sfia-wt-next-dev-7ba76ff7/projects/sfia-studio-next/web. Port 3100.
Login 200. Portefeuille non authentifié 401. testLoginAvailable false. autoSessionAvailable false.
Modes cursor=LIVE github=REAL lane=DEV.
localhost:3100 renvoie le navigateur vers http://127.0.0.1:3100.

## RECETTE et rollback

RECETTE inchangée : PID 49313, build 9wEaE4oJwCrvn1ofMhYSS, SHA d73083369d622f2b01e1cd879d8fe8a784e7c33f, login 200.
Rollback : arrêter 38400 et servir /Users/morris/Projects/sfia-wt-next-dev-085283aa, SHA 085283aa65fc13ae2d8bc2c76ac4ccc3d5a4760c, build XixpfpCg7rGJNXl7WwGH8.

## Réserves

La formulation LIVE reste à Morris.
La révision documentaire dont le heading de proposition est l'identifiant du document reste refusée par le sceau de titre existant.
Les faits d'activité restent des phrases dans le journal d'activité, pas dans la bulle.
Aucun nouveau moteur cognitif. Schéma 032. Version 0.0.0-dev. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
R24 SUPERSEDED BY MORRIS DECISION. N05 ACCEPTED BY MORRIS WITH RESERVES. N06 NOT AUTHORIZED. AXE E DEFERRED AFTER N06. D06 DEFERRED. R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED.

## Retest Morris

Sur http://127.0.0.1:3100, quelques échanges naturels. Une lecture ou une création doit être expliquée par Nora à partir du résultat réel. Une interruption doit apparaître dans le bandeau, pas dans une bulle qui parle à sa place.
