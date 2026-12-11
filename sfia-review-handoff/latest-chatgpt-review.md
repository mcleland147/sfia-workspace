# N05–N06 integrated gap investigation

Date: 2026-12-11 11:10 CET
Cycle: 9 — QA / validation
Profil: Critical
Mandat: investigation et qualification des écarts N05–N06. Lecture seule. Aucune implémentation. Aucun nouveau dispatch réel.
Verdict d'investigation: N05–N06 GAP INVESTIGATION — READY FOR MORRIS REVIEW

Ce verdict qualifie l'investigation. Il ne réceptionne ni N05 ni N06.

STATUT:
N05 ACCEPTED WITH RESERVES — FINALIZATION REQUIRED.
N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED.
N05–N06 REMEDIATION SUBJECT TO MORRIS GO.
NO NEW REAL DISPATCH.
N07 DEFERRED UNTIL N05–N06 RECEPTION.
N08 NOT RUN.
R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED.
NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
PRODUCT VERSIONING N/A — READ ONLY. Version historique reconfirmée: 0.0.0-dev (`projects/sfia-studio-next/web/package.json` sur `c664fdd9` et sur `origin/main` `c2fd6f05`).

## 1. Git Truth

Repository: `mcleland147/sfia-workspace`. Remote `origin` = `https://github.com/mcleland147/sfia-workspace.git`.

| Lieu | Branche | HEAD | État |
| --- | --- | --- | --- |
| Checkout principal `/Users/morris/Projects/sfia-workspace` | `main` | `4b1a0580` | non réaligné, en retard sur `origin/main` |
| `origin/main` | `main` | `c2fd6f0551ae396d07a6e1d108a7b906b1702a43` | Merge PR #702, conforme au contrôle distant annoncé |
| Workspace d'exécution de ce cycle | `fix/next-public-web-search` | `d2a8325ff650fdfbf65626a8ef8beeeb6f867770` | seul écart: `.tmp-sfia-review/` non versionné |
| RECETTE applicative | `integration/next-n05-qualification` | `c664fdd9eb7a8e8fc25da61b16bee6eb739e551a` | worktree `sfia-wt-next-n05-integration`; arbre web `de725dd3f18502516b8e679cdf040cf336e13b1b`; BUILD_ID `bSNjwhFFCJnGOdOop14uv` |
| Handoff | `sfia/review-handoff` | `0dec2c6a76a42477ed04ccd115ea00bfca113159` | égal à `origin/sfia/review-handoff` au début du cycle |

Aucun checkout, pull, reset, stash, rebase ou modification de branche projet. Le code lu est celui du worktree RECETTE à `c664fdd9`, sauf mention d'un commit antérieur.

Handoffs engineering lus par identité de commit, non réécrits:
- entrée N06: `2c0dfec4465c36a4f41502f22ccb2a30801c5fca`
- remise en disponibilité: `0dec2c6a76a42477ed04ccd115ea00bfca113159`
- livraison RECETTE: `4c142ecc30eaed0cc9ec47e882740de4f4b5d9ad`

Écart documentaire, distinct des faits: `governance/roadmap.md` à `c664fdd9` dit encore « N06 NOT AUTHORIZED / NOT RUN » et « Aucun GO … ni N06 consommé ». Le run du 09/12 et l'arbitrage de non-réception sont observés en base et dans ce cycle. La Roadmap n'a pas été modifiée.

## 2. Lanes observées, sans démarrage

| Lane | Observation du 11/12 11:10 CET |
| --- | --- |
| RECETTE | `127.0.0.1:3200` LISTEN, PID 90663, relancé le matin à la demande de Morris. DB `sfia_next_recette_ml4` sur `127.0.0.1:5434`. Lane, GitHub REAL, Cursor LIVE, test login et auto-session désactivés dans la configuration non secrète. |
| DEV | port 3100 silencieux. PID historique 62883 absent. DB `127.0.0.1:5433` en écoute. Aucun démarrage, aucun arrêt, aucune lecture de la base DEV. |
| Racine Cursor RECETTE | `/Users/morris/.config/sfia-studio-next/recette/workspaces/cursor`, mode `700`, présente. Credential FileCredentialStore non lu. |

Preuve de configuration disponible, sans restauration:

- `.env.local.bak-pre-integrated-cutover-20261202T010733Z` porte `SFIA_CURSOR_WORKSPACE_ROOT=/tmp/sfia-ml5-recette-cursor-live-ws`.
- `.env.local` courant, ligne 41, porte `SFIA_CURSOR_WORKSPACE_ROOT=/Users/morris/.config/sfia-studio-next/recette/workspaces/cursor`.
- Aucune copie dédiée « juste avant l'édition du 09/12 » n'a été trouvée. Le diff complet entre la copie de script du 03/12 et le script du 09/12 18:17 mélange le cutover N05 et la racine durable. Seul le bloc ajouté le 09/12 est la preuve de provisioning:

```bash
if [[ -n "${SFIA_CURSOR_WORKSPACE_ROOT:-}" ]]; then
  mkdir -p "${SFIA_CURSOR_WORKSPACE_ROOT}"
  chmod 700 "${SFIA_CURSOR_WORKSPACE_ROOT}"
fi
```

Le script exporte aussi `SFIA_BOOT_DEFER_NORA=0` après le chargement de l'environnement. L'environnement garde `SFIA_D8_COGNITIVE_CRITERIA_LIVE=1`, `SFIA_AUTONOMOUS_NORA_AVIS=1`, `SFIA_REALIZATION_ANALYSIS_LIVE=1`.

Isolation ENV-01: ports, bases et worktrees restent distincts. DEV n'a pas été contacté. Aucune contamination observée par cette lecture.

Effet de bord déjà produit avant ce cycle: le redémarrage RECETTE du matin a réécrit `effect_attempts.updated_at` de `efx_4b0c0345` à `2026-12-11 08:15:23.915+00`. Voir section 8. Ce cycle n'a exécuté que des `BEGIN READ ONLY`. Aucune nouvelle HumanDecision depuis le 11/12 (compte 0). Aucune tentative créée depuis le 11/12.

## 3. Sources lues

Méthode au SHA `c664fdd9`: template de cycle, routing, operating model, rules, validation checklist, delivery QA standard. CKC cycle 9 indiqué par le mandat: guidance cognitive candidate, sans autorité d'exécution.

Gouvernance lue à `c664fdd9`: `governance/SEF.md`, `roadmap.md`, nommage, environnements (`blob` politique cité `5d5fa3e50b10060bf9161bac5d22e6650819c477` non recalculé dans ce cycle), versioning, décisions du 06/12 et du 09/12.

Code d'exécution sous `projects/sfia-studio-next/web/src/domains/execution/` au SHA RECETTE, plus `nora-contract-bridge.ts`, `cursor-contract-production-tool.ts`, `ContractViewer.tsx`, `CursorRealizationSurface.tsx`, `realization-followup.ts`, `realization-presentation.ts`, `realization-continuity-context.ts`, `instrumentation-node.ts`.

Tests: inventoriés, non exécutés.

## 4. Chronologie du run Procura

Projet `proj_5b3c6334-f42a-44cd-b157-17e50ca04256`. Intervention `riv_f592bd8e-e539-4aea-82ac-68b0b88b842d`. Travail cognitif `cgw_0e0a5d66-5f38-485d-a1fc-71fa19c35c98`.

| Étape | Identifiant | Horodatage UTC | Preuve | Acteur |
| --- | --- | --- | --- | --- |
| V1 persistée | `tctr_d95e2453-ff21-47a6-82b1-5b9a4ffc7ddf` v1 DRAFT | 2026-12-06 09:41:21 | empreinte `86aa7bec…` recalculée égale | Nora + enrichissement Git encore présent avant `aa67009e` |
| Deux préparations annulées | `efx_6f9363e5`, `efx_2ba4de64` CANCELLED | 2026-12-06 17:40–17:42 | `result_json` court, empreinte V1 | Studio, sans run abouti |
| Révision V2 | `tctr_2f521bd0` v2, succède à V1, révision cognitive 25 | 2026-12-09 17:36:32 | tour `tcmd_0c60c1d8`, log Nora `op_346f7c2e` | outil de production Nora |
| Révision V3 | `tctr_1a22778c` v3, succède à V2, révision 41 | 2026-12-09 17:48:43 | tour `tcmd_5c45d093`, log Nora `op_a597ff5a` | outil de production Nora |
| Autorisation | `dec_0a950890-60f9-46cc-ad9f-730fe5dca2aa` | 2026-12-09 18:07:33.862 | kind `CURSOR_EXECUTION_MANDATE`, state `APPLICABLE`, statement « Je mandate l'exécution Cursor du contrat inspecté » | Pilote |
| Préparation de tentative | `efx_4b0c0345` | 2026-12-09 18:07:28.187 | correlation `ml5-tctr_1a22778c-…-1796839648132` | Studio |
| Envoi | `sendRequestedAt` / `providerInvokedAt` | 18:07:33.888 / 18:07:33.935 | plan LIVE, modèle demandé `composer-2.5` | Studio puis SDK |
| Accusé | `ackReceivedAt` = `runObservedAt` | 18:07:39.247 | `agent-137773a3-2abe-4a37-89ba-a91236f735f5`, `run-3c7bc88e-1e82-4f22-9bf8-3921da5f29ad` | identité déclarée par le SDK et persistée. Non réobservée dans ce cycle. |
| Rapport original | `sdkOriginalReport.receivedAt` | 18:10:15.315 | parse `valid` sur un texte en prose, pas un JSON natif | Cursor, collecté par Studio |
| Handoff Git | commit `448529402dfb239ca0863bd4c68767343924d9b2` | observé 18:10:19.395 | chemin `procura/approval-eligibility/REVIEW-HANDOFF.md`, disponibilité `format_incomplete`, motif `HANDOFF_IDENTITY_ABSENT` | collecte D7 |
| Productions Git | commit `d6c0287fbd433fe82faf53ea1a794a8831eaedb2` | observé 18:10:35.612 | dépôt `mcleland147/chantiers360`, disponibilité `publication_observed`, raison `COMPARE_BOUNDED_WITHOUT_HUNKS` | collecte D7. Relecture GitHub indépendante non faite dans ce cycle. |
| Qualification | `rqual_819fdabb` verdict `INDETERMINATE` | 18:10:37.104 | tête « SYNTHÈSE DÉTERMINISTE CONSULTATIVE — pas un run cognitif Nora D3 » | Studio |
| Interprétation | `interpretedAt` | 19:24:05.839 | conformance `normalized` | Studio |
| Réentrée au boot | timestamps de restitution | 2026-12-11 08:15:22–23 | pipeline toujours `PARTIAL`, version 5, dossier 2. Ligne de qualification non mise à jour. | `resumeIncompleteRestitutions` au démarrage RECETTE |

Base annoncée `8c398c494dd918272aab5b2653777c6c21d2e76e` figure dans l'instruction comme commit observé à la préparation, pas dans `gitScope.baseSha` (null). Branche de travail observée dans le manifeste et le rapport en prose: `procura/approval-eligibility-v1`. Elle n'est pas dans `gitScope.workBranch`.

Empreintes, recalculées avec l'algorithme de `technical-contract-fingerprint.ts`:

| Empreinte | Valeur | Contrôle |
| --- | --- | --- |
| contractFingerprint V1 | `86aa7becb7e55989721a08515f39d6b35ae9bac9b203177db59a3de9741b365e` | égale au recalcul |
| contractFingerprint V2 | `1c9c2169ceffb5877ec7758037b0dad89c1441a2a061882e5fa990a41b8c9210` | égale au recalcul |
| contractFingerprint V3 | `29ae888a8bc8c56f1efc8f812544f43345e97aa4d1f59b180a1435fc5721c93a` | égale au recalcul et au plan |
| instructionFingerprint V3 | `a9268659edf50f6f5da7d21f0f88897b337d3a400921f352cd9f876f3458b954` | égale au champ du plan |
| transmissionFingerprint | `d7af5511d48258ab41801f27a91176d8c2c0419a377e0dca1fb6e053e89ce6e4` | SHA-256 du `transmissionText` persisté, 23537 octets, égal |
| planFingerprint | fonction `planFingerprintPayload` | non stockée comme empreinte de ligne. La colonne `effect_attempts.fingerprint` reprend l'empreinte de contrat. |

Le texte transmis est le contrat intégral assemblé par `projectIntegralContract`, pas l'instruction seule. Son chapitre `## Git` dit, pour cette V3: dépôt indiqué, opérations indiquées « aucune », modification « oui », référence `main`, branche « non indiquée », SHA « non indiqué », effet `mutate`. Le chapitre d'instruction, dans le même texte, autorise une branche dédiée issue de `main`, des commits et un push, et cite le SHA de préparation. Les deux chapitres ont été envoyés ensemble. L'exactitude byte à byte vers le fournisseur est attestée par l'empreinte de transmission persistée avant l'appel. Elle n'a pas été relue chez le fournisseur.

Données non collectées pendant le run: événements SDK intermédiaires, fin horodatée dans les observations, durée affichable, modèle appliqué distinct du modèle demandé, faits Git indépendants (`gitFacts` vide, `gitFactsVerified` false), identité de handoff parsée, avis cognitif Nora.

Le rapport en prose déclare 15 tests Vitest passés et une contradiction métier « DSI / 1 000 € ». Ces déclarations ne sont pas rejouées ici. Elles relèvent de N07. Le module Procura n'a pas été modifié.

## 5. Ensemble A — mandat Git, cause démontrée

Constat UI de Morris confirmé sur les octets persistés, pas seulement sur l'écran.

`git_scope_json`:

- V1: `publicationOps` = `create_branch`, `commit`, `push`; `workBranch` null; `baseSha` null; dépôt et `gitEffect=mutate`.
- V2 et V3: `gitEffect=mutate`, `businessMutation=true`, dépôt `mcleland147/chantiers360`, `baseRef=main`. Pas de `publicationOps`, pas de `workBranch`, pas de `baseSha`.

La V3 n'a donc pas un tableau vide stocké. La clé est absente. L'UI traite l'absence comme une liste vide.

```408:412:projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
{c.gitScope?.publicationOps?.length
  ? `Opérations indiquées : ${c.gitScope.publicationOps.join(", ")}.`
  : "Aucune opération Git indiquée."}
```

Le même rendu est dans la transmission, `technical-contract.ts` lignes 76 et 79: opérations « aucune », branche « non indiquée ».

Premier niveau de perte: la production structurée, pas un écrasement ultérieur d'un tableau reçu.

1. Le schéma d'outil `CursorContractProductionArgsSchema` (`cursor-contract-production-tool.ts` lignes 50–55) accepte `gitNeed`, `gitEffect`, `repositoryFullName`, `baseRef`, `workBranch`. Il n'a pas de `publicationOps`.
2. `gitScopeFromNora` (`nora-contract-bridge.ts` lignes 66–94) copie ces champs et n'écrit jamais `publicationOps`.
3. `applyCommonRestitution` déclare explicitement qu'il ne ajoute pas d'opérations de publication (`restitution-obligations.ts` lignes 33–37). Le commit `aa67009e` du 2026-12-07, ancêtre de `c664fdd9`, a retiré `resolveAuthorizedRestitutionDestination`. La V1 du 06/12 a encore les trois opérations parce qu'elle a été écrite avant ce retrait. Les V2/V3 du 09/12 sont fidèles au schéma nouveau.
4. La persistance et la projection affichent ensuite cette absence comme « aucune ».

Ce n'est pas une projection seule: le JSON stocké et le texte transmis portent déjà l'absence. Ce n'est pas une production cognitive « fausse » au sens d'un outil ignoré: Nora a mis le mandat dans l'instruction, seul endroit où le schéma le permet. La phrase d'obligation commune dit encore que la création de branche, le commit et le push sont autorisables et que Cursor choisit la branche (`COMMON_RESTITUTION_OBLIGATIONS.gitProductions`). L'instruction V3 dit la même chose sous condition d'autorisation distincte. La HumanDecision autorise le contrat entier, donc les deux chapitres contradictoires.

`claim fence invalid`: présent dans l'instruction V2 et V3 comme exclusion: « Aucune condition d'arrêt « claim fence invalid » ne fait partie de cette mission. » Ce n'est pas une gate active de la V3. `presentPilotProse` réécrit encore cette phrase si elle apparaît dans un message technique. Aucune contradiction d'exclusion n'interdit le push de branche dédiée: les exclusions interdisent le push sur `main`, la PR, la fusion, le force-push et la suppression de branche. Elles coexistent avec l'autorisation conditionnelle de la branche dédiée. Le défaut est l'absence de représentation structurée, pas un interdit contraire.

Tests existants, non rejoués: `ml5-restitution-obligations.test.ts` attend qu'un `publicationOps` déjà fourni soit conservé et qu'il ne soit pas inventé. `ml5-c1-restitution-destination.pg.test.ts` attend `publicationOps` undefined. Aucun test ne couvre la phrase UI « Aucune opération Git indiquée » face à un `gitEffect=mutate` et une instruction qui autorise les trois opérations.

Réserve réutilisée: N05-R32, toujours ouverte, maintenant observée sur la V3 réellement exécutée.

Solution minimale: un seul mandat structuré, émis par l'outil, repris tel quel dans `gitScope`, dans l'instruction assemblée et dans l'UI. Si les opérations ne sont pas structurées, l'UI dit « non structurées », pas « aucune ». Studio n'infère pas une permission depuis la prose et ne réintroduit pas un second autorisateur. La branche peut rester « choisie par l'exécuteur » si ce statut est explicite, distinct de « non indiquée ».

## 6. Ensemble B — supervision

Chaîne réelle:

1. Dispatch LIVE sans attente: `cursor-sdk-adapter.ts` lignes 902–922, limite `DISPATCH_ACCEPTED_WITHOUT_WAIT`. `onDelta` ne met à jour qu'une variable locale.
2. Superviseur serveur: `ensureCursorLiveSupervisor`, tick 3 s, appelle `reconcileCursorExecution`, survit à la fermeture du navigateur, meurt avec le processus. Reprise au boot seulement pour les statuts `DISPATCHED` et `AMBIGUOUS`.
3. Observation LIVE: `observeLiveCursorRun` fait `Agent.getRun` puis `run.wait()`. Sur run détaché, l'échec est persisté en limite `WAIT_FAILED:Cannot wait on a detached running run` et `LAST_STATUS_running`. Aucun événement d'activité n'est ajouté. `terminalStatus` reste vide tant que le statut n'est pas terminal.
4. Observations persistées de ce run: deux seulement. Transmission Studio à 18:07:33.908. Prise en charge SDK à 18:07:39.247. Pas de `natural_end`.
5. `observationFreshAt` reste 18:07:39.247. Le chemin terminal ne le rafraîchit pas.
6. Client: `CursorRealizationSurface` n'est monté que si `surface === "execution"` (`page.tsx` ligne 4538). Le poll GET toutes les 3 s (lignes 607–619) ne tourne que pour `DISPATCHED`, `AUTHORIZED` ou `AMBIGUOUS`, et il relit la base. Il n'appelle pas reconcile. Le bouton Actualiser appelle reconcile ou refresh.
7. `registerActivityLabel` remplace un résumé technique en majuscules par le libellé de statut. Pendant le run, l'écran peut donc rester sur le même libellé même si le superviseur réécrit `lastActivitySummary`.
8. `terminalBound` ne trouve une fin que dans une observation `natural_end`, absente ici. `realizationDuration` reste vide. `productionsObservedAt` est forcé à `null` dans la source du suivi (ligne 1292) alors que la collecte a `observedAt`.

Qualification de l'observation Morris: le besoin de cliquer sur Actualiser est cohérent avec le code lorsque l'écran Exécution n'est pas ouvert, et même lorsqu'il l'est le contenu affiché ne progresse pas faute d'événements persistés. Le défaut n'est pas l'absence de tout timer. Il est dans la collecte: `wait()` sur un run détaché n'apporte pas d'activité, et l'UI ne montre pas une progression qu'elle n'a pas. SSE ou WebSocket ne sont pas justifiés tant que l'observation persistée ne contient que deux jalons.

Modèle demandé: `composer-2.5`, aussi dans la limite `MODEL_composer-2.5` écrite par Studio au send. Modèle appliqué par le fournisseur: non établi. Réserve historique « modèle appliqué UNVERIFIED » maintenue.

Coût: le poll client, quand l'écran est ouvert, relit la base et `listProjectGitSources` (DB, pas GitHub) via `presentLiveForConsultation`. Le tick serveur appelle le SDK. La cadence 3 s est proportionnée à un run, à condition de s'arrêter au terminal, ce que le superviseur fait. Le boot qui reprend une restitution PARTIELLE est un coût distinct et non désiré.

Cible: tant que la tentative n'est pas terminale, Studio observe le statut sans `wait()` bloquant, persiste un jalon daté à chaque changement, et l'écran Exécution ouvert le relit. La durée affichée part de `runObservedAt` et s'arrête au premier statut terminal persisté, pas à une collecte ultérieure. Actualiser reste une relecture manuelle, pas le seul moyen de voir la fin.

UX visuelle de l'écran: NOT OBSERVED dans ce cycle. Aucune session navigateur n'a été ouverte.

## 7. Ensemble C — états

Matrice. « Attendu » est le comportement lu dans le code à `c664fdd9`. « Observé » est le run Procura ou l'absence de campagne adverse.

| Entrée | Persisté attendu | Exposé | Effet autorisé | Preuve |
| --- | --- | --- | --- | --- |
| Préparation | PREPARED, même empreinte | contrat inspectable | aucun envoi | IMPLEMENTED. V3 préparée puis mandatée. REAL OBSERVED |
| Autorisation | HumanDecision APPLICABLE liée | mandat | dispatch ensuite | REAL OBSERVED `dec_0a950890` |
| Refus | statut de refus, pas d'envoi | refus | aucun | IMPLEMENTED. NOT RUN sur ce périmètre |
| Dispatch | sendRequested, claim | « transmission demandée » | un envoi | REAL OBSERVED |
| Accusé | agentId, runId, ACK | prise en charge | pas de second envoi | REAL OBSERVED, identité non réattestée hors base |
| En cours | activité datée | libellé qui change | observation seule | comportement incomplet: deux observations, puis silence |
| Fin normale | terminal finished + natural_end | durée et fin | collecte | fin persistée `finished`, natural_end absent. Durée UI non établie. REAL OBSERVED partiel |
| Erreur avant envoi | pas de runId | refus technique | pas de redispatch aveugle | IMPLEMENTED. NOT RUN |
| Erreur après envoi | AMBIGUOUS, prior send | inconnu, pas de succès | pas de second send | IMPLEMENTED (`DROP_ACK`). NOT RUN |
| Timeout / wait détaché | non terminal, limite WAIT_FAILED | même statut | observation | REAL OBSERVED sur ce run |
| Inconnu sans run | UNKNOWN, pas de redispatch | inconnu | aucun envoi | IMPLEMENTED. NOT RUN |
| Retour partiel | pipeline PARTIAL | restitutions inégales | pas un succès de conformité | REAL OBSERVED |
| STOP demandé | stopRequestedAt | demande enregistrée | cancel si l'API existe | IMPLEMENTED. NOT RUN |
| Arrêt confirmé | terminal cancelled | arrêt observé | pas un rollback | NOT ATTESTABLE. Le code distingue `cancel` et rollback |
| STOP indéterminé | CANCEL_REQUESTED_NOT_CONFIRMED | non confirmé | effets déjà produits conservés | IMPLEMENTED. NOT RUN |
| Reprise d'observation | même tentative | même run | jamais un nouvel envoi | IMPLEMENTED pour DISPATCHED. Le boot du 11/12 n'a pas créé de tentative |
| Double envoi | unicité correlation | une tentative | idempotence SDK | index unique IMPLEMENTED. NOT RUN en adversaire |
| Sans HumanDecision | refus | pas d'exécution | aucun | IMPLEMENTED. NOT RUN |
| Empreinte divergente | refus `isMaterialContractChange` | réexamen | aucun envoi de l'ancienne empreinte | IMPLEMENTED. Le plan V3 porte l'empreinte recalculée |

`requestStopCursorExecution` enregistre la demande puis appelle `cancel` si le run est joignable. Un statut `cancelled` confirme l'acceptation technique, pas l'absence d'effets déjà poussés. STOP n'est pas un rollback. `resumeAuthorizedAttemptsWithoutEffect` ne dispatch que le mode SCRIPTED; en LIVE il retourne sans envoi. Le chemin dangereux restant est `resumeIncompleteRestitutions` sur RECETTE, qui peut réentrer dans une restitution déjà collectée.

Couverture adverse STOP, timeout provoqué, double clic, panne fournisseur: NOT RUN. La campagne N06 précédente était nominale.

## 8. Réentrée du 11/12 08:15 UTC

`instrumentation-node.ts` appelle `resumeIncompleteRestitutions` sur RECETTE, parce que `devHistoricalStartupHeld()` ne vaut que pour DEV. Le pipeline de `efx_4b0c0345` est `PARTIAL` et une qualification existe, donc le boot appelle `runAutonomousRestitutionAfterTerminal` avec `attachNoraCognitive: false`. `SFIA_BOOT_DEFER_NORA=0` empêche l'avis Nora différé. Les flags D8 cognitif et avis autonome restent à 1 dans l'environnement.

Observé: `restitutionStartedAt` et `restitutionCompletedAt` passent au 11/12 08:15:22–23. `updated_at` de la tentative aussi. La qualification reste datée du 09/12 18:10:37. Aucune tentative nouvelle. Aucune décision nouvelle. Le journal RECETTE n'a pas d'événement `SFIA_OBS` après le Ready de ce boot. Un appel fournisseur pendant cette seconde et demie n'est pas attesté; il n'est pas non plus exclu par une trace d'absence dédiée. Ce cycle n'a pas relancé le processus.

## 9. Ensemble D — Nora

Pendant le run, le journal RECETTE n'a aucun tour `d3` entre 18:07 et 18:15. La seule prose de bilan persistée est la synthèse déterministe, explicitement distincte d'un run Nora. Le contexte de continuité (`realization-continuity-context.ts`) ne parle à Nora que si le Pilote rattache la tentative. Il transmet contrat, version, empreinte, qualification, écarts de critères, et interdit d'inventer un avis absent.

Écart: le Pilote n'a pas, dans le fil, un récit actualisé de l'avancement, parce que Studio ne lui fournit pas d'événements nouveaux et que Nora n'est pas appelée. C'est conforme à « ne pas solliciter Nora à chaque événement ». Ce qui manque est la matière factuelle, pas un second superviseur.

Cible: Studio expose l'état, les horodatages et les incertitudes. Nora les mobilise seulement quand le Pilote demande de comprendre, de débloquer, de savoir ce qui reste possible, ou de lire un résultat. Pas de réouverture du macro-lot de délégation parallèle.

## 10. Frontière N06 / N07

Trois restitutions collectées: rapport original, handoff Git, productions Git.

Le handoff a les rubriques. Son identification est une liste en gras:

`- **projectId** : \`proj_…\``

`readHandoffIdentity` (`restitution-format.ts` lignes 731–749) n'accepte qu'une ligne `clé: valeur` ou une ligne de tableau `| clé | valeur |`. La section existe, donc le parseur ne la rate pas par absence de titre; il n'extrait aucune clé et `triple-restitution.ts` ligne 58 renvoie `HANDOFF_IDENTITY_ABSENT`. Cause démontrée: format de liste non admis. Frontière: collecte et interprétation D7. La conformité métier du module, les 15 tests, la contradiction d'approbateurs et les critères Procura restent N07. Aucune réécriture du module.

## 11. Registre consolidé

Priorité: bloquant prochaine réalisation, bloquant réception, amélioration.

### N05-R32 — mandat Git structuré et instruction divergents

- Catégorie: défaut avéré. Réutilisation de la réserve, pas un doublon.
- Origine: V2/V3 Procura et code `c664fdd9`.
- Invariant: le mandat autorisé a une seule lecture.
- Symptôme: UI « Aucune opération Git indiquée »; transmission « opérations aucune » et « branche non indiquée »; instruction qui autorise branche, commits et push.
- Cause démontrée: schéma d'outil sans `publicationOps`, `gitScopeFromNora` qui ne les pose pas, projection qui traduit l'absence par « aucune ». V1 avait les opérations par l'ancien enrichissement, retiré le 07/12 (`aa67009e`).
- Impact: le Pilote et Cursor lisent deux mandats dans le même contrat autorisé. Le run a suivi l'instruction. La réception ne peut pas dire le mandat unique.
- Sévérité: bloquant pour la prochaine réalisation et pour la réception N05 sans réserve sur ce point.
- Solution: champ structuré unique, libellé honnête si le champ est absent, aucune inférence.
- Preuve de sortie: V créée par l'outil, empreinte recalculée, UI, transmission et instruction portent les mêmes opérations. Test déterministe du cas mutate sans ops inventées.
- Décision Morris: oui, valider cette représentation.

### N06-SUP — activité non progressive

- Catégorie: défaut avéré de collecte, défaut UX consécutif.
- Symptôme: deux observations, fraîcheur figée à l'accusé, durée non calculable, Actualiser nécessaire hors écran ou pour forcer reconcile.
- Cause démontrée: `wait()` sur run détaché, pas d'événement intermédiaire, poll client conditionnel et purement lecteur, libellé qui masque les résumés techniques, `natural_end` non écrit sur le chemin LIVE.
- Sévérité: bloquant pour la réception N06. Une réalisation nominale peut encore être lancée, mais le Pilote ne la maîtrise pas.
- Solution: observation de statut sans wait bloquant, jalons persistés, durée bornée par le terminal, écran ouvert qui relit. Pas de nouveau bus.
- Preuve de sortie: un run de qualification montre au moins prise en charge, activité datée, fin datée, sans clic, écran Exécution laissé ouvert. Durée stable après la collecte.
- Décision Morris: oui, accepter ce comportement cible.

### N06-HANDOFF-ID — identité de handoff non lue

- Catégorie: comportement incomplet. Frontière D7, pas une refonte N07.
- Cause démontrée: liste Markdown en gras hors grammaire de `readHandoffIdentity`.
- Impact: statut `format_incomplete` alors que les identifiants sont dans le fichier. La corrélation automatique est incomplète. Les SHA de commit sont eux collectés.
- Sévérité: bloquant pour une restitution technique déclarée complète. Non bloquant pour savoir que la branche et les commits existent dans la collecte.
- Solution: accepter la liste en gras, ou faire produire au contrat les lignes exactes, pas les deux interprétations silencieuses. Préférer accepter le format déjà décrit au Pilote comme une liste, et garder le rejet des clés contradictoires.
- Preuve de sortie: le handoff Procura déjà stocké, relu par le parseur, donne les huit clés sans appel fournisseur.
- Décision Morris: oui si le format accepté change le contrat de parse.

### N06-BOOT — reprise de restitution au démarrage RECETTE

- Catégorie: comportement incomplet et risque fournisseur.
- Symptôme: dossier terminal réécrit le 11/12 08:15 par le boot, pipeline laissé PARTIAL.
- Cause démontrée: `resumeIncompleteRestitutions` hors DEV, pipeline non COMPLETE.
- Appel fournisseur de ce boot: non attesté. Flags cognitifs encore à 1.
- Sévérité: bloquant pour la maîtrise opérationnelle. Un redémarrage ne doit pas rouvrir un dossier ni appeler un modèle.
- Solution: reprise d'observation seulement pour un run non terminal; restitution déjà collectée idempotente et sans fournisseur.
- Décision Morris: oui, confirmer l'interdiction d'appel au boot.

### N06-MODEL — modèle appliqué

- Catégorie: déficit de preuve. Réserve historique maintenue, non dupliquée.
- Le modèle demandé est `composer-2.5`. Le modèle réellement servi n'est pas dans le résultat persisté.
- Sévérité: non bloquant pour corriger le mandat. Bloquant si la réception exige l'identité d'exécution complète.
- Décision Morris: accepter le résiduel ou exiger le champ fournisseur au prochain run.

### N06-DURATION — durée et fin affichées

- Inclus dans N06-SUP. La collecte a des horodatages (envoi 18:07:33.935, rapport 18:10:15.315). L'UI ne peut pas les présenter comme durée de run faute de `natural_end`. Ne pas afficher 2 min 41 s comme durée d'exécution: c'est l'écart entre l'envoi et la réception du texte, pas une fin observée indépendante.

### N06-NORA — récit

- Catégorie: comportement incomplet, dépendant de N06-SUP.
- Synthèse déterministe correctement étiquetée. Pas de narration de suivi.
- Sévérité: amélioration une fois les faits disponibles. Non bloquant seul.
- Pas de nouveau moteur narratif.

### N05-R35 et réserves R01–R31, R33–R34, N01–N04

- Conservées ouvertes. Non requalifiées bloquantes par ce cycle.
- R35: confinement cwd sans sandbox, arbitrage A5 maintenu. Pas de nouvelle sandbox.
- R24: supersession maintenue. Pas d'exigence de fraîcheur documentaire globale.
- Modèle appliqué, activité LIVE, FinOps transverse: la partie directement nécessaire au suivi est dans N06-SUP. La refonte transverse reste différée.

### Hors périmètre

- Conformité métier Procura, contradiction d'approbateurs, rejeu des 15 tests: N07.
- Continuité de fil N08: NOT RUN.
- Roadmap non alignée sur le GO du 09/12: écart documentaire, non corrigé ici.

## 12. Remédiation intégrée proposée

Un macro-lot. Découpage non justifié: le mandat, le suivi et le parseur de handoff touchent le même parcours de réalisation. Les séparer recréerait des cycles documentaires.

Résultat utilisateur: préparer un contrat dont le mandat Git a une seule lecture, l'autoriser, voir la réalisation avancer sans clic répété, comprendre une fin, une incertitude ou un arrêt, et retrouver les trois restitutions corrélées.

IN:
- schéma d'outil, `gitScopeFromNora`, projection UI et chapitre Git de la transmission;
- observation LIVE sans wait bloquant, jalon de fin, durée;
- parseur d'identité de handoff;
- boot RECETTE sans réentrée fournisseur sur un dossier déjà collecté.

OUT:
- N07, N08, sandbox, second moteur Git, second autorisateur, SSE obligatoire, refonte FinOps, modification de Procura, édition de la Roadmap dans ce lot si Morris ne la demande pas.

Contrat d'acceptation:
- une version de contrat produite par l'outil ne peut pas dire à la fois « opérations aucune » et « commits et push autorisés »;
- l'empreinte couvre cette représentation unique;
- un run qualifié, écran laissé ouvert, montre prise en charge, au moins un jalon d'activité, puis une fin datée, sans Actualiser;
- le handoff au format liste en gras est corrélé ou explicitement rejeté avec la ligne fautive;
- un redémarrage ne crée ni tentative, ni décision, ni appel modèle sur un dossier déjà collecté;
- STOP, s'il est qualifié, distingue demande, confirmation et effets déjà produits.

Fichiers réellement concernés, sous réserve du GO:
- `web/src/domains/conversation/cursor-contract-production-tool.ts`
- `web/src/domains/conversation/nora-contract-bridge.ts`
- `web/src/domains/execution/technical-contract.ts`
- `web/src/components/figma/ContractViewer.tsx`
- `web/src/components/figma/realization-presentation.ts`
- `web/src/domains/execution/cursor-sdk-adapter.ts`
- `web/src/domains/execution/cursor-attempt-service.ts`
- `web/src/components/figma/CursorRealizationSurface.tsx`
- `web/src/components/figma/realization-followup.ts`
- `web/src/domains/execution/restitution-format.ts`
- `web/src/domains/execution/cursor-autonomous-restitution.ts`
- tests unitaires déjà nommés de ces modules

API et DB: pas de migration nécessaire si `publicationOps` reste dans `git_scope_json` et si les jalons restent dans `result_json`. Une colonne nouvelle n'est pas justifiée.

Impacts inverses: les contrats historiques sans `publicationOps` restent lisibles comme « non structurés », pas réécrits. Les tests qui exigent l'absence d'invention restent valides. Le parseur plus tolérant ne doit pas fusionner deux valeurs différentes d'une même clé.

Non-régression: pas de dispatch sans décision, pas de second envoi, pas d'inférence de permission, DEV et RECETTE isolés, `SFIA_BOOT_DEFER_NORA` conservé.

Documentation à synchroniser après GO, pas avant: réserve R32 dans le registre, pas la Roadmap tant que Morris n'a pas réceptionné.

Gates Morris: valider le périmètre, le contrat d'acceptation, puis un GO de correction distinct. Aucun GO d'exécution dans ce lot de correction. La campagne REAL vient après la correction, sous un autre GO.

## 13. Campagne complémentaire candidate

Pas six runs. Trois preuves suffisent après correction.

S1 — contrat. Déterministe. Produire et réviser un contrat avec mandat Git explicite, un contrat en lecture, un contrat sans Git. Interdit: « aucune » alors que les opérations sont dans le mandat, ou des opérations inventées. Pas de GO REAL.

S2 — nominal REAL, un seul run, après GO distinct. Autorisation, transmission dont l'empreinte est relue, activité visible écran ouvert, fin, trois restitutions corrélées. Interdit: second dispatch, succès de conformité inventé, durée qui bouge après la fin.

S3 — interruption, seulement si S2 a montré un suivi lisible, sous GO distinct. Demande STOP, état observé, effets déjà produits conservés. Interdit: présenter un cancel non confirmé comme un arrêt, ou un rollback.

S4 et S5 — déterministes, sans fournisseur. Erreur avant envoi, perte d'accusé simulée par le harness existant, reprise d'observation sans envoi, boot sur dossier PARTIEL sans écriture fournisseur. Pas de panne provoquée en production.

S6 — Nora, après S2 ou sur le dossier déterministe. Le Pilote demande l'état, le blocage, les actions restantes. Nora répond avec les faits Studio. Interdit: un avis à chaque tick, une réussite non observée, une synthèse administrative à la place des faits.

Niveau de ce cycle: diagnostic. Hors scope: nouveau DETERMINISTIC PROVEN, BROWSER PROVEN, LIVE PROVEN. Claims interdits: N05 sans réserve, N06 réceptionné, STOP garanti, sandbox prouvée, couverture exhaustive, READY FOR REAL, ADOPTED.

## 14. Fake / Real

Applicable. Frontières: Nora, Cursor SDK, GitHub, PostgreSQL, navigateur.

Entrée: un run REAL du 09/12, trois collectes persistées, empreintes recalculées, publication Git citée par la collecte et non revérifiée chez GitHub dans ce cycle. Harness SCRIPTED existant: il sait produire des observations d'activité et une fin; le chemin LIVE réel ne les a pas produites. L'écart de réalisme est précisément N06-SUP.

Fake nouveau: aucun. Tests lancés: aucun.

Bounded REAL proof: campagne suivante, GO distinct.

## 15. Arbitrages préservés

A1 racine durable. A2 Chantiers360 sans isolation supplémentaire. A3 branche dédiée autorisable. A4 révision par Nora, pas par SQL. A5 cwd sans sandbox accepté. R24 supersession. Pas de retour de READY/C5. Cursor exécute. Studio garde l'autorité, l'intégrité et la restitution. Nora n'est pas le superviseur des événements. Le GO REAL du 09/12 est consommé.

## 16. Validations de sortie

Git projet initial = final pour les branches produit. Review pack non versionné dans le workspace d'exécution. Handoff publié à part, mono-fichier. Aucune nouvelle HumanDecision, aucune nouvelle tentative, aucun dispatch pendant les lectures. Identité du run: `efx_4b0c0345` / V3 `tctr_1a22778c` / empreinte `29ae888a…`. DEV non touché et actuellement arrêté. Preuve GitHub distante des commits Procura: non refaite. Preuve navigateur: NOT OBSERVED.

## 17. Review Handoff

Décision: required. Mode: publish-in-cycle. Push L3 borné. Branche `sfia/review-handoff`. Fichier `sfia-review-handoff/latest-chatgpt-review.md`. Commit attendu: `docs(review-handoff): publish Next N05 N06 integrated gap investigation`.

Les SHA distant avant/après sont complétés dans le rapport final après publication.
