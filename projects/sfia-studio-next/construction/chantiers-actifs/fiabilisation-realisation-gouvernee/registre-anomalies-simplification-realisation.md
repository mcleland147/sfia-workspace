# Registre des anomalies — fermeture de la simplification de la réalisation gouvernée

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
