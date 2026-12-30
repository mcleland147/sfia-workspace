# SFIA Studio Next — Living Roadmap

## Checkpoint courant sur branche candidate — 30/12/2026 — acceptation E4 et clôture de construction conditionnée

**E4 ACCEPTED BY MORRIS WITH CARRIED RESERVES. RECETTE R01-R07 ACCEPTED BY MORRIS. R08 SECOND-ACCOUNT RECETTE DEFERRED. TWO-ACCOUNT REAL QUALIFICATION NOT FULLY PROVEN. E4 INTEGRATION AUTHORIZED. CLOSURE PENDING MERGE AND POST-MERGE CI.**
Morris confirme la réception fonctionnelle E4 en RECETTE. R01 à R07 sont déclarés satisfaisants. R08 avec Ludovic est reporté à plus tard et n'est ni PASS ni exécuté. Morris accepte de ne pas conditionner l'intégration E4 et la clôture de construction à cette dernière preuve humaine. R08 reste une exigence de qualification préalable à une éventuelle promotion STABLE ou adoption.
Candidat de construction `34245c95ab17191d905aad7fa16697aef9cca7d7`, arbre web `89ab86b4bb8148d92920ced530abf705157002fa`. RECETTE `:3200` build `07DjrE49_JJ7dGhEulDjb`. DEV `:3100` build `mBzLbR4SlQD7vR6dlCub-`.
[PV E4](../validation-qualite/recettes/recette-e4-reception-20261230.md). [Décision de clôture](decisions/2026-12-30-ml5-r5-cloture-construction-avec-reserves.md). [As-built](../architecture-technique/e4-github-open-as-built.md).
**MACRO-LOT A/B/C/D ACCEPTED AND INTEGRATED. E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 ACCEPTED AND INTEGRATED. ML5 OPEN UNTIL POST-MERGE ATTESTATION. R5 IN PROGRESS UNTIL POST-MERGE ATTESTATION. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.**

### Conditions d'entrée restantes pour R6 — non ouvertes

R6 n'est pas ouvert. Conditions encore applicables avant qualification finale / promotion :
- R08 second compte RECETTE avec Ludovic, preuve d'isolation multi-utilisateur ;
- TWO-ACCOUNT REAL QUALIFICATION NOT FULLY PROVEN, y compris persistance locale du second compte ;
- cookies same-host DEV/RECETTE ;
- ATLAS-011 OPEN et ATLAS-007 selon dernier état attesté ;
- 14 échecs unitaires historiques hors CI canonique ;
- limites LIVE/REAL, transcription, qualification visuelle historique ;
- exploitation, migration et promotion STABLE sous GO Morris distinct.



## Checkpoint précédent sur branche candidate — 30/12/2026 — acceptation Morris E3 et intégration autorisée

**E3 ACCEPTED BY MORRIS. E3 INTEGRATION AUTHORIZED. E3 NOT YET MERGED.** Première recette KO, correctif E3-R01 livré, recette corrective PASS. Morris : « c'est carré on valide ». Candidat `aa609affbbec136d94abf130d4f4e9b784259483`, arbre web `44af58b9773ee95a36dae9ab3434f3ee25ddbdef`. Recette REAL utilisateur sur un compte, non automatisée. TWO-ACCOUNT REAL QUALIFICATION NOT RUN, portée vers E4. [PV](../validation-qualite/recettes/recette-e3-identite-20261229.md). **E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E4 NOT STARTED. E4-CONFIG NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.**

## Checkpoint précédent sur branche candidate — 29/12/2026 — E3-R01 correctif identité GitHub livré

**E3-R01 CORRECTIVE CANDIDATE DELIVERED. E3 MORRIS TARGETED REAL RECETTE PENDING. E3 NOT ACCEPTED. E3 NOT MERGED.** Première recette Morris KO : rail et bandeau `Compte GitHub` / `?` après réauthentification. Cause : Better Auth 1.7.16 ignore `githubLogin` marqué `input: false` lors du mapping OAuth. Correctif : capture attestée à la création de session. Candidat `aa609affbbec136d94abf130d4f4e9b784259483`, arbre web `44af58b9773ee95a36dae9ab3434f3ee25ddbdef`, schéma 036. DEV build `8GMNVZ0uiZHB0luZeTsDL`. RECETTE build `5cmuWvh7hVo1RDR5yBkbS`, worktree `sfia-wt-recette-aa609affb`. REAL OAuth post-correctif pending. TWO-ACCOUNT REAL QUALIFICATION NOT RUN. [As-built](../architecture-technique/e3-identite-github-as-built.md). **E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E4 NOT STARTED. E4-CONFIG NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO PR FOR E3. NO MERGE FOR E3. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.**

## Checkpoint précédent sur branche candidate — 29/12/2026 — E3 identité GitHub livré DEV et RECETTE

**E3 IMPLEMENTED. E3 MORRIS RECETTE PENDING. E3 NOT ACCEPTED. E3 NOT MERGED.** Candidat `d487ec9c920c498b6b2166173b8548a565ce0b3a`, arbre web `1880729eb598c7dae4752877329a3c12889cece7`, schéma 036. DEV build `MslmmPxbX11uEXQPGHNNC`. RECETTE build `g427jhaKpHRNyhEpkgxXz`, worktree `sfia-wt-recette-d487ec9c9`. Login GitHub attesté et avatar projetés dans le shell. PilotId et patrimoine conservés. REAL OAuth Morris pending. TWO-ACCOUNT REAL QUALIFICATION NOT RUN. [As-built](../architecture-technique/e3-identite-github-as-built.md). **E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E4 NOT STARTED. E4-CONFIG NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO PR FOR E3. NO MERGE FOR E3. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.**

## Checkpoint précédent — 29/12/2026 — E2 intégré sur main

**E2 ACCEPTED AND INTEGRATED.** PR #719 MERGED. `main@626cbc390805e5fafce6b93362d376c6ca82147d`. CI post-merge run `52608570975` SUCCESS. Arbre web E2 `af0a0e2d032d98444d6bbd0fef8cc7930858770d`. [PV consolidé](../validation-qualite/recettes/recette-e2-20261229.md).

## Checkpoint précédent sur branche candidate — 29/12/2026 — acceptation Morris de l'Ensemble 2 et intégration autorisée

**E2-A ACCEPTED BY MORRIS. E2-B ACCEPTED BY MORRIS. E2 FUNCTIONALLY ACCEPTED BY MORRIS. E2 INTEGRATION AUTHORIZED. E2 NOT YET MERGED.** [PV consolidé](../validation-qualite/recettes/recette-e2-20261229.md). Morris a accepté les finitions E2-A, y compris E2A-ZR01 et E2A-ZR02, le compositeur et la dictée E2-B, et les scénarios microphone M01 à M06 déclarés PASS. Candidat de construction E2-B `3388b578973f82f3a2182ca0e8ed0f87aa2c03fd`, arbre web `af0a0e2d032d98444d6bbd0fef8cc7930858770d`, HEAD avant consolidation documentaire `87a7c993e084171ef57c5e552400a2755beaef8e`. E2-A `850afe2b327ed955b2b9c10b654b8960fb5da88d` est ancêtre. RECETTE build `XHJAHUWlgYOFaTrjSfkJp`. La capture Morris de dictée naturelle de 38 secondes est une recette humaine déclarée, non une preuve automatisée. Réserves portées : cookies same-host, 14 échecs unitaires historiques, limites zoom extrême, corpus synthétique, noms propres et identifiants techniques, `delay` non ré-échoié. Le checkpoint E1 ci-dessous est historique : `origin/main` contient déjà le merge E1 PR #718. **E1 ACCEPTED AND INTEGRATED. E3 NOT STARTED. E4 NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.**

## Checkpoint précédent sur branche candidate — 29/12/2026 — réception finale Morris de l'Ensemble 1

**E1 ACCEPTED BY MORRIS — WITH CARRIED RESERVES / INTEGRATION AUTHORIZED — NOT YET MERGED.** [PV final et registre des réserves](../validation-qualite/recettes/recette-e1-d-20261229.md). Morris a validé la réception le 29/12/2026 après les essais ciblés Lille (choix retenu complet et reconfirmation), Windows (nouvel acquis, point ouvert et provenance des lectures), SAS impressions (aperçu renseigné sans autorisation implicite). Candidat réceptionné `9e6a5106aa95b07b13f30e6e4b5c6977ea455837`, arbre web `f5c9649a0f5e0d42e756be0870db3e3f6e927b96`, RECETTE build `vL9pdzaXZz1lVERHc_YO2`. Réserves E1C-R01–R06 consolidées dans le PV ; historiques non reconstruits, responsabilité cognitive Nora R03/R04, cookies same-host, 14 échecs unitaires historiques et réserves ML5 antérieures portées. Handoff 04:46 publié mais contenu incomplet : régularisation et relecture distante avant gate PR. Intégration conditionnelle autorisée sous mandat Cursor, aucun merge à ce checkpoint. La préparation E2 UX relève d'un mandat distinct après preuve d'intégration. **E2 NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.**

## Checkpoint précédent sur branche candidate — 29/12/2026 — finalisation E1-D R01 livrée DEV et RECETTE

**E1-D R01 CANDIDAT LIVRÉ — E1 NON ACCEPTÉ.** SHA de construction `9e6a5106aa95b07b13f30e6e4b5c6977ea455837`, arbre web `f5c9649a0f5e0d42e756be0870db3e3f6e927b96`. DEV build `_N5nSLjJ_T9MSB80WHBDR`. RECETTE build `vL9pdzaXZz1lVERHc_YO2`, worktree `sfia-wt-recette-9e6a5106a`. Le chemin structuré ne coupe plus un énoncé D6 à 2 000 caractères ; un dépassement est refusé sans écriture. LIVE DEV : refus 2 003 caractères, décision 535 caractères intégrale, révision conversationnelle 592 caractères affichée dans le Journal. Recette métier Morris pending. Pas de promotion ni ouverture E2. E1 NOT ACCEPTED. E2 NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO MERGE. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Checkpoint précédent sur branche candidate — 29/12/2026 — candidat E1-D livré DEV et RECETTE

**E1-D CANDIDAT LIVRÉ — E1 NON ACCEPTÉ.** SHA de construction `bae2badf41c86cb8731d3a874b501e0442c497b0`, arbre web `f56a0118221482c98668122a1e693ee48ab7da3f`. DEV build `VJGDkaAfvCTFIzZyIVFlT`. RECETTE build `lac5Z0X-2Eu1z4WvOhgtm`, worktree `sfia-wt-recette-bae2badf4`. Causes RECETTE lues sans mutation : persistance D6 encore coupée à 500 caractères ; compactage d'écriture des points ouverts à 280 ; synthèse parent absente du listing de contexte ; lectures web de ce tour non attestées à la restitution ; aperçu SAS limité aux clarifications D2. LIVE DEV isolé : décision révisée de 533 caractères affichée intégralement, point ouvert de 321 caractères, synthèse parent conservant les faits encore valides, recherche Microsoft avec distinction lecture/découverte. Recette métier Morris pending. Pas de promotion ni ouverture E2. E1 NOT ACCEPTED. E2 NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO MERGE. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Checkpoint précédent sur branche candidate — 29/12/2026 — recette Morris E1-C et préparation de la sortie E1

**RECETTE E1-C FAVORABLE AVEC RÉSERVES OBSERVÉES — E1 NON ACCEPTÉ.** [PV de recette du 29/12](../validation-qualite/recettes/recette-e1-c-20261229.md). Identité de construction livrée inchangée : `e7f4c7308dd2a081b9c0c620c664f327770583ce`, arbre web `57254a767b86eaedd30e7dec1eee7794efd4def3`, RECETTE build rapporté `aFXF9n_5AGH83Jmim4utp`. Acquis : reprise du reproducteur Lille, décision créée et reconfirmation sans doublon visible, révision Orion, continuité SAS, transfert 3/3 pièces, autonomie de recherche et capitalisation d'un nouvel axe Windows 10. Réserves : texte de décision et points ouverts interrompus à l'écran, appauvrissement de la synthèse parent après ajout du sujet ESU, acquis de recherche et provenance/restitution à vérifier, cohérence des points ouverts SAS et tentatives échouées à corréler. Une lecture partielle utile n'est pas un défaut par principe (arbitrage Morris). Morris souhaite une convergence corrective unique de sortie E1 puis passage E2 UX ; périmètre et critères proposés dans le PV, mandat technique et réception à venir. Consolidation D1 documentaire autorisée sur la branche candidate, sans code ni changement de statut. E1 NOT ACCEPTED. E2 NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO MERGE. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Checkpoint précédent sur branche candidate — 28/12/2026 — candidat E1-C livré DEV et RECETTE

**E1-C CANDIDAT LIVRÉ — E1 NON ACCEPTÉ.** SHA `e7f4c7308dd2a081b9c0c620c664f327770583ce`, arbre web `57254a767b86eaedd30e7dec1eee7794efd4def3`. DEV build `efx1szJfIWOeVPvI0a6S2`. RECETTE build `aFXF9n_5AGH83Jmim4utp`. Causes RECETTE lues sans mutation : suffisance héritée bloquant la réévaluation, message courant sans identifiant, `subjectId` d'intent co-proposé non résolu, plafond D6 à 500 caractères. LIVE DEV isolé favorable sur le reproducteur retour arrière. Recette Morris pending. Pas de promotion ni ouverture E2. E1 NOT ACCEPTED. E2 NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO MERGE. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Checkpoint précédent — 28/12/2026 — recette Morris E1-B

**E1-B NON ACCEPTÉ — ORION-001 REPRODUIT.** [PV Orion et nouveau SAS du 28/12](../validation-qualite/recettes/recette-orion-et-sas-e1-20261228.md). Candidat essayé `ab711211c84835ced0f6e3cd4f7eaa0dafb8f524`, arbre web `c441868718b21378454f5edb0a5926cdd1e82eb5`, RECETTE build rapporté `1janoHxvRInEbxu7KbH16`. Acquis : confirmation du nom sans répétition, lecture/transfert des deux pièces, consolidation initiale SAS→projet, capitalisation des critères et réduction du point ouvert (48 s), notice unique, acquis dépliables. Blocages : nouveau tour explicite de retour arrière Partiel à 32 s sans réponse, refus de capitalisation SAS et Orion, synthèses parent/Budget obsolètes, nouvelle décision non attestée. Défaut PJ optimistes sous forme de texte (SAS et Travail, identifié en code) et réserves de restitution. Cause nouvelle non corrélée aux logs ; ne pas assimiler à la seule erreur historique `replyDraft`. Prochaine étape proposée : macro-lot de stabilisation E1-C, à mandater puis revoir avant réception Morris ; pas de promotion ni ouverture E2. Consolidation documentaire factuelle sur GO Morris, sans modification de la méthode ou du produit. E1 NOT ACCEPTED. E2 NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO MERGE. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Checkpoint précédent — 27/12/2026 — réception Morris du macro-lot D

**MACRO-LOT D ACCEPTED WITH CARRIED RESERVES — INTEGRATION AUTHORIZED.** SHA de construction réceptionné `f54069d3219b964d2f01ad076233e7938bd06f7d`, arbre web `6e747679a8d13a580749dde7219417c583fdbf22`. Essais Morris RECETTE 27/12 ~16:47 et ~16:49 CET corrélés en lecture seule : continuité `tcmd_a060dac8` sans nouvelle lecture Git ; lecture dossier 03 `tcmd_ae473048` `read_git_file` AVAILABLE, commit `928d4eed`, blob `adb6b180`, 8665 caractères. FinOps segments 08/09 et cumul travail `cgw_801a718f` concordants. Réserve D3 chronologie de restitution conservée : l’ordre réel du 24/12 est échec `REF_UNRESOLVED` 16:45:55 UTC puis lecture réussie 16:46:01 UTC ; la restitution peut encore présenter l’échec comme postérieur. ATLAS-011 OPEN. Merge non encore exécuté à ce checkpoint. ML5 OPEN. NO RELEASE. NOT ADOPTED.

## Checkpoint précédent — 27/12/2026 — consolidation finale du macro-lot D

**MACRO-LOT D — CONSOLIDATED CANDIDATE / NOT ACCEPTED.** SHA de construction `f54069d3219b964d2f01ad076233e7938bd06f7d`, arbre web `6e747679a8d13a580749dde7219417c583fdbf22`. FinOps : un agrégat positif inférieur aux détails connus ne sous-représente plus la consommation ; une estimation calculable d’une couverture partielle n’est plus classée KNOWN. Chronologie : la dernière tentative s’appuie sur `lastNotes` / `lastAttempt`, pas sur l’ordre du tableau ni sur des notes concaténées ; un `ACCESS_DENIED` postérieur reste visible. Réconciliation : autorité Git canonique `resolvePilotGitRepository` ; PR fusionnée qualifiée sur HEAD de publication distinct du merge. CI 37/37. DEV `tthNxCqGj_cb5ZeIvFIK0`. RECETTE `N89uatYhPfyfysTE5FbWT`, compteurs inchangés. ATLAS-011 OPEN. ATLAS-007 FAIL après chargement production isolé (fixture de route). 14 unitaires hors CI inchangés. MACRO-LOT D NOT ACCEPTED. ML5 OPEN. NO RELEASE. NOT ADOPTED.

## Checkpoint précédent — 27/12/2026 — candidat DEV du macro-lot D

**MACRO-LOT D — DEV CANDIDATE / NOT ACCEPTED.** GO Morris d’exécution corrective après diagnostic `1d95d3a568358db243e76bd3c73c24bf000acb96`. SHA de construction `ca9865f7ce0706b683568fd4b28c14ae93e26af2`, arbre web `37eee54018f8e775f28bce7432fd986392b239d6`. Branche `fix/next-ml5-consolidation-d`. Correctifs : visibilité historique des dépôts retirés sans restaurer un droit courant ; le détachement projet n’est pas une révocation GitHub (décision 17/12) ; agrégat FinOps partiel ou `outputTokens=0` SDK par défaut ne fait plus perdre une sortie de détail connue ; le contexte de continuation ne présente plus un `REF_UNRESOLVED` antérieur comme dernière lecture réussie ; réconciliation historique possible sans exiger le rattachement projet. CI locale :5436 PASS 37/37, schéma 033, 2/2 parcours navigateur. C4 PG verts après requalification des oracles de détachement. C5/C6/C18 requalifiés. Playwright ATLAS-007 FAIL sur compilation à froid `:3101` (chargement projet > 60 s) — réserve portée. ATLAS-011 : contenu D4 V2 RECETTE = blob GitHub `003e94c7f1c32c43dcd7116b915cd0a32345f0ce`, réconciliation RECETTE non exécutée. RECETTE non modifiée. MACRO-LOT A INTEGRATED. MACRO-LOT B INTEGRATED. MACRO-LOT C INTEGRATED WITH CARRIED RESERVES (`main@0f37383901a3e3298a56352542a6638045aff842`, PR #716). MACRO-LOT D NOT ACCEPTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Checkpoint précédent — 26/12/2026 — réception Morris du macro-lot C, intégration autorisée

**MACRO-LOT C — ACCEPTED WITH CARRIED RESERVES BY MORRIS — INTEGRATION AUTHORIZED / NOT YET MERGED.** Réception LIVE Atlas RECETTE le 26/12/2026. Dernier tour `tcmd_f80fb62c-16d3-4fba-9a7f-66908fb60bd7` COMPLETE en 15 701 ms, relation CONTINUE, aucun outil métier, modèle admis et attesté `gpt-6-luna`, effort admis `medium`, effort appliqué `UNVERIFIED`. Préparation 948 ms, rattachement 4 402 ms, restitution fournisseur 10 055 ms. FinOps du tour : 46 150 entrée, 1 893 sortie, 2 requêtes SDK mesurées, raisonnement 501 inclus dans la sortie, 6 lignes DETAIL non additives, estimation Studio 0,0055615 USD, distincte d’une facture. SHA de construction `8b7e8df73ab151f360fc6c5bdea3836150aeea92`, arbre web `013ee11ee03ddc4e526f1385e3e594e9bee3f0d3`. DEV :3100 build `LBbICKS2A3EWwQoDY-mIZ`. RECETTE :3200 build `7Anxz_EngMLVzJUbbUM6Z`, worktree `sfia-wt-recette-8b7e8df73`. Acquis Morris du 24/12 conservés : préparation Atlas 0,9–1,9 s, modèle appliqué attesté, lecture Git au commit exact, aucune réalisation ni mutation documentaire. Aucun SLA nouveau. Le merge n’est pas encore exécuté. Macro-lot D non ouvert. Réserves : ATLAS-005 CLOSED WITH CARRIED HISTORICAL RESERVE, cause historique non établie ; ATLAS-011 ; ATLAS-018 ; inventaire 2/3 ; Playwright ATLAS-007 ; six échecs d’intégration ; quatre révocations C4 ; C18 productionInstruction ; `tcmd_28d7af57` UNKNOWN ; isolation cookies ; code HTTP S4 non conservé ; coût facturé non attesté ; effort UNVERIFIED ; escalade et délégation LIVE non démontrées ; absence de garantie générale de latence ; writer FinOps pouvant exclure une sortie de détail connue si un agrégat partiel ou `outputTokens=0` par défaut est retenu, défaut démontré sur données construites, non observé LIVE Morris, dette avant qualification finale et STABLE ; écart de chronologie Nora du 26/12 sur `REF_UNRESOLVED` du dossier 03. MACRO-LOT A INTEGRATED. MACRO-LOT B INTEGRATED. N07 CLOSED WITH CARRIED RESERVES. N08 ACCEPTED WITH CARRIED RESERVES. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Checkpoint précédent — 26/12/2026 — candidat C consolidé, RECETTE livrée

**MACRO-LOT C — CONSOLIDATED CANDIDATE PUBLISHED AND DEPLOYED / NOT ACCEPTED.** SHA de construction `8b7e8df73ab151f360fc6c5bdea3836150aeea92`, arbre web `013ee11ee03ddc4e526f1385e3e594e9bee3f0d3`. DEV :3100 build `LBbICKS2A3EWwQoDY-mIZ`. RECETTE :3200 build `7Anxz_EngMLVzJUbbUM6Z`, worktree `sfia-wt-recette-8b7e8df73`. Correctif FinOps : un détail incomplet ne remplace plus un agrégat SDK fiable. CI :5436 PASS 37/37. C non réceptionné. ML5 OPEN. NO RELEASE. NOT ADOPTED.

## Checkpoint précédent — 24/12/2026 — qualification technique C après LIVE RECETTE Morris

**MACRO-LOT C — NOT ACCEPTED.** LIVE RECETTE Morris corrélé. RECETTE reste sur `52dd866d7` / build `4k-80c3RNj4_FKpFxG83c`. Un correctif local d’attestation FinOps est qualifié ; push projet et nouvelle livraison RECETTE attendent un GO distinct. ML5 OPEN. NO RELEASE. NOT ADOPTED.

## Checkpoint précédent — 24/12/2026 — candidat consolidé du macro-lot C, RECETTE mise à disposition

**MACRO-LOT C — CONSOLIDATED CANDIDATE PUBLISHED AND DEPLOYED / NOT ACCEPTED.** SHA de construction `52dd866d74f8982f45c0f4330799c7eb8994e9c8`, arbre web `8cf86373f2770eb1dc706c7cb78ae206f3ffee4a`. DEV :3100 build `g2QTjJGacEUyU9xNyiqXf`. RECETTE :3200 build `4k-80c3RNj4_FKpFxG83c`, worktree `sfia-wt-recette-52dd866d7`. Préparation complète 200 messages : 12 lectures GitHub sans cache, 1 avec cache, seconde requête revérifiée. LIVE DEV : P3 `tcmd_0d98ed12` a relu V1 et V2 ; P6 `tcmd_a835aa83` COMPLETE ; modèle `gpt-6-luna` attesté. Le refus V2 précédent venait d’un identifiant documentaire erroné `doc_…4fc0` au lieu de `doc_…4fc4`. Atlas LIVE réservé à Morris. CI :5436 PASS 37/37. Réserves : ATLAS-011, ATLAS-018, inventaire 2/3, Playwright ATLAS-007, six échecs d’intégration, quatre révocations C4, C18, isolation cookies, latence Atlas, coût facturé, effort UNVERIFIED, escalade et délégation LIVE. MACRO-LOT A INTEGRATED. MACRO-LOT B INTEGRATED. ML5 OPEN. NO RELEASE. NOT ADOPTED.

## Checkpoint précédent — 24/12/2026 — candidat DEV du macro-lot C

**MACRO-LOT C — DEV CANDIDATE PUBLISHED AND SERVED / NOT ACCEPTED.** Candidat technique `fix/next-ml5-consolidation-c@f33c4cdd82fa77001e59d72cd099935577bc3275`, arbre web `7e6a2d3e306cc0daccfffd4690d99f7de0929872`. DEV :3100 build `CcldRFQwE73l_yFFshFtG`, OBS `source_sha` aligné sur le SHA de construction. RECETTE inchangée, build `0ViqPa3tojKxc3S6Un_ND`. Préparation Studio instrumentée ; cache de résolution étendu à toute la préparation pré-conducteur. Mesure déterministe : 6 lectures d’installation GitHub avant, 1 après, 18 acquis toujours visibles. LIVE DEV : première activité `nora.context.prepare` vers 1 s ; P6 `tcmd_c6116400` COMPLETE avec restitution honnête d’accès Git indisponible ; modèle fournisseur `gpt-6-luna` attesté. P3 `tcmd_68b99a90` a relu V1 dans le tour ; V2 a été refusée. Atlas LIVE RECETTE non rejoué. CI locale :5436 PASS 37/37, schéma 033, deux parcours navigateur. Macro-lot C non réceptionné. Réserves conservées : ATLAS-011, ATLAS-018, inventaire 2/3, Playwright ATLAS-007, six échecs d’intégration, quatre révocations C4, C18 productionInstruction, isolation cookies, escalade et délégation LIVE non démontrées, Git REAL Atlas non rejoué, coût facturé non réconcilié. MACRO-LOT A INTEGRATED. MACRO-LOT B INTEGRATED ON MAIN `9d714b9728afd8a0b5097a42622f162cb8a2211f` PR #715. N07 CLOSED WITH CARRIED RESERVES ; N08 ACCEPTED WITH CARRIED RESERVES ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## Checkpoint précédent — 24/12/2026 — réception Morris du macro-lot B, intégration autorisée

**MACRO-LOT B — ACCEPTED WITH CARRIED RESERVES BY MORRIS — INTEGRATION AUTHORIZED / NOT YET MERGED.** Réception LIVE Atlas RECETTE le 24/12/2026. S1, S2 et S3 PASS. S4 : premier passage en limite technique `tcmd_ca78b3d6`, reprise indépendante réussie, dernier rejeu `tcmd_6de1e07a` COMPLETE en 40 s, rattachement réel CONTINUE sur `cgw_03493af7`, trois priorités justifiées, aucune réalisation. Morris confirme le retrait de l’encadré « Questions du travail en cours » ; les questions internes restent persistées. ATLAS-005 CLOSED WITH CARRIED HISTORICAL RESERVE. SHA de construction `6e019a53d0b932338e2b0a30af3649ab6a6458c5`, arbre web `32dbca97231c2b87a213d93ae5ad38b578599f6b`. RECETTE reste sur le runtime réceptionné, build `0ViqPa3tojKxc3S6Un-ND`. Le merge n’est pas encore exécuté. Macro-lot C non ouvert. Réserves : ATLAS-011, ATLAS-018, inventaire 2/3, Playwright ATLAS-007, six échecs d’intégration, quatre révocations C4, C18 productionInstruction, `tcmd_28d7af57` UNKNOWN, isolation cookies, modèle appliqué UNVERIFIED, escalade et délégation LIVE non démontrées, latence partiellement expliquée, code HTTP S4 non conservé. N07 CLOSED WITH CARRIED RESERVES ; N08 ACCEPTED WITH CARRIED RESERVES ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## Checkpoint précédent — 24/12/2026 — réception fonctionnelle B, candidat correctif

**MACRO-LOT B — CONSOLIDATED CANDIDATE PUBLISHED AND DEPLOYED / NOT ACCEPTED.** GO Morris du 24/12/2026. SHA de construction `6e019a53d0b932338e2b0a30af3649ab6a6458c5`, arbre web `32dbca97231c2b87a213d93ae5ad38b578599f6b`. DEV :3100 build `Suu_RreBKIgIGJta0f0d0`. RECETTE :3200 build `0ViqPa3tojKxc3S6Un-ND`. Manifeste `exploitation/manifestes/ml5-b-final-acceptance-recette-manifest-20261224.md`. La réception Morris S1–S3 est PASS. S4 a échoué une première fois sur `tcmd_ca78b3d6` : la sonde de rattachement a reçu une génération dont l’usage n’était pas mesuré, puis la relance SDK a été refusée comme `cognitive_usage_unknown`. Le statut HTTP exact n’est pas conservé. Correctif : une erreur HTTP sans usage ne bloque plus la relance déjà autorisée, et un timeout reste distinct. L’encadré « Questions du travail en cours » est retiré du panneau ; les questions internes restent persistées. ATLAS-005 : rejeu Morris S2 favorable, EXIT CRITERIA SATISFIED — MORRIS ACCEPTANCE REQUIRED ; cause du 16/12 non établie. Réception Morris non prononcée. Macro-lot C non ouvert. N07 CLOSED WITH CARRIED RESERVES ; N08 ACCEPTED WITH CARRIED RESERVES ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## Checkpoint précédent — 24/12/2026 — candidat B livré en RECETTE

**MACRO-LOT B — FINAL CANDIDATE PUBLISHED AND DEPLOYED / NOT ACCEPTED.** GO Morris du 24/12/2026. SHA de construction `f5bad9aceef22a16af841a0abbe5e08db0cfe3e4`, arbre web `dbe1672aada057e42f14708aab5bbd560c6d8a66`. DEV :3100 build `_4tgF4Z9ImQUzQq458kRd`. RECETTE :3200 build `hgee7tsvleRsl_yKL1S81`. Manifeste `exploitation/manifestes/ml5-b-finalization-recette-manifest-20261224.md`. Le nom du projet créé est transmis à Nora. Les questions déterminantes restent visibles. LIVE DEV a restitué le nom du projet, comparé deux révisions sans écriture, et déclaré une lecture partielle puis sa continuation. Le modèle appliqué reste UNVERIFIED, sujet C. ATLAS-005 historique non clôturée. Réception Morris non prononcée. Macro-lot C non ouvert. N07 CLOSED WITH CARRIED RESERVES ; N08 ACCEPTED WITH CARRIED RESERVES ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## Checkpoint précédent — 24/12/2026 — candidat DEV du macro-lot B

**MACRO-LOT B — DEV CANDIDATE CONSTRUCTED / NOT ACCEPTED / NOT ON RECETTE.** GO de construction corrective Morris du 24/12/2026 après revue du diagnostic B. Branche `fix/next-ml5-consolidation-b`, base `main@51430bafe96396b793c6362a57f058098d5809cf`. SHA de construction DEV `3d52157d91c3e5ebb24a4203454147ce657d493e`. HEAD documentaire `6cdb753122fe4681fe5d0349edf83828371ef49a`. Arbre web `74bfaccd34d6825b0425363a5ffecdbe2f9d7213`. Build DEV `iceSesTGjhTZSguZnnqEJ`. Le contrat LIVE restitue désormais `proposedCognitiveModel`, `proposedCognitiveEffort`, `investigationMode`, `determiningQuestions` et `remainingWorkItems`. Les clarifications seules ne deviennent plus des questions déterminantes bloquantes. Les questions cognitives ouvertes sont distinguées des points du Journal. Candidat construit et servi en DEV uniquement. Réception B, RECETTE et intégration main non prononcées. Macro-lot C non ouvert.

## Checkpoint précédent — 24/12/2026 — intégration du macro-lot A sur main

**MACRO-LOT A — ACCEPTED WITH CARRIED RESERVES BY MORRIS — MERGED ON MAIN.** PR [#714](https://github.com/mcleland147/sfia-workspace/pull/714) mergée. `main@51430bafe96396b793c6362a57f058098d5809cf`. Arbre web `601e5a8c49ab6d0ba83453c2a7958a954bab2de9`. CI pré-merge `51364381895` SUCCESS. CI post-merge `51365330481` SUCCESS. Handoff d’intégration `24d0c1b849a9fc6fdfc3020ce19a62ca0cc6082f`. RECETTE reste sur le build reçu `jSjfPBdOmRG3eTzHw-2J9`, SHA de construction `1aa496310009f208c995245c77d03e225379da78`. Le checkpoint du 23/12 ci-dessous reste l’historique de réception, antérieur au merge.

## Checkpoint précédent — 23/12/2026 — réception finale du macro-lot A et GO d’intégration

**MACRO-LOT A — ACCEPTED WITH CARRIED RESERVES BY MORRIS — INTEGRATION AUTHORIZED / NOT YET MERGED.** Réception finale RECETTE et accord explicite de Morris le 23/12/2026 (« c'est good je valide », puis GO d'intégration). Le périmètre reçu est le runtime construit sur `1aa496310009f208c995245c77d03e225379da78`, arbre web `601e5a8c49ab6d0ba83453c2a7958a954bab2de9`, build RECETTE rapporté `jSjfPBdOmRG3eTzHw-2J9` (:3200, schéma 033), sur la branche `fix/next-ml5-consolidation-a` à `97666e5ffbeb9bb92d9dfba08bc794e3453e05ff` avant cette consolidation. Base main observée `a0f13d4ed805bed14b976f136f99fcaa4e52e417`. [Handoff technique figé](https://github.com/mcleland147/sfia-workspace/blob/4467193f9e6a20709f0830ec33de0a9c38def40f/sfia-review-handoff/latest-chatgpt-review.md), blob `a3ecb839250470e1290524dfc590e476fb502cef` ; manifeste final `exploitation/manifestes/ml5-a-business-titles-recette-manifest-20261223.md`. Identités runtime rapportées par Cursor, réception visuelle LIVE par Morris ; aucune nouvelle observation runtime instrumentée par ChatGPT.
 
### Réception fonctionnelle et limites
- ATLAS-006 : défilement dans la comparaison de versions reçu ; ATLAS-024 : numérotation continue reçue sur le parcours Atlas (capture 01–03, cinq cycles annoncés, non exhaustive) ; ATLAS-022 : titres métier des mandats de publication reçus, fallback « Arbitrage sans titre éditorial » conservé en l'absence de référence attestée ; ATLAS-023 : absence de bilan devenue obsolète disparue des acquis courants, historique conservé.
- ATLAS-007/009/019 : restitution nominale d'une réalisation existante acceptée par Morris. Le dernier tour affiche notamment les titres de cinq réalisations identifiées, le titre « Investigation de la chaîne d’autorité et des effets externes » pour les consultations du bilan, rapport SDK et Review Handoff ; détails des sections du bilan visibles (synthèse, recommandation). Deux lignes génériques « Consultation d'une réalisation » restent visibles à 00:35 ; aucune identité n'est déduite ni cause supposée à partir de ces lignes. La réponse indique qu'aucune nouvelle réalisation ni modification n'a été effectuée ; pas de contrôle DB indépendant de ce dernier tour. Pas de preuve exhaustive du parcours interrompu ATLAS-007 ni de l'effet de capitalisation D4 ATLAS-009. ATLAS-019 : trois pièces retrouvées au commit `928d4eed` lors du rejeu nominal antérieur ; inventaire propriétaire historique toujours 2/3 (SHA de déclaration mal formé, non réparé, pas de recollecte).
- ATLAS-001 : correction existante requalifiée DEV, scénario Atlas sans cycle actif non rejoué. ATLAS-005 (macro-lot B), ATLAS-011 (référence historique V2/#710 non réconciliée), ATLAS-018 (sélection/restitution et effet ambigu non rejoué) restent ouverts / réserves portées.
- Latence : CAUSE PARTIALLY ESTABLISHED. Observations successives ~33,4 s / 103,3 s, 28 s / 65,6 s et dernière capture ~29 s / 62 s (première activité détaillée / durée totale). Pas de comparaison contrôlée ni de correction de latence ; découpage des 23,7 s de préparation avant premier événement du premier tour non établi. Sujet à reprendre en C.
- CI locale canonique PASS rapportée (37/37, schéma 033, 2 parcours CI) et tests ciblés titre/fusion/autorité/budget et navigateur déterministe. Playwright nommé ATLAS-007 NON VERT ; six échecs d'intégration et quatre échecs de révocation C4 reproduits sur références antérieures, conservés. Une preuve déterministe ne vaut pas preuve LIVE/REAL exhaustive. Le scénario de test des titres simule des événements en DEV ; conserver la dette de représentativité du harnais et son exit (réexercer le producteur canonique ou isoler le harnais) à instruire, sans ouvrir de nouveau lot par cette décision. Les réserves propres à la réalisation Atlas consultée (preuve statique, SHA contractuel erroné, handoff métier incomplet, référence SDK invalide) ne sont pas levées par cette réception.

### Gate d'intégration et trajectoire
GO Morris borné du 23/12/2026 : consolidation documentaire par ChatGPT sur la candidate (Roadmap, dossier transversal, README campagne ATLAS), puis Cursor en une chaîne unique commit/push si nécessaires, PR vers main, CI pré-merge, merge préservant le candidat, CI post-merge et vérification Git distante, sans nouveau GO intermédiaire si PASS ; STOP sur anomalie bloquante ou changement de périmètre. Handoff required / publish-in-cycle, branche canonique `sfia/review-handoff`. Aucun changement runtime/code/DB, aucun redéploiement, aucune suppression de branche, aucun contournement de gate, aucune promotion. L'intégration et ses preuves restent à établir ; la réception ne vaut pas merge. Macro-lot B à préparer après revue du résultat post-merge et décision de construction distincte. N07 CLOSED WITH CARRIED RESERVES ; N08 ACCEPTED WITH CARRIED RESERVES ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## Checkpoint précédent — 23/12/2026 — titres métier de l'activité Nora

**CORRECTIF CANDIDAT — RÉCEPTION FINALE MORRIS EN ATTENTE.** Le tour Atlas `tcmd_623ba413` a consulté le bilan, le rapport SDK et le Review Handoff de `efx_52ba341a`. Le contrat `tctr_2ec32c0a` porte le titre « Investigation de la chaîne d’autorité et des effets externes ». Les événements persistés avaient `title` nul. La fusion des sources ignorait un titre nouvellement attesté lorsque la même observation existait déjà sans titre. Après correction, une relecture restitue le titre propriétaire. CI locale PASS. Le parcours navigateur déterministe des titres est vert. Playwright ATLAS-007 reste non vert.

## Checkpoint précédent — 23/12/2026 — robustesse de la nomenclature LIVE

**CORRECTIF CANDIDAT — RÉCEPTION FINALE MORRIS EN ATTENTE.** L'enrichissement du titre ne bloque plus une consultation autorisée. Le budget n'est plus recrédité après une lecture déjà réglée. Sans titre propriétaire, la projection affiche la nature de l'opération, pas le libellé générique de Nora. Le diagnostic de latence reste CAUSE PARTIALLY ESTABLISHED. CI locale PASS. Playwright ATLAS-007 non vert : l'historique d'activité n'est pas apparu.

## Checkpoint précédent — 23/12/2026 — activité LIVE et délai initial

**CORRECTIF CANDIDAT — RÉCEPTION FINALE MORRIS EN ATTENTE.** Le tour Atlas `tcmd_d3dfee57` a été identifié par `op_f385cc57`. La première activité détaillée est enregistrée 33,4 s après l'acceptation. Le client a identifié le tour en 0,8 s. Les 23,7 s avant le premier événement d'activité restent non découpées. Aucune correction de latence. Les consultations de bilan, rapport SDK et Review Handoff prennent le titre du contrat propriétaire. CI locale PASS. Playwright nommé toujours non vert.

## Checkpoint précédent — 23/12/2026 — identité des productions et qualification A

**CANDIDAT LIVRÉ EN RECETTE — RÉCEPTION MORRIS EN ATTENTE.** `2591581799781d58d62a194ad8292f9394c98d54`, RECETTE :3200 build `0AAc7yJCNBr1DZXL7HEsP`. Manifeste `exploitation/manifestes/ml5-consolidation-a-recette-manifest-20261223.md`. La découverte, la lecture et l'inventaire D8 utilisent l'identité dépôt / commit / chemin. Un SHA complet ne suffit pas. Une référence rejetée n'est pas lue comme production attestée. Plusieurs identités consultables sur le même chemin restent ambiguës. ATLAS-023 : tests PostgreSQL du bilan valide, invalide, provenance, réserve distincte, historique conservé, séparation Pilote, et lecture non autorisée d'un bilan enregistré. CI locale PASS. Six échecs d'intégration et quatre échecs de révocation C4 reproduits sur `main@a0f13d4e` ou `8697521d`. Playwright nommé : le serveur e2e :3101 reste en chargement et `GET /api/projects` expire ; DEV :3100 charge la trajectoire. Réception Morris non réalisée.

## Checkpoint précédent — 23/12/2026 — consolidation du candidat A

**CANDIDAT DEV — PUBLICATION DE BRANCHE AUTORISÉE — RECETTE NON RELIVRÉE.** Consolidation de `7aee81c2` : un seul lecteur de pièces Git ; une déclaration à SHA invalide reste visible et non attestée ; la limite d'absence d'analyse n'est retirée de la consultation courante que si la provenance désigne la tentative et que `parseBilan` reconnaît le bilan. CI locale :5436 PASS, schéma 033, 37 tests, 2 parcours CI. Six échecs d'intégration reproduits à l'identique sur `7aee81c2` non modifié. Parcours Playwright nommés non verts : un passage a franchi le helper fixture puis BROWSER-01 a reçu `status=APPLIED` au lieu de « appliquée » ; les rejeux suivants ont vu le serveur e2e rester en chargement. DEV reconstruit. RECETTE inchangée. Réception Morris non réalisée. ML5 OPEN. R5 IN PROGRESS. NO RELEASE. NOT ADOPTED.

## Checkpoint précédent — 23/12/2026 — macro-lot A candidat local

**CANDIDAT LOCAL — NON POUSSÉ — RECETTE NON RELIVRÉE.** N07 CLOSED WITH CARRIED RESERVES ; N08 ACCEPTED WITH CARRIED RESERVES ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

Branche locale `fix/next-ml5-consolidation-a`, base `5f80c58e5b7af7bd8e4c64ec0a33c19d15a7373b`. Main reste `a0f13d4ed805bed14b976f136f99fcaa4e52e417`. La branche documentaire distante n'est pas modifiée. DEV :3100 sert le build `c7gSOe4tQLAsuseUAIkY3`. RECETTE :3200 reste `ROlTvDnF_ksiq3gmUVQwK` sur `d46037e09`.

Correctifs candidats, sans clôture Morris : numérotation continue des cycles réels et envisagés ; colonnes de comparaison documentaire défilables ; titre de mandat de publication tiré du document attesté ; limite « Analyse Nora absente » non capitalisée lorsqu'un bilan canonique existe, et retirée de la consultation courante sans suppression de la ligne ; production déclarée avec SHA incomplet conservée comme écart, sans réparation du commit. ATLAS-001 requalifié : le lien « Voir la trajectoire » est entièrement visible et ouvre la trajectoire sur DEV. ATLAS-011 : Atlas V2 `#710` / `atlas/architecture/dossier-architecture-fonctionnelle/v2.md` n'a pas de référence persistée sur la RECETTE ; aucun rattachement en écriture. ATLAS-005, 007, 009 et 018 : correctifs ou comportements existants requalifiés au périmètre déterministe ; preuve LIVE/REAL encore requise. Les six échecs d'intégration publication/continuité sont identiques sur la référence non modifiée. Les parcours navigateur nommés ont échoué sur une attente de fixture préexistante. B, C, D non ouverts.

## Checkpoint historique — 23/12/2026 — intégration #713 et cadrage A

**INTEGRATION COMPLETE — MERGED ON MAIN — POST-MERGE CI PASSED — WITH CARRIED RESERVES.** N07 CLOSED WITH CARRIED RESERVES ; N08 ACCEPTED WITH CARRIED RESERVES ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

Revue indépendante ChatGPT du 23/12 : [PR #713](https://github.com/mcleland147/sfia-workspace/pull/713), merge [`a0f13d4ed805bed14b976f136f99fcaa4e52e417`](https://github.com/mcleland147/sfia-workspace/commit/a0f13d4ed805bed14b976f136f99fcaa4e52e417) sur main, parents `2f075779b77af35524445ef643998c69caa745c5` et `ddc71341ab7fc2ff24f633b54ac5e1b52ca5eb42`. Branche candidate conservée. L'arbre web `a6767e276c3f9e21beaa08531980a348b0342f46` est identique au candidat reçu `d46037e098d6da055d0decf768246dc30fe4ec43` ; blob Atlas V2 `003e94c7f1c32c43dcd7116b915cd0a32345f0ce` conservé. CI pré-merge : [Next 51266801493](https://github.com/mcleland147/sfia-workspace/actions/runs/51266801493), [Studio 51266801473](https://github.com/mcleland147/sfia-workspace/actions/runs/51266801473), Required Gates PASS ; [Next post-merge 51267712341](https://github.com/mcleland147/sfia-workspace/actions/runs/51267712341) PASS. Les runs de première émission annulés n'ont pas servi de preuve ; la réouverture de la PR a déclenché les checks réussis. Studio historique non déclenché au push main (filtre de chemins). [Handoff d'intégration](https://github.com/mcleland147/sfia-workspace/blob/6a5097a5843a2c122d4a5a540c43b6a3affd89f4/sfia-review-handoff/latest-chatgpt-review.md), blob `dcd8b936312ab050efb056473bb41c9f1dbe15b0` relu.

Cursor rapporte : 37 tests, schéma 033, build, 2 parcours navigateur sur CI isolée :5436 ; RECETTE :3200 toujours build `ROlTvDnF_ksiq3gmUVQwK`, ENV-01 préservé sans redéploiement, DEV :3100 non à l'écoute au contrôle. Git local, DB et runtime NON OBSERVÉS directement par ChatGPT ; aucun de ces essais rejoué par ChatGPT. L'intégration ne qualifie pas les réserves métier ni les mesures non démontrées du 18/12. Le mandat d'intégration du 18/12 est consommé pour #713, non réutilisable pour A–D.

GO Morris du 23/12 : cadrage du macro-lot A et synchronisation documentaire D1 sur `docs/next-ml5-consolidation-a` depuis main@`a0f13d4e`, limitée aux trois documents de suivi (Roadmap, dossier transversal, README campagne ATLAS). La construction technique A et ses effets restent à autoriser ; ni PR, merge, code, migration, environnement, doctrine, promotion, clôture ni adoption inclus. B, C, D non ouverts.

**A — cadrage en cours (D0/D1), pas de construction engagée.** Résultat cible : le Pilote retrouve une conduite et des restitutions cohérentes avec les décisions, versions, effets et preuves réellement enregistrés ; les faits, réserves, absences et états historiques restent distincts. Consolider le registre et requalifier les correctifs présents avant de développer. Les statuts individuels sont inchangés. [Cadrage détaillé et registre de campagne](../validation-qualite/qualification-integree/campagne-atlas/README.md#macro-lot-a--cadrage-et-contrat-dacceptation-proposé).

## Checkpoint historique — 18/12/2026 — réception N08 et trajectoire de consolidation

**N08 ACCEPTED WITH CARRIED RESERVES BY MORRIS — campagne nominale ATLAS reçue ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; NOT ADOPTED.**

Morris valide la réception N08 et les quatre macro-lots de consolidation. Le candidat runtime reçu reste d46037e098d6da055d0decf768246dc30fe4ec43 ; base documentaire d6c2402e2f6891b8b35200254b45bdb893fbc65f. Main observé 2f075779b77af35524445ef643998c69caa745c5. Git local, DB et runtime non inspectés directement par ChatGPT pour cette réception.

N08 : reprise depuis le bilan avec référence et brouillon sans envoi automatique ; nouvelle contrainte métier, réutilisation des acquis, décision « Préparer une première intervention maîtrisée » en vigueur (dec_c6a3fd52-8fa4-4d92-aad1-795505a726c8), nouvelle intervention et contrat V1 « Définir le socle opérationnel minimal d’Atlas » en préparation. Après rechargement : 4 interventions, 6 contrats, 6 versions, aucune tentative pour le nouveau contrat, 5 réalisations antérieures conservées ; cycle Architecture fonctionnelle toujours actif, étapes envisagées visibles. Pas de nouveau dispatch autorisé. Absence exhaustive d'effets parasites, rapprochement DB, comparaison contrôlée tâches simples début/fin et conformité exhaustive N05/N06 non attestés. Réception humaine avec réserves, non certification exhaustive.

Registre : 004/010/020/021 clôturées au périmètre reçu ; 001/002/008/009 correctifs candidats à requalifier ; 012–017 implémentées selon rapports, qualification différée ; 003/005/006/007/011/018/019/022/023/024 ouvertes ou différées selon registre. Sous-observations et B1/B2 conservées. ATLAS-023 : cohérence des acquis à diagnostiquer, aucune perte de données déduite. Handoffs métier incomplets et inventaire 2/3 restent réserves. Aucun statut individuel modifié par cette réception.

Performance : contrat N08 ~124 s dont ~39–40 s avant première activité visible ; durée totale acceptable selon Morris, cause du délai initial inconnue. Distinguer travail utile, attente fournisseur, préparation contexte, orchestration et projection ; mesurer par type de tâche et croissance du projet, sans exposer de raisonnement privé ni inventer d'activité. Luna Medium admis sur cinq observations, modèle appliqué non attesté ; adaptation non démontrée. Cible froide 500 ms non démontrée. Pas de réouverture automatique ATLAS-020/021.

Trajectoire validée : gate d'intégration candidat, puis consolidation en quatre macro-lots internes à ML5 (pas de nouveaux jalons) :
- A — Fiabilisation de la conduite et des restitutions métier : Journal, acquis, trajectoire, versions, intégrité des publications, complétude résultats/bilans. Priorité haute proposée ; diagnostic causal et qualification des correctifs existants avant nouveaux changements.
- B — Pertinence et allocation des ressources cognitives : proportionnalité, adaptation modèle/effort, délégation, profondeur et réutilisation ; aucune diversification forcée.
- C — Performances, observabilité et FinOps : capitaliser TRA-01, corrélation, latences par phase, coûts, montée en charge, modèle demandé/appliqué si attestable ; pas de second ledger ni moteur concurrent.
- D — Consolidation technique et qualification finale : réserves résiduelles, non-régressions, sécurité, autorité, reprise, cohérence documentaire et gates ; préparer sortie ML5/R5 puis entrée R6 distincte.

Ordre de principe validé, dépendances et contrats d'acceptation à cadrer avant construction ; mutualiser instrumentation B/C et éviter doublons.

**Gate d’intégration — GO Morris explicite du 18/12/2026 :** sur `fix/next-git-native-capabilities` vers `main`, Cursor exécute une seule chaîne conditionnelle : revue Git/risques, commit si nécessaire dans le périmètre autorisé, push candidat, PR, CI pré-merge, merge puis CI et vérification post-merge. Aucun nouveau GO intermédiaire si tous les contrôles passent ; STOP sur anomalie bloquante, divergence non expliquée, contrôle requis en échec ou changement hors mandat. Ce GO remplace l'attente de GO séparés pour cette seule intégration ; il ne modifie pas les gates généraux du SEF et ne concerne aucun effet métier Atlas. Aucun GO de construction A–D, promotion STABLE, suppression de branche, adoption ni clôture ML5/R5 ou entrée R6. Mandat documentaire ChatGPT D1 : correction factuelle des trois documents de suivi (Roadmap, dossier campagne et dossier transversal de qualification) sur la branche candidate, sans exécuter l'intégration technique. Les checkpoints historiques gardent leurs mandats et états à leur date.

## Checkpoint historique — 18/12/2026 — clôture N07 et reprise N08

**N07 CLOSED BY MORRIS — ACCEPTED WITH CARRIED RESERVES ; ATLAS-020/021 CLOSED au périmètre fonctionnel exercé ; étape interne N08 READY TO RESUME — GO MORRIS donné, non encore exécutée.** Campagne intégrée N08 IN PROGRESS ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

Morris confirme le 18/12/2026 la réactivité et le retour de l'activité progressive pendant la préparation des réponses et la production du bilan en RECETTE. Il accepte le petit délai d'initialisation restant, décide la clôture N07 et des deux anomalies correspondantes, et autorise la reprise N08 après consolidation Git. Aucun seuil technique n'est déclaré atteint par cette décision ; l'objectif d'ouverture froide de 500 ms reste non démontré et n'est plus un blocage de la campagne selon cette réception fonctionnelle.

Candidat reçu : [`d46037e098d6da055d0decf768246dc30fe4ec43`](https://github.com/mcleland147/sfia-workspace/commit/d46037e098d6da055d0decf768246dc30fe4ec43), arbre `e84829118f58bb19aee4e75fee9f386d8850d21c`, RECETTE `:3200`, BUILD_ID `ROlTvDnF_ksiq3gmUVQwK`, schéma 033, Cursor LIVE, GitHub REAL selon le [handoff de livraison du 18/12 à 14h35](https://github.com/mcleland147/sfia-workspace/blob/c01264f51d829357a41805915ed2388df8bd2d3a/sfia-review-handoff/latest-chatgpt-review.md). [Preuves techniques du correctif](https://github.com/mcleland147/sfia-workspace/tree/d46037e098d6da055d0decf768246dc30fe4ec43/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-progressive-activity). Le Git distant et les chemins de code du suivi ont été relus ; runtime, DB et worktree local NON OBSERVÉS directement par ChatGPT.

| Sujet | État courant |
|---|---|
| ATLAS-020 | CLOSED — réception fonctionnelle ; cible froide 500 ms et coût GitHub non requalifiés. |
| ATLAS-021 | CLOSED — restitution progressive LIVE acceptée en usage ; chronomètre et délai exact non mesurés. |
| N07 | CLOSED BY MORRIS WITH CARRIED RESERVES — bilan et vérifications Git restituées par Nora jugés satisfaisants au périmètre exercé. |
| N08 interne | READY TO RESUME — GO Morris après consolidation ; non exécutée. |

**Réserves non effacées :** ATLAS-019 (inventaire), ATLAS-011/018 et réconciliation historique Atlas V2 (#710), réserves N01–N06, handoffs métier INCOMPLETE, activité historique `tcmd_8a2d6b9d`, profondeur/initiative et B1 au seul périmètre exercé ; B2 (allocation cognitive adaptative) reste ouvert. Aucune réception exhaustive N05/N06 n'est déduite. Les mesures d'ouverture froide, délai exact jusqu'au premier événement, affichage/arrêt du chronomètre, coût GitHub REAL, montée en charge et régression exhaustive ne sont pas requalifiés.

**Reprise N08 :** continuer dans Atlas depuis le bilan existant, « En discuter avec Nora » ; vérifier le brouillon et la référence jointe sans envoi automatique ; reprendre en nouvelle session si utile ; introduire une contrainte nouvelle, demander la suite/révision ou prochaine mission, vérifier conservation des acquis et décisions, nouvelles versions/filiations et absence de réutilisation d'ancien mandat, dispatch ou effet parasite. Vérifier trajectoire, Journal, fermeture/ouverture du cycle selon le besoin et restitutions LIVE/FinOps. Comparer tâches simples de début/fin, consolider les verdicts, réserves et critères de sortie ; aucune mutation métier supplémentaire sans autorité applicable. N08 clôt le parcours nominal si reçu, pas automatiquement la qualification globale, ML5/R5 ni R6.

Voir le [checkpoint courant de campagne](https://github.com/mcleland147/sfia-workspace/blob/fix/next-git-native-capabilities/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md#checkpoint-n07--clôture-morris-et-reprise-n08--18-décembre-2026) pour les preuves et limites. Mandat D1 Morris du 18/12 : synchronisation factuelle des quatre documents de suivi (campagne Atlas, cadrage correctif, dossier de qualification intégrée, checkpoint Roadmap) sur `fix/next-git-native-capabilities`, base vérifiée `d46037e098d6da055d0decf768246dc30fe4ec43`. Main observé `2f075779b77af35524445ef643998c69caa745c5`, base commune `c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4` (48 commits devant / 2 derrière avant consolidation), aucune PR associée retournée. Aucun code, doctrine, runtime, effet Atlas, test, PR, merge, rebase, promotion ni adoption.

## Checkpoint historique — 18/12/2026 — Atlas N07 reçu avec réserves, N08 suspendue

**N07 ACCEPTED WITH RESERVES — MORRIS, 18/12 — BEHAVIOR PROVEN au périmètre cognitif exercé.** Premier bilan naturel Atlas `efx_7bf027dd` : trois productions identifiées, lues et analysées sans relance, commit exact vérifié de façon autonome par Nora, écart contractuel relevé, malgré inventaire Studio limité à deux. Candidat RECETTE `343bd8b60facc84e5d35e05eb527b0008c3196a9` / BUILD `O3TNWOhvwAjpvpjtNyILW` / :3200 / PG 033, selon [handoff de livraison](https://github.com/mcleland147/sfia-workspace/blob/8f5c9f70895647a20dd43303e732703580e4cce1/sfia-review-handoff/latest-chatgpt-review.md) ; [commit des productions](https://github.com/mcleland147/sfia-workspace/commit/928d4eedac33b9bfcb309b48834de6e43af7479a). Qualification technique rapportée : 37 tests gouvernés, 2 Playwright synthétiques, 80 tests ciblés capitalisés. Pas de nouveau runtime ni de test lors de la consolidation. N04 accepté pour continuation avec réserves le 17/12 ; N05/N06 exercés, réception exhaustive non prononcée. B1 prouvé au seul périmètre exercé ; B2 (comparaison Luna/Terra/Sol) reste ouvert, hors lot performances.

**Campagne intégrée N08 IN PROGRESS — étape interne N08 SUSPENDUE (blocages performances et activité LIVE)**. ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED. Aucune réception exhaustive N05/N06/N08, intégration Git produit, PR, merge ou promotion déduite.

| Sujet | État | Dépendance / prochain gate |
|---|---|---|
| ATLAS-019 — inventaire incomplet | OPEN, non bloquant pour N07 cognitif | Qualification propriétaire distincte ; exactitude cognitive ne vaut pas complétude d'inventaire. |
| ATLAS-020 — latence après création de bilans | OPEN BLOCKING — correctif candidat, non clos | Lectures groupées acquises. Le suivi LIVE n'emprunte plus la restitution métier. Ouverture froide et revalidation GitHub réelle restent à qualifier en usage. |
| ATLAS-021 — absence de progression visible en cours de travail | OPEN BLOCKING — cause du suivi identifiée, LIVE non clos | Sur Atlas, le 18/12, l'identification du tour se terminait après l'abandon client de 4 s. Le suivi demande maintenant seulement l'identité du tour. L'affichage pendant un travail réel reste à recevoir par Morris. |
| Bilan / cognition | ACCEPTED WITH RESERVES, scénario exercé | Profondeur/initiative, activité historique `tcmd_8a2d6b9d` et statut INCOMPLETE des handoffs non résolus ; pas d'acceptation générale. |

PERF-01 historique Procura accepté en usage seulement, métriques non mesurées ; le constat Atlas ne retire pas rétroactivement cette réception étroite. Le volet performances TRA-01 reste à instruire, notamment la question des requêtes/cache si les mesures l'identifient. Ne pas traiter les symptômes comme preuve de cause.

**Complément du 18/12, soir.** Le suivi d'activité n'appelle plus la reconstitution des effets ni les contrôles de restitution. La récupération durable conserve ce chemin. RECETTE n'est pas relivrée dans ce cycle. ATLAS-020 et ATLAS-021 restent ouverts jusqu'à l'usage Morris.

**Suite arbitrée.** Consolider les preuves et constats maintenant ; ensuite cadrage ChatGPT du diagnostic de performances/activité et analyse causale Cursor en lecture seule sous mandat distinct SFIA v2.6. Distinguer latence préexistante et régression consécutive à la création des bilans, mesurer les parcours et la montée en charge, localiser le délai de projection progressive ; aucune cause ni cible chiffrée présumée. Définir un macro-lot correctif seulement après preuves causales, sans cache/refonte spéculatifs ni changement de modèle. Requalifier la réactivité et l'activité progressive en usage représentatif, sans régression cognitive, en préservant les données et décisions. Après levée des blocages et GO Morris, reprendre l'étape interne N08 : discussion du bilan, reprise de session, conservation des acquis/mandats, fermeture et ouverture de cycle selon le besoin, absence d'effets parasites ; puis réception consolidée et gates ML5/R5 avant R6.

**Sources et mandat** : [campagne Atlas](../validation-qualite/qualification-integree/campagne-atlas/README.md) et [dossier de qualification intégrée](../validation-qualite/qualification-integree/dossier-qualification-integree.md). Route N07 Procura #705 puis TRA-01 #709 (merge acquis), campagne Atlas en cours ; les checkpoints suivants sont historiques. Consolidation de ces trois documents autorisée par Morris le 18/12 sur `fix/next-git-native-capabilities`, base `343bd8b60facc84e5d35e05eb527b0008c3196a9`. Main `2f075779b77af35524445ef643998c69caa745c5` inchangé par le mandat ; état local NON OBSERVÉ. Pas de GO de code, PR, merge ou promotion.

## Checkpoint historique — 18/12/2026 — orchestration cognitive Nora (correctif local DEV)

Suppression des chemins de substitution et prélecture D8 (`executeRealizationToolPlan`, `conductRealizationAnalysis` collecte imposée, parcours `d8-nora-*`) ; `analyzePersistedRealization` converge vers le conducteur commun et refuse un avis hors fournisseur LIVE ; projection activité alignée sur l'opération réelle (`read_git_file` vs libellé `read_held_production`). Candidat publié sur `fix/next-git-native-capabilities`. La chaîne gouvernée s'exécute sur PostgreSQL synthétique `127.0.0.1:5436`, rôle `ci`, base `sfia_studio_next_ci`. L'avis de réalisation passe par le conducteur réel ; seul le fournisseur est substitué au bord du test. N07 LIVE REQUALIFICATION PENDING. NO RELEASE. NOT ADOPTED.

## Checkpoint factuel — 17/12/2026 — Git transverse finalisé (D7 + RECETTE)

Correctif `fix/next-git-native-capabilities` : lecture/découverte/native + préparation publication D7 sans rattachement obligatoire ; contrats Cursor nouveaux via format `stable` (v1 historiques préservés). Livraison DEV + RECETTE sur le même SHA (handoff mono-cycle). Qualification LIVE Atlas (reprise bilan `efx_7bf027dd`) réservée à Morris — N07 BEHAVIOR NOT PROVEN. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.

## Checkpoint factuel — 17/12/2026 — accès Git transverse (correctif D9)

Correctif d'implémentation sur `fix/next-git-native-capabilities`, base `57307ce68`. Morris (17/12) : le rattachement projet/dépôt ne conditionne plus la lecture ni les capacités Git natives ; il reste contextuel. Résolution transparente `owner/repository` ou identifiant interne via `resolvePilotGitRepository`. Décision documentaire intégrée (`95fa1e45` / fichier Morris 17/12). Candidat DEV servi sur 3100 ; RECETTE `57307ce68` / 3200 inchangée. Qualification LIVE Atlas non prononcée. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.

## Checkpoint factuel — 17/12/2026 — correction N07 investigation du bilan

Décision Morris de correction d'implémentation, sans nouvelle doctrine. Le bilan de réalisation reste conduit par Nora. Le contexte transmet les identités structurées (dépôt, branche, chemin de fichier, commit) sans prescrire l'ordre des lectures. `read_held_production` n'est plus un outil de lecture : le contenu Git passe par les capacités natives, et une consultation hors inventaire de tentative ne crée pas une production. Le bilan canonique peut enregistrer les consultations transverses, y compris un échec, et être actualisé lorsque le Pilote le demande. La qualification LIVE Atlas n'est pas prononcée par cette construction. RECETTE non modifiée par ce cycle. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.

## Checkpoint factuel — 17/12/2026 — livraison Git native DEV + RECETTE

Candidat de construction `fix/next-git-native-capabilities`. Trajectoire : R5 IN PROGRESS, ML5 OPEN, Atlas N08 IN PROGRESS, ATLAS-018 ouverte (retest LIVE/REAL Morris), R6 NOT STARTED, NO RELEASE, NOT ADOPTED. Une mission est une continuité de Nora, pas un blocage global des effets suivants. La publication sur une branche explicitement désignée reste le résultat nominal attendu. Réconciliation Atlas V2 non faite. Les checkpoints ci-dessous restent historiques.

## Checkpoint intégration TRA-01 — 15/12/2026

**MORRIS DEV AND RECETTE ACCEPTANCE WITH RESERVES.** Candidat `56381ab29` / BUILD `0-Rpg-Q32GoyN4SZztmNa` / schéma 033. **INTEGRATION AUTHORIZED — MERGE PENDING** (PR et gates CI). Réserves cognitives Morris (proportionnalité, LIVE Procura) — exit N08. B1/B2 OPEN. N08 NOT RUN. NOT MERGED. NO RELEASE.

DEV rapportée et preuves Git relues : source `26b01252272de49d0eeff3472c1d8f5822966833`, arbre web `da3f1ee15d741b827b0d8a4567fce65bf0bbe237`, build `w9ziWDKddsnH5PTcpHq_h`, schéma 033, port 3100, version `0.0.0-dev`, HEAD avant consolidation `b877eb7a5ceb060b55cd073b57881b64d7315584`. RECETTE précédente rapportée : source `31c982319230c38560a4b65e46d7a6f1978c0ec6`, build `3gfTFBfm5MbMCKmnkIlks`, schéma 032, port 3200. Main `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d`. Runtime local non observé directement par ChatGPT ; aucune livraison RECETTE exécutée par cette écriture.

Séquence autorisée par Morris : consolider les documents existants, appliquer les deux corrections UI et qualifier l'ensemble TRA-01, publier/servir le candidat DEV puis livrer son SHA figé en RECETTE sous ENV-01 (migration 033 additive existante, sauvegarde et reprise, isolation et smoke). STOP pour réception Morris attachée à ce SHA. Le GO global commit/push/PR/CI/merge/CI est conditionné à cette réception favorable, aux réserves admissibles et aux gates applicables. Aucun merge anticipé ni STABLE. N08 ensuite sous mandat distinct. Les checkpoints antérieurs ci-dessous sont historiques. Note factuelle D1, sans modification normative.

Voir [suivi TRA-01](../construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md) pour les réserves.


## CHECKPOINT DE CONTINUITÉ CANDIDAT — 15/12/2026 — réception LIVE et reprise FinOps

Consolidation documentaire demandée par Morris le 15/12/2026 après son contrôle visuel et sa confirmation de réception. Transcription factuelle des acquis et de la suite décidée, sans modification normative. Périmètre borné aux six documents de continuité déjà utilisés pour TRA-01, sur `feat/next-observability-finops` à partir de `9986ebb493ca59159d4ac7c8c8885361b29199e5`. Aucun changement de code, schéma, runtime, décision, SEF, méthode, main, PR, merge, promotion, émission fournisseur ni adoption. Les checkpoints antérieurs ci-dessous sont historiques et ne décrivent plus l'identité DEV ou l'état courant.

**TRA-01 IN PROGRESS — CANDIDATE ONLY / NOT MERGED / GLOBAL ACCEPTANCE NOT PRONOUNCED.** Ensemble 1 IMPLEMENTED WITH RESERVES (socle confirmé satisfaisant par Morris) ; ensemble 2 MORRIS FINAL ACCEPTANCE WITH RESERVES — DEV ; ensemble 3 Consommation et coûts PARTIALLY DELIVERED / FINISHING REQUIRED ; qualification intégrée NOT RUN. B1/B2 OPEN ; N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

DEV : source [`399c9030`](https://github.com/mcleland147/sfia-workspace/commit/399c9030043cdf7caf8a0c8bb195615aaffffaaf), arbre web `4b611cf6f46e2749b83bc9d1fccda3cff62b4699`, BUILD_ID `NRDwm8L8woC0uRTDKcdQa`, port 3100, schéma 033, version `0.0.0-dev`. HEAD avant consolidation `9986ebb493ca59159d4ac7c8c8885361b29199e5` (note de livraison, même arbre web). RECETTE inchangée rapportée : source `31c982319230c38560a4b65e46d7a6f1978c0ec6`, BUILD_ID `3gfTFBfm5MbMCKmnkIlks`, port 3200, schéma 032. Main `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d`, inchangé. Runtime local non observé directement par ChatGPT ; source et arbre web vérifiés sur Git.

| Ordre | Capacité | État courant / prochaine preuve |
|---|---|---|
| 1 | Socle TRA-01 | Implémenté avec réserves ; confirmation fonctionnelle Morris ; couverture SDK, sécurité et performance à consolider en qualification intégrée. |
| 2 | Activité LIVE de Nora | Réception finale Morris sur DEV, après corrections REC-01–03 et REC-08–10 ; réserves historiques maintenues. |
| Incident transverse | Dictée | Rétablie fonctionnellement DEV et RECETTE ; réserves de mesure et finalisation maintenues. |
| 3 | Consommation et coûts | Partiellement livré ; prochaine capacité exclusive : recette des deux écrans par Morris, contrat de finition ciblé, corrections/test/docs intégrés et réception DEV. |
| 4 | Qualification intégrée TRA-01 | NOT RUN ; preuves et réserves, puis gates Git/ENV-01 appropriés avant N08. |
| 5 | N08 | NOT RUN ; projet complexe sur le corpus réel Studio Next/sfia-workspace, B1/B2, continuité et pertinence cognitive ; Procura préservé ; écritures métier à cadrer sous GO distinct. |
| 6 | Sortie ML5/R5 puis R6 | Gates distincts ; aucune clôture ni adoption automatique. |

Morris accepte les trois réponses naturelles de reprise, investigation et conception. T1 maintient une ressource déjà admise ; T2 et T3 utilisent la ressource initiale Luna Medium ; aucune proposition enregistrée. Ce n'est pas une qualification explicite du maintien et la pertinence adaptative n'est pas prouvée. Le mécanisme déterministe de changement modèle/effort est rétabli ; une continuation à couple inchangé garde le travail ouvert sans segment supplémentaire, sans garantie de poursuite autonome immédiate. La qualification comportementale approfondie et les réserves B1/B2 sont à poursuivre lors de N08 sur un nouveau projet complexe du corpus Studio Next/sfia-workspace, après réception et qualification intégrée TRA-01, sous gates distincts. Aucune diversification forcée, aucune réouverture cognitive dans le lot FinOps sauf régression bloquante ou invariant compromis.

La finition dédiée commence par la qualification visuelle/fonctionnelle Morris des deux écrans actuels, puis consolidation des retours et des réserves dans un seul macro-lot de correction et de preuves. Aucun nouveau prompt Cursor avant ce recueil et le pré-check. Garder ledger unique, P1–P3, calculateur, composants et direction artistique existants. Pas de nouveau dashboard ni refonte du conducteur. Références Figma : fichier `itgvCulInEnFY6DvgIegvP`, synthèse `1334:321`, inspection `1334:706` ; comparer au runtime authentifié.

Sources canoniques : [suivi de construction et réserves](../construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md), [contrat LIVE](../construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md), [dossier global](../construction/chantiers-actifs/observabilite-et-finops/dossier-conception-observabilite-et-finops.md), [contrat physique](../construction/chantiers-actifs/observabilite-et-finops/contrat-physique-donnees-observabilite-et-finops.md). [Handoff final LIVE](https://github.com/mcleland147/sfia-workspace/blob/04642cd908549b9950eac767ebe5bd3479fe2dd6/sfia-review-handoff/latest-chatgpt-review.md) (blob `1d7fbb0315507ee803e229bbabacdd9242e50cea`), relu avec le code distant ; 63 tests d'activité PASS rapportés, lint du delta sans erreur (avertissement préexistant), typecheck du delta propre, build réussi. Typecheck global non vert : 114 erreurs préexistantes dans d'autres tests d'intégration selon Cursor ; reproduire/qualifier leur impact avant gate d'intégration, sans abaisser les oracles.


## CHECKPOINT DE CONTINUITÉ CANDIDAT — 15/12/2026 — TRA-01 ensembles 1–2 et dictée

Le présent état, consolidé le 15/12/2026 sur la branche candidate sous GO documentaire Morris, supersède le [checkpoint de reprise du 14/12](https://github.com/mcleland147/sfia-workspace/commit/e859104b8fa6ee6a375e6da4f677154b284841d8) et les anciens statuts de construction/réception ci-dessous. Le checkpoint séparé reste conservé ; pas de cherry-pick ni de merge de ses anciens états. Main reste `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d` ; base de cette consolidation `51c45be5afd4dfda502d8ca39c0b08968e6748e9`. Le changement est documentaire, sans nouveau mandat technique, modification de doctrine, PR, merge, promotion, émission fournisseur ou adoption.

**Note du 15/12/2026, après la recette naturelle.** Les mentions « ensemble 3 NOT STARTED » et « Consommation et coûts NOT STARTED » de ce checkpoint sont obsolètes. L'ensemble 3 est livré sur le candidat DEV. Une partie de Consommation et coûts est livrée ; REC-04 à REC-07, le tarif et le ledger restent pour un cycle FinOps dédié. B2 reste OPEN. N08 NOT RUN. Cette note ne modifie pas la doctrine ni les sections historiques.

**TRA-01 IN PROGRESS — CANDIDATE ONLY / NOT MERGED / GLOBAL ACCEPTANCE NOT PRONOUNCED.** Ensemble 1 IMPLEMENTED WITH RESERVES ; ensemble 2 MORRIS FINAL ACCEPTANCE WITH RESERVES (DEV) ; dictée DEV et RECETTE rétablies fonctionnellement (retours Morris) ; ensemble 3 livré sur DEV, allocation adaptative non démontrée ; qualification intégrée NOT RUN. B1/B2 OPEN ; N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

| Ordre | Capacité | État / prochaine preuve |
|---|---|---|
| 1 | Socle TRA-01 | Implémenté DEV, réserves C1/couverture SDK et performance à qualifier dans la qualification intégrée ; réception globale non prononcée. |
| 2 | Activité LIVE de Nora | Réception finale Morris favorable avec réserves sur DEV ; pas de réouverture UX ni streaming à ce stade. |
| Incident transverse | Dictée | Résolue fonctionnellement sur DEV et RECETTE selon Morris, correction durable de configuration, pas de promotion TRA-01. Mesures/finalisation et preuve terminale RECETTE à compléter. |
| 3 | Consommation et coûts | NOT STARTED — prochaine capacité : cadrage, conception fonctionnelle, UX et architecture à partir de l'existant ; mandat Cursor distinct après validation. |
| 4 | Qualification intégrée TRA-01 | NOT RUN ; preuves et réserves puis gates Git/ENV-01 appropriés, réception avant N08. |
| 5 | N08 | NOT RUN ; continuité et qualification nominale, B1/B2 ouverts, nouveau projet sur corpus sfia-workspace, Procura préservé ; dossier d'écriture métier à cadrer et autoriser. |
| 6 | Sortie ML5/R5 puis R6 | Gates distincts, aucune clôture ni adoption automatique. |

Référentiel courant : [suivi de construction et réserves](../construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md), [conception globale](../construction/chantiers-actifs/observabilite-et-finops/dossier-conception-observabilite-et-finops.md), [contrat physique](../construction/chantiers-actifs/observabilite-et-finops/contrat-physique-donnees-observabilite-et-finops.md), [contrat LIVE et réception](../construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md). La section suivante est le checkpoint de baseline main, conservé sans changement de trajectoire. Aucun GO technique supplémentaire.

## ÉTAT COURANT — 14/12/2026 — fiabilisation intégrée, TRA-01 avant N08

**Arbitrage de trajectoire VALIDATED IN CONTENT BY MORRIS — 14/12/2026 ; intégré sur main par la PR #707.** Cette section remplace l'ordre antérieur N08 → TRA-01 (checkpoint historique du 09/12). Elle ne vaut pas GO de construction TRA-01/N08. Le GO Morris d'intégration et de livraison de la fiabilisation du 14/12 a été consommé ; aucune promotion STABLE.

N01–N07 : réceptions nominales avec réserves selon leurs périmètres ; N07 intégré via #705/#706, main@42c5cbb3. **FIABILISATION PRE-N08 — MORRIS FINAL ACCEPTANCE WITH RESERVES — INTEGRATION COMPLETE — MERGED ON MAIN — POST-MERGE CI PASSED ; TRA-01 NOT STARTED ; N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.**

| Ordre | Macro-lot / capacité | Résultat et gate |
|---|---|---|
| 1 — terminé | [Fiabilisation du produit avant N08](../construction/chantiers-actifs/fiabilisation-produit-pre-n08.md) | A1/A2/A3 reçus sur DEV et intégrés ; livraison RECETTE de l'arbre reçu, PR #707 et CI post-merge vérifiées. B1/B2 restent ouverts ; pas de réécriture du conducteur. |
| 2 — suivant | TRA-01 — traçabilité, observabilité et FinOps | Cartographier puis fiabiliser la chaîne de traces, activité LIVE de Nora, opérations internes/externes dont recherche web, tours/travaux, missions spécialisées et parent/enfant, chronologie/chevauchements, propositions/admissions/refus de capacités et ressources, modèles/efforts demandés et appliqués si attestés, tokens/cache/raisonnement mesurable, budgets, coûts et attribution. Revoir Consommation et coûts et les surfaces d'activité ; réconciliation sans double comptage, inconnus honnêtes, pas de second ledger ni promesse d'exhaustivité fournisseur. Cadrage et GO distincts ; réception avant N08. |
| 3 — après TRA-01 | N08 — continuité et qualification intégrée de fin de campagne nominale | Nouveau projet complexe sur le corpus réel de sfia-workspace : parcours représentatif N01–N08, cadrage, compréhension, analyse de documentation et code, décisions, trajectoire, contrat, réalisation, bilan, continuité et pertinence cognitive. Éprouver les comportements N01–N04 après les refontes N05–N07, la lecture volumineuse, l'allocation, la délégation et la capitalisation, avec observabilité TRA-01. Préserver Procura et ses preuves ; lecture de Studio Next, écritures métier confinées à un dossier dédié à la racine dont le nom et les contrôles opposables seront cadrés. Pas d'autorisation d'écriture métier ou de dispatch induite ici. |
| 4 — ultérieur | Réception consolidée et gates ML5/R5 puis R6 | Arbitrer réserves et variantes, preuves et conditions de sortie existantes ; aucune clôture ou adoption automatique. N08 n'est pas R6. |

Candidat initial de fiabilisation : [4e6afccb](https://github.com/mcleland147/sfia-workspace/commit/4e6afccbc30df5895b9ae2e92d77736de1f239ff), arbre web c07382d343adebc66e71a984086f8e388144e7fe, DEV rapporté 3100 / BUILD_ID CAOoR_o4Va4rM8fBZGdRQ / schéma 032, 19 tests ciblés et build PASS rapportés ; [handoff](https://github.com/mcleland147/sfia-workspace/blob/8b623b85f724b0aedb82f2c3c40477d0dfae7323/sfia-review-handoff/latest-chatgpt-review.md) vérifié à distance. A1/A2 partiels à cette étape historique, A3 implémenté. Ce candidat est supersédé par le candidat de finition reçu ci-dessous. RECETTE inchangée rapportée ; Git local/runtime NON OBSERVÉS directement par ChatGPT.

**Réception DEV historique — MORRIS FINAL ACCEPTANCE WITH RESERVES (14/12/2026).** Le 14/12/2026 Morris a contrôlé le candidat DEV et déclaré le résultat satisfaisant sans ajout. A1/A2/A3 reçus fonctionnellement ; aucune capture indépendante ni recette RECETTE nouvelle attestée. GO explicite de consolidation documentaire sur la branche candidate, intégration Git, livraison, PR, CI, merge et post-merge, sous gates techniques SFIA/ENV-01 ; pas de GO STABLE, release, adoption ni construction TRA-01/N08 par anticipation.

[candidat DEV f14ef8ad](https://github.com/mcleland147/sfia-workspace/commit/f14ef8ad27d0f66ba702e97932302bc962921b91), arbre web `4ab502da047d2de160f64f8673f2baa2f43a244e`, BUILD_ID `Xc8THL_DddXgxf6Gs5BO3`, DEV port 3100/PID 24705 rapportés, schéma 032, version 0.0.0-dev / NO RELEASE ; [handoff FULL](https://github.com/mcleland147/sfia-workspace/blob/925ca9626140ba4317a9a69a805f1ab7764d3902/sfia-review-handoff/latest-chatgpt-review.md), SHA `925ca9626140ba4317a9a69a805f1ab7764d3902`, blob `5b34e3f2f1015634d54f0de539e109ae390ef7ef`, 415 lignes relues. 19 tests ciblés, typecheck du delta, lint et build PASS rapportés ; revue statique ChatGPT favorable. Aucun nouveau LIVE ni migration. RECETTE historique inchangée selon Cursor (3200/PID 48544) ; état local actuel NON OBSERVÉ.

B1 (entretien des sujets/synthèses) et B2 (allocation cognitive adaptative) restent NOT PROVEN / stand-by ; TRA-01 doit rendre visibles les propositions, admissions/refus, frontières et invocations, N08 qualifier le comportement. États exceptionnels AMBIGUOUS/CONFLICT/REQUIRES_REQUALIFICATION : libellé générique d'autorisation, limite de restitution sans modification des contrôles effectifs ; réserve mineure non bloquante, à réexaminer si usage pertinent. Couverture de navigation et états exceptionnels non exhaustive. Aucun claim de qualité cognitive LIVE, de clôture ML5/R5 ni d'adoption.

**Intégration vérifiée — 14/12/2026.** [PR #707](https://github.com/mcleland147/sfia-workspace/pull/707) MERGED ; HEAD PR `03701003966fcb06e434659c5bd7ca68999112de`, merge `eef3c09209eb7c0b9e3ce368d3fa350cb41b5276`, 13 commits, 18 fichiers (+545/-43). Arbres PR et merge identiques (`6cdb3d35030f4f31e23a33b9318212533075ae46`) ; arbre web `4ab502da047d2de160f64f8673f2baa2f43a244e` identique au candidat DEV reçu. [CI PR Next](https://github.com/mcleland147/sfia-workspace/actions/runs/49263988759) et [CI post-merge Next](https://github.com/mcleland147/sfia-workspace/actions/runs/49264724198) SUCCESS, chacune 5/5 jobs, Required Gate inclus. [Handoff d'intégration](https://github.com/mcleland147/sfia-workspace/blob/14fbabcdb1b425e24696de261898601c2d71bb99/sfia-review-handoff/latest-chatgpt-review.md), blob `c457345066366f58b348b5acfdeccb24476fe1a0`, 125 lignes : relu et vérifié par ChatGPT. [Dossier de fiabilisation §14](../construction/chantiers-actifs/fiabilisation-produit-pre-n08.md#14-livraison-recette--14122026).

**Livraison RECETTE rapportée par Cursor :** checkout `31c982319230c38560a4b65e46d7a6f1978c0ec6`, arbre web reçu inchangé, BUILD_ID `3gfTFBfm5MbMCKmnkIlks`, port 3200, PID 39419, schéma 032, version 0.0.0-dev ; /login 200, API anonyme refusée. Conservation mesurée : 34 projets, 1039 messages, 7 qualifications, qualification historique rqual_e67d971b à 6175 caractères. Sauvegarde 2883208 octets, SHA-256 `539f3bc77a65d0eb61c0b9b52279e76b153526271ce5fd6ee00d664745844aee`, TOC 414 lignes ; restauration non exercée. DEV inchangé (3100, BUILD_ID Xc8THL_DddXgxf6Gs5BO3). Aucune migration, aucune nouvelle recette authentifiée ni rebuild local du SHA de merge ; Git local/runtime NON OBSERVÉS directement par ChatGPT. Réserves ENV-01 maintenues.

**Prochaine capacité : TRA-01 — cadrage à engager.** TRA-01 NOT STARTED et N08 NOT RUN ; aucun nouveau GO de construction, aucune clôture ML5/R5 ni adoption. Branche de fiabilisation conservée. La présente consolidation est strictement documentaire et ne modifie aucun runtime.

**Réserves cognitives maintenues :** B1 (entretien des sujets/synthèses) et B2 (allocation adaptative, Luna seul observé sur les demandes des 11–13/12) ne sont pas démontrées résolues par l'absence de panne générale d'écriture. TRA-01 reprend leur besoin d'observabilité ainsi que CT-10/11, MP-16 et MODEL_APPLIED_UNVERIFIED ; N08 qualifie le comportement naturel. Si TRA-01 établit un défaut bloquant, corriger sous mandat adapté avant N08, sans escalade de modèle automatique ni nouveau conducteur. COG-LIVE-300K, CA07/S6, autres réserves et variantes restent selon leurs dispositions applicables. [Détail des arbitrages et résiduels §11](../construction/chantiers-actifs/fiabilisation-produit-pre-n08.md#11-revue-indépendante-et-arbitrages-morris--14122026).

## HISTORIQUE — 14/12/2026 — N07 intégré, CI post-merge verte

**N07 ACCEPTED WITH RESERVES — MORRIS FINAL ACCEPTANCE — INTEGRATION COMPLETE — MERGED ON MAIN — POST-MERGE CI PASSED.** [PR #705](https://github.com/mcleland147/sfia-workspace/pull/705), merge `565bf7a3826eb83959bd39c48cf08c2925111487`, HEAD PR `6bf97738929a7dbb7f1e84958a97ff472133fab5`, ancien main `3532536d2a224611e99ea77f83d17d3880c1f7ca`. 39 commits, 62 fichiers Next ; zéro fichier différent HEAD PR/merge. [CI PR Next](https://github.com/mcleland147/sfia-workspace/actions/runs/49182756030) et [CI historique](https://github.com/mcleland147/sfia-workspace/actions/runs/49182755896) SUCCESS ; [CI post-merge Next](https://github.com/mcleland147/sfia-workspace/actions/runs/49183305639) SUCCESS, 5/5 jobs, Required Gate inclus. RECETTE reçue b32517a5 / BUILD_ID 0s1_WdjA4fo4UekEBeRZ2 / port 3200 / schéma 032, version 0.0.0-dev ; seuls 11 documents diffèrent du merge. Aucun nouveau LIVE, aucune modification runtime/DB, aucune promotion. Git local post-merge NON OBSERVÉ. N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

[Suivi N07 §14](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-travaux-bilan-realisation.md) ; [registre des réserves §31–32](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md). N05/N06 ACCEPTED WITH RESERVES et intégrés. N08 prochaine capacité à cadrer après capitalisation ; aucune construction N08 autorisée par cette trace factuelle. TRA-01, CA07/S6 et autres réserves acceptées maintenues. Les checkpoints précédents sont historiques.

## HISTORIQUE — 14/12/2026 — N07 reçu, intégration Git en attente

**N05/N06 ACCEPTED WITH RESERVES — intégrés ; N07 ACCEPTED WITH RESERVES — MORRIS FINAL ACCEPTANCE ; intégration Git N07 en attente ; N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.**

Morris reçoit globalement N07 après quatre cycles, sur le [candidat b32517a5](https://github.com/mcleland147/sfia-workspace/commit/b32517a53a0293bb3ca934e330e56790505ecaec), arbre web 4c2ddb9931707913885d31ea20c457b5e9bb6bf9, RECETTE rapportée port 3200 / BUILD_ID 0s1_WdjA4fo4UekEBeRZ2, schéma 032, 0.0.0-dev. Les deux contrôles finaux UX sont PASS selon Morris ; VIS-04 CLOSED. [Handoff cycle 4](https://github.com/mcleland147/sfia-workspace/blob/0caebb1cbb4a0da763ce09e74c87c00296e52da6/sfia-review-handoff/latest-chatgpt-review.md). COG-01 LIVE HQA ACCEPTED sur Procura ; PERF-01 accepté en usage ; limites de preuve et réserves maintenues au [registre §31](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md) et [suivi N07 §13](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-travaux-bilan-realisation.md).

GO Morris du 14/12 : consolidation documentaire puis intégration Git, PR, CI, merge et vérification post-merge ; reprise du cadrage N08 ensuite. Aucune clôture de ML5/R5, aucune adoption, aucun nouveau dispatch ni ouverture de N08 par cette mise à jour. La RECETTE reste attachée au SHA réellement livré. Checkpoint candidat factuel, sans changement de doctrine ni de trajectoire. Les checkpoints précédents sont historiques.

## HISTORIQUE — 13/12/2026 — N05–N06 intégrés, CI post-merge verte

**N05 ACCEPTED WITH RESERVES — N06 ACCEPTED WITH RESERVES — INTEGRATION COMPLETE — MERGED ON MAIN — POST-MERGE CI PASSED.** N07 READY FOR SCOPING / NOT OPENED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

[PR #703](https://github.com/mcleland147/sfia-workspace/pull/703) mergée par merge commit classique sous GO Morris ; ancien main `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`, HEAD PR `45a0f8eb53cb3fd8efbfe8fe9e8294e2869be7a9`, merge `6665dfc74bc50802b3975950844f5a53de8cc689`. 55 commits, 89 fichiers exclusivement Next ; comparaison HEAD PR/merge : zéro fichier différent, candidat dans l'ascendance. [CI PR Next](https://github.com/mcleland147/sfia-workspace/actions/runs/49052066036) et [CI historique](https://github.com/mcleland147/sfia-workspace/actions/runs/49052066064) SUCCESS ; [CI post-merge Next](https://github.com/mcleland147/sfia-workspace/actions/runs/49052946234) SUCCESS, 5/5 jobs dont Required Gate, intégrité technique, fonctionnelle/données et navigateur (entrée/refus de connexion opérateur). Les contrôles TypeScript actifs, lint, build et tests déterministes passent ; pas de claim de résolution du tsc global hors contrôles actifs, ni de nouvelle preuve métier LIVE.

Candidat RECETTE reçu `fe90fc85f78f63b28f8304b36d36c40509042930`, BUILD_ID `CFfpaMBzm6E9HZ0O0Z2fd`, port 3200, schéma 032, version 0.0.0-dev ; seuls sept documents diffèrent entre ce SHA et le merge. [Handoff de promotion](https://github.com/mcleland147/sfia-workspace/blob/d9b32d55ffb88ab8ce7c0a3072546030bee74489/sfia-review-handoff/latest-chatgpt-review.md). Aucun changement de runtime, DB, worktree ou suppression de branche réalisé par ChatGPT ; état local NON OBSERVÉ. La RECETTE reste attachée au SHA réellement livré, non au SHA de merge.

Morris demande une PR exclusivement documentaire pour achever N05–N06 dans ce chat, avant reprise N07 dans un nouveau chat. Les réserves acceptées restent ouvertes, avec responsabilités et sorties du registre §12 ; aucun travail correctif résiduel imposé à N05–N06. S6 / CA07 LIVE DEFERRED BY MORRIS — NOT RUN ; S4/S5 LIVE sur 33c4cb39, RT01 PARTIAL PASS et RT02 PASS fonctionnel sur fe90fc85. Pas de nouveau test métier ni de changement de doctrine. N07 n'est ni cadré ni construit par cette clôture ; GO distinct pour sa reprise. Cette PR documentaire n'est pas encore mergée et ne vaut aucune promotion. [Suivi §41](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md) ; [réserves §12](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md). Les checkpoints suivants sont historiques.

## HISTORIQUE — 13/12/2026 — réception N05–N06 avec réserves avant intégration

N05 ACCEPTED WITH RESERVES — N06 ACCEPTED WITH RESERVES BY MORRIS. Sortie fonctionnelle N05–N06 validée le 13/12/2026 ; intégration Git en attente. N07 prochaine capacité, non ouverte ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

Morris valide la réception et demande consolidation documentaire puis préparation de l'intégration Git, avant ouverture N07. RECETTE reçue sur le périmètre N05–N06 : fe90fc85 / CFfpaMBzm6E9HZ0O0Z2fd / port 3200, version 0.0.0-dev, [promotion](https://github.com/mcleland147/sfia-workspace/blob/d9b32d55ffb88ab8ce7c0a3072546030bee74489/sfia-review-handoff/latest-chatgpt-review.md). S4/S5 LIVE prouvés sur 33c4cb39 ; S6 / CA07 LIVE différés NOT RUN ; S7 PASS Morris ; RT01 PARTIAL PASS (consultation contractuelle fonctionnelle, restrictions de publication et restitution post-persistance irrégulières) ; RT02 PASS fonctionnel (consultation des réalisations et synthèse). [Réception et preuves §40](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md) ; [réserves §12](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md). N07 : qualification des résultats et preuves, incluant la simplification du contrôle formel du handoff ; continuité cognitive N07–N08 selon cadrage. Pas de nouvelle exécution ou correction autorisée. Main reste c2fd6f05 ; intégration Git, PR/CI/merge et ouverture N07 sous gates distincts. Les checkpoints suivants sont historiques ; aucune fermeture globale ML5/R5 ni adoption.

## ÉTAT COURANT CANDIDAT — 12/12/2026 — corrections de continuité Nora

N05 FINALIZATION IN PROGRESS. N06 RECEPTION NOT GRANTED. N07 DEFERRED. N08 NOT RUN. R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. S0–S5 et S7 sont des preuves d'entrée sur `33c4cb39`. S6 / CA07 LIVE DEFERRED BY MORRIS, NOT RUN. Ce candidat donne à la continuation la lecture du contrat enregistré, fait connaître les restitutions habituelles au moment de la préparation, et permet d'identifier une réalisation existante sans la qualifier. RECETTE `33c4cb39` / `kaMb7HMwVkTSmHPAwUC6M` n'est pas modifiée. Réception non prononcée. [Suivi §39](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md). Cette ligne est candidate.

## ÉTAT COURANT CANDIDAT — 12/12/2026 — finalisation N05–N06 après qualification S1–S4

N05 ACCEPTED WITH RESERVES (historique, PR #701 intégrée) — FINALIZATION IN PROGRESS ; N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED ; N07 DEFERRED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED. Candidat RECETTE rapporté d7ee47c5 / ZXv-czGJ0corKYJr7uemN, port 3200 ; S0 conforme selon Morris, S1–S4 observés avec réserves. S5–S7 ouverts. [Suivi §37](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md). [Décision Morris](decisions/2026-12-12-restitutions-obligatoires-et-lecture-progressive.md) : conserver les trois restitutions, rapport SDK et handoff obligatoires, productions Git selon mission ; lecture textuelle commune 64k progressive ; fusion/250k/campagne transport abandonnées. [Architecture §18](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md) et [registre §9](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md) : instruction de lancement alignée sur `role: review-handoff`, candidat non reçu. Publication source DEV et handoff engineering, revue puis gate de réception/promotion distinct. Aucune clôture ni promotion induite. Cette mise à jour est candidate, pas intégrée à main ; le checkpoint main du 09/12 ci-dessous reste historique.

## ÉTAT COURANT — 09/12/2026 — N05 intégré sur main, CI post-merge verte ; préparation N06 sans GO

N05 ACCEPTED WITH RESERVES — SORTIE DE PHASE VALIDÉE PAR MORRIS ; E4 ACCEPTED WITH RESERVES BY MORRIS — macro-lot délégation parallèle réceptionné ; N05 EXIT VALIDATED WITH RESERVES ; RECETTE CANDIDATE ACCEPTED WITH RESERVES (`c664fdd9`, build `bSNjwhFFCJnGOdOop14uv`, port 3200) ; GITHUB APP RECETTE ALIGNMENT CONFIRMED (Morris + ChatGPT, App ID 5677465, non revu par Cursor sur GitHub.com) ; N05 INTEGRATION COMPLETE — MERGED ON MAIN — POST-MERGE CI PASSED ; N06 NOT AUTHORIZED / NOT RUN ; N07–N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

[Arbitrage Morris du 09/12](decisions/2026-12-09-reception-delegation-parallele-sortie-n05.md) : réception globale avec réserves et consolidation documentaire directe, puis réception définitive E4 et préparation de la stratégie d'intégration/livraison RECETTE. Aucun nouveau chantier cognitif avant N06 sans défaut bloquant démontré.

Candidat technique 8d0b6357d67c8ad5968e6549900ead1e1504dfef, gel fonctionnel e6c42ab7, main historique 48314eb3, base documentaire 82ea4841 ; [PR #701](https://github.com/mcleland147/sfia-workspace/pull/701) mergée sur `main@8bd4c59f` ; [CI post-merge](https://github.com/mcleland147/sfia-workspace/actions/runs/48311453057) SUCCESS. [Handoff E4-B 0b222acc](https://github.com/mcleland147/sfia-workspace/blob/0b222accc9d4b6001143b16fdba83f8a91abcc0e/sfia-review-handoff/latest-chatgpt-review.md), blob 72ed1f1f6e3d18837739d3cfdc116413cb66fd18. E4-A chevauchement déterministe démontré au périmètre exercé ; S1 favorable, spécialiste observé (utilité/chevauchement non attestés) sur pilote test ; S2 séquentiel, 26 fichiers Git + 1 document, 149 s DB, résultat favorable ; S4 V1 préservée/V2 DRAFT et NON corroboré DB, zéro dispatch, comparaison V1/V2 favorable avec mécanisme de lecture partiellement attesté. LIVE parallèle NOT OBSERVED/NOT ATTESTABLE ; AC10 NOT RUN non bloquant sur décision Morris, fluidité qualitative favorable sans gain causal ; AC12 pagination longue LIVE non exercée.

Réserves maintenues : proportionnalité S1, preuve parallèle LIVE et consolidation enfant, variantes adverses/reprise/budget mixte/droits, attachment/replay.id historiques, isolation cookies/divergence RECETTE, modèle appliqué UNVERIFIED, lecture longue LIVE, activité contractuelle, activité LIVE et FinOps transverses, pérennisation du démarrage DEV authentifié local. Les R01–R35 de N05 et réserves N01–N04 restent traçables ; sortie de phase n'est pas résolution exhaustive. Exit selon impact concret N06 ou usage naturel pertinent, sans hardening préventif.

**Suite et gates distincts :** E4 reçu avec réserves, candidat `c664fdd9` livré et réceptionné, GitHub App RECETTE alignée, push/PR/CI puis merge #701 consommés sous GO Morris. N06/E2E05 reste NOT AUTHORIZED / NOT RUN. Reprendre Procura en RECETTE après contrôles de disponibilité et vérification du contrat/version/empreinte, mandat R32, confinement R35, droits/règles D4 applicables (R24 selon arbitrage de supersession), dépôt fictif dédié autorisé, base/ref/branche/workspace, identité Cursor et GO REAL spécifique. R07/R10 et exactitude de transmission à observer lors de N06/N07 si nécessaire. Aucun GO de réalisation ni de publication métier n'est induit par le merge engineering.

**Chantier transverse différé — traçabilité, observabilité et FinOps (ordre historique du 09/12, supersédé par l'arbitrage du 14/12 en tête de la Roadmap).** Morris souhaite l'engager à l'issue de la qualification intégrée, après N06–N08 et réception de la campagne selon arbitrage de trajectoire. Résultat visé : améliorer l'activité LIVE et l'espace Consommation et coûts ; couverture/corrélation des requêtes fournisseur et outils, tours, parent/enfant et missions parallèles ; chronologies/chevauchements, attribution des usages, tokens/cache/raisonnement lorsqu'attestés, modèle demandé/appliqué, coûts estimés et limites, réconciliation sans double comptage et usages incertains. Capitaliser sur CT-10/11, MP-16 et MODEL_APPLIED_UNVERIFIED sans second ledger ni promesse d'exhaustivité fournisseur. Cadrage en macro-lot cohérent après qualification, aucun GO de construction ; pas de préalable supplémentaire à N06. Les preuves utiles à N06/N07 restent collectées dans le parcours nominal.

RECETTE réceptionnée : `c664fdd9eb7a8e8fc25da61b16bee6eb739e551a`, BUILD_ID `bSNjwhFFCJnGOdOop14uv`, port 3200, schéma 032, GitHub App alignée. Arbre `web/` `de725dd3f18502516b8e679cdf040cf336e13b1b` identique au candidat technique, à la PR et au merge. Le SHA servi ne devient pas celui de main. DEV rapporté à `8d0b6357` sur 3100. Aucun nouveau build ni redémarrage effectué par ChatGPT ; état local post-merge NON OBSERVÉ. Dernier état DEV avant merge : PID 62883, BUILD_ID Ie3j_AjhjReFgflOTF8qZ, schéma 032, authentification réelle et Nora LIVE/GitHub REAL/Cursor LIVE configurés ; S1 pilote test, S2/S4 pilote personnel. Réserve cookies maintenue ; profils navigateur distincts.

Sources : [cahier E4-B v0.2](../construction/chantiers-actifs/delegation-cognitive-parallele/cahier-recette-e4b.md), [suivi v0.13](../construction/chantiers-actifs/delegation-cognitive-parallele/suivi-macro-lot.md), [architecture v0.5](../construction/chantiers-actifs/delegation-cognitive-parallele/dossier-architecture.md), [rapport N05](../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md), [qualification intégrée](../validation-qualite/qualification-integree/dossier-qualification-integree.md). Les checkpoints suivants sont historiques ; cet état prime.

## Checkpoint historique — 08/12/2026 — solution C construite, E4-A reçue avec réserves, E4-B autorisée

R5 IN PROGRESS ; ML5 OPEN ; N05 ACCEPTED WITH RESERVES ; N06–N08 NOT RUN / N06 NOT AUTHORIZED ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

Morris valide la réception technique avec réserves du macro-lot de délégation cognitive parallèle (E1/E2 reçus, construction E3 gelée, E4-A favorable avec réserves) et autorise la consolidation documentaire puis la campagne naturelle E4-B dans un nouveau chat. E4-B S1–S4 NOT RUN. N06 reste **l'objectif prioritaire** : le détour C sert le retour à N06 ; pas de nouveau développement ou hardening sans impact concret démontré sur la prochaine capacité. Aucun dispatch, GO N06, merge ou promotion implicite.

Candidat [8d0b6357](https://github.com/mcleland147/sfia-workspace/commit/8d0b6357d67c8ad5968e6549900ead1e1504dfef) sur feat/next-parallel-cognitive-delegation, code fonctionnel gelé e6c42ab7 ; depuis ce SHA, tests et delivery-history uniquement. [Handoff final](https://github.com/mcleland147/sfia-workspace/blob/6d44fdda9a614ae0501e0a92e8fe9347d067f68d/sfia-review-handoff/latest-chatgpt-review.md), blob 831f71baab5b104be1e15aff0821e3468ee3550b. Git et diff E4-A vérifiés ; oracles 168/64, overlap produit, sorties D4/Git, A fencing et C production stricts au périmètre exercé ; typecheck CI/build rapportés PASS. Preuves adverses et budget mixte partiels ; réserves historiques conservées. Pas de preuve LIVE de C ni d'efficience comparative.

DEV rapporté : 3100, PID 98561, BUILD_ID Ie3j_AjhjReFgflOTF8qZ, SHA 8d0b6357, lane DEV, schéma 032, login 200 ; modes effectifs et isolation à confirmer avant premier essai. RECETTE 3200 non touchée, divergence historique ouverte ; main 48314eb3 inchangée. État local NON OBSERVÉ. N06 après réception E4-B et arbitrages nécessaires (réserves, candidat, intégration/livraison RECETTE si requise, contrat/version/empreinte, dépôt fictif, droits, base/branche/workspace et GO REAL distinct). N07/N08 ensuite ; axe E après N06 ; D06 différé.

Référentiel de reprise : [dossier architecture v0.4](../construction/chantiers-actifs/delegation-cognitive-parallele/dossier-architecture.md) · [suivi v0.12](../construction/chantiers-actifs/delegation-cognitive-parallele/suivi-macro-lot.md) · [cahier E4-B](../construction/chantiers-actifs/delegation-cognitive-parallele/cahier-recette-e4b.md) · [rapport N05](../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md). Les checkpoints ci-dessous sont historiques ; les critères de qualification et décisions de fond restent inchangés.

## Checkpoint historique — 08/12/2026 — remédiation DEV reçue, cible C validée

R5 IN PROGRESS ; ML5 OPEN ; N05 ACCEPTED WITH RESERVES ; N06–N08 NOT RUN / N06 NOT AUTHORIZED ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

Morris confirme le 08/12 les trois tests naturels de réception du candidat [7d4e83af](https://github.com/mcleland147/sfia-workspace/commit/7d4e83afb91c42eef13a8162c72d16ac29a07ce1) (investigation Git, documents internes dont une révision longue, Exécuter puis Non). Réception fonctionnelle ciblée avec réserves. [Handoff 92372e8a](https://github.com/mcleland147/sfia-workspace/blob/92372e8aeb906173850fbf1145356de9f97532e8/sfia-review-handoff/latest-chatgpt-review.md), blob 03888ee59fdde6dac0f5a8b8e74b3c7d6253d593, et diff distant vérifiés. Les résultats techniques restent rapportés par Cursor, pas réexécutés par ChatGPT ; aucune preuve de dispatch ni clôture globale N05.

DEV rapporté : SHA 7d4e83afb91c42eef13a8162c72d16ac29a07ce1, port 3100, PID 20837, build aJbITGw3sRmXSx-k3_FQP, schéma 032, 0.0.0-dev, Nora LIVE/GitHub REAL/Cursor LIVE, lane DEV, racine /tmp/sfia-c12-cursor-live-ws rétablie. RECETTE rapportée inchangée : PID 985, port 3200, SHA 50c4bce3 ; divergence avec checkpoint du 06/12 ouverte. Main 48314eb3f66ce4df7d1b7736196da12d78991cce inchangé. État local NON OBSERVÉ.

Acquis à 7d4e83af : 100 appels Git, 50 internes, 300 000 caractères partagés sur chaque profil opérationnel, D4 défaut/max 64 000 caractères avec pagination ; 32 tours SDK, contexte récent 12 000 tokens, seuils 1M/2M/120, réserve 12 000 et TEST_BOUNDARY distinct inchangés. Usage d'un seul côté PARTIAL et incertitude antérieure conservée sur le chemin restitution ; rejeu DUPLICATE testé. Git textuel reste 8 000 caractères sans offset à ce SHA.

Morris valide la solution C bornée : Nora + un seul spécialiste actif simultanément, missions successives possibles, Runners natifs Agents SDK indépendants dans le même tour, registre volatile, lecture seule et droits existants, consolidation par Nora seule, protection et persistance principale communes. Perte du résultat intermédiaire non consolidé au crash acceptée si acquis durables et consommations certaines/incertaines protégés. Pas de nouvelle DB, worker, orchestration générale, UI, mémoire, refonte D7/FinOps ni reprise autonome enfant. Approche A de confirmation inchangée ; pas de nouveau gate humain. STOP si complexité structurante non couverte.

Lecture Git IN C — E2 : défaut et maximum 64 000 caractères par lecture textuelle, demande plus petite respectée, offset/continuation explicites, longueur et couverture exactes, bornage sur volume partagé, SHA commit et blob distincts, continuation sur la même version vérifiée. Vérifier la capacité du service GitHub, préserver permissions et PDF/autres formats. Pas de hausse du budget global ni refonte Git. Tester court, >8k, >64k, dernière page, offset invalide, ref mobile/version, droits et concurrence E3 ; E4 vérifie le parcours réel.

E1 : qualifier et traiter réconciliation nominale, marqueur non écrit après conflits CAS et test réserve finalizationOnly à 1,99 M sans affaiblir les garanties ; E3 : persistance, fencing/heartbeat et continuité. E4 : rejouer ml4c-history-tools.pg.test.ts, ml5-c15-cognitive-work.pg.test.ts, ml5-c22-restitution-cas.pg.test.ts (NOT RUN) et régressions pertinentes. Reproduire les réserves sur baseline avant modification ; distinguer préexistant/régression. Autres réserves N05 et RECETTE ouvertes selon registre ; aucune clôture implicite.

Un macro-lot Critical, quatre ensembles intégrés : E1 socle concurrent, E2 délégation indépendante et lecture Git, E3 intégration Nora, E4 qualification intégrée (code distant, runtime DEV exact, Review Pack FULL et Handoff publié, revue indépendante et réception Morris). Avant code : revue critique des deux dossiers dans un nouveau chat, contrôle des dépendances inverses locales par Cursor dans le cycle, qualification SFIA v2.6 depuis Git, branche/HEAD/base et mandat explicite. Aucun prompt Cursor ni GO technique consommé ici ; construction NOT STARTED. Après réception C, arbitrage Morris de poursuite N06 sous réserve des autres préalables.

[Décision Morris](../governance/decisions/2026-12-08-delegation-cognitive-parallele.md) · [Dossier architecture](../construction/chantiers-actifs/delegation-cognitive-parallele/dossier-architecture.md) · [Suivi macro-lot](../construction/chantiers-actifs/delegation-cognitive-parallele/suivi-macro-lot.md). Les checkpoints précédents sont historiques à leurs refs ; ce checkpoint prime pour la trajectoire courante. Aucun changement de runtime.

## Checkpoint historique — 06/12/2026 — N05 reçu avec réserves, remédiation avant N06

**N05 ACCEPTED BY MORRIS WITH RESERVES — périmètre fonctionnel exercé ; traitement des réserves OPEN avant N06.** Morris confirme le passage de N05 et demande de consolider les travaux sur Git, puis de traiter les anomalies/réserves dans un nouveau chat avant de commencer N06. Ce n'est ni une clôture sans réserve, ni un GO technique de correction, ni un GO N06. N06–N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

RECETTE : candidat `d73083369d622f2b01e1cd879d8fe8a784e7c33f`, build `9wEaE4oJwCrvn1ofMhYSS`, port 3200, PID 49313, schéma 032, Nora LIVE/Git REAL/Cursor LIVE selon le [handoff final](https://github.com/mcleland147/sfia-workspace/blob/12f60dfecd524195a1c3fdb95e4a897d44d9f0ea/sfia-review-handoff/latest-chatgpt-review.md). DEV : `f1bdbc68`, build `GjCl8X5La9zB_2Rgl2eFk`, port 3100, PID 18472, préservé selon Cursor. Arbres web `286e736147b037dec1036fac0aebd356e625e488` et web/src `cbcf286a0ecf5c80526efc307adc7d47f0a9c5b6`. Main `48314eb3f66ce4df7d1b7736196da12d78991cce`. Les constats runtime/DB sont rapportés, pas directement observés par ChatGPT ; les SHA, parent, diff et handoff ont été vérifiés sur Git. La consolidation ne change aucun runtime.

D7 natif : Nora choisit et produit le contenu via l'opération typée `submit_cursor_contract_production`, sans seconde intention globale ni investigation obligatoire. Studio admet durablement l'opération avant écriture, vérifie la propriété du tour et le fencing transactionnel, matérialise et versionne. V1 et V2 EquipLoans observées en DEV. READY et reprise d'attente sortent du parcours nominal ; Exécuter ouvre une confirmation Oui/Non. C5 et l'armement SDK de campagne retirés du chemin nominal ; préflight MCP bloquant retiré. Autorité du Pilote sur la version exacte, mandat, droits, restrictions opposables, STOP, idempotence et restitution restent. Aucun retour à une qualification cognitive obligatoire. Procura V1 : ouverture de la confirmation, refus tracé et nouvelle proposition après refus observés en RECETTE. Aucun dispatch réel prouvé ou demandé. Les états historiques READY/C5 et les rapports restent lisibles à leur SHA ; ne pas en faire des règles actuelles.

Suite décidée : un traitement cohérent des réserves N05 avant N06, à qualifier dans un nouveau chat, avec analyse des causes, solutions, preuve de sortie et revue Morris. Ne pas recréer READY/C5, ni substituer des micro-cycles aux capacités. Les réserves nécessitant une observation REAL en N06/N07 (notamment R07/R10 et exactitude de transmission) doivent être traitées autant que possible par conception, inspection et preuve substituée, puis leur limite résiduelle explicitement arbitrée par Morris ; ne pas provoquer un dispatch pour prétendre les solder. Pas de nouvelle exécution maintenant. Les réserves antérieures N01–N04 restent dans leur registre et ne sont pas déclarées closes.

[Rapport N05 — consolidation et registre de réserves](../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md). Les sections et checkpoints antérieurs ci-dessous sont historiques à leurs refs ; en cas de divergence d'état, ce checkpoint prime. Aucun nouveau choix de conception ou de réalisation implicite.


## Checkpoint historique — 06/12/2026 — usage réel RECETTE et retrait des gates de campagne (avant d7308336)

[Décision Morris du 06/12/2026 — usage réel RECETTE](../governance/decisions/2026-12-06-recette-usage-reel-et-frontiere-autorite.md).

Candidat f1bdbc68 livré en RECETTE port 3200, build LEYT1l8lHbAayxYWR85J5 selon [handoff de livraison](https://github.com/mcleland147/sfia-workspace/blob/e5a6b1e20687d48cb26ae5a5271d9b60483ed29f/sfia-review-handoff/latest-chatgpt-review.md). Procura V1 DRAFT et travail révision 10 conservés selon Cursor. Production naturelle simple, reprise EquipLoans et V1→V2 observées favorablement en DEV ; preuve exhaustive du contenu non acquise. Racine RECETTE créée par Morris ; le clic Exécuter atteint ensuite le refus C5 (LANE_NOT_DEV, QUALIFICATION_GATE_CLOSED, QUALIFICATION_PROJECT_MISMATCH, QUALIFICATION_CONTRACT_MISMATCH, CURSOR_IDENTITY_UNQUALIFIED, WORKSPACE_NOT_QUALIFIED), aucun appel fournisseur selon l'interface. N05 BLOCKED AT HISTORICAL REAL QUALIFICATION GATE ; N06–N08 NOT RUN. D4 et limites de confinement restent ouvertes. Le GO du 06/12 couvre un macro-lot transverse et sa livraison RECETTE seulement ; DEV et données existantes préservés. Pas de nouveau gate de campagne au runtime. Aucun dispatch par Cursor intégrateur, aucune réception, PR, merge, STABLE ou adoption induits. Les checkpoints précédents sont historiques.

RECETTE est un environnement d'usage et de qualification du produit complet, avec Nora LIVE, Git REAL et Cursor LIVE disponibles durablement pour les capacités effectivement livrées. Aucun armement par scénario, dépôt de campagne, projet, contrat, tentative, identité Cursor préqualifiée ou lane DEV ne conditionne l'usage nominal. Les enveloppes de qualification spéciales restent des outils de test explicites hors parcours ordinaire. Le Pilote décide des effets via les autorisations produit applicables ; les droits effectifs, périmètres, restrictions, intégrité, isolation, STOP et idempotence restent opposables. Ce principe ne donne ni autorité automatique à Nora ni mandat de mutation externe à l'intégrateur.

Suite : décision et amendements documentaires Git → macro-lot transverse de rationalisation de l'intégration et de la configuration → publication source exacte et livraison RECETTE uniquement → reprise N05 sur Procura, puis N06–N08 avec preuves réelles, sans armement par scénario. R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.


## Checkpoint courant — 06/12/2026 — admission durable et fencing

L'opération canonique est enregistrée sur la commande du tour avant l'écriture. La transaction de version vérifie cette admission et la propriété du tour avant toute mutation. Une perte de propriété à cet endroit n'écrit pas. Un résultat déjà commité est retrouvé sans nouvelle version. La réserve D4 reste ouverte. N05 non reçu. N06 non autorisé. RECETTE non livrée. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Checkpoint courant — 06/12/2026 — complétion de la production contractuelle native

Le candidat `a83b8a7d` laissait l'admission du tool dans le service et les anciennes conditions dans le bridge. La complétion retire ces conditions. L'appel typé est la seule admission de préparation. L'écriture suit la qualification durable du tour et sa propriété. L'investigation n'est pas requise. Le texte d'un seul contrat courant est relu. Plusieurs contrats ne sont pas choisis. La réserve D4 reste ouverte : une source consultée n'est pas une dépendance d'exécution, et aucune nouvelle liste n'est créée. Preuve intégratrice sur PostgreSQL isolé, transport substitué, SDK réel. N05 non reçu. N06 non autorisé. RECETTE non livrée. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Checkpoint courant — 06/12/2026 — matérialisation du premier contrat

Une demande de préparation sans contrat déjà enregistré produit la version 1. Elle n'est plus refusée comme une révision d'un objet inexistant. Une clé citée qui n'existe pas ne devient pas une nouvelle mission. N05 non reçu. N06 non autorisé. RECETTE non livrée. NO RELEASE.

## Checkpoint courant — 06/12/2026 — parcours d'exécution simplifié, N05 non reçu

Morris retire la qualification READY manuelle et la reprise d'attente du parcours nominal. Nora prépare un contrat consultable. Le Pilote l'examine, peut demander une correction, puis confirme l'exécution dans la pop-up. Studio transmet la version et l'empreinte exactes. Une conversation ultérieure ne retire pas un contrat inchangé. Les statuts READY historiques restent lisibles et exécutables, sans promotion automatique. N05 non reçu. N06 non autorisé. RECETTE non livrée. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Checkpoint courant — 06/12/2026 — N05 bloqué au gate READY, GO correctif A/B/C

N04 reçu avec réserves, [PR #700 mergée](https://github.com/mcleland147/sfia-workspace/pull/700), main `48314eb3f66ce4df7d1b7736196da12d78991cce`, [CI post-merge SUCCESS](https://github.com/mcleland147/sfia-workspace/actions/runs/47629847657). RECETTE et DEV restent au candidat technique `c37b3026` (arbres runtime équivalents à main). N05 Procura : association Git PASS visuel ; préparation DRAFT PASS après clarification avec réserve ; inspection PASS visuel avec réserves ; N05-04 BLOCKED AT READY GATE. N06 NOT AUTHORIZED / NOT RUN, N07–N08 NOT RUN.

[Diagnostic read-only vérifié](https://github.com/mcleland147/sfia-workspace/blob/61c060523194341cf0287f18378312ea03e84cd4/sfia-review-handoff/latest-chatgpt-review.md) : le nouveau contrat V1 DRAFT `tctr_d95e2453` est lié à `cgw_0e0a5d66`, révision 10, OPEN / cause NULL, après finalisation CONTINUE puis CLAIM/INVESTIGATION_SAVE. Le prédicat READY refuse correctement cet état ; premier refus reconstruit, aucune trace HTTP du clic et aucun POST rejoué. Le bouton est branché mais le motif est générique/replié. Les contrôles ultérieurs (confirmation exacte si révision évoluée, investigation, obligations, empreinte, autorité Git) ne sont pas démontrés positifs. Ancien contrat N02 séparé ; aucune tentative ou autorisation nouvelle, six décisions Procura préservées selon Cursor.

**Arbitrage Morris 06/12 : GO construction du macro-lot « Continuité du contrat technique et qualification READY », exclusivement A/B/C.** A : finalisation admissible des nouveaux DRAFT et conservation de l'état lors des sauvegardes techniques ; B : reprise légitime du DRAFT existant, confirmation applicable à l'identité/version/empreinte/travail/révision exacts, sans duplication, backfill, falsification d'état ni réécriture historique ; C : résultat et motif de refus intelligibles à proximité du bouton. Le serveur reste l'unique propriétaire du READY ; autorisation et dispatch distincts. Aucune relaxation des préconditions, aucune nouvelle migration prévue. Si une reprise conforme exige un changement de contrat structurant, STOP Morris.

Qualification READY par Nora explicitement différée avec les autres réserves non bloquantes (R15–R17 côté conversation) ; accès cognitif au contrat et future mobilisation du même service à traiter ultérieurement, sans second moteur ni lexical. R18 et R01–R13 restent OPEN (premier échec R11 désormais expliqué). Pas de refonte UX générale, ni GitHub App, ni optimisation des instructions dans A/B/C. Voir [rapport N05](../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md) pour constats et exits. La réussite du correctif n'est pas anticipée.

Candidat complété après revue : l'attente n'est gardée que pour un DRAFT applicable, la reprise est limitée à la version courante et à la révision d'origine tracée, et l'interface suit un indicateur serveur. Preuves isolées. Qualification par Nora différée. N05 non reçu. Procura RECETTE non repris. Suite : revue du complément, qualification Morris en DEV, livraison RECETTE sous GO distinct. R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

Les checkpoints suivants restent historiques.

## ÉTAT COURANT — 06/12/2026 — N04 reçu avec réserves, GO consolidation et intégration (avant merge)

Morris confirme que N04 est terminé, rappelle que la production documentaire a déjà été exercée et autorise la consolidation documentaire directe sur Git, puis le cycle Cursor de préparation d'intégration, commit/push si nécessaire, PR et CI. **N04 ACCEPTED BY MORRIS WITH RESERVES** : réception du périmètre fonctionnel exercé, non qualification exhaustive de toutes les opérations typées au dernier SHA. **Pas de nouveau test utilisateur N04 imposé.** Merge soumis à GO Morris distinct, après revue de la CI ; post-merge avant reprise N05. Aucune promotion STABLE ni release.

[Diagnostic N04](https://github.com/mcleland147/sfia-workspace/blob/6490ad6555c83b31d7ef57b34aa9185a7401b04c/sfia-review-handoff/latest-chatgpt-review.md) · [correctif](https://github.com/mcleland147/sfia-workspace/blob/d8a0efa30cd2337fb12fde300443d2ef85e71371/sfia-review-handoff/latest-chatgpt-review.md) · [complément et tests](https://github.com/mcleland147/sfia-workspace/blob/81d3a776e3c8b139a5fe44cbed617a58de575148/sfia-review-handoff/latest-chatgpt-review.md) · [livraison RECETTE](https://github.com/mcleland147/sfia-workspace/blob/d7bb3c036e2bfc649da36f1ad42bad969115a7ea/sfia-review-handoff/latest-chatgpt-review.md) · [candidat runtime](https://github.com/mcleland147/sfia-workspace/commit/c37b30260abb96e2eeb40aef0be2d91d637379bb).

RECETTE livrée techniquement : `c37b3026`, build `SOI04SIZu7eLTtxuYaeT2`, port 3200, PID 99049, schéma 032, base `sfia_next_recette_ml4`, OAuth sans bypass. DEV : même SHA technique, build `ld6No00XZuQl2atvhv3_B`, port 3100, PID 93958, préservé. Sauvegarde/restauration de contrôle et rollback runtime disponibles selon Cursor. Procura conservé (6 décisions dont une rétention historique sans explication, 1 explication, 16 acquis, 8 étapes retenues, cycle actif, 2 documents/3 révisions). Aucun reset, backfill, nouvel effet externe. Les identités locales et DB sont des preuves rapportées, non observées directement par ChatGPT.

Candidat technique revu avec réserves : A01 traitement et observation éditoriale (SDK/relecture), A02 orientation métier distincte du résumé, A05 runner 032 ; 81 tests ciblés PASS rapportés sur `c37b3026`, 40 diagnostics TypeScript historiques sans nouvelle erreur ni erreur src rapportée. Ouverture naturelle EquipLoans favorable visuellement (titre/résumé/choix/lecture Nora, une décision visible), motivation et objectif persisté non confirmés. J03 OPEN (rétention naturelle du correctif et autres actes typés non globalement prouvés), J05 PARTIAL EVIDENCE, DEV-04 AUTHENTICATED RECONNECTION — NOT TECHNICALLY PROVEN. A02 preuve naturelle résiduelle ; reprise R04 historique non appliquée et aller-retour DB des métadonnées non exhaustivement démontrés ; A03/A04 efficience, A06 cookies (profils séparés, exit avant STABLE), 40 diagnostics TS, autres réserves historiques N01–N03 et D7/D9 REAL maintenus. Voir dossier/registre pour exit et niveau de preuve.

**Suite autorisée :** intégrer uniquement l'arbre technique déjà livré (plus consolidation documentaire), vérifier le delta doc-only et l'intégration prospective avec main `c767ec60`, exécuter la CI Next produit et les gates applicables. Pas de changement silencieux de base ni de runtime ; aucune PR/CI verte ne vaut GO merge. Le HEAD documentaire peut différer du SOURCE_SHA des builds si les arbres runtime sont identiques. N05 : préparation gouvernée d'un contrat technique à partir des sources, sans dispatch ; N06 sous GO REAL distinct ; N07/N08 selon les oracles existants après contrôle post-merge.

N01 ACCEPTED WITH MINOR RESERVES ; N02/N03 ACCEPTED WITH RESERVES ; N04 ACCEPTED BY MORRIS WITH RESERVES (périmètre exercé, pas de reconduction exhaustive au SHA final) ; N05–N08 NOT RUN ; V01–V12 DEFERRED. R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

Les checkpoints ci-dessous restent historiques et ne décrivent plus l'état courant.

## ÉTAT COURANT — 06/12/2026 — réception DEV Morris et GO RECETTE N04

**DEV ACCEPTED BY MORRIS — périmètre fonctionnel exercé, réserves et reports identifiés.** Morris valide les travaux de correction et demande la livraison RECETTE, la reprise de N04 Procura puis l'intégration Git après recette. Candidat technique `68c21e31`, DEV 3100, build `i3-oJCXsVDVuzuIr62h52`, schéma 032 selon Cursor ; [candidat technique](https://github.com/mcleland147/sfia-workspace/commit/68c21e316cee7aab6503b3ea94cd88731b976159) · [handoff FULL](https://github.com/mcleland147/sfia-workspace/blob/634948135dc56022aade6a3e6f13448fd53e0eb2/sfia-review-handoff/latest-chatgpt-review.md). Les captures Morris établissent les comportements utilisateur, non une lecture exhaustive de PostgreSQL. [Dossier de qualification](../validation-qualite/qualification-integree/dossier-qualification-integree.md) et [registre ML5](../validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md) consolidés. DEV-01/02 historiques favorables avec réserves ; DEV-03A/B favorables observés avec réserves ; DEV-03C pilotage PASS sur ec1367c3, anomalies éditoriales historiques conservées ; Journal nominal PASS sur 68c21e31 (D4 seul pour exigence, D4/D6 pour arbitrage explicite, deux arbitrages distincts avec et sans motivation). R01–R04 acceptés techniquement. DEV-04 **NOT RUN IN DEV — TRANSFERRED TO RECETTE BY MORRIS** : DEV sans login/déconnexion réelle selon Morris, exercice authentifié en RECETTE. Ce report ne vaut pas PASS.

RECETTE actuelle rapportée `2fcf4c71`, build `0okhoVe3MrL9ZDTdYWAYr`, schéma 031 : **nouveau candidat NOT YET DELIVERED**. GO Morris de livraison bornée, maintien du dataset Procura et des historiques, sauvegarde/rollback et application contrôlée de la migration 032 déjà versionnée si préconditions vérifiées ; aucun reset ni backfill, aucune copie DEV→RECETTE. DEV et RECETTE isolés, GitHub DEV reste activé ; aucun effet externe REAL produit autorisé pour N04. Reprise N04 dans le même Procura après manifeste et contrôle technique, avec retests proportionnés des corrections (dont préparation/production documentaire, décisions, trajectoire, objectif si nouveau cycle légitime et continuité authentifiée). Puis clôture technique read-only et réception Morris ; PR readiness, commit/push si nécessaire, PR, CI, GO merge distinct, post-merge. Pas de PR ou merge anticipé par cette consolidation.

N01 ACCEPTED WITH MINOR RESERVES ; N02/N03 ACCEPTED WITH RESERVES ; N04-01 à reprendre après livraison RECETTE (incident historique conservé), N04-02 EXERCÉ — NON QUALIFIÉ, N04-03/04 NOT RUN ; N05–N08 non qualifiés ; V01–V12 DEFERRED. R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED. Réserves : synthèses conversationnelles trop répétitives, incohérence de fréquence RH hebdomadaire/deux fois par semaine à vérifier selon les sources, acquis potentiellement redondants, analyse Nora seule et nouveaux actes typés non qualifiés LIVE sur le dernier candidat, échec éditorial réel non exercé, couverture D7/D9 REAL et réserves historiques maintenues. Pas de hardening préalable sans impact démontré. Main c767ec60 inchangée.

## ÉTAT COURANT — 06/12/2026 — observations éditoriales

Les écarts de revue du candidat `5f7c7466` sont fermés dans le chemin SDK et la relecture durable. La production spontanée de Nora reste à qualifier. RECETTE n'est pas promue. J03 OPEN. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.

## ÉTAT COURANT — 06/12/2026 — productions de pilotage

N04 en RECETTE a retenu la trajectoire et a montré une décision sans présentation, plus une orientation formulée comme une instruction. Le candidat DEV sépare l'orientation métier du résumé de la demande, signale une contextualisation non établie sans annuler la décision, et aligne le runner sur la migration 032. J03 reste ouvert jusqu'à une qualification naturelle. RECETTE n'est pas promue. DEV-04 reste non prouvé. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.

## ÉTAT COURANT — 06/12/2026 — restitution groupée des explications

La revue de `3e5c3bf1` accepte R01, R03 et R04. La réserve R02 est fermée dans le consommateur de restitution : une insuffisance éditoriale reste visible dans un groupe de décisions, et son activité est LIMITED sans retirer le COMPLETED de la décision. La qualification naturelle Equipéo n'est pas reprise. DEV-04 reste reporté. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.

## ÉTAT COURANT — 06/12/2026 — écarts résiduels du contrat éditorial

La revue de `3c802f0a` a confirmé les corrections J01–J05 et laissé quatre écarts. Ils sont fermés : présentation partielle conservée, résultat d'écriture de l'explication restitué, reconnaissance lexicale de l'objectif supprimée, énoncé d'ouverture distinct de la finalité. La qualification naturelle Equipéo n'est pas reprise. DEV-04 reste reporté. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.

## ÉTAT COURANT — 06/12/2026 — qualité éditoriale après DEV-03C

Le pilotage de DEV-03C est acquis sur `ec1367c3`. Le Journal montrait trois décisions sans titre métier ni motivation, dont un arbitrage qui répétait la rétention, et le cycle affichait la phrase d'ouverture comme objectif. Le correctif aligne la présentation éditoriale, la restitution du tour et l'objectif du cycle, sans revenir sur le contrat d'intention et sans reprendre les décisions déjà en base. DEV-04 reste à faire par Morris après revue. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.

## ÉTAT COURANT — 06/12/2026 — contrat canonique d'intention

Morris valide l'option B. Le diagnostic `615620c8` est la cause retenue : la qualification Equipéo était complète et le second objet `humanAct` la faisait refuser. Le correctif retire cette représentation pour les actes ordinaires, lit la cible dans `objectRef`, et refuse une publication ou un merge dont le statut de condition n'est pas un `NONE` explicite. Les écritures GitHub DEV restent activées, sans effet réel de ce delivery. DEV-03C naturel n'est pas rejoué. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED. Suite : revue technique ChatGPT, puis Morris reprend la même formulation dans Equipéo.

## ÉTAT COURANT — 06/12/2026 — correctif de convergence après revue du candidat 76f6095b

Morris précise que Nora qualifie l'autorisation, sa portée, sa cible et les conditions, et que Studio contrôle les préconditions applicatives et les conditions vérifiables. Le correctif retire les mécanismes lexicaux encore présents, les fragments du contrat courant, l'ancien motif d'ancrage, et fait contrôler les conditions au point d'admission. Le contexte de trajectoire porte les étapes. La présentation nulle est isolée. La provenance concurrente est fusionnée sous verrou. Les gates sensibles existants ne sont pas élargis : une préparation de publication ne crée toujours pas de mandat, et la levée conversationnelle d'une restriction reste refusée. NO RELEASE. `0.0.0-dev`. Parent `76f6095b`. Le SHA servi est celui du commit de cette note. Qualification Equipéo non rejouée. RECETTE protégée. R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. N01 ACCEPTED WITH MINOR RESERVES. N02/N03 ACCEPTED WITH RESERVES. N04-01 BLOCKED PENDING RECEPTION. N04-02 EXERCÉ — NON QUALIFIÉ. N04-03/04 NOT RUN. V01–V12 DEFERRED. STABLE NOT AVAILABLE. NOT ADOPTED. Suite : revue technique ChatGPT, puis qualification naturelle Equipéo par Morris.

## ÉTAT COURANT — 05/12/2026 — convergence exclusivité cognitive Nora / neutralité linguistique Studio

Morris valide le principe et la suppression effective (pas de désactivation) de toute interprétation du langage naturel du Pilote par Studio. [Décision](decisions/2026-12-05-exclusivite-cognitive-nora.md) · [Cartographie et contrat technique](../architecture-technique/nora/cartographie-et-contrat-neutralite-linguistique-studio.md). Candidat technique 7c67913e, handoff a1d57ca3, DEV 3100, build aSNBE7hJ8uxFilQRelKpa rapporté. DEV-03A proposition conversationnelle observée ; DEV-03B actualisation 2→9 cycles prévisionnels observée avec réserves (contexte autonome, libellé, activités) ; DEV-03C FAIL sur résultat attendu : deux refus affichés après une demande naturelle de rétention et ouverture, aucun cycle ouvert visible. Cause exacte et effets partiels en base NON OBSERVÉS. DEV-04 NOT RUN. DEV-01/02 verdicts historiques préservés. Réception DEV suspendue.

Le macro-lot de convergence est construit sur la branche candidate après `89e6f207`. Les fragments ne conditionnent plus l'admission. La rétention exige la cible désignée par Nora. La motivation suit la catégorie qualifiée. Publication et merge s'appuient sur la qualification structurée et les gates de plan, d'empreinte, de PR et de condition. R01 et R02 sont traités. La qualification Equipéo n'est pas rejouée. Suite : revue ChatGPT → qualification Morris (retests DEV-01/02 proportionnés, DEV-03C, DEV-04) → clôture read-only → réception Morris → GO RECETTE distinct → N04 Procura. N01 ACCEPTED WITH MINOR RESERVES ; N02/N03 ACCEPTED WITH RESERVES ; N04-01 BLOCKED PENDING RECEPTION ; N04-02 EXERCÉ — NON QUALIFIÉ ; N04-03/04 NOT RUN. R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; V01–V12 DEFERRED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED. RECETTE protégée.


## État historique — ÉTAT COURANT — 05/12/2026 — intégrité de la motivation, de la restitution et de l'équivalence

Nora peut toujours proposer un titre, un résumé, une motivation ou une analyse dans le même tour. Studio n'attribue la motivation au Pilote que lorsqu'un extrait du message persisté la soutient. Sinon, le texte reste une lecture de Nora, ou la motivation n'est pas établie. Deux décisions ordinaires réussies peuvent être annoncées ensemble. Une proposition, une rétention, une révision, un cycle et un refus restent identifiés. Une équivalence ne tient pas lieu de révision. DEV-01 et DEV-02 restent les verdicts du candidat précédent. DEV-03 et DEV-04 restent NOT RUN. La réception DEV n'est pas prononcée. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.

## État précédent — 05/12/2026 — réception DEV suspendue sur décision Morris, lot qualité Journal et restitution

Candidat technique servi : `f85b3391d0f793d39baf4fd44796a004663d68e2` (build `CASKin0iYlMSsqw5Mmxw9`, DEV 3100, schéma 032, manifeste et preuves Cursor : [handoff](https://github.com/mcleland147/sfia-workspace/blob/82accb242fd15e60ecd9c6aa598867116b064923/sfia-review-handoff/latest-chatgpt-review.md)). Revue ChatGPT favorable avec réserves. DEV-01 PASS WITH MINOR RESERVES (recommandation sans décision parasite visible ni cycle ouvert, tour COMPLETE, 5 consultations dont 1 partielle). DEV-02 PASS WITH RESERVES sur le parcours observé (deux arbitrages distincts dans Equipéo : transferts intersites inclus au MVP ; pilote sur deux sites avant généralisation aux quatre ; décision de renouvellement antérieure conservée, connaissance contextualisée, points ouverts conservés). Ancrages et effets exacts en base à vérifier en lecture seule lors de la clôture. Morris décide de suspendre la réception à ce stade : DEV-03 et DEV-04 NOT RUN, différés jusqu'au prochain candidat. Aucune réception DEV globale.

Morris demande un seul lot « Qualité éditoriale et contextualisation du Journal et de la restitution Nora » : titre métier synthétique et résumé distinct du choix officiel ; justification naturelle sourcée sans déclencheur lexical de type « Motivation : » ; traitement des confirmations redondantes, des activités répétitives, de la numérotation Markdown, des acquis répétitifs et de la consultation partielle observée. Le dernier point exige une qualification de cause et une restitution honnête, pas la promesse de consultations toujours complètes. Réutiliser les contrats existants, ne pas modifier l'autorité D6 ni les protections acquises. Périmètre de construction à instancier sous SFIA v2.6 ; aucun résultat implémenté ou gate de réception inféré de cette note.

Suite : lot qualité en DEV → revue ChatGPT → retests DEV-01/02 proportionnés et DEV-03/04 → clôture technique en lecture seule → réception Morris → GO RECETTE distinct → reprise N04 Procura → gate d'intégration distinct. N01 ACCEPTED WITH MINOR RESERVES ; N02/N03 ACCEPTED WITH RESERVES ; N04-01 BLOCKED PENDING RECEPTION ; N04-02 EXERCÉ — NON QUALIFIÉ ; N04-03/04 NOT RUN. R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; V01–V12 DEFERRED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED. Main `c767ec60` inchangée, RECETTE `2fcf4c71` schéma 031 protégée. Note de suivi factuelle, sans modification normative.

## ÉTAT COURANT — 05/12/2026 — rétention liée au référent vérifié

La trajectoire retenue est celle que Studio a vérifiée, même si une proposition plus récente existe. L'ancrage, la décision et l'orientation conservée désignent ce même choix. Aucune sélection par numéro de révision. Aucune migration. La réception DEV n'est pas prononcée. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.

## État précédent — 05/12/2026 — actes sensibles et référents vérifiés

Une levée de restriction, la révocation de la décision qui la fonde, et le retrait ou le remplacement d'une méthode nommée par une restriction active ne s'exécutent plus depuis la seule qualification de Nora. Le bouton existant du pilotage reste le geste explicite. Une décision ordinaire reste conversationnelle. Le référent d'un acte est résolu sur l'état durable du projet ; une version absente, périmée, étrangère ou ambiguë ne crée pas d'effet. Aucune migration nouvelle. Le résidu sémantique ordinaire E01/E02 reste accepté. La réception DEV n'est pas prononcée. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.

## État précédent — 05/12/2026 — admission ancrée des actes humains

Morris a validé l'admission : posture établie, fragments authentiques du message persisté, cible résolue, pas de détecteur lexical, pas de second modèle, pas de confirmation systématique. Le résidu sémantique est accepté pour les arbitrages ordinaires. Les gates D7/D9 restent. Une colonne nullable `human_expression_anchor` est ajoutée, sans backfill. La réception DEV n'est pas prononcée. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.

## État précédent — 05/12/2026 — intégrité du motif et écart d'autorité D6

Le complément du candidat `8e116751` rend le motif `documentProposalIsolation` opposable dans la qualification interne et l'exclut des schémas fournisseur. Une revalidation conserve le motif et les refus. Le refus documentaire est une activité `LIMITED`, distincte du tour techniquement terminé et d'un effet indépendant réussi. Aucune carte ni conservation n'est proposée.

La preuve D6 négative est confirmée sur une qualification déjà valide, donc aussi sur le propriétaire inchangé de `c767ec60` : un `RECORD_DECISION` qualifié est enregistré même si le message du Pilote ne contient pas l'arbitrage. Ce n'est pas une régression de l'isolation. Aucune refonte D6 n'est faite. La réception DEV favorable est bloquée jusqu'à l'arbitrage Morris. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.

## État précédent — 05/12/2026 — isolation d'une production documentaire invalide

PR #699 est mergée. Main distante : `c767ec60d52e0dedc6943fc278eb8dc25150f9cb`. CI post-merge `47533254370` : 5 jobs SUCCESS. N03 reste ACCEPTED WITH RESERVES. N04 a été ouvert puis interrompu par l'incident N04-01 : le tour `tcmd_1a606cd8` de Procura est resté UNKNOWN parce que `documentProposal.title` n'avait pas le type attendu. La sortie brute n'est pas conservée. Le diagnostic est le handoff `1ffbb9806c18b43b65b4227c3217e2b47e944e52`.

Le correctif détache une `documentProposal` structurellement invalide sans inventer de titre, de corps ou de mode de fusion. La réponse cognitive admissible est conservée. Une intention documentaire qui avait besoin de cette production est refusée, ainsi que ses dépendances directes et transitives. Une connaissance ou une décision indépendante reste admissible. L'absence normale de proposition ne crée pas de refus. Un conflit `documentSource` / `documentProposal` reste un rejet de l'enveloppe. Aucun nouveau plafond, aucun nouvel appel fournisseur, aucune migration.

Preuves de ce lot : sorties synthétiques, garde-fou SDK, une intégration PostgreSQL sur `sfia_next_e2e` sans création ni révision documentaire, avec un sujet de connaissance et une décision indépendants. N04 n'est pas reçu. N04-01 reste bloqué jusqu'à la réception DEV. RECETTE `2fcf4c71` n'est pas modifiée. R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. STOP avant la réception DEV Morris.

## État précédent — 05/12/2026 — réception RECETTE et qualification fonctionnelle N03

Morris valide la réception fonctionnelle avec réserves du candidat `2fcf4c718df1e5f0e11cd102514be7ef02202da7` (RECETTE, build `0okhoVe3MrL9ZDTdYWAYr`) et la consolidation N03 avant intégration Git. État : **RECETTE ACCEPTED WITH RESERVES — N03 ACCEPTED WITH RESERVES (parcours fonctionnel observé)**. Les contrôles techniques de clôture restent requis avant PR ; aucun GO merge.

N03-01 PASS WITH MINOR RESERVES (continuité, trois acquis compatibles, synthèse rev2) ; N03-02 PASS (position locale contradictoire, relation ouverte, synthèse rev3) ; N03-03 PASS sur le parcours observé après correctif (nouvel acte Pilote, trois décisions distinctes, en vigueur, portée projet : DSI obligatoire quel que soit le montant en complément des validations financières, interdiction de l'auto-approbation, catalogue prévalidé exclu de la V1 ; seuils 1 000 € / 5 000 € encore ouverts ; tour COMPLETE, six lignes d'activité DONE, deux sources internes consultées, aucun cycle ouvert) ; N03-04 PASS sur le parcours observé (révision proposée du dossier initial, conservation explicite par le Pilote, V2 courante et V1 historique visibles, tour COMPLETE).

Réserves : granularité naturelle démontrée pour les trois arbitrages distincts de Procura, pas pour toutes les formulations (Equipéo : une décision pour deux règles) ; titres tronqués, justification contextuelle indisponible, confirmations répétées, identifiants techniques dans la restitution documentaire. Lecture dédiée du registre D6 et filiation technique de la V2 aux décisions non démontrées ; conservation exacte de la V1, provenance, relation historique, acquis et points ouverts, absence de contrat/dispatch/publication parasite et idempotence à contrôler en lecture seule. La divergence historique n'est pas résolue factuellement par l'acte humain ; ne pas effacer l'historique ni imposer sa clôture. Les réserves D7 mixte, C4/C5, typecheck des anciens tests, lint, isolation des cookies et main local divergent restent ouvertes. Les réserves Intervenio restent affectées à N04.

Clôture technique lue en base RECETTE, sans rejeu. Tour `tcmd_3000f04a` (15:21 CET) : trois intentions `RECORD_DECISION`, trois commandes APPLIED, décisions `dec_604762f3`, `dec_b0ead18c`, `dec_c60755bb`, toutes APPLICABLE, portée projet, source `msg_92908382`. Les seuils ne sont pas des décisions. Tour documentaire `tcmd_c1b0b024` propose la V2 sans écrire ; conservation `tcmd_1122d428` écrit `drev_66e4302a`, base `drev_679d0fae`, empreinte du candidat `2d425bd0d0c031253dd6e2ef3d2135424c3b9febdbb6213f726932fa46d86321`. La V2 cite les trois règles en prose et ne référence pas les identifiants D6. V1 reste AVAILABLE, 11 019 caractères, md5 `7552ed0b`. Relation `krel:acq_2254a70d:acq_ed05f1af` toujours OPEN. Les trois hypothèses historiques restent CURRENT. Aucun contrat ni intervention nouveau sur ces tours. À 15:39 CET, un message distinct du Pilote ouvre `cyc_1bd6d05a` en conception fonctionnelle : acte postérieur à N03, non qualifié comme N04. STOP avant merge.

Suite : PR et CI sur le HEAD exact ; STOP avant merge (GO Morris distinct). Aucun rejeu N01/N02/N03, aucun nouveau LIVE ni correctif. N04 après intégration et GO de reprise. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / V01–V12 DEFERRED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.

Références : [livraison RECETTE](https://github.com/mcleland147/sfia-workspace/blob/c4ec89b18aabe3c22508b484ea1148c3097e894a/sfia-review-handoff/latest-chatgpt-review.md), [code candidat](https://github.com/mcleland147/sfia-workspace/tree/2fcf4c718df1e5f0e11cd102514be7ef02202da7/projects/sfia-studio-next), [diagnostic](https://github.com/mcleland147/sfia-workspace/blob/447a9236a0745bf676e66bc960243a362c773eed/sfia-review-handoff/latest-chatgpt-review.md). Preuves de réception : captures Morris Procura du 05/12/2026 (vers 15:22 et 15:32 CET) et proposition de révision revue dans la conversation ChatGPT ; ce ne sont pas des lectures DB.

## État précédent — 05/12/2026 : DEV reçu avec réserves, RECETTE livrée non reçue

Morris reçoit en DEV, avec réserves, le candidat `2fcf4c718df1e5f0e11cd102514be7ef02202da7`, build `cMsPvf6QUyfPzQ27z1VFz`, sur Equipéo. DEV-02 : une HumanDecision `dec_0e14bcc2`, source le message Pilote, les deux règles dans un seul énoncé. DEV-03 : continuité observée, sans nouvelle décision. La lecture du registre D6, distincte du fil et des acquis, n'est pas prouvée. RECETTE sert ce même SHA technique, build `0okhoVe3MrL9ZDTdYWAYr`, port 3200. Les données Procura et Intervenio sont inchangées. Réception RECETTE en attente. N03-03 non repris. NO RELEASE. NOT ADOPTED.

## État précédent — 05/12/2026 : garde transverse des dépendances, livraison DEV

Le complément du lot de décisions humaines bloque, avec l'intention refusée, tout effet qui en dépend directement ou par transitivité : document, publication, contrat technique, connaissance. Un effet indépendant reste admissible. Une enveloppe incohérente reste rejetée en entier. Un énoncé de décision trop long pour le plafond de 500 caractères est refusé, il n'est plus coupé. DEV n'est pas reçu. N03-03 reste bloqué. NO RELEASE. NOT ADOPTED.

## État précédent — 05/12/2026 : formalisation des décisions humaines, livraison DEV

PR #698 est intégrée. Merge `5806a810d351bcdf097d4679a61509f1b97aa0bd`. CI post-merge [47514459299](https://github.com/mcleland147/sfia-workspace/actions/runs/47514459299) SUCCESS. L'arbre web de ce merge est celui du code reçu `bcb9365d`. RECETTE sert encore ce code, build `yXK9mZxCEnv10DppuYQrI`.

N03-01 PASS WITH MINOR RESERVES. N03-02 PASS sur le parcours observé. N03-03 reste bloqué jusqu'à la réception de ce correctif. Diagnostic `447a9236a0745bf676e66bc960243a362c773eed`.

Le lot apprend à Nora à qualifier un arbitrage structurant comme `RECORD_DECISION`, refuse seulement l'intention de gouvernance incomplète, et ne présente plus les sources héritées comme des lectures du tour. Le propriétaire D6 existant enregistre la décision. Aucun cycle n'est exigé pour une portée projet. Aucune migration. Version `0.0.0-dev`. Schéma 031. NO RELEASE. NOT ADOPTED.

Les trois réserves d'affichage Intervenio restent pour N04. N03-04 ON HOLD. La réception DEV n'est pas prononcée. R5 IN PROGRESS. ML5 OPEN.

## État précédent — 05/12/2026 : RECETTE reçue, intégration Git en cours

**RECETTE ACCEPTED WITH RESERVES — JOURNAL SEMANTIC CONSISTENCY**, prononcé par Morris le 05/12/2026 sur `bcb9365d02b58df22ba9091cb183ff5eb10c8108`, build `yXK9mZxCEnv10DppuYQrI`. Morris confirme l'accès à Procura, la coexistence des trois acquis compatibles, l'absence de fausse contradiction sur le parcours observé, le dépliage, la navigation et la conservation des documents. Ce n'est pas une réception de N03. N03-01 reste bloqué jusqu'après merge et GO de reprise. N03-02 ON HOLD. N04–N08 NOT RUN. R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

Le code reçu n'est pas rejoué. Le tour Equipéo de 11:04 CET n'a pas été relancé sur ce SHA. Les réserves de pagination, de rejeu, d'idempotence, de variantes de navigation, de restitution mixte non rejouée, de mention FACT dans une note épistémique en cas d'échec, de cookies sur `127.0.0.1` et des cinq échecs C4/C5 restent ouvertes.

## État précédent — 05/12/2026 : delta de provenance et de remplacement, livraison RECETTE

Le refus de 11:04 CET sur `acq_6007c1e2` venait d'un `project_id` nul, pas d'un projet étranger. Le motif affiché FACT masquait cet échec d'écriture. Le complément autorise le remplacement lorsque la préparation est liée au projet, et n'annonce le refus FACT que si l'hypothèse a été écrite. Citer un document suit sa révision courante. N03 reste BLOCKED. NO RELEASE. NOT ADOPTED.

## État précédent — 05/12/2026 : Journal reçu en DEV avec réserves, préparation RECETTE

**DEV ACCEPTED WITH RESERVES — JOURNAL SEMANTIC CONSISTENCY**, réception fonctionnelle bornée prononcée par Morris le 05/12/2026 sur `8381029883d8db4973434b32eb27ca1a71ff5426`, build DEV `lES-9GAY23NbNuye9uBQm`. Arbre web `c6b527c9dbd5facc91b5baeb4689c2de1435d7d6`, web/src `26838739334e1b63c269c2b3f2717f84db0b96ce`. [Handoff livraison DEV](https://github.com/mcleland147/sfia-workspace/blob/be59c0a80fdc2c3427b21f39a75a1a70bb544d0c/sfia-review-handoff/latest-chatgpt-review.md) ; [diagnostic résiduel](https://github.com/mcleland147/sfia-workspace/blob/326ddd440a3de4709540a08855b8f70c657abb74/sfia-review-handoff/latest-chatgpt-review.md).

Equipéo : DEV-01 coexistence des quatre acquis et absence de fausse contradiction sur le scénario (comptage Cursor). DEV-02 initial 07:31 UTC PARTIAL historique conservé ; essai 08:43 UTC : relation OPEN persistée entre acq_1032a85f et acq_539aafad, seconde proposition inter-sujets refusée. DEV-03 (10:56 CET) : consultation du sous-sujet, continuité cognitive sans nouvel effet affiché ; focus Journal → message exact après envoi confirmé par Morris. DEV-04 (10:58–11:01 CET) : confirmation rapportée du responsable du parc, validation centrale avant expédition, pas de délégation locale ; aucune prétention de lecture d'un document officiel distinct ; activité COMPLETE, 3 DONE dont résolution sourcée, contradiction absente de la vue ouverte, point sur l'autorité retiré, synthèse du sous-sujet actualisée. Parent encore obsolète, puis consolidé sur demande à 11:04 CET (captures 11:06–11:09) : parent et scénario cohérents, aucune contradiction ouverte visible, questions opérationnelles préservées, divergence dite résolue historiquement ; COMPLETE, production LIMITÉE, 4 DONE / 1 FAILED, consultation LIMITÉE. Statuts DB, sources persistées, compteurs D6/D7 des derniers tours NON OBSERVÉS directement ; aucun nouvel arbitrage/contrat affiché. Consolidation cognitive sur demande, pas de propagation automatique.

Réserves : motif et impact du dernier refus de capitalisation, conservation DB des relations/révisions historiques, restitution exacte du cas mixte de deux contradictions non rejoué ; admission par ID de document moins stricte que par révision (version constitutive et message source à sécuriser) ; pagination partielle, idempotence du rejeu conducteur et autres cas navigateur non exhaustifs. Un refus légitime ne doit pas être contourné.

RECETTE actuelle inchangée selon Cursor : source `131f4eac1fac490b6ecf21d712bbcea7ab475ad5`, build `XMT3gYy4lti5CIgYu3bWO`, PID 33403, PG 5434 / `sfia_next_recette_ml4`, schéma 031. N01/N02 Procura restent reçus. N03-01 interrompu pour fausses contradictions lexicales (source introduite et acquis présents, synthèse rev1) ; reprendre au point utile après gates, ne pas effacer ni rejouer automatiquement.

GO Morris : consolidation documentaire sur la branche candidate, puis préparation/livraison RECETTE par Cursor ; contrôles read-only ciblés, traitement minimal de la provenance avant promotion, tests utiles seulement, publication du code effectivement servi. Si le code change, nouveau SHA et qualification du delta avant réception. Pas de migration, réinitialisation, nouvel appel fournisseur de preuve ou nouveau moteur. Réception RECETTE, intégration PR/CI, merge et reprise N03 restent distincts et soumis aux gates Morris ; regrouper les travaux d'intégration après réception. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / N03 BLOCKED / N03-02 ON HOLD / N03-03/04 NOT RUN / N04–N08 NOT RUN / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.

## État précédent — 05/12/2026 : restitution, provenance et navigation, N03 bloqué

Le complément de `c572680c` sépare le succès d'une synthèse du refus d'une relation, n'assimile plus un acquis sans projet à un projet étranger, exige une provenance positive pour résoudre, et ne rejoue pas un ancien envoi quand le Journal ouvre un message exact. DEV-02 reste PARTIAL jusqu'à l'essai Morris. N03 reste BLOCKED. RECETTE non livrée. NO RELEASE. NOT ADOPTED.

## État précédent — 05/12/2026 : qualification sémantique et navigation Journal, N03 bloqué

Le même lot complète `ae6709af`. Nora doit proposer la relation lorsqu'elle conserve une incompatibilité, y compris entre hypothèses. La lecture d'un sujet montre ces relations. Une contribution de Nora ne les clôt pas. Le conducteur enchaîne les vagues d'un même tour. Le Journal peut ouvrir le message exact sans changer le retour ordinaire en fin de fil. DEV-02 n'est pas requalifié. N03 reste BLOCKED. RECETTE non livrée. NO RELEASE. NOT ADOPTED.

## État précédent — 05/12/2026 : complément du cycle de vie des relations, N03 bloqué

Le candidat `a9e335c3` est complété sur la même branche. La résolution d'une contradiction n'utilise plus le message courant comme preuve implicite. Les références d'acquis traversent les vagues du tour. La reprise retrouve la relation par sa génération. N03 reste BLOCKED. RECETTE non livrée. NO RELEASE. NOT ADOPTED.

## État du premier correctif — 05/12/2026 : N03-01 bloqué, correctif de mémoire en candidat DEV

N03-01 a été exécuté. Le raisonnement de Nora était favorable. La capitalisation a affiché deux contradictions lexicales et a laissé la synthèse en révision 1. Morris a validé un macro-lot : Nora juge, Studio garantit les invariants, pas de nouveau moteur. Le candidat est sur `fix/next-knowledge-semantic-consistency`. N03 reste BLOCKED. N03-02 ON HOLD. RECETTE non livrée. NO RELEASE. NOT ADOPTED.

## État précédent — 05/12/2026 : Procura N02 reçu, GO N03

PR #697 mergée le 05/12/2026 à 05:47:59 UTC ; `main@8f8001420818415b9e986c55cf96bb98704b57d4`, parents `44130ac2` et `1434b5f5`, arbre dépôt `8afb0ccba433f6380a8aeaf70fc0a77e68d13790`. CI Next post-merge SUCCESS (5 jobs), CI historique SUCCESS sur PR et non déclenchée sur le merge hors périmètre. Git, filiation, arbres et CI vérifiés par ChatGPT. POST-MERGE COMPLETE WITH RESERVES.

Source des runtimes reçus `131f4eac1fac490b6ecf21d712bbcea7ab475ad5`, arbre web `4826bf91dc18bde15de791fa0e175c213a7820c6` et web/src `1d262263d52eb9b813be06cc328e93f83a59f776`, identiques à main intégré. DEV `PXCKhpdrWxkWlx10a-oTs` (3100), RECETTE `XMT3gYy4lti5CIgYu3bWO` (3200), schéma 031, version 0.0.0-dev ; santé et isolation rapportées par Cursor, aucune reconstruction ni migration. Cleanup SKIPPED — ACTIVE RUNTIME / ROLLBACK PRESERVATION ; checkout historique divergent non aligné.

Le 05/12/2026, Morris reçoit N02 avec réserves (« ok validé, on peut passer a N03 ») et autorise la poursuite N03 ainsi que la consolidation documentaire Git. N01 ACCEPTED WITH MINOR RESERVES, N02 ACCEPTED WITH RESERVES BY MORRIS, N03 GO — à exercer, N04–N08 NOT RUN, V01–V12 DEFERRED. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.

N02-01 investigation métier WEB et challenge favorables avec limites de couverture/provenance ; N02-02 incident D4/D7 corrigé, reçu et intégré, preuve historique conservée ; N02-03 dernier échange de consolidation cognitive favorable (captures 05/12 à 07:00:42–54). Nora reprend les 450 collaborateurs, quatre établissements, 300 demandes/mois, périmètre V1, acteurs et risques potentiels ; seuils 1 000/5 000 € non adoptés. Trois sources affichées CONSULTED : dossier de cadrage initial v1, risques métier et arbitrages v1, règles de validation et variations locales. Références aux sections et liens documentaires ; tour COMPLETE, aucune nouvelle recherche externe affichée, aucun cycle ouvert selon panneau Projet. Recommande de poursuivre la conception sans figer les règles. Cinq familles de questions à arbitrer ; un point « Règles d’approbation » visible dans le panneau. Granularité/persistance détaillée dans le Journal et la vue complète des points ouverts non vérifiées ; profondeur des lectures, consommation, traces et compteurs d’exécution après N02-03 NON OBSERVÉS. Le dernier comptage attesté au post-merge reste 2 documents (`doc_8918b034`, `doc_25890667`), 2 révisions, 1 intervention historique, 1 contrat DRAFT v1 (`tctr_916d77f8`), 0 tentative. Aucun effacement ni assimilation du contrat parasite à un mandat.

Réserves actualisées : dix tests d’admission rapportés PASS ; cinq échecs C4/C5 reproduits selon Cursor sur baseline et candidat, assertions identifiées (D8 autonome, timeout collectes concurrentes, qualification après détachement, pièce inaccessible, HTTP 500 après révocation). Préexistence rapportée, pas de régression démontrée ; vigilance révocation, aucune conclusion de non-fuite. Comparaison documentaire EquipLoans longue accessible selon test navigateur rapporté ; risque de masquage levé sur ce scénario seulement. Figma non relu, ancien handoff Full partiellement régularisé, ruleset 19798462 n’exige pas le gate Next malgré CI Next verte ; réserves WEB/PDF, modèle appliqué, observabilité, délégation/Git LIVE, FinOps CT-10/11 et qualification D7/N05 maintenues. Pas de nouveau hardening avant N03 sans impact réel.

N03 dans le même Procura et le même fil RECETTE : introduire la source B contradictoire seulement au début de N03, examiner le challenge et les options, obtenir une décision humaine explicite sur les règles métier, demander ensuite la révision du dossier initial et vérifier v1/v2, provenance, HumanDecision, acquis et points ouverts sans écrasement. Les décisions restent à prendre, aucune source B ni résultat attendu injecté dans Nora avant l’échange ; aucun contrat technique ou dispatch. Ne pas rejouer N01/N02 ou WEB. N04 après réception N03, N06 sous GO REAL distinct.

[Handoff intégration](https://github.com/mcleland147/sfia-workspace/blob/ae9126630057e4605c9d7ca2a8a5eb5d5c4b0663/sfia-review-handoff/latest-chatgpt-review.md) · [Handoff post-merge](https://github.com/mcleland147/sfia-workspace/blob/342e20a22ea95492da2a2c3a20360f732e057bd5/sfia-review-handoff/latest-chatgpt-review.md) · [PR #697](https://github.com/mcleland147/sfia-workspace/pull/697) · [CI post-merge 47485657183](https://github.com/mcleland147/sfia-workspace/actions/runs/47485657183).


## Checkpoint historique — 05/12/2026 : Procura, correctifs reçus, intégration à préparer

Branche `fix/next-capability-effect-admission`, base `main@44130ac2`. Correctif admission `005ae2a59e3ebe0b74122105efca5a9a5e5ac5b9` ; candidat code cumulé `131f4eac1fac490b6ecf21d712bbcea7ab475ad5`, arbre web `4826bf91dc18bde15de791fa0e175c213a7820c6`, web/src `1d262263d52eb9b813be06cc328e93f83a59f776`. DEV `PXCKhpdrWxkWlx10a-oTs` (3100), RECETTE `XMT3gYy4lti5CIgYu3bWO` (3200), schéma 031, version `0.0.0-dev`, sans migration. Identités Git vérifiées par ChatGPT ; processus, sauvegardes et mesures locales rapportés par Cursor.

N0 préparé et GO N01 donné ; N01 Procura ACCEPTED WITH MINOR RESERVES (comportement de création validé par Morris, unicité portefeuille non observée). N02-01 investigation métier favorable avec réserves WEB. N02-02 bloquant historique : D4 seule a induit D7 par deux champs structurés ; cause serveur démontrée, pas de dispatch. Correctif d'admission et UX reçus, incident historique conservé.

Morris reçoit le correctif d'admission en DEV et RECETTE avec réserves, puis valide visuellement le correctif UX le 05/12 (« c'est ok »). Essai documentaire RECETTE Procura au candidat admission : 1→2 documents (`doc_8918b034`, `doc_25890667`), 1 intervention, 1 contrat DRAFT v1 (`tctr_916d77f8`), 1 version contractuelle, 0 tentative, compteurs contractuels inchangés ; données préservées lors de la livraison UX selon Cursor. Aucun nouveau test contractuel RECETTE demandé. Réception bornée, pas de qualification LIVE globale ni de preuve de tous les modes D7.

Réserves maintenues : cinq échecs C4/C5 rapportés identiques sur baseline, sorties comparatives à établir ; handoffs DEV admission et UX incomplets au regard du Full (code distant accessible, preuve/captures à régulariser) ; couverture D1–D9 non exhaustive, révision/indisponibilité D4 et reprises D7 à compléter selon risque ; Figma indisponible, Playwright Documents non relancé, smoke authentifié de livraison non exécuté par Cursor ; risque potentiel de contenu masqué en comparaison de versions longues (overflow hidden), à contrôler en N03 ou par test ciblé ; réserves historiques WEB/PDF, identité des outils et modèle appliqué, délégation/Git LIVE et FinOps CT-10/11 maintenues.

Prochaine étape décidée par Morris : consolidation documentaire directe sur la branche candidate, puis mandat Cursor unique d'intégration (contrôles prospectifs, régularisation des preuves, commit si modifications autorisées, push, PR et CI). Merge soumis à GO distinct, suivi du contrôle post-merge. N02 reste suspendu jusqu'à intégration et décision de reprise ; reprendre Procura sans recommencer N01. N03 ON HOLD ; N04–N08 NOT RUN ; V01–V12 DEFERRED ; R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.

Preuves immuables : [Diagnostic](https://github.com/mcleland147/sfia-workspace/blob/64d351d69aef4dc55696f19a46f511ce76941a39/sfia-review-handoff/latest-chatgpt-review.md), [DEV admission](https://github.com/mcleland147/sfia-workspace/blob/6d392a0b221a512503d780dd0b9e17de8ba18b04/sfia-review-handoff/latest-chatgpt-review.md), [livraison RECETTE admission](https://github.com/mcleland147/sfia-workspace/blob/8a0568344d0a9c852cec1f88d7a75b452974c143/sfia-review-handoff/latest-chatgpt-review.md), [delivery UX](https://github.com/mcleland147/sfia-workspace/blob/cf13e298e25a2e49098542d340f316bcf83b1941/sfia-review-handoff/latest-chatgpt-review.md).


## Checkpoint historique — 05 DÉCEMBRE 2026 : admission des effets, campagne Procura suspendue

Morris a suspendu la campagne Procura au bloquant N02-02. Le diagnostic `64d351d6` est accepté. Le GO du 05/12 couvre le correctif DEV, ses tests et la publication de la branche `fix/next-capability-effect-admission` sur `main@44130ac2`. Il ne couvre ni RECETTE, ni PR, ni merge, ni reprise de N02, ni appel fournisseur.

N01 Procura : ACCEPTED WITH MINOR RESERVES. N02-01 : favorable avec réserves WEB. N02-02 : BLOCKED. N02 : BLOCKED. N03 : ON HOLD. N04–N08 : NOT RUN. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Le contrat parasite historique et le document Procura restent en RECETTE. R5 IN PROGRESS. ML5 OPEN.

Le correctif est candidat DEV, non reçu. La prochaine décision est la revue ChatGPT puis la réception Morris de ce DEV.

## Checkpoint — 05 DÉCEMBRE 2026 : correctif reçu, intégration puis nouvelle campagne

Candidat code `a981d4bf6e309ba46ddde9bfd8d9847baa31c736` (base `main@28b4c93c`), DEV `NNu9ZYGtysgWqqdjQd2XP` et RECETTE `IDaNdVguUqQuRuQIiLmOF`, schéma 031. DEV reçu avec réserves après l'essai « Prototype situations fictives ». RECETTE mise à disposition le 04/12/2026 à 23:55 selon Cursor ; Morris prononce la réception du correctif avec les réserves existantes **sans nouvel essai authentifié ou LIVE en RECETTE**, sur la réception DEV et les preuves de livraison. [Handoff livraison](https://github.com/mcleland147/sfia-workspace/blob/6ce864762bbdcc195f8d4723f582d1b1b2657bf6/sfia-review-handoff/latest-chatgpt-review.md). Aucun nouveau test fournisseur lors du déploiement ; AUTHENTICATED SMOKE NOT RUN.

Clôture administrative des anciennes séquences N01/N02 : conserver réceptions, projets (dont Intervenio), données, anomalies, rapports et preuves à leur SHA ; ne pas réutiliser leurs verdicts comme preuve de la cible cognitive refondue. Nouvelle campagne sur **un nouveau projet**, depuis N01, après intégration du correctif et contrôle post-merge. N0 est ici le contrôle d'entrée de la campagne, pas un neuvième parcours ni un nouveau gate normatif : identifier main/CI, SHA/arbre/build de RECETTE effectivement servi, lane/base/sessions/droits, préconditions et scénario fictif neuf, preuves à capturer et autorisations nécessaires. Aucun projet créé, aucune preuve LIVE nouvelle ni données réinitialisées par cette décision documentaire. Les parcours N01–N08 existants et leurs oracles restent le référentiel ; adapter le support métier sans préinjecter les conclusions, A au moment utile, B à N03 seulement, aucune réalisation externe avant le GO spécifique de N06. N01 et N02 sont NOT RUN pour la nouvelle campagne ; N03 est ON HOLD jusqu'à leur réception. N04–N08 NOT RUN, variantes différées. La préparation du scénario et son lancement restent à faire après l'intégration.

Réserves non levées : lectures complémentaires LIVE et profondeur réelle des sources, couverture PDF avant troncature (KNOWN GAP), activité de consultation parfois « Non abouti » malgré résultat COMPLETE (opérations ≠ lectures réussies), échecs Terra historiques, limite de huit tours analyse maintenue, CT-10/11 FinOps différés et modèle appliqué UNVERIFIED ; Git LIVE, délégation LIVE, comparaison mono/multi et qualification intégrée D7 restent à instruire proportionnellement. Les tests de lecture et restitution (41), rattachement/non-régression (33), garde de ressources (14) sont rapportés verts ; pas de nouveau test navigateur du libellé WEB. Maintien de l'admission et des limites 2M/1M/120, maxTurns 2/8/8, egress et parseur ; pas de nouvelle politique de retry ni relèvement de plafond. Condition de sortie : preuves observées au parcours pertinent de la nouvelle campagne, correction uniquement si impact réel ; exactitude de provenance et sécurité/autorité restent des invariants.

**Prochaine capacité :** intégration du correctif et de la consolidation documentaire (PR readiness, push/PR/CI, gate merge, contrôle post-merge), puis N0 et N01 sur le nouveau projet ; N02 suit la réception N01. Aucun nouveau hardening WEB préalable. [Arbitrage Morris §6](decisions/2026-12-04-conduite-cognitive-native-et-delegation.md#6-arbitrage-morris--réception-du-correctif-et-reprise-de-la-campagne) · [Dossier opérationnel](../validation-qualite/qualification-integree/dossier-qualification-integree.md#reprise-de-la-campagne--nouveau-contexte-de-qualification).

R5 IN PROGRESS / ML5 OPEN / ancienne séquence N01–N02 CLOSED BY MORRIS (preuves historiques conservées) / nouvelle campagne N01–N08 NOT RUN, N01 après contrôle d'entrée / N03 ON HOLD / V01–V12 DEFERRED / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.

Les checkpoints suivants décrivent les états antérieurs et ne sont pas les gates courants.

## Checkpoint historique — 4 DÉCEMBRE 2026 : socle reçu techniquement, pilotage de la refonte réajusté

[Suivi opérationnel de référence](../construction/chantiers-actifs/convergence-openai-studio/suivi-conduite-cognitive-et-delegation.md).

**Réception technique du socle : ACCEPTED WITH RESERVES BY MORRIS** sur [9f3dceaa](https://github.com/mcleland147/sfia-workspace/tree/9f3dceaa0b177fab551811392761c212389d3270/projects/sfia-studio-next), [QA/Handoff 3473e6a2](https://github.com/mcleland147/sfia-workspace/blob/3473e6a2cae81d466168f82d33429746bc31e44a/sfia-review-handoff/latest-chatgpt-review.md). Preuves déterministes SDK et PostgreSQL, non-régressions D7 de composant, perte d'ACK navigateur provoquée après persistance et récupération sans nouvelle génération, brouillon préservé. Build QA qc93WWKaftHacxsbF9Jbg, serveur isolé arrêté. La réception ne vaut ni validation cognitive LIVE, ni adoption, ni réception exhaustive D7. Réserves : allocation adaptative effective et synthèse cognitive sous contrainte non démontrées, minimum natif de sortie non confirmé, couverture D7 intégrée non exhaustive, CT-10/11 FinOps différés. g-live-env-test définitivement non réutilisable.

**Pilotage réajusté — décision Morris du 04/12 :** construire par capacités cohérentes, vérifier localement les évolutions, qualifier globalement le résultat. Deux ou trois demandes LIVE ponctuelles en DEV suffisent pour apprécier la viabilité du socle reçu techniquement ; aucune campagne mono-agent exhaustive ni réception comparative préalable à la construction de la délégation. Qualification cognitive intégrée et comparaison pertinente sur la cible suffisamment complète, en fin de macro-lot. Tests déterministes, sécurité et non-régression proportionnés à chaque livraison ; réserves tracées, seuls les risques réellement bloquants imposent un arrêt. Aucun GO LIVE, BUILD, PR, merge ou promotion déduit.

**Préparation historique du 04/12 — PREPARED / NOT RUN, non reçue, non reconduite comme gate :** [snapshot 81306257](https://github.com/mcleland147/sfia-workspace/tree/813062574b0490db4ae92b4e5ee60f3fad2542ce/projects/sfia-studio-next) / [Handoff c897456b](https://github.com/mcleland147/sfia-workspace/blob/c897456b88c81e968da6a06010927337761e031f/sfia-review-handoff/latest-chatgpt-review.md). Build `4lIup-GXI-RfHoa3kFY_M` non démarré selon Cursor ; campagne native-mono-agent-live-20261204-01 non créée, zéro appel rapporté. STOP budget historique conservé pour ce dispositif non autorisé ; propositions 5 USD, 1M et 32 tours provisoires non adoptées. Ce STOP ne constitue plus un chantier autonome à lever pour poursuivre la refonte. Les protections existantes, l'admission réelle, l'isolation DEV et le GO Morris avant émission restent obligatoires ; aucune réutilisation de g-live-env-test. Les risques techniques constatés demeurent à traiter selon leur impact réel, sans nouvelle mécanique de campagne.

Viabilité LIVE ponctuelle observée avec réserves (trois COMPLETE, environ 0,08 USD, couverture PARTIAL). Délégation lecture seule construite puis corrigée. Le parcours produit substitue désormais le fournisseur : délégation Terra medium, allocation Terra medium à la poursuite du même travail, refus de Terra high avant émission, recherche scriptée et ouverture refusée sans seconde génération. Une URL découverte ne crée plus de travail. Le contrôle final du 04/12 a lu la page HSE de maintenance sans projet, en distinguant l'extrait partiel des recommandations de Nora. Un échec de rattachement ne choisit plus le travail ouvert.

**Réception Morris du 04/12 : ACCEPTED WITH RESERVES — COGNITIVE REFACTORING.** Candidat reçu `d6a5fa36768d8a967e2e84c94d5b6b15855c1bfb`, arbre web `a1b08e51fcc01d75c617c96d8337cbf422bed0fe`, build servi `46jsEaAfwGwF-AyLHP3hc`. La réception porte sur les preuves disponibles : conduite native, qualification proportionnée, délégation lecture seule, allocation adaptative, convergence Nora / Studio, continuité, protection, restitution, terminaison et recherche web corrigée. Elle ne vaut ni qualification exhaustive, ni adoption, ni clôture de ML5.

La refonte est intégrée dans `main` par la PR #695, commit `28b4c93c`. L'essai RECETTE du 4 décembre sur `4ba2ce87` a rejeté le probe et a laissé les choix inutilisables. Le candidat DEV aligne le probe sur `relation` et, après l'essai Assistant de conduite, sépare la citation WEB de la fenêtre de consultation, ouvre la page PDF désignée et distingue une interruption sans conclusion d'une absence de lecture. Il n'est pas servi en RECETTE. N02 n'est pas reçu. N03 reste ON HOLD.

Réserves conservées, sans chantier autonome : Git LIVE non joué ; délégation LIVE non observée ; modèle appliqué UNVERIFIED ; comparaison mono-agent non qualifiée ; FinOps CT-10/11 différés ; D7 intégré non exhaustif ; restitution sous contrainte encore à compléter sur un parcours documentaire intégré ; vigilance sur les répétitions, reconductions et la couverture réelle du web. N03 reste ON HOLD jusqu'à une décision de reprise. [Décision §5](decisions/2026-12-04-conduite-cognitive-native-et-delegation.md#5-arbitrage-ultérieur-morris--qualification-proportionnée-et-trajectoire-de-construction-04122026). R5 IN PROGRESS / ML5 OPEN / N01–N02 ACCEPTED WITH RESERVES / N03 ON HOLD / N04–N08 NOT RUN / V01–V12 DEFERRED / R6 NOT STARTED / NO RELEASE / NOT ADOPTED.

## Checkpoint historique — 4 DÉCEMBRE 2026 : conduite native et délégation adaptative, alignement D2

*Checkpoint antérieur à l'arbitrage de pilotage §5 ; son gate mono-agent est supersédé, les autres dispositions et preuves sont conservées.*

Morris valide les sept orientations et les dispositions de transformation, puis autorise l'alignement normatif borné des cinq documents sur la branche candidate. [Décision du 04/12](decisions/2026-12-04-conduite-cognitive-native-et-delegation.md) · [conducteur aligné](../architecture-technique/conducteur-cognitif-et-production-nora.md) · [contrat d'efficience v2.0](../architecture-technique/nora/contrat-efficience-investigations-cognitives.md) · [conception et faisabilité](../architecture-technique/nora/convergence-openai-studio/conception-conduite-cognitive-et-delegation.md).

Diagnostic causal Equipéo [FULL 7e4cdd3c](https://github.com/mcleland147/sfia-workspace/blob/7e4cdd3c742b1ec4f0e18a347f95dc22408498a6/sfia-review-handoff/latest-chatgpt-review.md) reçu avec réserves : tour serveur COMPLETE, réponse persistée 14 685 caractères, travail OPEN/CONTINUE malgré SUFFICIENT ; ~14 min 20 s serveur, six segments, 664 865 tokens cumulés enveloppe, 30 requêtes rapportées. Perte de restitution navigateur, cause réseau précise inconnue, qualité de réponse non revue. **LIVE WEB USER OUTCOME FAILED — EFFICIENCY NOT VALIDATED.** Les mesures UI du checkpoint historique ne sont pas les totaux finaux. Aucun nouveau LIVE ni reprise Equipéo.

Prochaine capacité ML5 : macro-lot unique « conduite cognitive autonome et délégation adaptative » ; socle natif simplifié et qualification intermédiaire mono-agent, puis Agents as Tools read-only et comparaison, qualification intégrée/exit. Protection des ressources aux frontières réelles avant retrait des garanties, compatibilité D3–D7 et PostgreSQL conservés. Faisabilité statique favorable avec conditions, exécutabilité non prouvée. **NO BUILD GO** : préparer le mandat SFIA v2.6 sous GO distinct ; aucune activation de ressources, code, migration ou suppression autorisée par D2. A/B reçus avec réserves de construction, acquis C conservés ; finalisation FinOps CT-10/11 différée. N01/N02 réceptions historiques inchangées ; N02-A-01/02/03, MP-14/15/16 ouverts, Git LIVE non rejoué. N03 ON HOLD / N04–N08 NOT RUN / R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / V01–V12 DEFERRED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.

Branche `fix/next-cognitive-investigation-efficiency`, main `d0544f44`, candidat technique `7391b90a`, base avant alignement `a7f3bae3d36623182d0fcdfc054eb1501488f8d6` ; mutation documentaire seulement, code/arbre web inchangés. RECETTE non promue. Aucun GO PR/merge/promotion. Le checkpoint ci-dessous documente l'état connu avant le diagnostic, non une disposition courante.

## Checkpoint historique — 3 DÉCEMBRE 2026 : échec de l'essai LIVE WEB, diagnostic demandé

Essai utilisateur DEV du 03/12 sur candidat `7391b90a`, construction `822bead2`, build `WbRA397NzCIeK0Hi_0fLt` après remise en service REAL (`64aebaae`). Recherche WEB approfondie Equipéo (Q06, rapprochée de N02-07 sans équivalence stricte) : ~12 min perçues, aucune restitution, interruption/reprise et tentative non résolue côté interface ; état terminal serveur non établi. FinOps : 25 requêtes fournisseur observées, 6 groupes de segments, 1 066 810 tokens (somme des lignes), 589 s de durée de générations affichée, 0,61 USD estimation partielle, frais WEB inconnus. **LIVE WEB USER OUTCOME FAILED — EFFICIENCY NOT VALIDATED.**

Morris conserve A/B reçus avec réserves de construction et les acquis C ; finalisation FinOps différée (CT-10/11 partiels, contrat v1.0 inchangé). Gel des corrections et des nouveaux essais LIVE ; diagnostic causal read-only demandé, puis revue et arbitrage. N01/N02 réceptions historiques inchangées, N02-A-01/02/03 et MP-14/15/16 ouverts, Git LIVE non rejoué, N03 ON HOLD, N04–N08 NOT RUN, R5 IN PROGRESS, ML5 OPEN, R6 NOT STARTED, V01–V12 DEFERRED, NO RELEASE, NOT ADOPTED. Aucune PR/merge/promotion, aucune reprise de la tentative ni nettoyage historique.

Sources : [rapport LIVE WEB Equipéo](../validation-qualite/qualification-integree/rapport-essai-live-web-equipeo-20261203.md) · [contrat d'efficience v1.0](../architecture-technique/nora/contrat-efficience-investigations-cognitives.md). La branche candidate `fix/next-cognitive-investigation-efficiency` reste non mergée ; main `d0544f44`, code qualifié `7391b90a` ; la présente consolidation documentaire ne change pas l'arbre web. RECETTE non promue. Le checkpoint ci-dessous est historique et non une disposition courante.

## Checkpoint historique — 3 DÉCEMBRE 2026 : finalisation du lot C livrée pour revue

**Nature :** Morris a reçu le lot A avec réserves et a ouvert le lot B dans le même cycle, avec la régularisation de continuité. Les consultations conservent leurs preuves et ne présentent pas une découverte comme une lecture. Le lot C reste fermé. Pas de LIVE, pas de RECETTE, pas de release.

| Contrôle | État courant |
|---|---|
| Branche | `fix/next-cognitive-investigation-efficiency` depuis main d0544f44 |
| HEAD initial de ce lot | `4fbae98e38c0dc0141af968029b5734f5f29b80f` |
| Construction | `822bead2eb1a6bdf8b8593737f28eacf2835d259` |
| Arbre web | celui de `822bead2`, inchangé par la note documentaire |
| Build DEV | `WbRA397NzCIeK0Hi_0fLt` |
| Lot A | ACCEPTED WITH RESERVES — FOR CONSTRUCTION CONTINUATION |
| Lot B | ACCEPTED WITH RESERVES — régularisation résiduelle vérifiée |
| Lot C | FINALISATION SOUMISE — REVUE EN ATTENTE |

## ÉTAT PRÉCÉDENT — correction résiduelle du lot A

**Nature :** dernière correction ciblée du lot A, après revue du candidat `1f110132`. Trois écarts seulement : travail nécessaire encore ouvert, admission des travaux OPEN, filiation de la qualification réutilisée. Morris accepte les réserves non bloquantes et n'ouvre pas le lot B. Pas de LIVE, pas de RECETTE, pas de release.

| Contrôle | État courant |
|---|---|
| Branche | `fix/next-cognitive-investigation-efficiency` depuis main d0544f44 |
| HEAD initial de cette correction | `1f110132f7cf80c402401764c50ac2b413baef2d` |
| Construction | `a468e06ff44bb63a7a86e413ad56d19f04de379b` |
| Arbre web | `6518e209e674daf8c708d14b5f17171e9fae1b32` |
| Build DEV | `2z6tr3HFzUsY8UE00S-L1` |
| Lot A | RESIDUAL CORRECTION DELIVERED — REVIEW PENDING |
| Lot B / Lot C | Non commencés |
| N01 / N02 | Réserves maintenues |
| N03 | ON HOLD |
| Trajectoire | R5 IN PROGRESS / ML5 OPEN / NO RELEASE / NOT ADOPTED |

Le checkpoint documentaire ci-dessous reste l'état validé avant ce delivery.

## ÉTAT HISTORIQUE — 3 DÉCEMBRE 2026 : contrat d'efficience validé, trois lots séquentiels

**Nature :** GO D2 Morris, conception validée en contenu et synchronisation documentaire sur branche candidate, sans code ni preuve anticipée. [Décision](decisions/2026-12-03-efficience-investigations-cognitives.md) · [contrat v1.0](../architecture-technique/nora/contrat-efficience-investigations-cognitives.md) · [Diagnostic](https://github.com/mcleland147/sfia-workspace/blob/dfd8ce89b93a4cdc418195f17bd8174ed806df99/sfia-review-handoff/latest-chatgpt-review.md).

| Contrôle | État courant |
|---|---|
| Produit | main d0544f44 / PR #694 intégrée ; candidat RECETTE 50c4bce3 ; état local NON OBSERVÉ directement |
| N01 / N02 | ACCEPTED WITH RESERVES ; aucune réserve close, pas de reprise rétroactive |
| Diagnostic | ACCEPTED WITH RESERVES ; causes retenues, incertitudes maintenues |
| Lot A | Conduite, progression, terminaison — READY FOR MANDATE PREPARATION, GO Morris attendu |
| Lot B | Consultations, réutilisation, provenance — PLANNED, dépend revue/gate A |
| Lot C | Observabilité, FinOps — PLANNED, dépend revue/gate B |
| Intégration | Qualification commune DEV après C, code candidat publié à chaque lot sous GO Git borné + FULL handoff |
| Cibles | WEB ciblé 120 s ; Git approfondi 360 s à qualité comparable, indicatifs et non limites runtime |
| Suite | RECETTE et intégration Git sous gates distincts ; N03 ON HOLD jusqu'à réception et décision Morris ; N04–N08 NOT RUN |
| Trajectoire | R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / V01–V12 DEFERRED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED |

Le checkpoint précédent reste historique. Aucun mandat Cursor généré par cette publication ; aucun nouveau delivery. La branche documentaire reste non mergée et distincte de la baseline produit.

---

## ÉTAT HISTORIQUE — 3 DÉCEMBRE 2026 : N02 reçu avec réserves, diagnostic d'efficience requis

**Nature :** actualisation factuelle sous GO D1 Morris du 03/12, branche documentaire candidate, aucune modification normative ni clôture de jalon.

| Contrôle | État courant |
|---|---|
| Git produit | main d0544f44d8d9676dbe04682948f6daf90ec3a6a7, PR #694 intégrée, candidat reçu 50c4bce3 ; CI post-merge SUCCESS ; pas de nouveau delivery. |
| N01 | ACCEPTED WITH RESERVES, macro-lot intégré, sept réserves ouvertes ; pas de reconsolidation rétroactive d'Intervenio. |
| N02 | ACCEPTED WITH RESERVES BY MORRIS — cadrage, continuité, Journal et dossier v1 favorables ; investigation WEB utile après relance, activité de consultation limitée ; incident d'efficience. Cycle métier Cadrage reste actif. |
| Mesures | N02-07 : ~10 min, 34 requêtes, 5 segments, 922798 tokens cumulés cache inclus, 0,23 USD estimé. OpenAI RECETTE 0,84 USD journée UTC, pas un coût isolé. Précédent Git MaintiPlan T08 documenté ; cause commune non établie. |
| Suite | DIAGNOSTIC REQUIRED BEFORE N03 — préparer un mandat Cursor distinct, lecture seule sur traces/code existants, puis arbitrage correction/continuation. Aucun GO technique nouveau, aucune recherche LIVE supplémentaire. |
| Trajectoire | R5 IN PROGRESS / ML5 OPEN / réceptions globales L1/L2 restantes / FUNCTIONAL CAMPAIGN IN PROGRESS / N03–N08 NOT RUN / V01–V12 DEFERRED / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED. |

Sources : [cahier v0.6](../validation-qualite/qualification-integree/dossier-qualification-integree.md), [préparation v0.7](../validation-qualite/qualification-integree/dossier-preparation-qualification-integree.md), [rapport N02 v1.0](../validation-qualite/qualification-integree/rapport-qualification-n02-20261203.md). La branche documentaire reste non mergée. Les gates REAL ultérieurs restent distincts. Aucune adoption.

---

## ÉTAT HISTORIQUE — 3 DÉCEMBRE 2026 : N01 intégré avec réserves, reprise N02 préparée

**Nature :** actualisation factuelle sous GO D1 Morris du 03/12, publication documentaire candidate. Préserve les instantanés historiques et les décisions de gouvernance ; aucun nouveau gate de clôture ML5/R5/R6, changement de doctrine, promotion ou adoption.

| Contrôle | État courant |
|---|---|
| Git | [PR #694 mergée](https://github.com/mcleland147/sfia-workspace/pull/694) à 10:43:36 Europe/Paris ; main d0544f44d8d9676dbe04682948f6daf90ec3a6a7, candidat 50c4bce322f8bdd7879dd504a0dc7873ce88ec4b ; arbre web bc75374facbe1538386b27f1564b414238e2d02b et arbre dépôt identiques. |
| CI | [Next pré-merge](https://github.com/mcleland147/sfia-workspace/actions/runs/47077234130) SUCCESS, [historique pré-merge](https://github.com/mcleland147/sfia-workspace/actions/runs/47077234218) SUCCESS avec validation lourde SKIPPED ; [Next post-merge](https://github.com/mcleland147/sfia-workspace/actions/runs/47078884937) SUCCESS, historique NOT TRIGGERED. CI synthétique, pas preuve LIVE/REAL métier. |
| Réception et corrections | N01 Intervenio ACCEPTED WITH RESERVES ; diagnostic, trois deliveries, Equipéo exploratoire, hiérarchie et révisions LIVE observées, protections PG ciblées et corrections UX. Morris accepte le lot DEV/RECETTE avec réserves et décide l'intégration sans nouvelle campagne DEV complète. Sept réserves N01 ouvertes, aucune régression nouvelle identifiée. [Rapport N01](../validation-qualite/qualification-integree/rapport-travaux-n01-20261203.md). |
| Runtimes | DEV :3100 source 50c4bce3 build QdA8TtkSPo4b5L2_cuWe3, RECETTE :3200 même source build AuNZFsWq4nk3_01OOf6mV, PG distincts :5433/:5434, schéma 031, aucune migration, aucun redémarrage post-merge. SHA servi distinct de main mais arbre identique. Identités et smoke rapportés dans le [handoff post-merge](https://github.com/mcleland147/sfia-workspace/blob/71fb75c259f8159b06a7d591602b00a09599ec5b/sfia-review-handoff/latest-chatgpt-review.md) ; branche candidate conservée pour worktree DEV actif. |
| Continuité | Intervenio préservé (9 messages, 2 sujets actifs, 3 acquis) ; aucune reconsolidation rétroactive. POST-MERGE COMPLETE WITH RESERVES, vérifié par ChatGPT sur Git/CI. |
| Réserves | Sept réserves N01 et historiques conservées, traitement selon impact concret puis backlog review. Allocation Luna→Terra observée à titre informatif, pas de clôture de la réserve adaptative LIVE. Aucun hardening préalable. |
| Trajectoire | R5 IN PROGRESS / ML5 OPEN / réceptions globales L1/L2 restantes / FUNCTIONAL CAMPAIGN IN PROGRESS / N01 ACCEPTED WITH RESERVES / N02 READY TO RESUME — NOT RUN / N03–N08 NOT RUN / V01–V12 DEFERRED / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED. |

**Capacité suivante :** reprendre Intervenio N02 en RECETTE, investigation et cadrage durable, sans rejouer N01 ni recréer le projet. Puis N03–N08 au fil du [cahier de campagne v0.5](../validation-qualite/qualification-integree/dossier-qualification-integree.md), avec [dossier de préparation v0.6](../validation-qualite/qualification-integree/dossier-preparation-qualification-integree.md) et [historique des livraisons](../construction/delivery-history.md). N06 reste sous GO REAL distinct ; aucune adoption anticipée. La branche documentaire n'est pas mergée. Les états du 02/12 ci-dessous sont historiques.

---

## ÉTAT HISTORIQUE — 2 DÉCEMBRE 2026 : candidat commun intégré, préqualification terminée, recette fonctionnelle autorisée

**Nature :** actualisation factuelle et arbitrage de priorité métier exprimé par Morris le 02/12, publication documentaire candidate. Aucun nouveau gate de clôture ou promotion.

| Contrôle | État courant |
|---|---|
| Git | [PR #693 mergée](https://github.com/mcleland147/sfia-workspace/pull/693), main@a7942d3f, arbre web 1d12ea55 identique au candidat reçu ; [CI Next post-merge SUCCESS](https://github.com/mcleland147/sfia-workspace/actions/runs/46967691578), workflow historique non déclenché par filtre de chemins. |
| Réception commune | Dictée et WEB ACCEPTED WITH RESERVES DEV/RECETTE ; Luna-first VALIDATED BY MORRIS ; allocation adaptative LIVE DEFERRED ; aucun nouveau release. |
| Runtimes | DEV :3100 build F2GKiDdPSqTZ-XkS-yErF, RECETTE :3200 build 9Hkl2KTHJt0bSyDsjtCx3, source a7942d3f, PG 031, isolation rapportée intacte. |
| Préqualification technique | COMPLETE WITH RESERVES ; [handoff](https://github.com/mcleland147/sfia-workspace/blob/6bb2e45909796e7a30b898fc4441d506f800be03/sfia-review-handoff/latest-chatgpt-review.md) ; 36/36 CI Vitest après reprise du test de session, 39/39 ressources cognitives rapportés ; six suites NOT RUN ; C4-R01 CONFIRMED OPEN, aucune fuite reproduite ; ancien checkout shallow non bloquant. |
| Arbitrage Morris | Recette fonctionnelle nominale sur Intervenio, outil interne à un ou deux utilisateurs de confiance aux droits communs. Réserves C4-R01/R04, tests de défaillance/concurrence/révocation et industrialisation approfondie reportés ; protections et mandats applicables conservés. Gestion des anomalies selon impact concret, backlog review en fin de recette. |
| Gates antérieurs | Clôture ML4 avec réserves, Gate C accepté avec réserves et GO construction ML5 du 23/11 consignés dans le registre ML5 sur main ; aucune nouvelle acceptation du fait de cette mise à jour. |
| Trajectoire | R5 IN PROGRESS / ML5 OPEN / L1 et L2 réceptions globales restantes / FUNCTIONAL CAMPAIGN AUTHORIZED — USER NOT RUN / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED. |

**Capacité suivante :** démarrer Intervenio N01 en RECETTE, suivre N01–N08 naturellement, préserver les décisions humaines et les mandats avant les effets externes. Traiter les anomalies bloquantes réellement rencontrées, tracer les dégradations et risques reportés, arbitrer le backlog après recette. Aucun macro-lot de hardening préalable. [Dossier de préparation v0.5](../validation-qualite/qualification-integree/dossier-preparation-qualification-integree.md) ; [dossier de qualification v0.2](../validation-qualite/qualification-integree/dossier-qualification-integree.md) ; [cadrage usage](../cadrage/vision-produit.md). Les réserves et preuves historiques ci-dessous restent conservées.

---

## CHECKPOINT HISTORIQUE — 2 DÉCEMBRE 2026 : candidat commun ML5 publié, intégration en préparation

**Nature :** actualisation factuelle du bloc proposé dans le [Review Handoff](https://github.com/mcleland147/sfia-workspace/blob/f74e66b0417f3d01ee75263147d0487d0c723609/sfia-review-handoff/latest-chatgpt-review.md), sur mandat documentaire Morris du 02/12. Les instantanés antérieurs restent intacts. Aucun nouveau arbitrage Gate C, clôture ML5/R5/R6, promotion ou adoption.

| Contrôle | État au 02/12 |
| --- | --- |
| Git | `main@6042d4ff1ca8ac42f0f66f1486b0520f952fa548` ; candidat produit [96bf91fb](https://github.com/mcleland147/sfia-workspace/commit/96bf91fb3af7f9dc823cee18cbea37cd84d88a9a) sur `fix/next-public-web-search` ; 24 commits d'avance, 0 retard avant cette synchronisation documentaire ; 49 fichiers Next ; PR non ouverte à ce checkpoint |
| Dictée | **ACCEPTED WITH RESERVES — DEV** ; six parcours reçus ; MP06/MP07 non clos (fidélité, confort et onde) |
| WEB | **USER ACCEPTED WITH RESERVES — DEV** ; service Responses direct, agent WEB imbriqué supprimé, admissions isolées ; réponse USB-C COMPLETE en environ deux minutes ou moins contre 7 min 51 s ; coût complet non attesté |
| Allocation | **LUNA-FIRST VALIDATED BY MORRIS** ; Luna medium sous v0.2 admise en DEV et RECETTE qualifiée ; service WEB Terra medium ; ADAPTIVE ALLOCATION LIVE NOT PROVEN — DEFERRED |
| CI | Locale canonique PASS rapportée : 77 tests ciblés, 36 tests CI, 2 Playwright, build et TypeScript CI ; CI distante du candidat non exécutée à ce checkpoint |
| RECETTE | Disponibilité rapportée : source produit `96bf91fb`, arbre web `1d12ea55efeb59f5599e0473a39ed33ca1f7815e`, build `4qk7QQvg0sumqnuCH919R`, schéma 031, sans migration ; COMMON RECETTE ACCEPTANCE PENDING |
| Trajectoire | **R5 IN PROGRESS / ML5 OPEN / Livraison 1 NOT ACCEPTED globalement / Gate C non clos par ce lot / QUALIFICATION INTÉGRÉE NOT STARTED / R6 NOT STARTED** |
| Version | **NO RELEASE / 0.0.0-dev / STABLE NOT AVAILABLE / NOT ADOPTED** |

**Réserves :** couverture FinOps WEB partielle, confidentialité absolue et G-WEB-MIXED non prouvés, allocation adaptative LIVE reportée, MP06/MP07 non clos, réserve cookies ENV-01. Les réceptions DEV ne valent ni réception RECETTE ni qualification intégrée.

**Suite :** PR et CI pré-merge sur le candidat commun réconcilié ; réception RECETTE et GO merge explicite sur preuves ; CI post-merge et synchronisation des lanes. Puis qualification intégrée ML1–ML5, sans clôture implicite de R5. Sources : [dossier de préparation](../validation-qualite/qualification-integree/dossier-preparation-qualification-integree.md), [historique des livraisons](../construction/delivery-history.md), [contrat technique allocation/WEB](../architecture-technique/allocation-cognitive-recherche-web-et-finops.md).

---

## ÉTAT COURANT — 22 NOVEMBRE 2026 : Ensemble 08 intégré sur main, CI post-merge vérifiée

**Nature :** mise à jour strictement factuelle validée par Morris, prioritaire sur les instantanés historiques ci-dessous, conservés intacts. Aucun nouveau Gate C, GO ML5, R6 global, adoption, choix d'architecture ni promotion.

**Intégration Git :** [PR #690](https://github.com/mcleland147/sfia-workspace/pull/690) **MERGED** le 22/11/2026 sur GO Morris distinct ; HEAD candidat `f11de65f98c3a0429e45c9f2c3935633840aec12` ; `main@8620b08bfe86fdf92af0c02756ee980f60964490` ; tree `8786e7d39d2653fdad78d65e41c062b4b09b6e2e`. Diff : 135 fichiers exclusivement sous `projects/sfia-studio-next/`, sans migration de base de données.

### Sortie Git Ensemble 08

| Contrôle | État vérifié / limite |
| --- | --- |
| **R5 / ML4D / E08** | **UAT PARTIELLE ACCEPTÉE AVEC RÉSERVES / MERGED / POST-MERGE CI VERIFIED** |
| Résultat | Consultation Git et publications documentaires gouvernées par Nora ; chemin de fusion GitHub REAL implémenté/testé SCRIPTED, **MERGE REAL NOT PROVEN** |
| Revue L3 | [Review Pack FULL](https://github.com/mcleland147/sfia-workspace/blob/84309eb719280d1551e84f1f531ccc442b2c4c88/sfia-review-handoff/latest-chatgpt-review.md), blob `53fa6bf2c7621dbba00bcb021eecfc6dc2e6ca5b` |
| CI PR | [run #45036729361](https://github.com/mcleland147/sfia-workspace/actions/runs/45036729361) **SUCCESS** sur `f11de65f…` ; TypeScript, ESLint, build Next, Vitest, PostgreSQL, Playwright BROWSER FAKE, scan de secrets, whitespace et gates PASS |
| **CI post-merge** | [run #45039130531](https://github.com/mcleland147/sfia-workspace/actions/runs/45039130531) **SUCCESS** sur `main@8620b08b…` ; Build Next / Next Required Gate PASS |
| RECETTE acceptée | SOURCE `10128bdb6bb1020a0fd8d4976b91879bff26c3b3`, BUILD `2uHrYBsQUvf6aii40hMpj` ; aucun nouveau cutover |
| Correction post-RECETTE | `web/src/app/projects/[projectId]/page.tsx` : course du deep-link documentaire `documentId` corrigée et prouvée par CI ; **pas dans le build RECETTE accepté** ; GO merge Morris couvre cette correction, sans nouvelle UAT automatique |
| Versioning | **NO RELEASE / STABLE NOT AVAILABLE / E08 NOT ADOPTED** |
| Gates suivants | **Gate C OPEN** ; ML5 non autorisé en construction par cette fusion ; R6 global non effectué |

**Réserves préservées :** MERGE REAL / Nora LIVE merge NOT PROVEN ; WRITE-07 ACK-loss/retry REAL non exercé ; PREVIEW PARTIAL ; audit D6/D7/D8 REAL partiel ; protections GitHub pas totalement observables ; R6 en attente. CI SCRIPTED/FAKE ≠ preuve LIVE/REAL.

**Sources :** [PV E08](../construction/ensemble-08-git-et-publications/recette-acceptation-partielle-2026-11-22.md), [as-built](../construction/ensemble-08-git-et-publications/as-built.md), [provenance](../construction/ensemble-08-git-et-publications/PROVENANCE-contrats-e08.md), [delivery history](../construction/delivery-history.md), [commit de merge](https://github.com/mcleland147/sfia-workspace/commit/8620b08bfe86fdf92af0c02756ee980f60964490).

**Suite :** qualification de Gate C et arbitrage Morris de la capacité suivante, sans lancement automatique d'un nouveau macro-lot.

---

## ÉTAT COURANT — 21 NOVEMBRE 2026 : Ensemble 07 intégré sur main, CI post-merge vérifiée

**Nature :** actualisation **strictement factuelle** sur GO Morris du 21/11/2026, après acceptation utilisateur et sortie Git de l'Ensemble 07. Ce bloc constitue le **dernier état vivant** et prime sur les instantanés historiques qui suivent ; ceux-ci sont conservés sans réécriture. **Aucun arbitrage nouveau de Gate C, ML5, R6, release, STABLE, ADOPTED ou architecture.**

**Référence intégrée :** `mcleland147/sfia-workspace` · [PR produit #687](https://github.com/mcleland147/sfia-workspace/pull/687) **MERGED** (21/11) · [PR documentaire #686](https://github.com/mcleland147/sfia-workspace/pull/686) **MERGED** dans le **même** commit · `main@fd04888b8dbf8d9393098d82546076e85b812bb1`. HEAD candidat PR #687 : `6a368653832be64d1da24f4a39b46fb1fb75a2d7`.

### Sortie Git de l'Ensemble 07

| Objet | État vérifié / frontière |
| --- | --- |
| **R5 / ML4D / Ensemble 07 — Projet, Trajectoire et CKI** | **MORRIS UAT ACCEPTED / FINAL UX RESERVE CLEARED / MERGED / POST-MERGE CI VERIFIED**, au périmètre des surfaces reçues le 21/11 |
| Recette utilisateur | Réception Morris confirmée après correction de la répartition « Acquis identifiés » / « À clarifier » ; cible Figma 640/646 + gap 24 px, mesures runtime 639/645 + gap 24 (F2 ≤2 px) |
| Source UAT et livraison | Candidat réellement recetté selon Cursor `5ad8fa57e4d529726244ddfae394074f5ea65432` / build `BtZP6qDx5oAw8jwPQSEhc` / RECETTE locale `:3200` ; **SHA ancêtre** du HEAD mergé, mais build RECETTE non remplacé par ce merge |
| Intégration Git | 92 fichiers (code, migrations 015/016, tests, documentation, registre des revues et méthodologie Figma v1.1) intégrés par #687 ; #686 documentaire reprend les trois fichiers dans le **même commit d'intégration** sans second diff produit |
| Revue / méthode | [Review Pack FULL L3 régularisé](https://github.com/mcleland147/sfia-workspace/blob/52e0fc1c237ac366bb45777d7e0301a9cb2b6e0f/sfia-review-handoff/latest-chatgpt-review.md) : 46 créations avec contenus complets et 46 modifications avec diffs ; vérification indépendante ChatGPT PASS avant merge. Méthode Page 10 Figma v1.1 **expérimentation positive bornée, non ADOPTED globalement** |
| CI de PR | [run #44910166518](https://github.com/mcleland147/sfia-workspace/actions/runs/44910166518) **SUCCESS** sur `6a368653…` ; Next Required Gate et Studio Required Gate PASS |
| **CI post-merge** | [run #44912257289](https://github.com/mcleland147/sfia-workspace/actions/runs/44912257289) **SUCCESS** sur `main@fd04888b…` (push) ; **Build and validate SFIA Studio Next PASS / Next Required Gate PASS** |
| Versioning / promotions | **NO RELEASE / STABLE NOT AVAILABLE / ADOPTED NOT ACQUIRED** ; merge et CI ne sont pas une bascule STABLE ni une qualification fournisseur Nora LIVE |
| **Gate C / ML5 / R6** | **Gate C OPEN** ; ML5/R6 non démarrés par cette intégration, aucune réception globale ML4D implicite |

**Réserves conservées :** FIX-03 autonomie processus non prouvée ; Nora LIVE globale NOT PROVEN ; SAS06 modal et ses variantes hors réception exhaustive malgré correction responsive CI ; libellés courts d'angles CKI ; historique cookies DEV/RECETTE ; campagnes navigateur non intégralement rejouées après le correctif final et réserves des ensembles précédents (notamment Travail/Nora). Une preuve déterministe ou la CI verte ne vaut pas preuve LIVE/REAL.

**Sources canoniques :** [PV utilisateur E07](../validation-qualite/recettes/ensemble-07-recette-utilisateur-20261121.md), [registre central ML4D](../validation-qualite/revues/convergence-ux-ui-globale/registre-central-revues.md), [as-built E07](../construction/as-built/convergence-ux-ui-globale/ensemble-07-as-built-initial-qualification.md), [méthode Figma ↔ Cursor v1.1](../ux-ui/methodologie-contrat-figma-cursor.md), [Git merge](https://github.com/mcleland147/sfia-workspace/commit/fd04888b8dbf8d9393098d82546076e85b812bb1).

**Capacité suivante :** **Ensemble 08 — Git, publication et intégrations**. Conception fonctionnelle, parcours Pilote–Nora, wireframes et Figma peuvent être préparés dans un chat distinct ; **aucune implémentation ou publication E08 n'est déduite de cette clôture Git**, et aucun nouveau gate global n'est consommé.

---

## ÉTAT COURANT — 20 NOVEMBRE 2026 : Ensemble 06 intégré sur main, CI post-merge vérifiée

**Nature :** synchronisation **strictement factuelle** après le GO MERGE Morris et le succès de la CI post-merge. Ce bloc prime sur les instantanés historiques ci-dessous quant à l'état Git présent ; il ne réécrit pas leurs faits ni n'étend les décisions produit. Aucune décision nouvelle de Gate C, ML5, R6, STABLE, release ou ADOPTED.

**Référence intégrée :** `mcleland147/sfia-workspace` · [PR #683](https://github.com/mcleland147/sfia-workspace/pull/683) **MERGED** · `main@f3ee3c5e6f1d1f480e8944567bde763c2ad79c0f`. Parents du merge : `d3d199adb782462b93467934f5f1e8a0c98fb492` (ancienne base main) et `121a2e38081b2ab2b8f42308d35d664dea4e495a` (HEAD candidat). Branche projet conservée.

### Sortie Git de l'Ensemble 06

| Objet | État vérifié / limite |
| --- | --- |
| **R5 / ML4D / Ensemble 06** | **MORRIS UAT ACCEPTED WITH GOVERNED RESERVES / MERGED / POST-MERGE CI VERIFIED** : Journal V4 Sujets-Décisions + Bibliothèque Documents |
| Recette utilisateur | Journal accepté le 19/11 ; Documents et Ensemble 06 acceptés le 20/11 ; PV distincts conservés |
| Revue et intégration | Review Pack FULL Cycle 14 publié sur SHA immuable ; PR #683 mergée sur GO Morris distinct |
| Code recetté | `7a13d7deec488bf62881eec11b5658c45c02c5b0` ; tree `web/src = 4e5e87f5af6e16dbacc6f2218c811b6deabe411b` **identique dans le commit de merge** |
| CI post-merge | [run #44727223721](https://github.com/mcleland147/sfia-workspace/actions/runs/44727223721) **SUCCESS** sur `f3ee3c5e…` ; Build/Validate et **Next Required Gate PASS** |
| RECETTE | Candidat accepté `:3200`, BUILD `t4pjnrn3wGVHZEjhiw6yH` ; aucune nouvelle mise à disposition ni promotion par le merge |
| Gate C / ML5 / R6 | **Gate C OPEN** ; ML5/R6 non démarrés au sens des gates globaux de cette Roadmap ; ne pas déduire une clôture globale de R5 |
| Versioning | **NO RELEASE / STABLE NOT AVAILABLE / ADOPTED NOT ACQUIRED** |

**Preuves :** [PV Ensemble 06](../validation-qualite/recettes/ensemble-06-recette-utilisateur-20261120.md), [PV Journal V4](../validation-qualite/recettes/journal-v4-recette-utilisateur-20261119.md), [as-built combiné](../construction/as-built/as-built-ensemble-06-journal-documents-20261120.md), [manifeste candidat](../exploitation/manifestes/ensemble-06-recette-manifest-20261120.md), [Review Pack FULL Cycle 14 immuable](https://github.com/mcleland147/sfia-workspace/blob/a87e0efd918bb3aef0bd7b38dffc22f558982a6a/sfia-review-handoff/ensemble-06-cycle14-ci-pg-chatgpt-review-FULL.md). L'historique des livraisons documente cette intégration post-merge.

**Réserves inchangées :** `DOC-TECH-15 NOT RUN`, `DOC-TECH-16 PARTIAL`, Journal `R-01…R-11`, J-C13 **Option B** (preuve CI durable sans marqueur de focus éphémère), édition manuelle du Sas **KNOWN GAP** hors surface Documents Projet, F2/responsive exhaustif non revendiqué, Nora LIVE/REAL global **NOT PROVEN**. Elles ne sont ni closes ni oubliées par la CI verte.

**Suite :** maintenir les réserves et poursuivre la trajectoire conformément aux gates Morris déjà définis. La préparation de l'Ensemble 07 peut s'appuyer en lecture sur cette baseline intégrée ; elle ne constitue pas un GO de construction, une nouvelle trajectoire R5, ni une promotion.

---

## ÉTAT COURANT — 20 NOVEMBRE 2026 : Ensemble 06 UAT accepté ; intégration Git en préparation

**Nature :** synchronisation factuelle après acceptation utilisateur Morris de l'Ensemble 06 (Journal V4 + Bibliothèque Documents). Aucun nouvel arbitrage de doctrine, aucune promotion STABLE, aucun ADOPTED, aucun merge. Les blocs datés ci-dessous sont historiques et restent intacts.

**Baseline Git au pré-check consolidation :** `mcleland147/sfia-workspace` · `origin/main@d3d199adb782462b93467934f5f1e8a0c98fb492`.
**Candidat recetté :** branche locale `sfia/next-ensemble06-journal-docs-recette-20261120` · code `7a13d7de…` · tip `aa568cfa…` · BUILD RECETTE `t4pjnrn3wGVHZEjhiw6yH` · URL `http://127.0.0.1:3200`.
**PV UAT :** `validation-qualite/ensemble-06-recette-utilisateur-20261120.md` (blob `e08c7b6c…`).

### Situation actuelle et portée

| Jalon | Statut actuel | Portée / réserve |
| --- | --- | --- |
| R0-A/R0-B | VALIDATED / CLOSED | SEF, bootstrap, sources et gouvernance intégrés |
| R1 | CLOSED BY MORRIS WITH RESERVES | Vision Pilote–Nora, neuf domaines et sept E2E au niveau cadrage |
| R2 | CLOSED WITH RESERVES | Contrats fonctionnels et CKI validés en contenu |
| R3 | CLOSED IN DESIGN WITH RESERVES | UX/Figma conçus ; pas de preuve visuelle globale du produit |
| R4 | CLOSED IN DESIGN WITH RESERVES | Architecture, DATA-01 et ENV-01 |
| R5 / ML1 | CLOSED WITH RESERVES, PR #649 MERGED | Réserves historiques conservées |
| R5 / ML2 | **RECETTE MORRIS ACCEPTED WITH RESERVES, PR #659 MERGED** | **Aucune décision séparée « ML2 CLOSED » établie** |
| R5 / ML3 | CLOSED WITH RESERVES, PR #661 MERGED | Portée D5/D6 et CKI bornée |
| R5 / ML4 | PR #672 MERGED | La seule intégration initiale n'emportait pas acceptation globale |
| R5 / ML4B | CLOSED WITH RESERVES — Gate B ACCEPTED | Décision Morris 11/11 |
| **R5 / ML4C** | **CLOSED WITH RESERVES — PRODUCT/DOC MERGED, POST-MERGE CI VERIFIED** | Décision Morris du 15/11, réserves maintenues |
| **R5 / ML4D / Ensemble 06** | **UAT MORRIS ACCEPTED WITH GOVERNED RESERVES — GIT INTEGRATION IN PROGRESS** | Journal V4 (19/11) + Documents (20/11) ; candidat combiné en RECETTE ; **non mergé** |
| Gate C | OPEN | Non acquis par l'UAT Ensemble 06 |
| ML5 | NOT STARTED | Après Gate C et GO distinct |
| R6 | NOT STARTED | Qualification globale et décision de bascule |
| STABLE / release / ADOPTED | **NON ACQUIS** | Aucun PASS REAL/LIVE général inféré |

### Faits Ensemble 06 (20/11) — sans annoncer MERGED

- Journal V4 Sujets/Décisions **construit** et **accepté Morris le 19/11** avec réserves R-01…R-11 (PV Journal distinct conservé).
- Bibliothèque Documents **construite** et **acceptée Morris le 20/11** avec réserves DOC-TECH-15 NOT RUN / DOC-TECH-16 PARTIAL.
- Ensemble 06 **accepté utilisateur avec réserves gouvernées** ; RECETTE `:3200` sert le candidat combiné.
- Intégration Git / Draft PR / CI / revue indépendante : **en cours sous GO consolidation** ; **merge sous GO Morris distinct** ; post-merge ensuite.
- Sas édition documentaire manuelle : **KNOWN GAP hors scope** Projet Documents.
- F2 pixel-perfect exhaustif et LIVE/REAL globale : **non revendiqués**.

### Suite

1. Publier la branche candidat et ouvrir une **Draft PR unique** vers `main`.
2. Revue indépendante + CI sur le SHA exact publié.
3. **GO Morris MERGE** (distinct) si ready — non acquis ici.
4. Post-merge factuel ; Gate C / STABLE / ADOPTED restent séparés.

---

## ÉTAT COURANT — 15 NOVEMBRE 2026 : ML4C clôturé, ML4D prochaine capacité

**Nature :** synchronisation factuelle après les PR #676 et #678 ; aucun nouvel arbitrage métier, gate, release ou adoption. Les blocs datés ci-dessous sont historiques et restent intacts. **Snapshot historique — ne plus utiliser comme tip courant après le 20/11.**

**Baseline vérifiée :** `mcleland147/sfia-workspace` · `main@2c2e88f12fad867d0b5d76233961bcb95280a2bf`. Git local et runtime RECETTE au présent : **NON OBSERVÉS**.

### Situation actuelle et portée

| Jalon | Statut actuel | Portée / réserve |
| --- | --- | --- |
| R0-A/R0-B | VALIDATED / CLOSED | SEF, bootstrap, sources et gouvernance intégrés |
| R1 | CLOSED BY MORRIS WITH RESERVES | Vision Pilote–Nora, neuf domaines et sept E2E au niveau cadrage |
| R2 | CLOSED WITH RESERVES | Contrats fonctionnels et CKI validés en contenu |
| R3 | CLOSED IN DESIGN WITH RESERVES | UX/Figma conçus ; pas de preuve visuelle globale du produit |
| R4 | CLOSED IN DESIGN WITH RESERVES | Architecture, DATA-01 et ENV-01 |
| R5 / ML1 | CLOSED WITH RESERVES, PR #649 MERGED | Réserves historiques conservées |
| R5 / ML2 | **RECETTE MORRIS ACCEPTED WITH RESERVES, PR #659 MERGED** | **Aucune décision séparée « ML2 CLOSED » établie** |
| R5 / ML3 | CLOSED WITH RESERVES, PR #661 MERGED | Portée D5/D6 et CKI bornée |
| R5 / ML4 | PR #672 MERGED | La seule intégration initiale n'emportait pas acceptation globale |
| R5 / ML4B | CLOSED WITH RESERVES — Gate B ACCEPTED | Décision Morris 11/11 |
| **R5 / ML4C** | **CLOSED WITH RESERVES — PRODUCT/DOC MERGED, POST-MERGE CI VERIFIED** | Décision Morris du 15/11, réserves maintenues |
| **R5 / ML4D** | **NOT STARTED — NEXT** | Convergence UX/UI globale des capacités construites ML1–ML4 |
| Gate C | OPEN | Décision Morris après réception ML4D et arbitrage des réserves |
| ML5 | NOT STARTED | Réalisation technique gouvernée avec Cursor après Gate C et GO distinct |
| R6 | NOT STARTED | Qualification globale et décision de bascule |
| STABLE / release / ADOPTED | **NON ACQUIS** | Aucun PASS REAL/LIVE général inféré |

### Preuves récentes ML4C (source Git)

- [PR #676](https://github.com/mcleland147/sfia-workspace/pull/676) : MERGED, `main@05e71a7166562211b1c8c168a40dcd35e4f8c8a3`, arbre `web=f2427adcd31b044115f85cdc48cfb6dd157d9551` ; [CI post-merge #43736293441](https://github.com/mcleland147/sfia-workspace/actions/runs/43736293441) SUCCESS.
- [PR #678](https://github.com/mcleland147/sfia-workspace/pull/678) : MERGED le 15/11 à 20:21:39 UTC, tête `bb21d24c3f6b096a268b9b03aa8b1841b98ee8fa` et merge `2c2e88f12fad867d0b5d76233961bcb95280a2bf` ; arbre `web=3f34d2ad4a4340fc2fdf6f19ac0b15858441e39a`.
- [CI Next post-merge #43757632632](https://github.com/mcleland147/sfia-workspace/actions/runs/43757632632) : **SUCCESS sur `main@2c2e88f1`** (TypeScript, ESLint, build, Vitest unit/PG, Playwright BROWSER FAKE et Next Required Gate). Cela n'est pas une nouvelle recette utilisateur, ni une preuve LIVE/REAL complète.
- La [décision D2 de clôture ML4C](decisions/2026-11-15-r5-ml4c-acceptation-cloture-avec-reserves.md) est devenue **effective** après publication, merge et vérification du dossier. [Journal UAT](../validation-qualite/qualification-integree/convergence-fonctionnelle/journal-recette-utilisateur-ml4c.md), [qualification technique](../validation-qualite/qualification-integree/convergence-fonctionnelle/cahier-qualification-technique-complementaire-ml4c.md), [cadrage de continuité v0.7](../conception-fonctionnelle/nora/cadrage-correctif-continuite-pilote-nora-documents.md), as-built et delivery-history sont présents sur `main`.

### Clarification de statut ML2 — sans décision rétroactive

La [PR #659](https://github.com/mcleland147/sfia-workspace/pull/659) est **MERGED** (merge commit `ab18316b9c1e849ff557f4ba561c638e9961bb89`, 05/11/2026). La recette utilisateur Morris a été **acceptée avec réserves, 9/9 scénarios conformes** selon la section ML2 datée du 05/11. Cette acceptation et cette intégration **ne constituent pas une décision autonome de clôture formelle de ML2**, non retrouvée dans les décisions applicables.

**Qualification :** `ML2 USER RECETTE ACCEPTED WITH RESERVES / MERGED / FORMAL LOT CLOSURE NOT EVIDENCED`. Aucune clôture ML2 supplémentaire n'est inventée ; cette réserve de gouvernance/traçabilité n'empêche pas à elle seule le cadrage de ML4D. PG-DBFAIL-03, modèle/effort non vérifié, limitations LIVE et autres réserves techniques restent au gate qui leur correspond.

### Réserves et suite

- **ML4C non levées :** `S05-06`, `S05-08`, TTL/`S01-05`, ENV-R09, Git REAL, Nora LIVE, D4/CKI partiels et `ML4C-A-014` ; conditions de sortie dans la décision D2.
- **UX potentiellement ML4D :** `S03-02-R01` / `S07-06-R01` et fidélité visuelle. Les obligations métier, de sécurité et d'effet externe ne deviennent pas du travail ML4D par défaut.
- **G2/G4/G5 :** l'as-built G4 du 08/11 déclarait 19/20 frames de son périmètre implémentées, 1 partielle ; vérification technique du pack source G2, **mais pas de réception visuelle F2/G5 globale** ni couverture exhaustive ML4D.

**Trajectoire validée :** `ML4C → ML4D (convergence UX/UI globale) → Gate Morris C → ML5 → R6`. Prochain travail dans un nouveau chat : qualifier ML4D depuis le `main` courant, inventorier les surfaces/états/variantes, sources Figma natives et preuves G2 applicables, écarts code/UX, parcours prioritaires, accessibilité/responsive, critères F2/G5, risques et gates. Aucun GO de construction ML4D, promotion ni adoption n'est créé par cette note.

---


## ÉTAT DE SORTIE R5 — 15 NOVEMBRE 2026 : clôture ML4C avec réserves, sous condition documentaire

**Source Git :** `mcleland147/sfia-workspace`
**Baseline intégrée :** `main@05e71a7166562211b1c8c168a40dcd35e4f8c8a3`
**Décision Morris :** ML4C ACCEPTED WITH RESERVES — 15/11/2026
**PR produit :** [#676](https://github.com/mcleland147/sfia-workspace/pull/676) — MERGED
**Clôture documentaire :** décision de **CLOSED WITH RESERVES**, effective dès intégration et relecture distante de la PR documentaire ; avant ces contrôles : **PENDING**

### État d'avancement

| Objet | Situation actuelle |
| --- | --- |
| R5 | IN PROGRESS |
| ML4B | CLOSED WITH RESERVES — Gate B accepté |
| ML4C — réception fonctionnelle | ACCEPTED WITH RESERVES |
| ML4C — code et tests | MERGED IN MAIN via PR #676 |
| ML4C — post-merge | VERIFIED WITH RESERVES — CI PASS, tree web identique, smoke 55 PASS |
| ML4C — documentaire | **CLOSED WITH RESERVES après merge documentaire vérifié** ; avant cette preuve : PENDING |
| ML4D | NOT STARTED |
| Gate C | OPEN |
| ML5 | Non engagé par cette décision |
| R6 | NOT STARTED |
| STABLE / release / ADOPTED | NON ACQUIS |

### Références de preuve

Le candidat `11f7077e` est intégré dans `main@05e71a71`, via un merge commit possédant pour parents `6cda86bd` et `11f7077e`.

La CI Next pré-merge [43732809012](https://github.com/mcleland147/sfia-workspace/actions/runs/43732809012) et la CI post-merge [43736293441](https://github.com/mcleland147/sfia-workspace/actions/runs/43736293441) sont SUCCESS.

Les preuves de qualification technique complémentaire du 15 novembre comprennent environ 432 tests PASS / 0 FAIL et une consolidation rapportée de 25 scénarios : 15 PASS techniques, 8 PARTIAL et 2 NOT PROVEN (lecture par niveau de preuve, cf. `S03-06` domaine/UI).

Le journal UAT distingue 12 PASS Q4 et 16 PASS historiques non rejoués sur Q4. Ces preuves ne se cumulent pas en 53 PASS utilisateur sur le même candidat.

### Réserves transmises

Les réserves principales demeurent :
- `S05-06` et `S05-08` : continuité/reprise et autorité de révocation non prouvées ;
- session TTL, traitement des pannes et ENV-R09 ;
- Git REAL applicatif et certaines preuves Nora LIVE ;
- anomalies D4 de sérialisation et réserves UX identifiées.

Les réserves fonctionnelles et de sécurité conservent leurs gates propres ; ML4D ne devient pas leur propriétaire par défaut.

### Prochaine étape

**Gate de sortie ML4C :** intégrer la présente PR documentaire, relire les cinq fichiers et vérifier le commit sur `main` ; si ces conditions sont satisfaites, le statut **ML4C CLOSED WITH RESERVES** devient effectif, sans nouvelle décision technique. Voir la [décision Morris](decisions/2026-11-15-r5-ml4c-acceptation-cloture-avec-reserves.md).

**Prochain macro-lot de la trajectoire : ML4D — convergence UX/UI globale**, à qualifier puis engager sous mandat Morris distinct après clôture. Aucun travail ML4D n'est démarré par le présent dossier.

Les instantanés datés antérieurs de cette Roadmap sont conservés comme historique et ne décrivent pas le présent état courant.

---

> **POINT DE SITUATION R5 — 12 NOVEMBRE 2026, AVANT PUBLICATION DU DOC GATE.** À cette date, la consolidation documentaire ML4C est préparée sur la branche locale `docs/next-ml4c-documentary-gate-20261112`, issue de `main@6d237452680640324eeadbb18f4601fd7de99850`. Elle reprend les décisions et contrats validés en contenu par Morris depuis `docs/next-r5-ml4c-cp2-preparation-20261111@8b41fe1640a61f531a449ced67b1d27f7dbace1e`. **Ce bloc est un instantané daté avant commit, push et PR documentaire ; il ne prétend pas décrire leur état après publication.** La trajectoire demeure **ML4B → ML4C → ML4D → Gate C → ML5 → R6**. Gate C reste **OPEN**. Aucune acceptation ML4C, adoption, qualification READY FOR REAL, promotion STABLE ou release n'est acquise.

### Correspondance avec le candidat produit — instantané du 12/11/2026

| Qualification | Statut factuel |
| --- | --- |
| VALIDATED SPEC (décision/contrats 11–12/11) | décisions A1–A3 + contrats/conception B* importés **à l'identique** dans ce candidat docs |
| IMPLEMENTED LOCAL | correctif sémantique sur `fix/next-semantic-intent-convergence-20261112` commit **`83fd9ecef2d952c90a828d68a192e105c83be35f`** (parent `2416e2ee`, tree `bed6bff5`) — **LOCAL / NOT INTEGRATED** |
| COVERAGE VERIFIED (déterministe) | selon handoff `sfia/review-handoff@77fda513` : unit/PG/browser DEV isolée (Q1/Q2, AUTH, S05, D4 gouvernée) |
| DETERMINISTIC BEHAVIOR PROVEN | à la portée des suites rejouées en DEV ; **≠** LIVE/REAL |
| PR READINESS (instantané du 12/11 avant publication) | Produit : commit local prêt à revue, non intégré ; documentation : candidat local préparé, sans commit, push ni PR à la date du constat |
| REMOTE CI NOT RUN | aucune CI GitHub sur `83fd9ece` ; PR #676 head reste `2416e2ee` |
| LIVE NOT RUN | Nora LIVE OpenAI **NOT RUN** |
| USER RECETTE NOT ACCEPTED | cahier 53 cas conservé ; journal conserve observations ; **S02-01 FAIL** ; **ML4C-A-006/A-007 OPEN** ; acceptation utilisateur ML4C **NON ACQUISE** |
| ENV-R09 | sessions/cookies multi-lane **NOT VERIFIED** |
| ML4D | **NON DÉMARRÉE** |
| Gate C | **OPEN** |
| Versioning | `0.0.0-dev` / **NO RELEASE** |

**As-built technique** du candidat produit : `projects/sfia-studio-next/construction/convergence-fonctionnelle/as-built-qualification-semantique-mobilisation-gouvernee-20261112.md` **dans** `83fd9ece` (référence LOCAL) — **non recopié** ici.

**Sources normatives importées (contenu Morris inchangé) :** [décision trajectoire ML4C/ML4D](decisions/2026-11-11-r5-convergence-fonctionnelle-ux-trajectoire.md) · [Gate B accepté avec réserves](decisions/2026-11-11-r5-ml4b-gate-b-acceptation-avec-reserves.md) · [qualification sémantique Nora](decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md) · [conception](../conception-fonctionnelle/nora/conception-qualification-semantique-mobilisation-gouvernee.md) · [contrat technique](../architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md) · [contrat ML4C intégré](../conception-fonctionnelle/nora/contrat-convergence-fonctionnelle-integree.md) · [design S02/S03](../architecture-technique/nora/design-correctif-verite-effets-continuite.md) · [cahier](../validation-qualite/qualification-integree/convergence-fonctionnelle/cahier-recette-utilisateur-ml4c.md) · [journal](../validation-qualite/qualification-integree/convergence-fonctionnelle/journal-recette-utilisateur-ml4c.md). Les mentions historiques **NO BUILD GO / NON IMPLÉMENTÉ** dans conception/contrat technique restent le constat **à la date d'approbation** ; elles ne sont **pas** réécrites. L'avancement technique LOCAL est porté **uniquement** par le tableau ci-dessus et le commit `83fd9ece`.

**Traçabilité Git — instantané du 12/11/2026 avant publication documentaire :** le candidat DOC GATE est alors local et non commité ; le correctif produit `83fd9ecef2d952c90a828d68a192e105c83be35f` est également local, tandis que la PR produit #676 reste ouverte sur `2416e2ee25662821b015407346c64ec204f67488`. La publication documentaire ultérieure doit être identifiée par son propre commit et sa propre PR ; elle ne vaut ni merge, ni intégration du correctif produit, ni acceptation ML4C.

---

> **SNAPSHOT HISTORIQUE — 12/11/2026 (contenu validé sur branche docs CP2, non baseline main)** : la [décision de principe sémantique](decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md) et la [conception](../conception-fonctionnelle/nora/conception-qualification-semantique-mobilisation-gouvernee.md) sont **VALIDATED IN CONTENT BY MORRIS** à leur date ; le [contrat technique](../architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md) est **VALIDATED IN CONTENT WITH EXECUTABILITY RESERVES**. Ces textes conservent leurs formulations d'époque (y compris NO BUILD GO) ; le suivi CURRENT ci-dessus décrit l'implémentation candidate ultérieure.

> **SNAPSHOT HISTORIQUE — 11/11/2026 — Gate B + CP2** : [Gate B accepted with reserves](decisions/2026-11-11-r5-ml4b-gate-b-acceptation-avec-reserves.md) ; [contrat ML4C intégré](../conception-fonctionnelle/nora/contrat-convergence-fonctionnelle-integree.md) et [design vérité des effets](../architecture-technique/nora/design-correctif-verite-effets-continuite.md) validés en contenu avec réserves ; [trajectoire ML4C puis ML4D](decisions/2026-11-11-r5-convergence-fonctionnelle-ux-trajectoire.md). Objectif documentaire ML4B clôturé avec réserves ; **pas** d'acceptation globale ML4 ni BEHAVIOR PROVEN.

---

> **RÈGLE DE LECTURE CHRONOLOGIQUE — GATE B :** la décision Morris du 11 novembre 2026, `2026-11-11-r5-ml4b-gate-b-acceptation-avec-reserves.md`, établit **GATE B ACCEPTED WITH RESERVES / ML4B CLOSED WITH RESERVES**. Elle prévaut sur les mentions antérieures « Gate B OPEN » ou « Gate B NOT HELD » conservées dans les diagnostics historiques. Cette précédence ne vaut ni clôture de Gate C, ni acceptation ML4C, ni adoption du produit.

> **SNAPSHOT HISTORIQUE R5 — CP0 VALIDATED IN CONTENT BY MORRIS (2026-11-10 ; PUBLICATION DOCUMENTAIRE SUR BRANCHE CANDIDATE)** : [décision de trajectoire ML4B/ML4C](decisions/2026-11-10-r5-reconciliation-convergence-trajectory.md). Baseline de cadrage `main@0182b0a7053babefe33aa4de181631b21613ac69`. Ce bloc actualise les statuts du programme sans effacer les instantanés datés ci-dessous. Aucune PR, fusion `main`, exécution Cursor, promotion, release ou adoption n'est autorisée par CP0.

## R5 — Réconciliation et convergence produit avant ML5 (2026-11-10, CP0)

**Finalité :** confronter le produit effectivement construit à la vision Pilote–Nora et aux exigences validées, puis faire converger ses capacités fonctionnelles, conversationnelles et UX avant d'engager la réalisation technique Cursor.

**État au HEAD de cadrage :**
- **ML1 :** clôturé par Morris avec réserves ; intégré via PR #649.
- **ML2 :** recette fonctionnelle acceptée avec réserves ; intégré via PR #659 ; ne pas inférer de nouvelle clôture formelle.
- **ML3 :** clôturé par Morris avec réserves ; intégré via PR #661.
- **ML4 :** code intégré sur `main` via [PR #672](https://github.com/mcleland147/sfia-workspace/pull/672), mergée le 10 novembre 2026 ; première campagne RECETTE terminée avec réserves, sans acceptation globale. Rejeux correctifs et scénarios non exécutés à considérer avec leur portée exacte dans le [registre de RECETTE](../construction/historique-livraisons/ml4-integration-git/recette-ml4-r01-r14-anomalies.md). Aucune conclusion `BEHAVIOR PROVEN` globale.
- **ML4B :** trajectoire approuvée ; diagnostic de réconciliation à ouvrir, sans GO code.
- **ML4C :** trajectoire approuvée ; périmètre de convergence à arbitrer au gate ML4B ; aucune construction autorisée par CP0.
- **ML5 :** réalisation technique gouvernée avec Cursor selon [décision de séquencement](decisions/2026-11-07-ml4-git-publication-ml5-cursor-trajectoire.md), construction non engagée.
- **R6 :** qualification globale non démarrée ; `STABLE`, release et `ADOPTED` non acquis.

**Trajectoire R5 :** `ML1–ML4 → ML4B réconciliation → Gate Morris B → ML4C convergence → Gate Morris C → ML5 Cursor → R6`.

**ML4B — Réconciliation produit et conformité des capacités.** Comparer les contrats théoriques et leurs décisions d'évolution, la vision R1 et les exigences R2, le code intégré et les comportements réellement prouvés. Sortie : matrice de couverture traçable, écarts qualifiés, risques, dépendances, options et arbitrages Morris. Les correctifs techniques et les modifications UX sont hors de ce diagnostic, sauf mandat dérogatoire distinct en cas de risque critique.

**ML4C — Convergence fonctionnelle et expérience Pilote–Nora.** Sur la base des écarts arbitrés, synchroniser comportements, conduite cognitive de Nora, contrats, parcours UX/Figma, composants, code, documentation et preuves de bout en bout. Réutiliser [le dossier de convergence existant](../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/qualification.md), ainsi que les décisions A1–A3 et P1–P3/F1–F2 déjà validées, sans second moteur de décision ou d'effets ni multiplication de micro-lots par écran. ML5 conserve l'exécution technique Cursor hors de ML4C.

**Checkpoints :** CP0 trajectoire approuvée en contenu et contribution documentaire bornée ; CP1 diagnostic ML4B et gate B ; CP2 contrat de convergence et GO technique distinct ; CP3 réalisation/RECETTE et gate C ; CP4 qualification d'ouverture de ML5. Les documents R1–R5 restent propriétaires de leurs exigences et historiques. **Aucune requalification automatique des clôtures passées, ni GO PR/merge ou promotion.**

---


> **2026-11-07 — CONVERGENCE UX / G3 A1+A2 VALIDATED SPEC MORRIS** : [contrat technique G3 v1.1 §7](../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/contrat-technique-convergence-ux.md) : A1 `GET /api/portfolio` additif, liste 25/page, pagination keyset et reprise sans POST ; A2 lien profond `/projects/{projectId}?surface=document&documentId={documentId}` read-only, révision D4 seulement sur action explicite avec version/corrélation. **G1 validé ; G2 source partiel avec L2 + PNG Figma hashés absents ; G3 choix A1/A2 validés mais préflight/contrat d'exécution à qualifier ; G4 NO GO Cursor ; G5 NOT RUN.** [Préflight G2](../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/protocole-preflight-source-figma.md). Cette entrée prévaut sur les formulations candidates antérieures sans effacer leur historique.

> **2026-11-07 — CONVERGENCE UX / DOSSIER G2-G3 ACTUALISÉ** : les pièces [préflight Figma G2](../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/protocole-preflight-source-figma.md), [contrat technique G3 v1 candidat](../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/contrat-technique-convergence-ux.md) et [revue des gates](../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/revue-gates-g2-g3.md) sont intégrées comme **préparation validée en orientation par Morris**. G1 reste `VALIDATED SPEC` ; G2-`Source PARTIAL` (L2 et PNG SHA-256 incomplets) ; G3-`CANDIDATE` (volumétrie A1 et lien profond A2 à borner) ; G4 **sans GO Cursor** ; G5 `NOT RUN`. Préflight G2 bloquant **avant tout code UI**, calibration image G5 après le premier rendu, sans ouvrir ML4 technique ni ML5 produit. Cette note est prioritaire sur les snapshots précédents, qui restent historiques.

> **2026-11-07 — EXTENSION F1 INSPECTION VALIDÉE MORRIS** : le [record F1](decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md) complète les variantes du rail partagé à **personnel=246 / projet=246 / conversation=240 / inspection=244 CSS px** ; 04/18/19 sont les références d'inspection, 19 D8 reste hors construction de convergence. [Contrat UX v0.5](../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/contrat-acceptation.md) · [préparation G2/G3](../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/preparation-technique-g2-g3.md). **G1 validé ; G2 extraction partielle ; G3 candidat non accepté ; aucun GO Cursor et aucune recette PASS.** Cet état prévaut sur les snapshots « trois variantes » ci-dessous.

> **ÉTAT COURANT CONVERGENCE UX — DÉCISION MORRIS P1/P2/P3/F1/F2 VALIDATED SPEC (2026-11-07)** : suite à la [validation du parcours et des critères de fidélité](decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md), le [contrat de convergence v0.4](../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/contrat-acceptation.md) fixe P1 reprise OPEN/non liée, P2 révision D4 protégée dans projet, P3 shell partagé, F1 variantes de rail **246/246/240 px**, F2 objectif 0 / maximum 2 CSS px sur rectangles stables. **G1 validé ; G2 DIP partiel (8 frames/55 nœuds, source non figée, seuil image non calibré) ; G3 non préparé ; G4 sans GO Cursor ; G5 NOT RUN.** Cette entrée prévaut sur les anciennes annotations candidates de 2026-11-07, qui restent archivées ci-dessous. [Dossier](../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/securisation-parcours-fidelite.md) · [L2 partiel](../ux-ui/releves-geometriques-convergence-l2-partiel.json).


> **R5 / CONVERGENCE UX — PROTOCOLE DE FIDÉLITÉ FIGMA CANDIDAT (2026-11-07)** : [contrat d'acceptation v0.3](../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/contrat-acceptation.md) et [protocole mesuré R3](../ux-ui/protocole-fidelite-figma-runtime.md) préparés avec [11 relevés L1 partiels](../ux-ui/releves-geometriques-convergence-l1.json). L'intention de fidélité a l'accord de principe Morris ; **P1–P3, rail 240/246, tolérances et pack L2 restent à finaliser**, sans GO code. L'intégration documentaire ne clôture pas la convergence ni ML4.


> **QUALIFICATION DE CONVERGENCE UX — DÉCISION MORRIS DU 2026-11-07 :** après l'intégration documentaire de ML4 via [PR #663](https://github.com/mcleland147/sfia-workspace/pull/663), Morris a validé les **arbitrages A1 (reprise ciblée des préparations), A2 (révision D4 depuis le projet), A3 (pas de nouveau moteur d'actions Nora)** et autorisé la publication de la qualification et du contrat **candidat** sur branche documentaire. [Décision](decisions/2026-11-07-convergence-ux-arbitrages.md) · [Dossier R5](../construction/historique-livraisons/convergence-ux-parcours-pilote-nora/qualification.md). **Contrat d'acceptation complet NON VALIDÉ ; code/Figma NON MODIFIÉS ; convergence NOT STARTED / BUILD NOT AUTHORIZED ; ML4 Git technique NOT STARTED / BUILD NOT AUTHORIZED.** Cette note prévaut sur les anciennes propositions restées dans les snapshots datés.


> **DÉCISION DE TRAJECTOIRE MORRIS DU 2026-11-07 (contenu validé, Git sur branche candidate) :** ML4 couvre l'accès GitHub à la carte, les intégrations, la lecture Nora et la publication documentaire Git native gouvernée (D6/D7/D8/D9, PR puis merge distinct) ; ML5 couvre la réalisation technique Cursor. Voir [décision](decisions/2026-11-07-ml4-git-publication-ml5-cursor-trajectoire.md). **ML4 NOT STARTED / BUILD NOT AUTHORIZED ; UX FIGMA 218–235 VALIDATED SPEC Morris, aucun merge documentaire, aucune implémentation ML4, release ou ADOPTED.**


**Nature :** feuille de route de construction Next ; distincte de `projects/sfia-studio/convergence/sfia-studio-convergence-roadmap.md`.

> **SITUATION COURANTE — 2026-11-07, APRÈS CLÔTURE MORRIS DE ML3 ET INTÉGRATION #661 :** R5 **IN PROGRESS** ; ML1 **CLOSED BY MORRIS WITH CARRIED RESERVES** / [#649](https://github.com/mcleland147/sfia-workspace/pull/649) MERGED ; ML2 **RECETTE FONCTIONNELLE ACCEPTED WITH CARRIED RESERVES** / [#659](https://github.com/mcleland147/sfia-workspace/pull/659) MERGED (**aucune clôture ML2 supplémentaire inférée**) ; ML3 « Piloter et décider » **CLOSED BY MORRIS AT BOUNDED D5/D6 + CKI GUIDANCE SCOPE — WITH CARRIED RESERVES** ; [#661](https://github.com/mcleland147/sfia-workspace/pull/661) MERGED, `main@56d263e83de7bb3af4a5b480131002684a5626ca`, CI pré/post-merge Next PASS avec migration `007`. RECETTE ciblée RCT-02 T01–T08 **8/8 PASS** sur `61fe295b` (build `ZCkIWQ341KK1KOHTD1a5L`) ; C03 intercycles **TARGETED LIVE PASS** (rév. 7, `CONCEPTION_FONCTIONNELLE ACTIVE`, CKI02 `RESOLVED` / pin `0.2.0`) sans preuve indépendante `DELIVERED`. Réserves gouvernées : cookies ENV-01 A, restauration PostgreSQL, `PG-DBFAIL-03`, qualification E2E/REAL générale R6. **ML4 (Git documentaire natif + Intégrations) — SCOPE APPROVED BY MORRIS / NOT STARTED / BUILD NOT AUTHORIZED ; R6 NOT STARTED ; STABLE NOT AVAILABLE / NO RELEASE / NOT ADOPTED.** La date des sections inférieures fait foi pour leurs constats historiques ; Git et preuves primaires priment.

> **SNAPSHOT HISTORIQUE (2026-11-05) — APRÈS RECETTE ML2 MORRIS, CANDIDATE NON INTÉGRÉE :** R5 **IN PROGRESS** ; ML1 clos avec réserves et intégré via [#649](https://github.com/mcleland147/sfia-workspace/pull/649). ML2 « Produire et capitaliser avec Nora » : **RECETTE FONCTIONNELLE MORRIS ACCEPTED WITH CARRIED TECHNICAL RESERVES**, 9/9 scénarios conformes après requalification de T08 (refus Nora conforme au contrat d'autorité, création explicite réservée au Pilote). Branche intégratrice `sfia/next-ml2-cognition-observability-integrated@54fc4e9cd68f37b8ce0fd999a0c00969ad6b583f`, [PR #659](https://github.com/mcleland147/sfia-workspace/pull/659) **OPEN / DRAFT**, base `main@6e4406c63639330c7826423cdcf08f06ff019eed` ; #655–#658 **OPEN, non mergées, toutes ancêtres de #659** : une seule intégration envisagée. CI Next [run 42101980546](https://github.com/mcleland147/sfia-workspace/actions/runs/42101980546) **SUCCESS** (52 unitaires, 93 PG comptabilisés, 3 Playwright FAKE ; Required Gate PASS). LIVE Nora borné en DEV sur `01ae25e1` (3 contacts REAL, mission complexe avec lectures D4 déclarées), smoke RECETTE sur `54fc4e9c` ; build candidat RECETTE `IoagwNyGsev4V5B0UZPMf`, schéma `006`. **Aucun GO merge, aucune STABLE/release/ADOPTED.** L'état local hors Git et la disponibilité du serveur RECETTE au présent sont NON OBSERVÉS depuis GitHub. Les passages datés plus bas restent des snapshots historiques, pas les statuts actuels.

**Snapshot historique vérifié au 2026-11-04 (après PR #649 ; antérieur aux branches ML2 candidates) :** R0-A/R0-B/R1/R2/R3 clôturés et intégrés ; R4 CLOSED IN DESIGN BY MORRIS WITH CARRIED RESERVES ; R5 **IN PROGRESS — ML1 CLOSED BY MORRIS WITH CARRIED RESERVES / MERGED #649 / RECETTE ACCEPTÉE** ; ML2 non démarré ; R6 NOT STARTED. **Git `main@2a232f595d4673efa3ddd743711b991ca819e4d8` à l'ouverture de cette préclôture documentaire** (après #650) ; code ML1 mergé via #649 à `747cbec0ac9c161306db34121b0447391b23589c`, arbre candidat `0db58be...` conservé. DEV et RECETTE ont servi à construire et recetter ML1 ; disponibilité runtime au présent et smoke post-merge indépendant NON OBSERVÉS. Réserves ouvertes : A collision de cookies DEV/RECETTE sur `127.0.0.1` malgré bases/secrets distincts ; B CI Next non couverte par le Required Gate historique. **STABLE NOT AVAILABLE / NO RELEASE / NO ADOPTED.** Git local et worktrees : **NON OBSERVÉS**.

> **Fraîcheur :** le tableau des jalons R5 a été réactualisé le 2026-11-07 après clôture Morris ML3 ; les références ci-dessous datées 2026-11-05 restent historiques. Le snapshot ML1 ci-dessous et les sections historiques décrivent la situation post-merge ML1. Les sections R4 et préparation R5 en dessous conservent leurs constats datés **historiques pré-construction** ; leurs mentions `CODE NOT STARTED`, `AUCUNE LANE` ou `NOT MERGED` ne sont plus l'état actuel. Git et preuves primaires priment sur les descriptions anciennes.

| Jalon | Statut | Résultat/exit |
| --- | --- | --- |
| R0-A — méthode et rebaseline | **VALIDATED — ON MAIN via PR #636** | SEF v0.2 approuvé, frontières et périmètre Next décidés |
| R0-B — bootstrap gouverné | **CLOSED BY MORRIS GO — POST-MERGE VERIFIED** | PR #636 merged sur `main` ; SEF, Roadmap et naming validés ; vision + 3 PNG originaux et routage Next présents ; preuves Git post-merge ; pas de preuve produit LIVE/REAL ni de CI Next revendiquée |
| R1 — cadrage produit | **CLOSED BY MORRIS WITH CARRIED RESERVES — PR #639 MERGED / POST-MERGE VERIFIED** | Vision R1, neuf domaines et sept E2E ; `main@8751775…` prouvé, runtime Next non implémenté. |
| R2 — conception fonctionnelle | **CLOSED BY MORRIS — WITH CARRIED RESERVES ; PR #640 MERGED / POST-MERGE VERIFIED** | [Décision R2](decisions/2026-11-02-r2-functional-exit.md) ; 9 specs, 300 RG, 241 PF, 15 CKI et 50 relations validés ; réserves R3–R6 conservées. [PR #640](https://github.com/mcleland147/sfia-workspace/pull/640), CI applicable PASS (build historique SKIPPED), `main@455bb706ecdb13cc046b65b531e72ce96f4a4455` vérifié. **À la date de clôture R2, R3 était non démarré ; son statut actuel est reporté dans la ligne R3 et la section de preuve ci-dessous.** |
| R3 — UX/UI | **CLOSED BY MORRIS — WITH CARRIED RESERVES ; PR #644 MERGED / POST-MERGE DOCUMENTARY VERIFIED** | [Décision R3](decisions/2026-11-03-r3-ux-formal-exit.md), [revue R3](../ux-ui/revue-formelle-sortie-r3.md) : macro-lots A–D et activité Nora ; neuf domaines et sept E2E inspectables ; 223 frames Figma et 901 blocs racines ; quatre clarifications R1/R2 intégrées. Réserves R4–R6 portées, aucun comportement runtime prouvé. |
| R4 — architecture technique | **CLOSED IN DESIGN BY MORRIS — WITH CARRIED RESERVES ; PR #646 MERGED / POST-MERGE VERIFIED** | [Décision R4](decisions/2026-11-04-r4-architecture-exit.md) : ADR R4-01..04 + DATA-01 approuvés ; A–D consolidés, ENV-01 intégrée sur `main@a0b80b9...` ; 84 cas QA candidats, **aucun exécuté** |
| R5 — reconstruction par macro-capacités | **IN PROGRESS — ML1 CLOSED WITH RESERVES / #649 MERGED ; ML2 RECETTE ACCEPTED WITH RESERVES / #659 MERGED ; ML3 CLOSED BY MORRIS WITH CARRIED RESERVES / #661 MERGED / POST-MERGE VERIFIED** | ML3 D5/D6, cycles, CKI et migration `007` intégrés sur `main@56d263e8` ; CI avant/après merge PASS ; LIVE RCT-02 T01–T08 8/8 sur SHA `61fe295b`, C03 intercycles ciblé PASS avec CKI02 RESOLVED (preuve DELIVERED distincte absente). Réserves cookies ENV-01 A, PG restore, PG-DBFAIL-03, R6. **ML4 Git/D9 candidate, NOT STARTED/NOT AUTHORIZED** ; aucune STABLE/release/ADOPTED. |
| R6 — qualification et bascule | **NOT STARTED** | Tests E2E/REAL applicables, gouvernance de transition, GO adoption |


## R5 / ML3 — Sortie formelle « Piloter et décider » (2026-11-07 ; décision Morris)

**Décision :** [ML3 — CLOSED BY MORRIS AT BOUNDED D5/D6 + CKI GUIDANCE SCOPE — WITH CARRIED RESERVES](decisions/2026-11-07-pilotage-decisions-formal-exit.md). Cette décision de clôture du macro-lot ne vaut pas adoption/runtime STABLE, release, R6, ML4 START ni GO de promotion. La publication sur branche documentaire reste distincte de son intégration ultérieure à `main`.

**Git / CI :** [PR #661](https://github.com/mcleland147/sfia-workspace/pull/661) MERGED ; merge `56d263e83de7bb3af4a5b480131002684a5626ca` ; six commits ML3 intégrés, arbres `web/` et `cki/` identiques à la RECETTE `61fe295b` ; [CI pré-merge 42332186084](https://github.com/mcleland147/sfia-workspace/actions/runs/42332186084) et [CI post-merge 42333954356](https://github.com/mcleland147/sfia-workspace/actions/runs/42333954356) SUCCESS (Next validate exécuté, migration 001→007, Required Gate PASS). Le résultat PG `PG-DBFAIL-03` n'a pas été réellement exécuté, malgré suite comptabilisée verte.

**Preuves LIVE :** [RCT-02 T01–T08](../construction/historique-livraisons/ml3-pilotage-et-decisions/recette-ml3-rct02-live-retest-61fe295b.md) 8/8 PASS ; [C03 intercycles](../construction/historique-livraisons/ml3-pilotage-et-decisions/recette-cki-intercycles-live.md) : ouverture de CONCEPTION_FONCTIONNELLE et second échange cognitif, même projet RECETTE, rév.7/journal7, CKI02 `RESOLVED` pin 0.2.0, aucun nouveau GO lors de l'échange B ; `DELIVERED` n'est **pas** prouvé indépendamment.

**Réserves transférées :** isolation cookies ENV-01 A (**avant STABLE**), restauration PostgreSQL (**avant promotion applicable**), exécution réelle `PG-DBFAIL-03` sur PG SAFE-01 (qualification reprise/DB), preuve CKI `DELIVERED` si le niveau supérieur la requiert, R6 E2E/REAL globale (**NOT STARTED**). Le libellé CI « 001→006 » reste cosmétique ; le script a réellement migré jusqu'à 007. Les limites des sources et des captures historiques sont conservées.

**Suite candidate :** ML4 — Git / D9 ; **NOT STARTED / NOT AUTHORIZED**, à qualifier et soumettre au GO Morris avant exécution. R5 reste ouvert ; aucune promotion STABLE/release/ADOPTED.

## R5 / ML2 — Acceptation utilisateur et arbitrage des réserves (2026-11-05 ; candidate Git)

**Portée du verdict Morris :** RECETTE utilisateur réalisée sur le candidat code `54fc4e9c` / build `IoagwNyGsev4V5B0UZPMf` ; T01–T07 et T09 PASS, T08 requalifié PASS après vérification du contrat Nora : recommandation ≠ décision, création projet au geste explicite du Pilote, Git non accessible à Nora dans ML2. **9/9 conformes ; aucune anomalie métier bloquante signalée.** Verdict de portée : `RECETTE MORRIS ACCEPTED WITH CARRIED TECHNICAL RESERVES`, **pas** `ML2 CLOSED`, `MERGED`, `STABLE` ni `ADOPTED`.

**Preuves et qualification :** GitHub [#659](https://github.com/mcleland147/sfia-workspace/pull/659) à `54fc4e9c` ; [CI Next 42101980546](https://github.com/mcleland147/sfia-workspace/actions/runs/42101980546) SUCCESS ; [revue GitHub et compte rendu de RECETTE](https://github.com/mcleland147/sfia-workspace/pull/659#issuecomment-6669719531). LIVE initial `01ae25e1` ≠ smoke SDK RECETTE au SHA `54fc4e9c` ; ne pas étendre la preuve LIVE historique à tous les scénarios du SHA final. Le manifeste local RECETTE a été déclaré par Cursor mais sa disponibilité en temps réel n'est pas contrôlée par cette Roadmap.

**Arbitrage Morris des réserves pour ce gate ML2 :**
- **SAFE-01 / déconnexion PostgreSQL :** pas de nouvelle contre-épreuve exigée pour le merge ML2. `PG-DBFAIL-03` exécuté localement sur PostgreSQL éphémère selon Cursor ; en CI, le test **retourne sans exercer son oracle** si ce service manque, tout en étant inclus dans les 93 PASS. Limite de preuve conservée, **non bloquante pour l'acceptation ML2** ; ne pas écrire `CI DISCONNECT PROVEN`.
- **Comparaison formelle ChatGPT↔Nora :** **non exigée dans cette campagne ML2** par Morris, sans effacer le protocole transverse R5 §14 ni empêcher une comparaison ultérieure sur un besoin justifié.
- **`modelApplied` souvent `UNVERIFIED` :** report explicitement accepté ; instrumentation réelle du modèle/effort à réexaminer avec l'observabilité à une étape pertinente, sans prétendre la métadonnée prouvée.
- **GitHub OAuth :** preuve LIVE et acceptation utilisateur **historiques ML1** sur build `PMCGeil9wv8DZNBfEGf4H`, documentées dans [spécification ML1 §15.2](../construction/historique-livraisons/ml1-entree-et-continuite/specification-technique.md) et [delivery-history](../construction/delivery-history.md). **Non rejoué en ML2** ; ne pas dégrader cet acquis en « jamais testé » ni le déclarer requalifié sur `54fc4e9c`.
- **Review Pack :** insuffisance formelle d'extraits/diffs du handoff dernier cycle, connue et non bloquante dans l'arbitrage produit ; aucun micro-cycle documentaire dédié.
- **Routage des PR :** #655–#658 restent OPEN/non mergées ; leurs HEAD sont tous ancêtres du candidat #659 ; éviter le double merge. **Clôture/requalification de ces PR et merge #659 soumis au GO Morris distinct.**

**Suite :** revue finale de l'arbre intégrable et des gates CI après cette synchronisation documentaire ; préparer **une décision d'intégration unique** de #659. Toute modification du code/runtime recetté impose les requalifications ENV-01 adaptées. La présente actualisation factuelle n'est ni un nouveau contrat normatif ni un GO de merge.

## R5 — Trajectoire ML2 intégrée avant RECETTE (arbitrage Morris 2026-11-05 — branche candidate)

**Décision stratégique APPROUVÉE EN CONTENU :** [Decision Record de trajectoire](decisions/2026-11-05-r5-ml2-cognition-observabilite-trajectory.md) ; complément de [référence delivery R5 §17](../construction/reference-delivery-r5.md) ; contrat [ML2 §17](../construction/historique-livraisons/ml2-production-et-capitalisation-nora/specification-technique.md), [QA §10](../construction/historique-livraisons/ml2-production-et-capitalisation-nora/matrice-tracabilite.md) et [observabilité R4](../architecture-technique/contrat-observabilite-transverse.md). Ces éléments sont **sur branches candidates**, pas sur la baseline main. Aucune modification de la sortie R1–R4 ni du périmètre de preuve historique ML1.

| Dimension de trajectoire | Résultat accepté en stratégie | Condition avant RECETTE ML2 |
| --- | --- | --- |
| **Valeur Pilote** | Nora sait investiguer un besoin simple/complexe et conclure utilement, sans autonomie d'effet protégé | Comparaison COG-01..07, demandes simples/complexes, contradictions et limites |
| **D3 cognitive** | Modèle/effort explicites, qualification proportionnée, boucle SDK native multi-étapes bornée | Configuration fournisseur effective, budgets/états connus, itérations tracées |
| **D3 ↔ D4** | Lecture complémentaire réellement autorisée, sources/version/permissions courantes, sauvegarde seulement confirmée | D4 DB/INTEGRATION, au moins un cas LIVE de recherche incrémentale, non-régression C1–C6 |
| **Observabilité existante** | AUTH/API/DB/D1–D4 corrélés ; événements natifs réutilisés, erreurs fidèles, diagnostic consultable en RECETTE | OBS-Q01..10 applicables, confidentialité DATA-01, lane/build ENV-01, défaillance du tracing détectée |
| **QA / gates** | Tests cohérents code+docs ; comparer qualité et coût réel avant optimisation | CI Next applicable vraiment exécutée, RECETTE au SHA figé et verdict Morris distinct |
| **Capacités suivantes** | D5–D9 instrumentées à leur livraison, sans précréer leur runtime | Reporter avec propriétaire, risque, exit ; aucun Git/dispatch externe ML2 |

**Travaux déjà engagés (non écartés) :** intégrité transactionnelle ML2 (corrections C1–C6), documents/révisions/Sujets, fil unique et capitalisation. La trajectoire complète la capacité, elle ne redémarre pas ML2, ne supprime aucune réserve et ne présume pas de nouveaux tests PASS.

**Trajectoire aval :** ML3 (trajectoire/cycles/gouvernance selon propriété), ML4 (Git D9), ML5 (exécution/preuves selon frontières) et R6 consomment le socle transverse lorsqu'ils existent ; aucun système de supervision global ni architecture D5–D9 anticipés. **Historique de la décision initiale du 05-11 :** l'autorisation était alors limitée à la rédaction/consolidation documentaire. Depuis, des GO Morris distincts ont autorisé la construction, la PR #659, les tests LIVE bornés et l'activation RECETTE. **État actuel :** verdict RECETTE utilisateur favorable ; **aucun GO merge ni promotion**, voir le constat d'actualisation ci-dessous.

## R5 — Décision formelle de clôture ML1 par Morris, avec réserves (2026-11-04)

**Exercice distinct du REX :** le REX a identifié **quatre enseignements méthodologiques validés** ; la préclôture ML1 n'est pas un cinquième principe méthodologique. Les mises à jour de la présente branche documentaire rapprochent `construction/ml1-entree-et-continuite/specification-technique.md` §15, `matrice-tracabilite.md` §8 et les preuves Git de #649. **Aucun code ni nouveau test** ne sont produits par cette préclôture.

**Décision explicite Morris, 2026-11-04 :** `R5 IN PROGRESS / ML1 CLOSED BY MORRIS WITH CARRIED RESERVES / CODE MERGED #649 / FUNCTIONAL RECETTE ACCEPTED`. Morris accepte la clôture **au périmètre ML1**, sans exiger de correctif applicatif immédiat, sur la base de la revue documentaire As-Built et des réserves nommées. Le GO de clôture **n'est pas** un GO de ML2, de promotion STABLE, de release ou d'ADOPTED. Source de l'autorité : validation conversationnelle de la préclôture et des reports le 2026-11-04 ; publication documentaire candidate sous PR #651 avec merge Git distinct.

**Résultat pilote :** parcours nominal entrée/portefeuille → préparation et dialogue Nora → premier document → création explicite, idempotence et continuité du projet ; périmètre ML1 recetté au C3. **Réserves et écarts reconnus** : A cookies DEV/RECETTE (avant STABLE), B CI Next (avant prochaine livraison significative) ; A05/A13/A15/A16 et DATA-01 non totalement prouvés ; A11 Git relevant de ML4 ; Figma incomplet, Markdown riche absent, streaming D3 non implémenté, métadonnée de schéma à vérifier. Les niveaux de preuve restent ceux de la matrice, sans `16/16 PASS`.

**Arbitrage de sortie consommé :** ML1 est **CLOSED WITH CARRIED RESERVES** selon GO Morris ; la documentation reconnaît les limites de preuves et les conditions de sortie propres à chaque réserve. **Aucun ML1-B correctif n'est déclenché automatiquement** : un éventuel lot correctif exige une raison bloquante et un gate propres. ML2 demeure `NOT STARTED` jusqu'à son GO ; la CI Next doit être effectivement prouvée avant une prochaine intégration significative. **Pas de STABLE, release, ADOPTED ou smoke postmerge inventé.**

## R5 — Snapshot post-merge ML1 (2026-11-04)

- **Preuve Git :** [PR #649](https://github.com/mcleland147/sfia-workspace/pull/649) `MERGED` ; candidat `0db58be8240a00593092048ee74299f19374f489` ; merge et `main` `747cbec0ac9c161306db34121b0447391b23589c` ; tree identique `69d48cc33a91af6635856babb620a7735aa55fe6` ; trois commits candidats préservés.
- **Résultat livré au périmètre ML1 :** authentification GitHub OAuth, portefeuille personnel, sas et messages persistés, première ressource documentaire, Nora LIVE bornée, création explicite/idempotente, rattachement et réouverture du projet. **Recette fonctionnelle acceptée par Morris** sur le build RECETTE `PMCGeil9wv8DZNBfEGf4H`, au SHA candidat C3. Tests historiques : 22 unitaires, 26 intégration, 1 Playwright à identité/fixture FAKE ; ces tests ne sont ni CI Next ni qualification R6.
- **Réserve A — sessions :** DEV/RECETTE sur `127.0.0.1` à ports différents ; risque de collision des cookies confirmé, **aucune violation d'autorité inter-bases démontrée** ; profils navigateur séparés comme mitigation provisoire. Correction et re-recette des sessions requises avant STABLE.
- **Réserve B — CI :** `SFIA Studio Required Gate` historique `SUCCESS`, mais build Next `SKIPPED` ; workflow Next dédié et preuve CI à prévoir sous GO GitHub Actions distinct avant la prochaine livraison significative.
- **Gates et dette :** absence de smoke runtime post-merge indépendant ; DATA-01, fidélité Figma, rendu Markdown et autres preuves non couvertes ne sont pas réputés clos par le merge. **ML1 intégré ≠ ML1 intégralement qualifié ; STABLE/RELEASE/ADOPTED non acquis.**

## R4 — sortie d'architecture approuvée et gate d'intégration Git (historique pré-ML1, 2026-11-04)

- **Décideur et portée :** Morris approuve explicitement les ADR R4-01..04, la politique DATA-01 et la sortie de **conception R4 avec réserves**. Source décisionnelle propriétaire : [Decision Record R4](decisions/2026-11-04-r4-architecture-exit.md). Il s'agit de **VALIDATED ARCHITECTURE DESIGN**, pas d'implémentation ni de `ADOPTED`.
- **Livrable unique de conception :** [cadrage R4 v1.0](../architecture-technique/cadrage-r4.md) intégré sur `main` via #646 (branche d'origine `sfia/next-r4-architecture-scoping`) ; quatre macro-lots A–D, neuf domaines et sept parcours E2E couverts en conception ; 84 scénarios QA candidats, aucun exécuté.
- **Principes validés :** application web neuve modulaire, V-A et persistance transactionnelle PostgreSQL au premier R5 local, frontières Nora/D6/D7/D8/D9, Git facultatif/permissions bornées, étude prioritaire Cursor CLI avec comparaison Cloud API et vérification des effets réels, migration contrôlée locale → serveur. **DATA-01 :** préparations non purgées automatiquement, archivage à J+90, corbeille J+30, logs non critiques 14 jours, sauvegardes chiffrées et rétention telles que décidées ; détails RGPD/restauration à prouver en R5/R6.
- **Gouvernance de delivery :** [ENV-01](environnements-recette-et-promotions.md), guide et template SFIA v2.6 **Next-only** présents sur `main` via #646, enrichis du versioning produit via #647 ; ENV-01 impose DEV/RECETTE/STABLE isolés, candidat recette figé par SHA, secrets hors Git, corrections et retests avant merge, autorisation de promotion distincte. Aucune lane n'est encore implémentée.
- **Gates Git non confondus :** validation de contenu et publication sur branche candidate ≠ PR ouverte ≠ CI/required checks PASS ≠ merge ≠ post-merge vérifié ; les opérations Git sont conditionnées à l'état observé et au mandat Morris. Les chemins partagés `method/` et `prompts/` sont bornés à la spécialisation Next, sans altération du parcours historique.
- **Risques transmis à R5/R6 :** isolation des identités, droits GitHub et Cursor, STOP et idempotence réelle, reprise, DATA-01 et effacement légal, sauvegardes, QA E2E, sécurité, environnement de recette, UX Figma fidèle. Les détails de cognition Nora et d'authentification seront **conçus techniquement et implémentés en R5** sous l'architecture validée ; tout pivot architectural revient à Morris.
- **Suite actualisée :** #646 et #647 sont mergées et vérifiées sur `main`. Préparer la validation finale du contrat ML1 sous SFIA v2.6, puis un **GO Morris D3 explicite** pour construire ; aucune autorisation technique ou promotion n'est déduite de l'intégration documentaire. **R5 CODE NOT STARTED.**

## R5 — préparation intégrée / qualification ML1 (historique pré-construction, 2026-11-04)

- **Source de vérité Git :** [#646](https://github.com/mcleland147/sfia-workspace/pull/646) merged sur `main@a0b80b9ecd64149ed51f87235ae246e197e66462` ; [#647](https://github.com/mcleland147/sfia-workspace/pull/647) merged puis relu à `main@5a972f291ef8819b179d879ae73b5943307ec3c1`. #647 intègre 12 fichiers documentaires, pas de runtime ; required gate GitHub `SUCCESS`, build historique `SKIPPED` ; aucune CI Next ni test applicatif revendiqué.
- **Préparation R5 sur `main` :** [référence de delivery](../construction/reference-delivery-r5.md), [qualification ML1](../construction/historique-livraisons/ml1-entree-et-continuite/qualification.md), [spécification ML1 candidate v0.3](../construction/historique-livraisons/ml1-entree-et-continuite/specification-technique.md), [matrice](../construction/historique-livraisons/ml1-entree-et-continuite/matrice-tracabilite.md), [inventaire R2](../construction/historique-livraisons/ml1-entree-et-continuite/inventaire-r2.csv), [revue transverse](../construction/historique-livraisons/ml1-entree-et-continuite/revue-coherence-technique.md), [versioning produit](product-versioning.md) et routage Next-only du guide/template v2.6.
- **ML1 — capacité et acceptation de principe :** entrée du Pilote, portefeuille personnel, préparation durable, Nora cognitive minimale, première ressource D4 versionnée, création explicite idempotente, même fil visible après passage sas→projet. Stack proposée et **acceptée sur le principe** : Next.js/React/TypeScript, Better Auth avec GitHub OAuth pour l'identité Studio, PostgreSQL/Drizzle, OpenAI Agents SDK derrière D3, Vitest/Playwright. Le modèle des API, du DDL, des sessions, de la reprise, du stockage et les versions exactes restent à démontrer et stabiliser **avec le lot technique**.
- **Contrats validés préservés :** D1 identité, D2 sas/création, D3 messages, D4 documents, interfaces D5–D9 sans déclenchement implicite de cycle, HumanDecision, Git ou Cursor. R3 : référence Figma native à consulter par composant ; R4 : V-A, une seule vérité et PostgreSQL. Corpus 103 références D1/D2, oracles A01–A16 (A11 Git partiel), aucun test exécuté.
- **Versioning et environnement :** politique produit validée en contenu et routeur sur `main` ; aucune version produit initiale ni candidate RECETTE attribuée, `STABLE = NOT AVAILABLE` ; le journal des deliveries naîtra avec le premier code. ENV-01 exige lanes isolées et build au SHA réel, sans preuve d'implémentation actuelle.
- **Gates non consommés :** ML1 `SPEC NOT YET VALIDATED`, aucun GO D3, aucune création de code ou CI Next, pas de RECETTE, PR technique, merge, promotion ou ADOPTED. Prochaine capacité : faire passer le contrat ML1 en revue finale, puis mandat D3 borné Cursor si Morris l'autorise. Les capacités documentaires ML2, gouvernance ML3, Git ML4 et réalisation ML5 utilisent les interfaces préservées sans extension prématurée.
- **Écart de fraîcheur connexe :** l'en-tête du document `governance/product-versioning.md` conserve la mention historique `GIT CANDIDATE / NOT MERGED` malgré #647. **Git fait foi** ; correction de ce statut documentaire à traiter sous son propre gate, sans modifier ici la politique approuvée.

## Chemin critique

**Point courant (2026-11-04, après #649) :** ML1 est intégré et sa recette fonctionnelle a été acceptée avec réserves. La suite immédiate est la consolidation de traçabilité et le REX sous arbitrages Morris, **pas une ouverture automatique de ML2**. Les items 1–5 ci-dessous conservent leur caractère historique.

1. **Routage SFIA v2.6 Next : ON MAIN — STATIC VERIFIED** — guide partagé `method/sfia-fast-track/core/sfia-cycle-routing-guide.md` §4.3.0b et template partagé `prompts/templates/sfia-cycle-execution-template.md` §2.0.H présents à `main@aeb4b81…`, avec conservation du routage historique et statut naming `VALIDATED BY MORRIS` harmonisé. Les effets LIVE/REAL du routage n'ont pas été testés. Les instructions projet ChatGPT ont été approuvées par Morris dans la conversation ; l'application effective des réglages n'est **pas vérifiable depuis Git** (aucun claim d'installation).
2. **THREE ORIGINAL PNG ON MAIN — POST-MERGE VERIFIED** — commit source `3d3d09eca427e6dcaaec589a6a64561227f8a622`, merge #636 `aeb4b81…` ; chemins et blob SHA Git des 3 PNG vérifiés sur `main`, identiques aux blobs distants candidats dont les octets ont été vérifiés contre les SHA-256 originaux :
   - `01-pilote-nora-capacites.png` → `df80a9470c32d5f18aa0a21087300648f80dde5beec4f3fbba68d3d61073f1ef`
   - `02-cockpit-architecture-conceptuelle.png` → `1c12dedcca1ec1060636d9197b9e6039ef8aaa6edd99763a4cc74e710b139f50`
   - `03-mission-execution-restitution.png` → `b84363a0a3e70eb94013d998975f8646c83daf67013ffb5888e60d704d5fcede`
   Index navigable : `cadrage/vision-cible/README.md` (VISION FONDATRICE, non architecture validée / non REAL).
3. **R0-B Git integration : MERGED #636 / POST-MERGE VERIFIED — CLOSURE GO MORRIS (2026-11-01)** — documents Next, 3 PNG et deux fichiers partagés présents sur `main`; pas de modification du runtime historique `projects/sfia-studio/`. Merge GitHub autorisé par Morris et réalisé le 2026-11-01 ; post-merge Git vérifié. Le gate CI commun PR a réussi, la suite applicative historique a été SKIPPED ; **aucune CI Next ni test runtime Next n'est revendiqué**.
4. **Nomenclature : VALIDATED BY MORRIS / ON MAIN** — règles de nommage de construction Next validées le 2026-11-01 ; guide et template partagés harmonisés et présents sur `main`. Le glossaire R1/R2 et les conventions techniques R4 restent à concevoir ; aucun exemple de classe automatiquement adopté.
5. **R1 — CLOSED BY MORRIS / PR #639 MERGED ET POST-MERGE VÉRIFIÉ (2026-11-02)** — base `main@8751775…` ; **R2 fermé par Morris avec réserves puis PR #640 mergée et vérifiée** sur `main@455bb706ecdb13cc046b65b531e72ce96f4a4455`. Aucun choix d'architecture ni runtime adopté.

**Dépendance structurante :** décisions historiques H7/H8 et G0-A/B conservées en tant qu'historique ; leur portée pour la nouvelle architecture reste à arbitrer, sans supersession implicite. Ancien runtime v3 **NON ADOPTED**.

**Règle de mise à jour :** un statut ne devient PASSED/READY/ADOPTED qu'après preuve et décision ; mettre à jour cette roadmap dans le même macro-lot que le changement, sans cycle documentaire artificiel.

## R2 — consolidation documentaire (2026-11-02)

- **Base R1 :** PR #639 mergée sur `main@8751775edc314e8fc7f0855104e5000290be9839` ; branche R2 distincte.
- **R2 :** 9 specs individuelles validées par Morris, 300 RG, 241 PF documentaires après les 4 PF D3 approuvés ; sept E2E R1 non exécutés.
- **CKI :** 15 fiches et 50 relations `VALIDATED CONTENT v0.2` par Morris le 2026-11-02 ; preuve d'usage et de valeur cognitive à obtenir en R5/R6.
- **Gates :** clôture R2 Morris confirmée ; PR #640 et CI vérifiées, merge et lecture `main` réalisés. **L'entrée effective R3 UX demeure une décision distincte**, avec cadrage du premier macro-lot ; le produit Next reste non implémenté.

## R0-B — critères de clôture et réserves factuelles (2026-11-01)

| Contrôle | État | Preuve / suite |
| --- | --- | --- |
| R0-A SEF v0.2 | **VALIDATED MORRIS / ON MAIN** | `governance/SEF.md` sur `main@aeb4b81…` + décision du 2026-11-01 |
| Convention nommage | **VALIDATED MORRIS / ON MAIN** | `governance/product-naming-conventions.md` + décision et guide/template partagés sur `main` |
| Routage v2.6 Next | **ON MAIN / STATIC VERIFIED** | Guide §4.3.0b + template §2.0.H présents ; effets LIVE/REAL non prouvés |
| Trois schémas | **ON MAIN / POST-MERGE GIT VERIFIED** | Merge `aeb4b81…` ; trois blobs identiques à la candidate ; SHA-256 originaux vérifiés sur la candidate distante |
| Instructions ChatGPT Next | **APPROVED MORRIS / SETTINGS NOT OBSERVED** | Instructions Next validées dans la conversation ; leur activation effective dans les paramètres n'est pas une preuve Git ; source documentaire `governance/chatgpt-project-instructions-next.md` sur main |
| CI/validation intégration | **PR REQUIRED GATE PASS / LEGACY BUILD SKIPPED ; NEXT CI NOT IMPLEMENTED** | PR #636 : `Detect SFIA Studio changes = SUCCESS`, `SFIA Studio Required Gate = SUCCESS`, `Build and validate SFIA Studio = SKIPPED`, workflow [#41311482392](https://github.com/mcleland147/sfia-workspace/actions/runs/41311482392). Aucun workflow post-merge observé sur le merge SHA au contrôle du 2026-11-01. Ces checks ne prouvent **aucune qualité runtime Next** ; CI Next à concevoir en R4/R5 sous GO technique. |
| PR / merge / main | **MERGED / POST-MERGE GIT VERIFIED** | Morris GO PR puis GO MERGE consommés ; PR [#636](https://github.com/mcleland147/sfia-workspace/pull/636) merged le 2026-11-01T13:31:18Z, SHA `aeb4b81fd598f9440a23a6a7f1ce36da4de9a97c` ; HEAD `main` vérifié au même SHA |

**Verdict post-merge : R0-B MERGED AND POST-MERGE GIT VERIFIED — CLOSURE FORMALIZED UNDER MORRIS GO (2026-11-01).** Cette synchronisation de statut est soumise aux contrôles Git d'intégration de la Roadmap ; elle n'entraîne aucune promotion du runtime. Réserves non bloquantes et traçables : paramètres ChatGPT non observables depuis Git ; pas de CI produit Next avant sa conception R4/R5 ; aucun comportement produit Next ni runtime ADOPTED revendiqué. **R1 NOT STARTED / REQUIRES ITS OWN GO.**


## R0-B — enregistrement de clôture post-merge (2026-11-01)

- **Autorité :** GO Morris donné en conversation pour formaliser la clôture après post-merge #636, puis GO complémentaire pour **publier cette seule synchronisation documentaire par PR et merge contrôlés** ; ce mandat n'autorise pas d'ouverture Delivery R1 ni de modification technique.
- **Preuve principale :** PR #636 merged ; `main@aeb4b81fd598f9440a23a6a7f1ce36da4de9a97c` observé ; 12 fichiers de la PR présents ; aucune modification de l'application historique dans le périmètre de la PR.
- **Livrables :** SEF v0.2, conventions de nommage validées, Roadmap Next, décisions, vision avec trois schémas originaux, routage SFIA v2.6 Next spécialisé sur guide/template canoniques.
- **Qualité limitée au périmètre R0-B :** Git post-merge et empreintes des actifs ; gate PR `SFIA Studio Required Gate` PASS avec build historique SKIPPED ; pas de pipeline ni de runtime Next à tester à ce jalon.
- **Reste à instruire, sans réouverture R0-B :** stratégie CI Next proportionnée aux capacités nouvelles (R4/R5), application des instructions ChatGPT si non déjà faite, conception fonctionnelle/UX/architecture et preuves futures.
- **Trajectoire :** R1 cadrage produit est le prochain jalon, **non engagé** tant que son propre périmètre, son contrat et son GO ne sont pas posés.
- **Traçabilité :** synchronisation documentaire bornée à `governance/roadmap.md` depuis `docs/sfia-studio-next-r0b-postmerge-closure-20261101`, issue du merge #636 (`aeb4b81…`) ; publication sous PR/merge distincts. L'intégration effective sur `main` est à établir par preuve Git post-merge, et non à déduire du contenu du présent document.


## R1 — cadrage produit : formal exit Morris et réserves reportées (2026-11-02)

- **Autorité et statut :** décision explicite Morris du 2026-11-02 : **R1 CLOSED BY MORRIS WITH CARRIED RESERVES** ; 9 domaines et 7 E2E validés ; critères de sortie évalués ; §2.39 et [Decision Record](decisions/2026-11-02-r1-cadrage-formal-exit.md). **L'exit décidé n'est ni merge déjà réalisé, ni R2 commencé, ni conformité Next démontrée.**
- **Référence unique de cadrage :** [`cadrage/vision-produit.md`](../cadrage/vision-produit.md), version documentaire 0.15 et §2.39 de sortie R1, sur la branche candidate jusqu'à preuve Git d'intégration. Aucun document parallèle de revue n'est requis ; les décisions et remplacements (dont simplification du journal) sont retracés dans le document vivant.
- **Acquis du périmètre :** cockpit sans Nora, sas pré-création récupérable, création explicite/fil continu ; un cycle actif et CKC de guidance non prescriptif ; production cognitive directe et restitution riche/proportionnée ; continuité des connaissances/decisions, journal Sujets/Décisions et points ouverts ; autorité du Pilote, contrat « Exécuter », suivi véridique de Cursor, revue de preuves, correction non lancée automatiquement ; identité GitHub par Pilote, Git facultatif, collaboration Git sans fusion des projets.
- **Revue transverse documentaire :** neuf domaines couverts au niveau cadrage par sept parcours de référence ; pas de contradiction structurante majeure identifiée. Cinq familles d'exceptions et six ensembles de risques/dépendances explicités en §2.37, notamment **identité/isolation Cursor CLI**, **continuité et autorité persistante**, **preuve/observabilité**, **concurrence Git**, **restitution interactive**, **sources/accès envisagés**. Résolution technique/UX reportée aux jalons R2–R6 selon la nature de chaque risque, **sans prétendre les capacités disponibles**.
- **Reprise méthodologique et instructions Nora — quatre qualifications R2 VALIDATED BY MORRIS (2026-11-02) :** (1) responsabilités/versions/provenance d'une méthode applicable et évaluation comparative **DoctrinePackage vs plus simple** ; (2) instructions opérationnelles de Nora : hiérarchie, composition, protection contre sources non fiables et séparation de la méthode de construction ; (3) adaptation ciblée SFIA v2.6 (nature du travail, profils, lenses, contrats, STOP, preuves), sans dépendance runtime ; (4) gouvernance des apprentissages/versions et des changements applicables sans promotion automatique. **R2 : contrats métier ; R3 : représentation utile ; R4 : mécanismes ; R5–R6 : preuves.** Aucun GO R2 ou choix d'architecture.
- **Critères d'exit R1 : CONSOMMÉS DANS LA DÉCISION MORRIS.** Vision et frontières approuvées, sept scénarios et exceptions, responsabilités cohérentes, risques/dépendances transférés, cohérence documentaire sur candidate. **Le GO de sortie est accordé avec réserves reportées**, sans prétendre à une spécification R2 ou un runtime prouvé.
- **Git vérifié pour la reprise :** branche `docs/sfia-studio-next-r1-vision-pilote-nora-01`, issue de la baseline `main@2f47d7e63663ed4a18aa1dad0409c12df2d7dfbe`, **non mergée** au moment de cette revue. HEAD et blobs des deux documents à relire après synchronisation ; état local **NON OBSERVÉ**.
- **Gates restants :** GO Morris de sortie R1 **accordé** ; autorisation de publication **commit/PR/merge avec contrôles** également accordée pour la branche R1 et son périmètre documentaire. **Restent à prouver :** PR, checks applicables, merge et relecture de `main`; puis lancer R2 sur la baseline intégrée. Pas de code Next, CI Next, UX/ADR adoptés ni preuve LIVE/REAL.

**Frontière de cette décision :** R0-B reste historique ; **R1 est clos sur décision de Morris avec réserves**, mais l'intégration Git doit être constatée après merge. Les validations R2/R4 et l'adoption runtime restent indépendantes. **La Roadmap doit être requalifiée sur preuves après chaque gate et R2 n'est pas engagé par le seul commit R1.**


## Décision R2 — clôture fonctionnelle confirmée (2026-11-02)

Morris valide la [sortie R2 avec réserves](decisions/2026-11-02-r2-functional-exit.md) et les quinze CKI en contenu ; la PR #640 a ensuite été **mergée le 2026-11-02T19:33:10Z et vérifiée sur `main@455bb706ecdb13cc046b65b531e72ce96f4a4455`**. Il s'agit d'une intégration Git documentaire, sans preuve de fonctionnement produit. L'entrée R3 UX reste à décider, sans automatisme.


## R2 — preuve post-merge Git #640 (constat du 2026-11-02)

- **Autorité :** sortie R2 avec réserves approuvée par Morris ; GO merge #640 expressément accordé dans la conversation. La décision [R2](decisions/2026-11-02-r2-functional-exit.md) conserve sa portée historique ; ce constat n'en modifie pas rétroactivement les autorisations.
- **Références :** [PR #640](https://github.com/mcleland147/sfia-workspace/pull/640) `merged=true` le `2026-11-02T19:33:10Z` ; branche candidate finale `sfia/next-r2-functional-specs@61e2848035b41a237fbfe09dca3ae52f19f04c54` ; merge `455bb706ecdb13cc046b65b531e72ce96f4a4455` ; parents `8751775edc314e8fc7f0855104e5000290be9839` et `61e2848035b41a237fbfe09dca3ae52f19f04c54`.
- **Équivalence des arborescences :** Git `tree=ffce65b39114773c56506ae12768d86fc0d886fd` identique sur le commit candidat et le commit de merge ; diff candidat → `main` ne contient aucun changement de fichier. `main@455bb706ecdb13cc046b65b531e72ce96f4a4455` lu après le merge.
- **Portée :** 32 fichiers Markdown dans `projects/sfia-studio-next/`, aucun fichier runtime, CI, chemin `method/` ou ancien Studio modifié. [Workflow #41510344563](https://github.com/mcleland147/sfia-workspace/actions/runs/41510344563) `SUCCESS` : détection `SUCCESS`, gate requis `SUCCESS`, build historique `SKIPPED` ; **aucune CI Next ni preuve produit LIVE/REAL**.
- **Vérifications documentaires :** [spécifications D1–D9](../conception-fonctionnelle/README.md), [corpus CKI](../cki/README.md), [matrice](../cki/relations-methodologiques-cki.md), [décision R2](decisions/2026-11-02-r2-functional-exit.md) et rapport de sortie effectivement accessibles sur `main` ; contenu conforme.
- **Suite au constat R2 du 2026-11-02 (historique) :** gate Git R2 **ACQUIS — POST-MERGE VERIFIED**. À cette date, R3 UX était non démarré ; ce statut historique est remplacé par la décision R3 du 2026-11-03 et la preuve de merge #644 ci-dessous. **R4 reste non démarré.**

## R3 — UX/UI : clôture Morris et preuve Git post-merge #644 (2026-11-03)

**Statut opposable : `R3 CLOSED BY MORRIS — WITH CARRIED RESERVES / PR #644 MERGED / DOCUMENTARY POST-MERGE VERIFIED`.** [Decision Record R3](decisions/2026-11-03-r3-ux-formal-exit.md) et [revue formelle de sortie](../ux-ui/revue-formelle-sortie-r3.md). Les réserves sont acceptées pour la sortie de conception et restent opposables à R4–R6.

- **Résultat et IN :** macro-lots UX A (entrée, conversation et continuité), B (trajectoire, cycles, décisions), C (contrat, instruction Cursor, résultats et preuves), D (Git facultatif, droits et qualité transverse), avec consolidation du travail visible de Nora, STOP demandé vs confirmé, acquis et reprise. Neuf domaines D1–D9 et sept scénarios E2E représentés au niveau conception.
- **Preuves UX :** [revue intégrale Figma](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=264-401) : **223/223 frames accessibles**, 2 263 liens NODE et zéro destination manquante lors de l'audit ; parcours nominal distinct des alternatives conditionnelles. [Conception UX](../ux-ui/espace-projet-interaction-pilote-nora.md), [audit](../ux-ui/audit-couverture-ux-r3.md), [contrat de transposition Figma → code](../ux-ui/contrat-transposition-figma-code.md) et [manifeste géométrique v0.3](../ux-ui/index-geometrie-frames-r3.json) : **223 frames / 901 blocs racines**. La géométrie de chaque descendant n'est pas encore intégralement mesurée ; aucune conformité pixel-perfect en navigateur n'est revendiquée.
- **Quatre clarifications R1/R2 validées Morris et intégrées :** visibilité honnête du travail de Nora ; distinction cognition / outils / Cursor ; commande Arrêter avec autorité, état de transmission et confirmation/inconnu ; conservation des acquis et reprise sans duplication. Sources canoniques : [Vision R1 §9](../cadrage/vision-produit.md), [D3 §13](../conception-fonctionnelle/contexte-et-conduite-gouvernee-de-nora.md), [D6 §9](../conception-fonctionnelle/decisions-et-gouvernance-du-pilote.md), [D7 §9](../conception-fonctionnelle/realisation-operationnelle-gouvernee.md), [D8 §9](../conception-fonctionnelle/resultats-et-preuves.md) et [index R2 §24](../conception-fonctionnelle/README.md). Aucun nouveau moteur concurrent ni RG/PF supplémentaire.
- **Preuve post-merge :** [PR #644](https://github.com/mcleland147/sfia-workspace/pull/644) `merged=true` ; commit de merge **`a5aa3ca175aad866cfad7a1fbc9ee45d625a9df0`**. Relecture distante : `main` identique à ce SHA et **12/12 fichiers documentaires identiques** à la branche d'intégration. [Workflow #41702121579](https://github.com/mcleland147/sfia-workspace/actions/runs/41702121579) : `SFIA Studio Required Gate SUCCESS`, build applicatif historique `SKIPPED` pour PR documentaire. Aucun workflow post-merge observé sur le merge SHA au contrôle ; aucune CI Next ou preuve runtime déduite.
- **Réserves/exit R4–R6 :** R4 qualifie événements Nora/Cursor réellement accessibles, autorité D6, effets D7, preuves D8, persistance, idempotence, reprise et limites STOP ; arbitre fondations visuelles (rail 240/246 px), responsabilités et architecture. R5 construit par macro-capacités avec tests et mesures profondes ; R6 éprouve navigateur, accessibilité, effets, interruption et reprise en conditions applicables. `IMPLEMENTED`, `BEHAVIOR PROVEN` et `ADOPTED` **non acquis**.
- **Suite : R4 ARCHITECTURE NOT STARTED.** Cadrage de capacité, risques, dépendances, contrats et sortie sous **GO Morris distinct**. Aucun lancement R4, nouveau PR ou merge implicite.

**Gate de publication Roadmap :** la branche `main` est protégée ; l'écriture directe a été refusée par GitHub (PR + `SFIA Studio Required Gate` exigés). Cette mise à jour est préparée sur `sfia/next-r3-roadmap-post-merge-sync`, créée depuis `main@a5aa3ca175aad866cfad7a1fbc9ee45d625a9df0`. La promotion sur `main` nécessite un gate PR/merge séparé.


## ML4/ML5 — décision de séquencement 2026-11-07

## Addendum R5 — 2026-11-07 : ML4 Git gouverné, ML5 réalisation Cursor

**Référence :** [décision](decisions/2026-11-07-ml4-git-publication-ml5-cursor-trajectoire.md). **ML4 — Collaborer et publier avec Git** : GitHub seul connecteur réel, page « Paramètres → Intégrations », installation/autorisation à la carte, lecture/version/provenance pour Nora, révision D4, publication documentaire via D6/D7/D8/D9 avec branche/commit/PR et merge autorisé séparément. **ML5 — Faire réaliser et vérifier avec Cursor** : contrat technique, instruction exacte, identité/exécuteur Cursor, tentative, STOP/reprise et preuve D8, avec D9 si nécessaire ; aucun second moteur d'effets.

**Pièces propriétaires :** [qualification](../construction/historique-livraisons/ml4-integration-git/qualification-impact-ml4-ml5.md), [contrat d'acceptation](../construction/historique-livraisons/ml4-integration-git/contrat-acceptation.md), [matrice](../construction/historique-livraisons/ml4-integration-git/matrice-acceptation.md), [brief Figma](../construction/historique-livraisons/ml4-integration-git/brief-ux-figma.md), [spécification technique candidate](../construction/historique-livraisons/ml4-integration-git/specification-technique.md). Tracer R1 E2E07, R2 41 RG/36 PF historiques et N-01..N-27, R3 171–205 et nouvelles surfaces, R4 ADR/QA, R5 code/tests/preuves lorsqu'ils existeront.

**Gates :** synchronisation documentaire D2 → Figma et validation visuelle Morris → consolidation des contrats et test de faisabilité fournisseur → GO Cursor SFIA v2.6 → construction/tests/recette REAL → revue et acceptation Morris distinctes. **ML4 non implémenté / pas de GO build ; R6 non démarré ; aucune STABLE, release ou ADOPTED.** Les réserves ML1–ML3 ne sont pas effacées.

---

## R5 — Préparation ML4 et convergence UX avant construction Git (2026-11-07)

**Décision Morris :** finaliser et intégrer la documentation ML4, dont la conception Figma **218–235 et INDEX 388:425 VALIDATED SPEC UX**, puis qualifier et construire la convergence UX du parcours réellement implémenté ML1–ML3 **avant** le développement technique Git ML4. [Décision d'ordonnancement](decisions/2026-11-07-ml4-ux-validation-convergence.md), [registre UX](../ux-ui/integration-git-ux-ml4.md), [revue de préparation](../construction/historique-livraisons/ml4-integration-git/revue-preparation-ml4.md).

**État :** R5 IN PROGRESS ; ML1 CLOSE avec réserves, ML2 recette acceptée avec réserves, ML3 CLOSE avec réserves ; ML4 **préparation documentaire en candidature / UX validée en conception / NON IMPLÉMENTÉ / GO BUILD ABSENT**. La publication de cet addendum ne constitue ni un merge sur `main`, ni un GO de construction, ni STABLE/release/ADOPTED.
