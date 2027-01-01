# Registre des anomalies — fermeture de la simplification de la réalisation gouvernée

**État courant — 14/12/2026 :** N05–N06 intégrés avec réserves ; N07 reçu globalement avec réserves par Morris (§31), intégré sur main ; CI post-merge PASS (§32). N08 NOT RUN. Les checkpoints précédents sont historiques.

**Note 01/01/2027 — intégration des restitutions, réserve D4 reportée.** Morris a réceptionné les deux restitutions : bilan Portail sans dépôt Git nommé, et bilan Intune après complément D4. Il autorise leur intégration sur `main` dans une seule PR. Le gate de confidentialité D4 du cycle précédent reste FAIL : 16 observations, 11 fuites sur fixtures isolées `sfia_next_e2e`, invariants 2, 3, 4 et 5 en échec. Ces tests ne sont pas requalifiés PASS. L'anomalie D4 n'est pas supprimée. Statut : OPEN — DEFERRED BY MORRIS — NON-BLOCKING FOR INTERNAL USE. Motif : usage interne actuel par Morris et son associé, droits communs, sans cloisonnement entre eux. Réexamen : évolution vers un usage à droits différenciés, ou qualification avant promotion STABLE. Cette décision n'assouplit pas la doctrine générale de sécurité et n'autorise ni STABLE ni ouverture à des utilisateurs aux droits différenciés. Réserves maintenues : Review Handoff métier Intune INCOMPLETE ; libellé de réalisation terminée avec retour partiel ; réserves fonctionnelles du classeur Excel ; finalisation administrative du projet démonstratif ; qualification REAL complète à deux comptes. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

**Note 01/01/2027 — restitution transverse, candidat livré.** Deux incidents RECETTE du 01/01/2027. Le premier, réalisation locale sans Git, a reçu le correctif source-aware `bc8f46d63`. Le second, reporting Intune, restreint un bilan complémenté parce que `subject:` consulté n'était pas résolu. Le candidat `ec1f2775a` résout les références D4 et d'import effectivement consultées, sans réécrire les données historiques.

**Note 17/12/2026 — correction d'implémentation, pas une réécriture de ce registre.** L'outil `read_held_production` est retiré. La lecture d'un fichier Git relève des capacités natives. Les lignes E4 et E8 ci-dessous restent le constat d'entrée de décembre ; elles ne décrivent plus un outil exposé à Nora. Les bilans historiques qui portent la référence `d8:read_held_production:` restent consultables.

Date : 2026-12-12 · V0.1 · R5 / ML5 / finalisation N05–N06.
Statut : périmètre validé par Morris ; fermeture de construction au candidat de ce lot. Les lignes du tableau 2 restent le constat d'entrée. La section 6 porte le résultat. D1 : publication documentaire explicitement autorisée par Morris dans la conversation du 12/12 (« je valide », « tu me fais le document sur Git », puis préparation du prompt). Pas de nouvelle doctrine ni de réception.
Référence auditée : [ef53e981](https://github.com/mcleland147/sfia-workspace/commit/ef53e9811a055669b1a1921117a1f151d38fef3e), branche `fix/next-governed-realization` ; main c2fd6f0551ae396d07a6e1d108a7b906b1702a43 ; RECETTE rapportée 85835e4f, non observée localement par ChatGPT.
Sources : [contrat d'architecture V0.2](contrat-architecture-simplification-realisation.md), §§11–15 ; [suivi du macro-lot](suivi-macro-lot.md), §§31–33 ; D6/D7/D8/D9 ; décisions Morris 05/06/09 et 12 décembre ; [diff cumulé](https://github.com/mcleland147/sfia-workspace/compare/85835e4f7e8a8ba9b704168289eabbda0d274860...ef53e9811a055669b1a1921117a1f151d38fef3e) ; handoff 41bcc45f (196 PASS/25 suites et build rapportés ; navigateur NOT RUN).
Revue ChatGPT : 40 fichiers au différentiel (19 source, 11 tests, 10 docs), principaux propriétaires et consommateurs, 17 routes réalisation. Constats statiques, pas de fuite ni crash reproduit ; dépendances transitives et runtime local non exhaustivement démontrés. Handoff FULL incomplet, complété par lecture Git.

## 1. Résultat et limites

Terminer la simplification déjà validée : après un Oui sur la version exacte, Studio transmet, supervise, reçoit, protège et rend consultables les faits. Nora interprète, Pilote décide. Aucun nouveau contrôle métier Git, collecteur, superviseur, moteur cognitif, table, migration ou refonte UX. Les contrôles existants d'intégrité, d'autorité, d'isolation, STOP, fencing et idempotence restent opposables. Pas de modification des contrats historiques. Pas de régression de la lecture indépendante du rapport SDK, ni de Git direct Studio.

P0 : protection/intégrité bloquante avant promotion ; P1 : fermeture matérielle du lot ou démonstration documentée de non-applicabilité ; R : risque à vérifier, pas automatiquement un développement. Les ID servent à la traçabilité, jamais au nommage des composants. Tous les états ci-dessous sont OPEN à l'entrée.

## 2. Registre de traitement

Chemins relatifs à web/src ; les lignes sont celles du SHA audité. Les corrections sont des résultats attendus, pas une prescription d'abstraction.

| ID / bloc / priorité | Constat et localisation | Résultat et preuve attendus | État |
|---|---|---|---|
| E1 / A / P0 | Projection HTTP `domains/execution/cursor-attempt-service.ts:2749–2875` : dépôt du handoff non autorisé avec production à dépôt explicite ; handoffMarkdown/manifestText peuvent rester dans la réponse. | Filtrer chaque pièce selon sa provenance et les droits courants ; réponse brute HTTP sans contenu interdit, SDK autorisé conservé. | OPEN |
| E2 / A / P0 | `app/api/projects/[projectId]/realization/attempts/[attemptId]/dispatch/route.ts:18` renvoie le résultat brut ; retour terminal idempotent du service L1132–1175. Préexistant. | Réutiliser la projection sûre sur dispatch (y compris retour terminal) et contrôler toutes sorties ; zéro nouvel effet. | OPEN |
| E3 / A / P0 | `domains/conversation/realization-continuity-context.ts:250–361`, `domains/proofs/d8-evidence-read.ts:1152–1231`, `studio-qualification.ts:591–656` : critères/références, verdict, limites ou historique dérivés non systématiquement filtrés après révocation. | SDK_ONLY ne confère pas d'accès à des dérivés Git. Masquer les contenus dont la provenance/autorité n'est pas établie, conserver stockage et historique, vérifier payload HTTP et contexte Nora. | OPEN |
| E4 / A / P0 | `domains/proofs/d8-evidence-read.ts:973–1027` : readHeldProduction restitue texte tronqué sans filtre commun des contenus sensibles ; filtre workspace distinct. Préexistant. | Appliquer les protections existantes avant restitution à Nora, y compris limites, contenu sensible et nature de pièce ; tests négatifs sur réponses effectives. | OPEN |
| E5 / A / P0 | `domains/proofs/d8-evidence-read.ts:362–582` : SDK_ONLY absent des branches de refus workspace ; `studio-qualification.ts:58–90,135–283` : gate base locale potentiellement en retard sur droits effectifs. Chemin incomplet, exploitation non démontrée. | SDK_ONLY n'autorise pas les fichiers ; contrôle de provenance et droits courants via intégration existante, fermeture sûre de l'inconnu, maintien confinement et accès légitimes. | OPEN |
| E6 / A / P0 | `domains/execution/triple-restitution.ts:348–390`, `realization-dossier.ts:95–112` : parse rejeté peut devenir format_incomplete exploitable ; incohérence avec parseStatus et projections. | Markdown libre corrélé autorisé ; rejet explicite, incohérence, secret, taille restent opposables ; aucune copie dérivée du rapport rejeté ni collecte Git depuis celui-ci. Tests parse ambigu/duplicata et accès. | OPEN |
| E7 / B / P1 | `domains/execution/triple-restitution.ts:565–711,715–800` : format minimal se base sur priorRefs plutôt que l'union des pièces v1 collectées dans le même passage. | Fusion par identité dépôt/SHA/chemin, pas de perte ni doublon ni réhabilitation d'une référence rejetée ; test rapport mixte. | OPEN |
| E8 / B / P1 | `domains/proofs/d8-evidence-read.ts:787–1058` : choix par chemin, ambiguïté détectée entre dépôts mais pas nécessairement entre SHA du même dépôt. | Lire l'identité exacte établie ou refuser ambiguïté ; jamais choisir arbitrairement le premier SHA. Tester même chemin à deux commits et deux dépôts ; compatibilité historique sans inventer dépôt. | OPEN |
| E9 / C / P1 | `domains/execution/attempt-observation.ts:170–181`, `cursor-autonomous-restitution.ts:155–180,1577–1638` : PARTIAL + collectedAt peut conclure avant constitution factuelle. | Distinguer collecte et conclusion avec marqueurs existants ; crash entre phases puis reprise bornée, pas de redispatch, pas de boucle sur dossier conclu. | OPEN |
| E10 / C / P1 | `domains/execution/realization-dossier.ts:176–207,270–285` : disponibilité agrégée favorable dès une pièce accessible, autres références en écart. | Faits par référence et complétude cohérente : accessible/inaccessible/rejeté/inconnu, pas de verdict métier ; aucune obligation non prévue inventée. | OPEN |
| E11 / D / P1 | `domains/execution/cursor-autonomous-restitution.ts:503–573,1088–1115`, `domains/conversation/realization-continuity-context.ts:250–325` : évaluation heuristique résiduelle de critères, malgré retrait du verdict automatique. Contradiction avec suivi §32. | Conserver observations et vérifications objectives dûment autorisées ; ne pas convertir présence de jetons en satisfaction métier. Nora apprécie la conformité ; aucune qualification automatique nouvelle. | OPEN |
| E12 / C / P1 | `domains/execution/cursor-autonomous-restitution.ts:1325–1450` : chemin de mise à jour d'une qualification sans avis réellement produit, potentielle réécriture limitsJson. Conséquence conditionnelle, aucune altération observée. | Reprise factuelle sans réécriture de qualification/avis/limites historiques ; preuve comparative des données avant/après, conservation des CAS. | OPEN |

## 3. Risques à instruire dans les mêmes blocs

| ID / bloc | Risque | Critère de fermeture | État |
|---|---|---|---|
| R1 / B | readExact distingue mal existence et contenu disponible (binaire/trop grand) ; cardinalité des fences et projection bornée. | Statuts honnêtes existence/accessibilité/attribution, limites existantes cohérentes, pas de lecture non bornée ni perte silencieuse ; pas de nouveau quota global. | OPEN |
| R2 / C | Relecture Git initialement inaccessible puis accessible sans finalisation/version cohérente. | Retry borné avec dossier actualisé, sans redispatch, respect claims et arrêt des reprises conclues. | OPEN |
| R3 / D | POST qualification et requalification historique subsistent. | Pas de POST automatique à l'ouverture, aucune nouvelle appréciation métier concurrente ; préserver lectures, vérifications objectives et historiques légitimes, sans construire N07. | OPEN |
| R4 / C | Dossier sans qualificationId/snapshot historique : sélection peut ne pas détecter une évolution du dossier factuel. | Détection cohérente de changement via identité/version existantes, sans créer qualification artificielle ou second moteur de snapshot. | OPEN |
| R5 / C | Liste/suivi/bilan/UI peuvent lire des états de disponibilité et d'accès divergents. | Comparer projections effectives des mêmes faits ; préserver cockpit, pas de refonte. | OPEN |

## 4. Quatre ensembles validés, un seul lot

A — Projection/protection (E1–E6) ; B — Intégrité Git (E7–E8, R1) ; C — Conclusion et continuité factuelles (E9–E10, E12, R2/R4/R5) ; D — Exclusivité cognitive (E11, R3). Intégration et tests communs. Aucun nouvel arbitrage métier implicite. Si un résultat est déjà acquis ou un scénario impossible, démontrer le chemin et le test avant de proposer NOT_APPLICABLE ; ne pas modifier inutilement.

## 5. Contrat de preuve et suivi

Parcours intégrés : A rapport seul (Markdown libre et négatifs rejet/secret/incohérence) ; B rapport + Git (minimal, v1, mixte, plusieurs SHA/dépôts, pièces partielles, binaire/taille) ; C révocation (détachement et droits effectifs, toutes projections HTTP dont dispatch terminal, D8/continuity/workspace, qualification historique, SDK préservé) ; D reprise (interruption après collecte, retour d'accès, données historiques intactes, pas de relance Cursor). Vérifier cas positifs et négatifs, concurrence, confirmation unique, transmission historique, STOP, Git direct. Exécuter campagne V0.2 de 27 suites ou justifier explicitement toute différence de couverture, tests supplémentaires et build. Comparer les payloads effectivement exposés ; navigateur authentifié uniquement si harness isolé disponible, sinon NOT RUN motivé. Aucun LIVE/REAL pour cette construction.

Pour chaque E/R, renseigner dans ce registre : état OPEN / IMPLEMENTED / COVERAGE VERIFIED / NOT_APPLICABLE justifié / BLOCKED, source corrigée, test exécuté et résultat, limite éventuelle ; ne pas déclarer BEHAVIOR PROVEN au-delà du périmètre testé ni ADOPTED. Une preuve échouée ou manquante reste visible. Cursor renseigne les résultats de construction et ChatGPT revoit au SHA publié ; Morris décide des gates suivants.

Sortie : source DEV publiée et relue au SHA exact sous mandat borné, documentation as-built et registre synchronisés, review pack FULL + handoff canonique vérifié. Réception DEV et promotion RECETTE distinctes. Pas de mutation RECETTE, reprise Procura/S2/V2, PR, merge, release, migration, changement de configuration LIVE ni N07. R5 IN PROGRESS ; ML5 OPEN ; N05 FINALIZATION IN PROGRESS ; N06 RECEPTION NOT GRANTED ; N07 DEFERRED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## 6. Fermeture de construction — 12/12/2026

Campagne : 25 suites du contrat V0.2, 197 PASS. Build de production PASS. Navigateur authentifié NOT RUN : le harness existant active un login de test, non autorisé sur DEV ni RECETTE. Les deux suites qui séparent 25 de l'annonce antérieure « 27 » ne sont pas nommées dans le handoff `41bcc45f` ; la liste exécutée est celle du contrat d'architecture V0.2, section 12.

| ID | Résultat | Preuve | Statut |
|---|---|---|---|
| E1 | Le markdown et le manifeste du handoff ne sortent que si le dépôt du handoff est autorisé. Une production d'un autre dépôt ne les conserve pas. | `presentLiveForConsultation` ; C4 « does not return a sensitive production » | COVERAGE VERIFIED |
| E2 | POST dispatch passe par `presentCursorResultForPilot`, y compris le retour terminal. | route dispatch ; même projecteur que stop et reconcile | IMPLEMENTED |
| E3 | Sans droit Git, les critères, écarts et limites dérivés ne sont pas rendus. Le verdict détaillé non plus. Le stockage n'est pas réécrit. | `structuredReading`, `readStudioQualification`, `presentStoredQualification` | IMPLEMENTED |
| E4 | `readHeldProduction` applique `restrictIncomingContent` avant le texte rendu à Nora. Un secret ou un dépassement ne renvoie pas de contenu. | lecture D8 | IMPLEMENTED |
| E5 | `SDK_ONLY` refuse la lecture workspace. Le rapport SDK ne donne pas ce droit. | `readAttemptWorkspaceFile` | IMPLEMENTED |
| E6 | Un rejet explicite ou un dépassement reste `rejected`. Un Markdown sans JSON reste `format_incomplete` exploitable. Aucune fence n'est lue sur un rapport rejeté. | collecteur ; parcours A | COVERAGE VERIFIED |
| E7 | Les pièces v1 du passage et les fences sont unies par dépôt, SHA et chemin. Une référence rejetée n'est pas réhabilitée. | `collectTripleRestitution` | IMPLEMENTED |
| E8 | Deux SHA ou deux dépôts pour le même chemin sont refusés, sans prendre le premier. | `readHeldProduction` | IMPLEMENTED |
| E9 | `collectedAt` ne conclut plus le dossier. `restitutionCompletedAt` le conclut. Un crash entre les deux reprend par `qualify`, sans redispatch. | tests boot et `restitutionCollectionConcluded` | COVERAGE VERIFIED |
| E10 | Une référence inaccessible, rejetée ou non observée empêche de déclarer la production complète. | `realization-dossier.test.ts` | COVERAGE VERIFIED |
| E11 | Une correspondance de contenu reste une observation technique. `verified` n'est plus vrai pour cette heuristique. | `buildVerifiedEvidenceFromWorkspace` | IMPLEMENTED |
| E12 | Sans avis Nora produit, la qualification historique n'est pas réécrite. | transaction d'avis, saut si markdown absent | IMPLEMENTED |
| R1 | Un binaire ou un fichier trop grand est identifié, pas consulté, et ne boucle pas comme une lecture inaccessible. | `CONTENT_PRESENT_NOT_CONSULTABLE` | IMPLEMENTED |
| R2 | Une pièce inaccessible reste reprise. Le boot ne rejoue pas un dossier déjà conclu. | `restitutionGitPiecesRetryNeeded`, boot | COVERAGE VERIFIED |
| R3 | L'ouverture du dossier ne poste pas de qualification. Le POST explicite historique reste. N07 n'est pas construit. | parcours A, aucune ligne automatique | COVERAGE VERIFIED |
| R4 | Le rattachement de conversation inclut la version factuelle du dossier, sans qualification artificielle. | `realizationSelectionBinding` | IMPLEMENTED |
| R5 | Le suivi reçoit les références individuelles. Une production attendue incomplète n'est plus affichée comme complète. | `projectRealizationFollowup` | IMPLEMENTED |

Limite commune : pas de preuve navigateur authentifiée, pas de Nora LIVE, pas de Git réel. Le contenu accessible n'est pas une attribution à Cursor.

## 7. Fermeture résiduelle — revue de 24db0933 — 12/12/2026

GO Morris : un dépôt retourné n'est pas un droit courant. Le rapport SDK reste lisible. Le dossier ne déclare pas consulté un fichier seulement identifié.

| ID | Fermeture | Preuve | Statut |
|---|---|---|---|
| E1 | `presentLiveForConsultation` n'autorise handoff, manifeste et productions que si `access === "current"`. | Test intégré : `listProjectGitSources` renvoie `withdrawn` après statut REMOVED, lien conservé ; GET et POST dispatch ne contiennent plus le marqueur du handoff ; le rapport SDK reste. | COVERAGE VERIFIED |
| E3 | `readStudioQualification` ne renvoie plus le champ `verdict` lorsque le droit Git n'est pas établi. La continuité ne rend pas les critères dérivés. | Le même test : `verdict` null et marqueur absent du JSON. | COVERAGE VERIFIED |
| E4 | Le workspace passe par `restrictIncomingContent` avant toute troncature, en plus du refus binaire et de clé privée. | Le même test : `api_key=syntheticmarker123` refusé, absent du payload. | COVERAGE VERIFIED |
| E5 | `studioRepositoryGate` confirme le droit auprès de `listProjectGitSources`. `SDK_ONLY` refusait déjà le workspace. Une provenance scriptée ne passe pas un retrait. | Le retrait REMOVED rend le gate non courant. Le rapport SDK du test reste consulté. | COVERAGE VERIFIED |
| E10 | Une référence `received` n'est plus une production complète. | `realization-dossier.test.ts` : fichier identifié non consultable → dossier partiel. | COVERAGE VERIFIED |
| R1 | Le collecteur distinguait déjà binaire et trop grand. Le dossier et le suivi convergent. Pas de nouveau quota. | Test unitaire de disponibilité. Le retry ne vise que `inaccessible`. | COVERAGE VERIFIED |
| E2 | POST dispatch terminal idempotent passe par la projection. | Le test withdrawn appelle la route réelle et vérifie le JSON. | COVERAGE VERIFIED |
| E6 E7 E8 E9 E12 R2 R4 R5 | Non rouverts. Les suites C4, C21, C22, dossier, suivi et analyse restent vertes, y compris parcours A/B, reprise de pièce inaccessible et absence de verdict automatique. | 25 suites, 199 PASS. | COVERAGE VERIFIED au périmètre de ces suites |

Limite : le retrait scripté est le statut REMOVED conservant le lien, ce que `listProjectGitSources` classe `withdrawn`. Un OAuth réel n'a pas été exercé. Le filtre de secret n'est pas exhaustif.

## 8. Clôture documentaire du registre — revue ChatGPT et décision Morris

CLOTURE DE CONSTRUCTION AVEC RÉSERVES — 12/12/2026. Morris valide la consolidation documentaire et demande la préparation de la promotion RECETTE et de la reprise fonctionnelle dans un nouveau chat. Pas de preuve LIVE nouvelle, pas de réception N05–N06, pas de merge ni ADOPTED. Le registre est clos pour le suivi des corrections DEV de ce lot ; les limites de preuve restent ouvertes en qualification, et un écart observé peut rouvrir l'entrée concernée.

Source technique : [d7ee47c5](https://github.com/mcleland147/sfia-workspace/commit/d7ee47c50eaa0afa68ae907fcf4ba34ec06bf31f), arbre web `498edf90919d6144ff8eb0fa4159a5bbae50c6d2` ; main `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`. Handoff [ae1ae3c6](https://github.com/mcleland147/sfia-workspace/blob/ae1ae3c60ce456ab80bdf35f21007c4bf2ec5607/sfia-review-handoff/latest-chatgpt-review.md), blob `3228123bce21e0a0936a68603d4dd1e0279dc4de`. Revue ChatGPT favorable pour le gate de promotion RECETTE avec réserves. 199 PASS sur 25 suites (14 PostgreSQL, 11 unitaires) et build PASS rapportés par Cursor, non réexécutés par ChatGPT ; navigateur authentifié NOT RUN. RECETTE précédente rapportée `85835e4f` / BUILD_ID `DT6oOOjTFvMJi3tN12JjD`, non observée localement.

| Entrées | Disposition consolidée | Qualification |
|---|---|---|
| E1, E2, E3, E4, E5 | Contrôles de consultation par droit courant, projection dispatch, protection historique, workspace et filtre commun | IMPLEMENTED ; COVERAGE VERIFIED au périmètre des tests et revue statique, sans généralisation à OAuth réel |
| E6, E7, E8 | Rapport rejeté distinct du Markdown libre ; coexistence des formats ; lecture Git sans choix ambigu | IMPLEMENTED ; revue favorable, preuves intégrées complémentaires non entièrement individualisées |
| E9, E10, E12 | Conclusion distincte de collecte ; références non consultables visibles ; qualification historique non réécrite sans avis | IMPLEMENTED ; tests de transition/disponibilité et couverture rapportée ; crash/reprise complet non attesté |
| E11 | Observation technique sans satisfaction métier heuristique | IMPLEMENTED ; revue favorable |
| R1 | Existence distincte de consultation, limites de collecte | Instruit ; couverture au périmètre testé, cardinalité/limites non exhaustivement démontrées |
| R2, R4, R5 | Reprise de pièce, version factuelle, cohérence des projections | Instruits ; couverture rapportée/partielle, à confirmer selon impact en qualification |
| R3 | Pas de verdict automatique dans le flux nominal, usages explicites historiques conservés | Instruit ; favorable au périmètre examiné |

Toutes les 17 entrées ont été traitées/instruites ; cette clôture ne transforme pas les risques ou preuves manquantes en BEHAVIOR PROVEN. Les sections antérieures restent historiques. Réserves de qualification : les quatre parcours intégrés demandés ne sont pas individuellement démontrés dans le dernier pack ; le nouveau test exerce REMOVED → withdrawn avec lien conservé, handoff injecté, POST dispatch réel et outils D8, mais pas toutes les variantes de manifeste/production/continuité ; OAuth GitHub réel, Nora LIVE, publication et collecte Git réelles, navigateur authentifié et CA07 restent à qualifier. Les scénarios mixtes, interruption/reprise du pipeline et changement de version factuelle disposent de preuves partielles/rapportées, pas d'une fermeture exhaustive indépendante. Filtre de secrets borné, non exhaustif. Handoff publié et vérifié mais FULL incomplet (REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING) ; revue complétée par Git. Aucune fuite réelle reproduite, aucun runtime local observé par ChatGPT.

Dette mineure non bloquante proposée par ChatGPT : (1) helper `gitSourceAccessIsCurrent()` ajouté mais non utilisé dans le diff examiné ; propriétaire intégration Git, sortie lors d'une maintenance utile (réutilisation ou retrait après vérification des consommateurs) ; (2) journal D8 `read_studio_qualification` pouvant indiquer CONSULTED alors que le payload indique FOUND/consulted=false ; propriétaire D8, impact traçabilité, sortie alignement du journal sur la réponse et test ciblé lors d'une maintenance utile, à requalifier si impact constaté en RECETTE. Aucun correctif préventif supplémentaire demandé à ce gate.

**Sortie :** registre de construction clos avec réserves ; prochain gate : promotion du SHA technique revu dans RECETTE, puis qualification fonctionnelle N05–N06. Les anomalies éventuelles en RECETTE sont enregistrées avec SHA/build, attendu/observé, preuve, impact et retest ; rouvrir une entrée existante si même cause. Aucun rejeu automatique de S2, V2 ou Procura.

## 9. Finalisation après S1–S4 — registre courant (12/12/2026)

Sources : [décision Morris](../../../governance/decisions/2026-12-12-restitutions-obligatoires-et-lecture-progressive.md), [architecture §18](contrat-architecture-simplification-realisation.md), [suivi §37](suivi-macro-lot.md), [investigation Git](https://github.com/mcleland147/sfia-workspace/blob/22dac712c812f87b65af892bfb4c7621e838fd24/sfia-review-handoff/latest-chatgpt-review.md). Référence runtime RECETTE d7ee47c5 / ZXv-czGJ0corKYJr7uemN, non modifiée. Le candidat DEV de ce lot implémente LECT-01 à LECT-04, S4-ARB-01, S1-OBS-01/02, UX-01 (CSS), UX-02 (consigne et rendu Markdown déjà présent), 24-R3 (fait applicatif après persistance) et S4-OBS-01 (en-tête de suivi). S4-OBS-02/03 restent une réserve : activités fournisseur non réécrites, doublons consécutifs identiques retirés à l'affichage. IDs de suivi, pas noms produit. Réception non prononcée.

| ID | Constat / portée | Action et exit proof |
|---|---|---|
| 24-R3 | S2 : contrat V2 enregistré, Nora affirme ne pas disposer du texte et demande au Pilote de le fournir. Symptôme historique récurrent, cause non établie. | Reproduire et corréler ownership, persistance, contexte et restitution ; après enregistrement, Nora dispose des faits/lecture autorisée, réponse fidèle, aucun nouvel enregistrement induit. |
| UX-01 | Compositeur : scrollbar horizontale recouvre le placeholder et intercepte focus/clic. | Supprimer la barre intrusive, garder scroll horizontal utile, focus/caret/sélection/saisie/envoi ; vérifier navigateur DEV. |
| UX-02 | Instructions techniques développées en blocs insuffisamment structurés. | Nora structure naturellement selon le besoin (titres, paragraphes, listes), rendu Markdown et hiérarchie fidèles, pas de template rigide ni modification du texte canonique transmis ; historique intact. |
| S1-OBS-01 | Contrat attend rapport final mais affiche SDK non prévu. | Aligner les attentes et projections pour les nouvelles versions ; rapport/handoff attendus, productions selon mission, aucune fausse disponibilité. |
| S1-OBS-02 | « format non figé, révision requise » discordant avec confirmation accessible. | Éliminer l'injonction injustifiée ; conserver vérification de version et protections effectives, pas de format v1 obligatoire ni révision automatique. |
| S4-OBS-01 | Pendant run, en-tête « Contrat d'exécution » et transmission non établie malgré réalisation en cours. | Identifier projection/source de vérité ; distinguer état fournisseur, transmission attestée/non attestée et phase, afficher sans contradiction ni inventer d'attestation. |
| S4-OBS-02 | Observation temporairement indisponible pendant le run. | Investigation ciblée des transitions/fraîcheur ; corriger seulement défaut établi ; conserver état stable et expliquer incertitude, aucun nouveau superviseur. |
| S4-OBS-03 | Activités génériques répétées. | Améliorer si données SDK le permettent ; pas de détails inventés, pas de réarchitecture pour un libellé. |
| LECT-01/02 | D8 sans suite, lecteurs hétérogènes. | Défaut/max 64k commun, demande inférieure, offset/progression/identité/couverture, D4/Git inchangés nominalement. |
| LECT-03 | D8 contrôle restant >0 puis charge après retour ; dépassement résiduel possible. | Borner avant réponse, métadonnées comprises, tests négatifs et comptage exact, budgets globaux inchangés. |
| LECT-04 | Couverture cumulée et poursuite intergénération non démontrées. | Tests reproductibles ; capitaliser sur continuation existante, annoncer limites réelles ; aucun moteur neuf. |
| S4-ARB-01 | Nouvelle décision Morris : rapport et handoff systématiques, productions métier conditionnelles. | Une seule matérialisation des obligations, mandat handoff distinct de mutation métier, nouvelle version exacte, trois rubriques, collecte/protection existantes et non-régression historique. |

REST-01 (transport volumineux), REST-02/03 (hausse de plafond/stockage), REST-04 (fusion de contenus Git dans rapport), REST-05 (retrait de structures) : pistes de fusion abandonnées, pas de travaux correspondants. Protections existantes conservées ; les faits d'investigation ne sont pas effacés.

Exit global : tests déterministes et intégrés ciblés, preuves DEV exactes, source publiée et handoff FULL, revue indépendante. Browser/REAL non exécutés explicitement réservés. RECETTE actuelle inchangée, retests et réception après GO distinct. Pas de N07, PR/merge/adoption.

## 10. Revue indépendante ea1e7eb9 et arbitrage Morris — 12/12/2026

Références : décision du 12/12 §5, contrat d'architecture §19, handoff 067c4b2e. Le correctif de ce lot traite LECT-03, LECT-04, S4-ARB-01 et 24-R3 dans le code. L'instruction transmise à Cursor est alignée sur `role: review-handoff`. Pas de chantier de rétrocompatibilité des anciens contrats. Réception non prononcée. S4-OBS-02 reste une réserve de fraîcheur fournisseur. Pas de réouverture des sujets abandonnés.

| Entrée | Écart résiduel et exit |
|---|---|
| LECT-03 | Bornage du payload complet non appliqué à tous les nouveaux lecteurs (contrat et synthèse sujet). Utiliser la mécanique existante avant retour, métadonnées comprises ; preuves de budget résiduel. |
| LECT-04 | Suite D8 sans empreinte admise sur certains lecteurs ; synthèse sujet susceptible de changer de révision. Préserver identité exacte et couverture ; vérifier les chemins réels et continuité existante. |
| S4-ARB-01 | Obligations matérialisées mais incompatibilités Git sémantiques subsistent ; nouveau choix Morris : mandat unique, Nora décide, pas de règles read/mutate/none ni seconde autorisation. Référence handoff minimale identifiable/collectée distinctement des productions ; tests de contrat/transmission/réception et historique. |
| 24-R3 | Note applicative ajoutée mais continuation peut remplacer le message. Corriger la cause réelle dans le chemin existant et fournir preuve post-persistance ; LIVE encore NOT RUN. |
| UX-01/02, S1/S4 | Corrections en code à confirmer sur parcours ; fraîcheur fournisseur non démontrée. Retests ciblés, pas de nouveau superviseur. |

LECT-01/02 : plafond 64k et pagination implémentés statiquement, réserves ci-dessus. Review Pack précédent incomplet malgré publication distante conforme ; prochain pack FULL doit couvrir toutes créations et modifications, y compris tests et docs. Aucun statut de clôture anticipé.

## 11. Continuité post-persistance et restitutions connues — 12/12/2026

Preuves d'entrée sur `33c4cb39` : S0 PASS ; S1 PASS avec préparation des restitutions discordante ; S2 PASS avec 24-R3 ; S3 PASS Morris ; S4 et S5 comportements LIVE prouvés sur les tentatives citées au suivi §39 ; S7 PASS utilisateur, sans vérification DB indépendante. S6 / CA07 LIVE DEFERRED BY MORRIS, NOT RUN. STOP inchangé.

| Entrée | Cause et correction de ce lot |
|---|---|
| 24-R3 | La continuation transmettait la version et n'attachait pas `read_project_contract`, parce que `generateNoraReply` n'avait pas de `toolScope`. La continuation reçoit maintenant l'identité du projet et les lecteurs existants. L'outil d'enregistrement n'est pas attaché. Le plafond reste 64 000 caractères. |
| Préparation | La consigne disait de ne pas ajouter les obligations de restitution. Nora inventait alors des exclusions qui contredisaient le handoff matérialisé ensuite. La préparation connaît le rapport SDK et le Review Handoff comme dus, sans recopier leur texte et sans les interdire. `projectDeliverables` distingue le livrable projet. |
| Continuité factuelle | Les lecteurs D8 exigeaient un `attemptId` déjà fourni. Une conversation ordinaire peut lister les réalisations du projet puis lire une tentative nommée. Aucune tentative n'est choisie en cas d'ambiguïté. La disponibilité n'est pas la conformité. N07 n'est pas construit. |
| Présentation | L'absence de manifeste n'affiche plus une exigence. Un manifeste historique enregistré reste visible. Les trois rubriques restent. |

Réception N05–N06 non prononcée. S4-OBS-02 reste une réserve. Aucun rejeu des réalisations S4 et S5.

## 12. Réserves de réception N05–N06 — 13/12/2026

Morris reçoit N05–N06 avec réserves et décide d'avancer vers N07 après consolidation/intégration. Candidat RECETTE fe90fc85, build CFfpaMBzm6E9HZ0O0Z2fd. [Qualification et décision](suivi-macro-lot.md#40-réception-fonctionnelle-n05n06-avec-réserves--13122026). Les constats §9–11 restent historiques ; les statuts suivants gouvernent le suivi des réserves, sans nouvelle doctrine ni correction code.

| Entrée | État à réception, impact | Propriétaire fonctionnel / suite et condition de sortie |
|---|---|---|
| 24-R3 | OPEN ACCEPTED RESERVE. Comparaison V1/V2 fonctionnelle RT01, mais annonce V1 d'écriture non confirmée malgré enregistrement. | Conversation/continuité Nora, N07–N08 : restitution fidèle du fait et du contenu enregistré, sans révision induite ; preuve en usage naturel. |
| S1-OBS-01 / S4-ARB-01 | OPEN ACCEPTED RESERVE. Rapport/handoff et collecte LIVE prouvés S4/S5 ; RT01 exclut encore commit/push/publication alors que le Pilote n'a exclu que le code métier. | Préparation cognitive Nora, N07–N08 : établir la cause réelle de la contradiction, obtenir un contrat naturel cohérent ; aucun nouveau moteur de règles Git ni seconde autorisation. Ne pas exécuter un contrat contradictoire tel quel. |
| Restitution formelle du handoff (RT02) | OPEN ACCEPTED RESERVE. Handoffs S4/S5 accessibles, statut INCOMPLETE rapporté par Nora. Le code vérifie 18 titres Markdown exacts (restitution-format.ts / triple-restitution.ts), dont référence manifeste non obligatoire ; divergences de titres constatées dans les pièces Git. Cause précise de chaque statut stocké non vérifiée en DB. | Collecte/projection des preuves, N07 : supprimer l'exigence formelle artificielle, distinguer disponibilité, intégrité, contenu utile et qualification. Préserver droits, corrélation et identités ; pas de réécriture historique. |
| S4-OBS-02/03 | OPEN ACCEPTED RESERVE. Fraîcheur et progressivité fournisseur non démontrées sur toute la durée ; états terminaux cohérents. | Supervision / chantier transverse observabilité après qualification, seulement impact avéré ; preuve sur activité réellement observée, aucun superviseur neuf. |
| CA07 / S6 | DEFERRED BY MORRIS — LIVE NOT RUN. STOP existant inchangé, pas de preuve LIVE. | Supervision / futur GO Morris ciblé si utile ; observation interruption réelle, résultats partiels et état exact, pas une fin naturelle ; pas de rollback automatique. |
| TypeScript global | OPEN ACCEPTED RESERVE. Build et 130 tests ciblés PASS rapportés ; tsc global erreurs sur tests dites préexistantes, non vérifiées. | Qualité technique : établir le différentiel des diagnostics et corriger si impact CI/intégration ou maintenance utile. Ne pas contourner CI. |
| LECT-01 à 04 | IMPLEMENTED / couverture déterministe ciblée, consultation RT01/RT02 favorable ; lecture longue et couverture exhaustive LIVE non exercées, limites de faible budget/pagination qualification restent réservées. | Lecteurs existants : preuve de continuité et budget sur usage naturel pertinent, pas de nouveau moteur ni 250k ni hausse budget. |
| UX-01/02 / S1-OBS-02 / S4-OBS-01 | Favorables sur les parcours observés : compositeur visuellement corrigé, structuration globalement meilleure mais irrégulière, absence de révision artificielle et état terminal cohérent. | UX/contrats : maintien en usage nominal ; aucune refonte. Le manifeste absent n'est plus présenté comme exigence dans le correctif fe90fc85 ; vérification visuelle de ce point non individualisée dans RT01/02. |

Les anciennes dettes mineures §8 et les réserves transverses de ML5 restent ouvertes selon leur condition de sortie. Aucun nouveau chantier de rétrocompatibilité, fusion SDK/handoff, transport volumineux, STOP ou hardening général. Réception avec réserves ≠ résolution des anomalies ≠ ADOPTED. N07 prochaine capacité après intégration Git, pas de GO construction N07/N08.

## 13. Cycle 1 N07 — consultation autonome — 13/12/2026

Le GO de construction du cycle 1 ne ferme aucune réserve du §12. La lecture d'une réalisation, d'une décision et d'une trajectoire est ajoutée au parcours ordinaire. Le contrôle formel du handoff métier reste différé au cycle 2. Le bilan canonique n'est pas lu comme une pièce nouvelle : sa persistance n'existe pas encore. CA07 LIVE reste NOT RUN.

La régularisation du même cycle relie l'extension à une limite de lecture constatée, fait tenir les métadonnées dans la page, et débite les index. Elle ne ferme pas les réserves ci-dessus.

## 30. Cycle 4 N07 — 14/12/2026

Les deux réserves UX du lot B sont traitées : boutons d'inventaire alignés à droite, cinq accès sur une ligne à 620 px, repli sur deux lignes à 360 px sans débordement de page. Le constat visuel est une fixture de mise en page, pas une session Procura.

Une même référence avec une autre empreinte reste visible. Une empreinte de contenu divergente ou non établie n'est pas attribuée au rapport SDK ni au handoff actuellement détenu. Une référence historique sans empreinte reste rattachée par l'identifiant. COG-01 n'est pas rejoué. La réception globale N07 reste à Morris.

## 29. Identité des pièces N07 — 13/12/2026

Une consultation d'une autre pièce n'est plus attribuée à la pièce affichée. COG-01 reste accepté sur le scénario Procura observé. Revue visuelle finale encore à faire par Morris.

## 28. Finition de lecture N07 — 13/12/2026

Largeur, navigation et arbre ajustés. Les tests non structurés ne sont plus dits absents. La consigne de rédaction concerne les futurs bilans. Revue visuelle de session encore à faire par Morris.

## 27. Régularisation UX N07 — 13/12/2026

Identité Git ambiguë non ouverte. Classification lexicale des noms retirée. Références Nora séparées des tests. Revue visuelle de session encore à faire par Morris.

## 26. Lot UX/UI N07 — 13/12/2026

Présentation du bilan alignée sur la référence HTML V0.14. La session Studio authentifiée reste à confirmer. RECETTE non promue.

## 25. Régularisation N07 — 13/12/2026

Permission de lecture distincte de l'absence. Annonce d'enregistrement séparée du texte cognitif. Références Nora hors de la ligne des tests. UX-01 à UX-05 non fermées. CA07 LIVE NOT RUN.

## 24. Lot technique N07 — 13/12/2026

L'ouverture du projet ne relit plus le bilan une fois par message. Une annonce d'enregistrement prématurée ne reste pas dans la réponse finale. UX-01 à UX-05 ne sont pas fermées. CA07 LIVE NOT RUN.

## 23. Consolidation finale N07 — 13/12/2026

Une référence workspace sans tentative source ne devient pas autorisée parce que le bilan appartient au projet. Le fichier identifié suit le droit de dépôt et l'empreinte s'il est encore présent. CA07 LIVE NOT RUN. TRA-01 reste hors lot.

## 22. Consolidation N07 — 13/12/2026

Le suivi confondait une enveloppe `{ reading }` avec une absence. Une lecture restreinte ne renvoie plus l'analyse. Décisions, trajectoires et fichiers d'espace sûrs ont un propriétaire. TRA-01 reste hors de ce lot. CA07 LIVE NOT RUN.

## 21. Restitution des références D8 — 13/12/2026

Le repli restrictif reste. Les quatre familles de l'incident sont résolues vers leurs objets et leurs droits. Une production dont le chemin n'est pas celui de la tentative, une empreinte divergente ou un outil inconnu restent restreints. CA07 reste LIVE NOT RUN.

## 20. Remédiation UX N07 — diagnostic du masquage — 13/12/2026

L'UX rejetée sur `3592043f2` est reprise dans la composition des écrans. Le masquage de la réponse de `tcmd_8d159254` n'est pas une absence de bilan : la ligne canonique et le texte assistant sont en base. Les références consultées `d8:` tombent dans le repli restrictif. Cette cause n'est pas corrigée dans ce lot. CA07 reste LIVE NOT RUN.

## 19. Livraison RECETTE N07 — 13/12/2026

La revue de `5f239469` laissait deux écarts. Une réponse reformulée n'était protégée que par une correspondance de chaînes. Une pièce ouverte ne portait pas la tentative. Les deux sont repris sur les mécanismes existants. La base RECETTE n'a pas été migrée. CA07 reste LIVE NOT RUN.

## 18. Cycle 3 N07 — parcours du bilan — 13/12/2026

Le bail de restitution échouait parce que l'état planté conservait `restitutionCompletedAt` d'une tentative déjà close. La fixture retire ce marqueur pour un état intermédiaire réel. Le runtime ne rouvre pas une restitution close. Les droits dérivés couvrent Git, les documents du projet et le contrat exact, en plus des autres réalisations. CA07 / S6 reste LIVE NOT RUN.

## 17. Cycle 2 N07 — finalisation ciblée — 13/12/2026

La revue de `bcd5b286` laissait quatre écarts. L'admission transmise par l'appelant n'était pas relue. Une restriction de contenu était rendue comme une absence d'effet. Les sources d'un complément ou d'une rectification n'étaient pas ajoutées, et leurs droits n'étaient pas réévalués. Les projections attendaient encore des faits fournis par l'appelant. Ces quatre points sont repris sur les services existants. CA07 / S6 reste LIVE NOT RUN. Le cycle 3 n'est pas ouvert.

## 16. Cycle 2 N07 — régularisation finale — 13/12/2026

L'écriture refuse une production qui ne correspond pas à l'admission du tour. Le rejeu d'un tour UNKNOWN retrouve le bilan déjà commis. Un porteur ancien, avec les marqueurs d'avant `STUDIO_JUDGMENT:ABSENT`, n'est pas un jugement. La lecture d'un handoff détenu dépasse 300 000 caractères par extension de la même pièce. CA07 / S6 reste LIVE NOT RUN.

## 15. Cycle 2 N07 — régularisation — 13/12/2026

Le marqueur `STUDIO_JUDGMENT:ABSENT` empêche de lire une ligne de bilan comme une qualification. Un verdict historique, y compris INDETERMINATE, reste. L'ancienne attache d'analyse et la requalification ne remplacent plus le markdown du bilan. L'écriture exige le contrat enregistré et le jeton du tour. Le rejeu d'un complément ne dépend plus de l'empreinte des cinq textes. CA07 / S6 reste LIVE NOT RUN.

## 14. Cycle 2 N07 — bilan canonique — 13/12/2026

Le cycle 2 enregistre le bilan dans la ligne D8 existante, après propriété du tour confirmée. Aucune migration. INDETERMINATE n'est pas présenté comme un verdict lorsque le marqueur de bilan est présent. Un verdict historique réel reste lisible. RT02 : les 18 titres ne classent plus le handoff incomplet ; l'identité, la disponibilité et l'intégrité restent exigées. La relecture naturelle des handoffs S4 et S5 n'est pas rejouée. 24-R3, au périmètre du bilan : le message reprend la synthèse enregistrée, sans second appel. CA07 / S6 reste LIVE NOT RUN. LECT-01 à 04 : la continuation D8 est raccordée ; la lecture naturelle au-delà de 300 000 caractères reste NOT RUN. Réception non prononcée.

## 31. Réception globale N07 — registre courant (14/12/2026)

**N07 ACCEPTED WITH RESERVES — MORRIS FINAL ACCEPTANCE, 14/12/2026.** Lot A, lot B et cycles 1–4 reçus avec réserves. Candidat [b32517a5](https://github.com/mcleland147/sfia-workspace/commit/b32517a53a0293bb3ca934e330e56790505ecaec), arbre web 4c2ddb9931707913885d31ea20c457b5e9bb6bf9. [Handoff cycle 4](https://github.com/mcleland147/sfia-workspace/blob/0caebb1cbb4a0da763ce09e74c87c00296e52da6/sfia-review-handoff/latest-chatgpt-review.md), blob 5e81e0725424339dbf1246d9c12a9fe3a5c6467a. RECETTE rapportée port 3200, BUILD_ID 0s1_WdjA4fo4UekEBeRZ2, PID 48544, next start, schéma 032, version 0.0.0-dev. Morris confirme sur ce candidat : menu secondaire PASS, alignement Consulter PASS ; VIS-04 CLOSED. La décision de réception globale est explicite. Main 3532536d inchangée à l'entrée ; intégration PR/CI/merge et post-merge à réaliser. N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

| Réserve | État, responsabilité et sortie |
| --- | --- |
| VIS-04 | CLOSED — les deux contrôles visuels sont PASS selon Morris sur b32517a5. |
| COG-01 | LIVE HQA ACCEPTED sur Procura ; aucune réserve éditoriale Morris sur le scénario testé. COG-LIVE-300K reste NOT RUN : Morris autorise un scénario réel pertinent, sans génération artificielle. |
| PERF-01 | HQA d'usage ACCEPTED, non bloquante ; métriques de durée/scalabilité et comptage DB/Git non établis. Mesure ciblée si lenteur ou charge le justifie, avec Cursor sous mandat. |
| Provenance historique | Compatibilité sans empreinte par identifiant, pas de preuve d'identité du contenu ; divergence peut restreindre le bilan entier. Ne pas provoquer de mutation RECETTE pour R03. Qualification ciblée si un cas pertinent l'exige. |
| Runner SDK réel, compléments/rectification LIVE | Preuves historiques partielles ; tests LIVE sur scénario réel autorisé distinct, sans réécriture historique. |
| Dette TypeScript | 119 diagnostics historiques des tests non réaudités ; à traiter selon impact, pas de claim de résolution. |
| ENV-01 | Réserves historiques cookies et restauration complète non démontrées ; archive lisible ne vaut pas restauration. Contrôles sous mandat approprié. |
| TRA-01 | Différé après N07/N08, macro-lot transverse observabilité/activité/coûts à cadrer par Morris. |
| CA07/S6 | DEFERRED BY MORRIS — NOT RUN ; GO REAL distinct. |
| Réserves N05/N06 | §12 du registre et preuves antérieures maintenues ; aucun effacement par réception N07. |

Voir [suivi N07 §13](suivi-travaux-bilan-realisation.md) et [qualification intégrée](../../../validation-qualite/qualification-integree/dossier-qualification-integree.md). Les réserves de présentation antérieures sont supersédées par la recette finale au périmètre observé ; les limites de preuve restent opposables. Aucun nouveau cycle de finition.

## Annexe de réconciliation — historique documentaire N07

Sections D13–D16 reprises de [la branche documentaire au SHA 354b1c94](https://github.com/mcleland147/sfia-workspace/blob/354b1c94345f0178dcc89de851d55230e69322b7/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md). Les numéros cités dans ces checkpoints historiques renvoient à leur snapshot d'origine ; le préfixe D évite une collision avec les sections techniques 13–30. Le §31 prévaut pour l'état courant.

### D13. Relais des anomalies N07 — revue de consolidation et transition du 13/12/2026

**NOT READY — CONSOLIDATION PARTIAL** (revue ChatGPT sur [7aab6522b](https://github.com/mcleland147/sfia-workspace/commit/7aab6522bdfcfccadf0812ab7b030ec2f1fb58e4), base 166cac546, [handoff 3ceb1fa20](https://github.com/mcleland147/sfia-workspace/blob/3ceb1fa204cc6e04bcc5c62d661e59dffc152ad6/sfia-review-handoff/latest-chatgpt-review.md)). Le registre détaillé N07 reste dans [suivi-travaux-bilan-realisation.md, §§5, 8 et 9](suivi-travaux-bilan-realisation.md) ; ne pas créer un second registre divergent. Les identifiants ci-dessous sont dans le namespace N07 ; en particulier UX-01/02 ne remplacent pas les entrées historiques N05/N06 de §12.

| Famille N07 | État au dernier candidat revu | Suivi / sortie |
| --- | --- | --- |
| ARCH-01/01a — droits et provenance | PARTIAL ; référence workspace non suffisamment liée à la source exacte et aux contrôles propriétaires ; risque, pas fuite avérée. | Cursor, ensemble A : droits/empreinte/provenance, refus négatifs et rétablissement. |
| ARCH-02 — contenu restreint | CORRECTED au périmètre inspecté/testé. | Maintien et non-régression JSON/messages/rejeu, y compris sources imbriquées. |
| ARCH-03/FCT-03 — projection et livrables | OPEN. | Faits propriétaires, compléments Nora attribués, accès production exacte, non-applicabilité et inconnues distinguées. |
| ARCH-04/04a, FCT-02/02a, UX-05 — lecture commune | PARTIAL. | Parité des actions Travail/Résultats, contrat historique complet, pièces et livrables accessibles selon droits. |
| FCT-01/04 — états et continuité | Correctif principal de FCT-01 vérifié statiquement/oracle ; FCT-04 PARTIAL. | Etats chargement/erreur, action unique, statut après retour, annonce réelle et brouillon sans envoi ; validation RECETTE. |
| UX-01 à 04 — présentation | OPEN/PARTIAL selon §8 ; chevauchement sticky à vérifier, pas constaté en runtime sur ce SHA. | Ensemble C : contrat visuel V0.14, panneau unique, trois onglets structurés, captures. |
| PERF-01 — délai bilan | PARTIAL : cache par requête et suppression d'une répétition ; aucune mesure réelle. | Ensemble A : chemin HTTP/DB/Git, mesures comparées, sécurité constante. |
| TRA-01 — activité et traces | DEFERRED. | Chantier transverse après N07/N08 selon arbitrage, pas de nouveau moteur dans N07. |
| ENV-01 — lane et isolation | Incident de démarrage DEV héritant RECETTE, arrêté selon Cursor ; absence d'accès DB du premier processus non vérifiée. | Contrôle de configuration effective avant démarrage, sauvegarde/bascule/rollback RECETTE ; réserves historiques cookies et restauration maintenues. |

**Réserves §12 inchangées** sauf preuve explicitement attachée à un candidat. La simplification des 18 titres du handoff est implémentée dans les cycles N07 ; ne pas conclure à une requalification automatique des pièces historiques INCOMPLETE. S4/S5 historiques, CA07/S6 LIVE différé, lecture longue naturelle, Runner SDK, complément/rectification LIVE et preuve R6 restent à qualifier selon leur sortie. Ne pas cumuler les comptes de tests des différents candidats.

Mandat final cycles 1–3 autorisé par Morris, mais aucun résultat nouveau publié au checkpoint. N07 non reçu ; cycle 4 non ouvert ; N08 non lancé. Responsable technique Cursor ; revue indépendante ChatGPT ; réception, arbitrages et acceptation des réserves Morris. L'entrée suivante sera renseignée sur preuves du candidat final et validation humaine, pas sur le seul GO de travail.

### D14. Relais courant N07 — recette da028855 et séparation des lots (13/12/2026)

Le [suivi détaillé N07 §10](suivi-travaux-bilan-realisation.md) constitue le registre canonique courant. [Candidat da028855](https://github.com/mcleland147/sfia-workspace/commit/da02885529c4beb4437dfbf21dc7790a1b949f2a), [handoff 1f5d74835](https://github.com/mcleland147/sfia-workspace/blob/1f5d74835b009b2a6fe3c68364342b2a504caefd/sfia-review-handoff/latest-chatgpt-review.md). RECETTE livrée selon Cursor, validation humaine non satisfaisante à ce stade. N07 cycle 3 NOT RECEIVED ; cycle 4 NOT OPENED ; N08 NOT RUN. Ancien §13 historique ; §12 inchangé.

| Famille | Etat courant / sortie |
| --- | --- |
| PERF-01 | BLOQUANT ; latence contexte projet et navigation en plus du bilan, HQA et chaîne de lecture des restrictions identifiée, cause temporelle non mesurée. Lot A, avant/après HTTP/DB/Git/navigateur et droits préservés. |
| ARCH-01/01a, ARCH-02 | PARTIAL confinement source ; protection JSON corrigée au périmètre prouvé ; lot A, tests négatifs/non-régression. |
| COG-01 (nouveau) | OPEN ; profondeur et structuration de l'analyse insuffisantes ; lot A, contrat cognitif et fidélité de la production. |
| FCT-04 | HIGH ; message partiel et changement de statut rapportés ; lot A, réponse terminale unique commune Nora, aucun streaming spécifique. |
| ARCH-03/FCT-03, FCT-01/02/02a, ARCH-04/04a | OPEN/PARTIAL ou correctif principal observé pour FCT-01 ; lot A, vérité des faits, contrat intégral exact, pièces/productions, états et continuité, garde des requêtes. |
| UX-01..05 | DEFERRED BY MORRIS vers lot UX/UI dédié après validation A ; écarts ouverts, pas acceptés. |
| TRA-01, CA07/S6, ENV-01 | Réserves inchangées ; instrumentation ciblée PERF-01 IN, pas chantier transverse ; CA07/S6 NOT RUN ; isolation et gates obligatoires. |

Morris confirme publication Quality DEV intégrale versionnée sur branche technique candidate et Review Handoff engineering séparé dans le même cycle ; pas de publication de données/secrets/builds. Voir §10 pour preuves, limites, responsabilités et ordre des gates. Aucun nouveau mandat technique exécuté par cette mise à jour D1 ; main non modifiée.

### D15. Relais courant N07 — lot A validé en usage, finalisation UX/UI (13/12/2026)

Le [suivi détaillé N07 §11](suivi-travaux-bilan-realisation.md) constitue le checkpoint courant. Candidat [53f6b44bb](https://github.com/mcleland147/sfia-workspace/commit/53f6b44bb0dbb36623143e549ca088a249ba0c0c), [handoff 270de503](https://github.com/mcleland147/sfia-workspace/blob/270de503750fb90033c6a16d1aa7362bf646e5fd/sfia-review-handoff/latest-chatgpt-review.md). Morris valide le lot A en usage (18/18 checklist HQA, avec réserves) et demande de passer au lot B. PERF-01 non bloquante selon Morris, mesures/scalabilité non prouvées ; COG-01 production LIVE Procura V3 acceptée au scénario ; FCT-04 HQA rapportée ; réserves techniques et preuves manquantes conservées au §11. Aucun verdict global de sécurité ou réception N07.

UX-01/02 : structure, double encadrement, en-tête/onglets persistants et scroll ; UX-03 : inventaire, tests et Git ; UX-04 : pièces/sources et traçabilité ; UX-05 : visionneuse Travail ; UX-06 (nouvelle réserve Morris) : contrat dans une vraie fenêtre modale de consultation avec fermeture et état préservé, pas d'empilement dans le panneau ; UX-07 (observation ChatGPT) : finition éditoriale Markdown. Toutes OPEN pour le lot B, exigences détaillées au §11.3 et V0.14 §§4.1–4.8. Pas de refonte globale ni de changement de cognition/persistance. Préserver le lot A ; raccordements fonctionnels de présentation bornés aux données/lecteurs existants.

N07 C3 NOT RECEIVED ; C4 NOT OPENED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; NOT ADOPTED. TRA-01 et CA07/S6 différés. Publication source DEV et handoff obligatoires ; promotion RECETTE suivante sous GO distinct. D1 documentaire, aucune mutation code/main.

### D16. RECETTE lot B — réserves finales ciblées (13/12/2026)

Voir [suivi N07 §12](suivi-travaux-bilan-realisation.md). Candidat [0b69d75d](https://github.com/mcleland147/sfia-workspace/commit/0b69d75dc904f6f9dc815f29cdace71b9785881e), [handoff d09be5ca](https://github.com/mcleland147/sfia-workspace/blob/d09be5ca2e1f42812d482eba9542a381482fafcf/sfia-review-handoff/latest-chatgpt-review.md). Morris constate amélioration, accepte le principe de la modal et de la visionneuse, demande finition ; aucune réception globale. Captures runtime authentifié fournies en conversation, sans validation exhaustive de tous les parcours.

| ID | État et sortie restante |
| --- | --- |
| UX-01 | OPEN : arbre trop lourd, titres historiques longs, actions mal placées. Alléger sans renommer les objets, aligner actions à droite. |
| UX-02 | PARTIAL : en-tête/onglets persistants observés ; raccourcis disparaissent. Navigation secondaire Analyse persistante et active, retour Synthèse, scroll interne. |
| UX-03 / FCT-03 | PARTIAL : inventaire amélioré, 3 fichiers observés V3 ; bouton à harmoniser et titre à clarifier. V2 prose 25 tests déclarés vs tableau Aucun et compteur Non établi ; préciser périmètre des données structurées et renvoi aux déclarations originales, sans parser Nora ni inventer. |
| UX-04 | PARTIAL : cartes et pièces lisibles, répétitions et références d8 brutes. Regrouper seulement identités établies, préserver provenance, détails techniques secondaires et droits. |
| UX-05 | HQA positive au périmètre observé ; non-régression et pleine largeur commune. |
| UX-06 | HQA positive sur présentation modale ; titre dupliqué, fermeture et statut historique à finir ; preuves clavier/retour complet non exhaustives. |
| UX-07 | OPEN : largeur Markdown 68ch et blocs rédactionnels ; pleine largeur et rendu Markdown fidèle. |
| COG-01 | HQA antérieure maintenue sur fond cognitif ; finition éditoriale des futures productions autorisée par Morris, LIVE validation pending après modification. Aucun effet historique ni changement de cognition métier/orchestration. |

Réserves ARCH/FCT/PERF historiques maintenues au périmètre non prouvé. SHA abrégé et commitShaVerified : réserve de provenance à contrôler sans élargir le lecteur. GO finition intégrée + livraison RECETTE dans le même mandat après gates, aucune PR/merge/adoption. Cycle 3 NOT RECEIVED ; cycle 4 NOT OPENED ; N08 NOT RUN. TRA-01 et CA07/S6 différés.

## 32. Intégration N07 — 14/12/2026

PR #705 mergée sur main au SHA `565bf7a3826eb83959bd39c48cf08c2925111487` ; [CI post-merge](https://github.com/mcleland147/sfia-workspace/actions/runs/49183305639) SUCCESS, 5/5 jobs. Aucun écart nouveau dans le contrôle d'intégrité Git ; les réserves du §31 et celles de N05/N06 restent inchangées. VIS-04 CLOSED. Voir [suivi N07 §14](suivi-travaux-bilan-realisation.md). N08 NOT RUN ; aucune clôture ML5/R5 ni adoption.
