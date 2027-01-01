## ÉTAT COURANT — 01/01/2027 — intégration des deux correctifs de restitution autorisée avec réserve D4

INTEGRATION AUTHORIZED WITH MORRIS ACCEPTED RESERVES.
Morris a réceptionné la restitution du bilan Portail et celle du bilan Intune après complément D4. Il autorise l'intégration sur `main` des correctifs `bc8f46d637032ee7a7b24ec9d21fc895dffa5683` et `ec1f2775a2a24877aafe2dafb59afe4fdd7ddff8`, arbre web `858ff031bcce26708f58e61353b30d5ac14b71f0`.
Le gate D4 du cycle précédent reste FAIL : 16 observations, 11 fuites, invariants 2/3/4/5 en échec. Statut D4 : OPEN — DEFERRED BY MORRIS — NON-BLOCKING FOR INTERNAL USE. Réexamen si droits différenciés ou avant STABLE. Les autres réserves restent ouvertes. Aucun code applicatif modifié dans cette consolidation. DEV `:3100` build `ix0h8BlizIbcRJyYo16hG`. RECETTE `:3200` build `EscYVOIOKyq4YW5TKxVOg`. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 01/01/2027 — candidat correctif transverse de restitution livré DEV et RECETTE

CORRECTIVE CANDIDATE DELIVERED — READY FOR MORRIS TARGETED RECETTE ACCEPTANCE.
`delivery_id`: NEXT-BILAN-RESTITUTION-TRANSVERSE-20270101
Branche locale `fix/next-realization-bilan-restitution`. Base `origin/main` `c3f8895804ab0df784f16fe27775430e6e675355`. Commit technique `ec1f2775a2a24877aafe2dafb59afe4fdd7ddff8`. Arbre web `858ff031bcce26708f58e61353b30d5ac14b71f0`.
DEV `:3100` worktree `sfia-wt-next-bilan-restitution`, build `ix0h8BlizIbcRJyYo16hG`, base `sfia_next_dev` `:5433`, schéma 037.
RECETTE `:3200` worktree `sfia-wt-recette-ec1f2775a`, build `EscYVOIOKyq4YW5TKxVOg`, base `sfia_next_recette_ml4` `:5434`, schéma 037. Candidat précédent conservé : worktree `sfia-wt-recette-bc8f46d63`, SHA `bc8f46d637032ee7a7b24ec9d21fc895dffa5683`, build `PcmWR9pdsbPeWlG9kkorO`.
Sauvegarde `/Users/morris/Projects/sfia-recette-backups/recette-pre-bilan-restitution-transverse-20270101T165300Z.dump`, SHA-256 `1031546d1f1735f9b89825f81774e25ef798013688707198b53d565f7b83f65d`. Restore isolé : compteurs 42 / 36 / 1493 / 16 / 15 / 737 / 186.
Le premier correctif `bc8f46d63` est conservé. Les références D4 consultées sont résolues par leurs lecteurs propriétaires. Données historiques inchangées. Consultation UI authentifiée réservée à Morris. Anomalies non clôturées. Réception Morris non prononcée. Aucun push de branche projet. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 01/01/2027 — candidat correctif de restitution du bilan livré DEV et RECETTE

CORRECTIVE CANDIDATE DELIVERED — READY FOR MORRIS TARGETED RECETTE ACCEPTANCE.
`delivery_id`: NEXT-BILAN-RESTITUTION-20270101
Branche locale `fix/next-realization-bilan-restitution`. Base `origin/main` `c3f8895804ab0df784f16fe27775430e6e675355`. Commit technique `bc8f46d637032ee7a7b24ec9d21fc895dffa5683`. Arbre web `1a7a3cc375bb8f42e303b73d13c8866f9d8436ca`.
DEV `:3100` worktree `sfia-wt-next-bilan-restitution`, build `8z-CukCzJBZ7HV9e9U4aM`, base `sfia_next_dev` `:5433`, schéma 037.
RECETTE `:3200` worktree `sfia-wt-recette-bc8f46d63`, build `PcmWR9pdsbPeWlG9kkorO`, base `sfia_next_recette_ml4` `:5434`, schéma 037. Candidat précédent conservé : worktree `sfia-wt-recette-34245c95a`, SHA `34245c95ab17191d905aad7fa16697aef9cca7d7`, build `07DjrE49_JJ7dGhEulDjb`.
Sauvegarde `/Users/morris/Projects/sfia-recette-backups/recette-pre-bilan-restitution-20270101T131800Z.dump`, SHA-256 `e05a7b30f54bb008e6b2663a78a7f1a948d3ab2debf76f1d7544722dee4c1c09`. Restore isolé : compteurs 41 / 35 / 1470 / 15 / 14 / 726 / 176.
S10 produit : bilan et réponses historiques consultables, Review Handoff Git présenté manquant, SDK lisible, workspace refusé, données inchangées. Consultation UI authentifiée réservée à Morris. Aucun push de branche projet. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Réception Morris non prononcée.

## ÉTAT PRÉCÉDENT — 30/12/2026 — acceptation E4 avec réserves et intégration autorisée

E4 ACCEPTED BY MORRIS WITH CARRIED RESERVES. RECETTE R01-R07 ACCEPTED BY MORRIS. R08 SECOND-ACCOUNT RECETTE DEFERRED. TWO-ACCOUNT REAL QUALIFICATION NOT FULLY PROVEN. E4 INTEGRATION AUTHORIZED. CLOSURE PENDING MERGE AND POST-MERGE CI.
Candidat de construction `34245c95ab17191d905aad7fa16697aef9cca7d7`, arbre web `89ab86b4bb8148d92920ced530abf705157002fa`. RECETTE build `07DjrE49_JJ7dGhEulDjb`. DEV build `mBzLbR4SlQD7vR6dlCub-`.
E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 ACCEPTED AND INTEGRATED via PR #720. R08 n'est pas exécuté. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. R6 NOT STARTED.
PV `validation-qualite/recettes/recette-e4-reception-20261230.md`. Décision `governance/decisions/2026-12-30-ml5-r5-cloture-construction-avec-reserves.md`.

## ÉTAT PRÉCÉDENT — 30/12/2026 — candidat final DEV E4 et recette humaine REAL

E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 ACCEPTED AND INTEGRATED via PR #720, `main@88989a8570a6aa8ad09ce8395a64b1e45645be26`. E4 DEV final candidate on `fix/next-ml5-consolidation-e4`. Recette humaine REAL deux comptes déclarée par Morris. Traces locales observées pour `mcleland147` / App `6460584` / installation `199302770`. Persistance locale du second compte NON OBSERVÉE. Finitions E4-R01/R02/R03. E4 NOT FINALLY ACCEPTED. E4 NOT INTEGRATED. RECETTE not switched. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. PV `validation-qualite/recettes/recette-e4-github-20261230.md`.

## ÉTAT PRÉCÉDENT — 30/12/2026 — activation configuration GitHub App DEV E4

E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 ACCEPTED AND INTEGRATED via PR #720, `main@88989a8570a6aa8ad09ce8395a64b1e45645be26`. E4 IMPLEMENTED on `fix/next-ml5-consolidation-e4` candidat `bdd1fede228103b3a105509a6a8d3db7001bfc04`. DEV App `sfia-studio-dev` App ID `6460584` configuration locale vérifiée. DEV redémarré. REAL QUALIFICATION PENDING. TWO-ACCOUNT REAL QUALIFICATION NOT RUN. RECETTE not switched. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 30/12/2026 — construction E4 intégration GitHub ouverte

E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 ACCEPTED AND INTEGRATED via PR #720, `main@88989a8570a6aa8ad09ce8395a64b1e45645be26`. E4 CONSTRUCTION IN PROGRESS on `fix/next-ml5-consolidation-e4`. DEV App `sfia-studio-dev` App ID `6460584`. Schéma 037. RECETTE not switched. REAL DEV credentials pending Morris. TWO-ACCOUNT REAL QUALIFICATION NOT RUN. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 30/12/2026 — acceptation Morris E3 et intégration autorisée

E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 ACCEPTED BY MORRIS. E3 INTEGRATION AUTHORIZED. E3 NOT YET MERGED. Première recette KO, correctif E3-R01, recette corrective PASS. Candidat `aa609affbbec136d94abf130d4f4e9b784259483`, arbre web `44af58b9773ee95a36dae9ab3434f3ee25ddbdef`. Recette REAL utilisateur sur un compte. TWO-ACCOUNT REAL QUALIFICATION NOT RUN. PV `validation-qualite/recettes/recette-e3-identite-20261229.md`. E4 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 29/12/2026 — E3-R01 correctif identité GitHub livré DEV et RECETTE

E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 NOT ACCEPTED. E3 NOT MERGED. Première recette Morris KO. Cause : Better Auth 1.7.16 n'écrit pas `githubLogin` lorsque le champ est `input: false`. Correctif livré : capture attestée à la création de session. Candidat `aa609affbbec136d94abf130d4f4e9b784259483`, arbre web `44af58b9773ee95a36dae9ab3434f3ee25ddbdef`. DEV build `8GMNVZ0uiZHB0luZeTsDL`. RECETTE build `5cmuWvh7hVo1RDR5yBkbS`, worktree `sfia-wt-recette-aa609affb`. Schéma 036. Recette REAL ciblée pending. TWO-ACCOUNT REAL QUALIFICATION NOT RUN. NO PR FOR E3. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 29/12/2026 — E3 identité GitHub livré DEV et RECETTE

E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. PR #719, `main@626cbc390805e5fafce6b93362d376c6ca82147d`, CI post-merge `52608570975` SUCCESS. E3 IMPLEMENTED. E3 MORRIS RECETTE PENDING. E3 NOT ACCEPTED. E3 NOT MERGED. Candidat `d487ec9c920c498b6b2166173b8548a565ce0b3a`, arbre web `1880729eb598c7dae4752877329a3c12889cece7`. DEV `http://127.0.0.1:3100` build `MslmmPxbX11uEXQPGHNNC`. RECETTE `http://127.0.0.1:3200` build `g427jhaKpHRNyhEpkgxXz`, worktree `sfia-wt-recette-d487ec9c9`. Schéma 036. Login GitHub et avatar projetés. REAL OAuth Morris pending. TWO-ACCOUNT REAL QUALIFICATION NOT RUN. NO PR FOR E3. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 29/12/2026 — E2 intégré sur main

E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. PR #719 MERGED. `main@626cbc390805e5fafce6b93362d376c6ca82147d`. CI post-merge run `52608570975` SUCCESS. Arbre web `af0a0e2d032d98444d6bbd0fef8cc7930858770d`.

## ÉTAT PRÉCÉDENT — 29/12/2026 — acceptation Morris E2 et intégration autorisée

E1 ACCEPTED AND INTEGRATED. E2-A ACCEPTED BY MORRIS. E2-B ACCEPTED BY MORRIS. E2 FUNCTIONALLY ACCEPTED BY MORRIS. E2 INTEGRATION AUTHORIZED. E2 NOT YET MERGED. Candidat de construction E2-B `3388b578973f82f3a2182ca0e8ed0f87aa2c03fd`, arbre web `af0a0e2d032d98444d6bbd0fef8cc7930858770d`. HEAD avant consolidation documentaire `87a7c993e084171ef57c5e552400a2755beaef8e`. E2-A `850afe2b327ed955b2b9c10b654b8960fb5da88d` ancêtre. DEV `http://127.0.0.1:3100` build `8inVO95or4bKmogw7WiAZ`. RECETTE `http://127.0.0.1:3200` build `XHJAHUWlgYOFaTrjSfkJp`, worktree `sfia-wt-recette-3388b5789`. Schéma 035. Morris a déclaré M01 à M06 PASS et fourni une capture de dictée naturelle de 38 secondes, recette humaine déclarée. PV `validation-qualite/recettes/recette-e2-20261229.md`. Réserves portées. E3 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 29/12/2026 — qualité de dictée E2-B et intégrité audio

E1 ACCEPTED AND INTEGRATED. E2-A ACCEPTED BY MORRIS. E2-A NOT MERGED. Candidat E2-B `3388b578973f82f3a2182ca0e8ed0f87aa2c03fd`, arbre web `af0a0e2d032d98444d6bbd0fef8cc7930858770d`. DEV `http://127.0.0.1:3100` build `8inVO95or4bKmogw7WiAZ`. RECETTE `http://127.0.0.1:3200` build `XHJAHUWlgYOFaTrjSfkJp`, worktree `sfia-wt-recette-3388b5789`. Schéma 035. Compteurs RECETTE 39/211/10/1346 conservés. Sauvegarde `recette-pre-ml5-e2b-quality-20261229T192647Z.dump` SHA-256 `09991c892a00555667235346614a2adc3721d56bab29e6547b70a233bd1199ae`, restore isolé vérifié. CI 66/66, navigateur CI 13/13. Configuration retenue après comparaison LIVE synthétique : délai `high`, commit à la finalisation. Un envoi fournisseur non attesté n'est plus acquitté comme complet. `ws` reste externe au bundle Next pour que la session LIVE s'ouvre. Branche projet publiée. Recette microphone Morris pending. E2-B QUALITY CANDIDATE DELIVERED. E2 NOT FINALLY ACCEPTED. E3 NOT STARTED. NO MERGE FOR E2. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 29/12/2026 — corrections E2-B R01 à R04 compositeur et dictée


E1 ACCEPTED AND INTEGRATED. E2-A ACCEPTED BY MORRIS. E2-A NOT MERGED. Candidat correctif E2-B `f93ed3b7cca32c4311e272874f472b9589aac231`, arbre web `2aa590ee6a6bb8ca3750814dac6947c6e6cda0ac`. DEV `http://127.0.0.1:3100` build `MMEC-3sGuzT8Y9OrwEKys`. RECETTE `http://127.0.0.1:3200` build `Uqa-MXZIU0DCRd3_2C96r`, worktree `sfia-wt-recette-f93ed3b7c`. Schéma 035. Compteurs RECETTE 39/211/10/1346 conservés, état réel avant bascule. Sauvegarde `recette-pre-ml5-e2b-r-20261229T153419Z.dump` SHA-256 `84191307c83727d3ba66ebb2b9551268f59e57f225c67be9f27de56ac92b0f46`, restore isolé vérifié. CI 66/66, navigateur CI 13/13, smoke DEV 2/2. R01 : le compositeur classique reprend sa hauteur après retour depuis la dictée. R02 : l'envoi direct rend le compositeur textuel sans attendre Nora. R03 : un drainage audio incomplet interdit l'envoi automatique. R04 : configuration `gpt-live-transcribe` / délai `medium` conservée ; comparaison LIVE pending, faute de GO spécifique. Recette Morris pending. Essai microphone réel restant pour Morris. E2-B CORRECTIVE CANDIDATE DELIVERED. E2 NOT FINALLY ACCEPTED. E3 NOT STARTED. NO MERGE FOR E2. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 29/12/2026 — E2-B compositeur et dictée

E1 ACCEPTED AND INTEGRATED. E2-A ACCEPTED BY MORRIS. E2-A NOT MERGED. Candidat E2-B `454fa98d4e6bbb0de67e567c40b4c6a45996081e`, arbre web `9ddb0bcf72fa36266dfb344510e5753431a4039d`. DEV `http://127.0.0.1:3100` build `sxQQ5T60owvoBkf2b6S_h`. RECETTE `http://127.0.0.1:3200` build `tCVZ_dCS9jYv8wz9XeRpE`, worktree `sfia-wt-recette-454fa98d4`. Schéma 035. Compteurs RECETTE 39/211/10/1344 conservés. Sauvegarde `recette-pre-ml5-e2b-20261229T145608Z.dump` SHA-256 `cbf40e42e11e379210dfe101972aafcd7877976e7e00f48f310577faa5fe7403`, restore isolé vérifié. CI 66/66, navigateur 13/13. Dictée : onde fluide, chevron conforme, Annuler / Arrêter / Envoyer, envoi direct finalisé. Recette Morris pending. Essai microphone réel restant pour Morris. E2-B IMPLEMENTED. E2 NOT FINALLY ACCEPTED. E3 NOT STARTED. NO MERGE FOR E2. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 29/12/2026 — corrections résiduelles de défilement E2A-ZR01 et E2A-ZR02


E1 ACCEPTED AND INTEGRATED. E2-A INITIAL FINISHES ACCEPTED BY MORRIS. E2-A DISPLAY REVIEW PERFORMED BY MORRIS. Candidat E2A-ZR `70b6c49aed85639ec5e5c28944381efbca7af7ee`, arbre web `93f08bea15d22ac7fdb9fe11e19e9677cb3ba6a3`. DEV `http://127.0.0.1:3100` build `MqJvL0_MYT58GVNivam1Z`. RECETTE `http://127.0.0.1:3200` build `5fmWmG7ptcnCUP3NQx5Yd`, worktree `sfia-wt-recette-70b6c49ae`. Schéma 035. Compteurs RECETTE 39/211/10/1344 conservés. Sauvegarde `recette-pre-ml5-e2a-zr-20261229T142224Z.dump` SHA-256 `4b02a5ddd011afffe71b9d6ab33d8b07a16ef41b8adc92f2b6b987ebd2cfb32b`, restore isolé vérifié. CI 66/66, navigateur 13/13. Journal empilé défilable jusqu’au bas du détail sans Agrandir. Bandeau Sources Git opaque et stable pendant le défilement. Recette ciblée Morris pending. E2A-ZR01 / ZR02 DELIVERED. E2-A NOT FINALLY ACCEPTED. E2 NOT ACCEPTED. E2-B NOT STARTED. NO MERGE FOR E2-A. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 29/12/2026 — finalisation E2-A-05 zoom, responsive et défilements

E1 ACCEPTED AND INTEGRATED. E2-A INITIAL FINISHES ACCEPTED BY MORRIS. Candidat E2-A-05 `0b02ca9b885194e992b6ba4d2b219f8e4a17a9d4`, arbre web `f910572f17c5ba99b250792207689777667d5153`. DEV `http://127.0.0.1:3100` build `ysnizvthznHYnKUYRvRgz`. RECETTE `http://127.0.0.1:3200` build `9Oh06010p2TDClDB62qZC`, worktree `sfia-wt-recette-0b02ca9b8`. Schéma 035. Compteurs RECETTE 39/211/10/1344 conservés. Sauvegarde `recette-pre-ml5-e2a05-20261229T135512Z.dump` SHA-256 `bc7d98589b704fbfca78cd265e65a01b95f142eb83261f5d0cfe4af1d8505e34`, restore isolé vérifié. CI 66/66, navigateur 13/13. Zoom navigateur natif exercé sur DEV. Recette visuelle finale Morris pending. E2-A NOT FINALLY ACCEPTED. E2 NOT ACCEPTED. E2-B NOT STARTED. NO MERGE FOR E2-A. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 29/12/2026 — finalisation E2A-R04 panneau En bref

E1 ACCEPTED AND INTEGRATED. E2A-R01/R02/R03/R05/R06 ACCEPTED BY MORRIS ON TARGETED RECETTE. Candidat E2A-R04 `6ef8461d3c9bb0bc0acac5e654f7dc03e8598b30`, arbre web `4eb1458ba480a1b5374addd202360cc282306434`. DEV `http://127.0.0.1:3100` build `kEL-yJGfLKHu1q_73iZH0`. RECETTE `http://127.0.0.1:3200` build `ygfg0gaBEIm0VVPf1_qnm`, worktree `sfia-wt-recette-6ef8461d3`. Schéma 035. Compteurs RECETTE 39/211/10/1344 conservés. Sauvegarde `recette-pre-ml5-e2a-r04-20261229T122454Z.dump` SHA-256 `6b48686eb60ccd950c3193a8b86fa9972c239e7302605d6a2f1d08247ea277c4`, restore isolé vérifié. CI 66/66, navigateur 13/13. Recette ciblée Morris du panneau En bref pending. Zoom / responsive / défilements non traités. E2-A NOT ACCEPTED. E2 NOT ACCEPTED. E2-B NOT STARTED. NO MERGE FOR E2-A. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 29/12/2026 — corrections résiduelles E2-A R01 à R06

E1 ACCEPTED AND INTEGRATED. Candidat correctif E2-A `29ceb7e2b87f9b1459583112ba5500de76a2adbd`, arbre web `3f0b65ce7a528628b826895ef7600a29fe38eb70`. DEV `http://127.0.0.1:3100` build `l8rDhFDLpwV6fxiKXDHiB`. RECETTE `http://127.0.0.1:3200` build `aKR3RRYetOoYw7nafHfE5`, worktree `sfia-wt-recette-29ceb7e2b`. Schéma 035. Compteurs RECETTE 39/211/10/1344 conservés. Sauvegarde `recette-pre-ml5-e2a-r-20261229T113615Z.dump` SHA-256 `d2538526dc15e3f1f9ed58eb595cf32d0ccdac2d8bf2d496e1dc97e693a5f51d`, restore isolé vérifié. CI 66/66, navigateur 13/13. Arbitrage Morris R03 appliqué : la carte Documents de la vue Projet redevient une synthèse des documents Nora. Recette ciblée Morris pending. Zoom / responsive / défilements non traités. E2-A NOT ACCEPTED. E2 NOT ACCEPTED. E2-B NOT STARTED. NO MERGE FOR E2-A. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 29/12/2026 — finitions générales UX/UI E2-A

E1 ACCEPTED AND INTEGRATED. Candidat E2-A `9e2be36a86d96af14731899dde3b5f3555cb91d0`, arbre web `c0bbdb4f82de7224def6b7c4859bae16bc6618ab`. DEV `http://127.0.0.1:3100` build `xA8-qyNAyAKZhate3A7I_`. RECETTE `http://127.0.0.1:3200` build `v6borD-EgaAavpEGIPNz9`, worktree `sfia-wt-recette-4b4c19b99`. Schéma 035. Compteurs RECETTE 39/211/10/1344 conservés. Sauvegarde `recette-pre-ml5-e2a-20261229T104020Z.dump` SHA-256 `1d8823b95bede40fb45e287c2034d8525d0975e7fef03db890920ca1ce5450e7`, restore isolé vérifié. CI 66/66, navigateur 13/13. Recette visuelle Morris pending. E2-A IMPLEMENTED — MORRIS RECETTE PENDING. E2 NOT ACCEPTED. E2-B NOT STARTED. NO MERGE FOR E2-A. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 29/12/2026 — finalisation E1-D R01 intégrité de l'énoncé D6

MACRO-LOT E1 NOT ACCEPTED. Candidat E1-D R01 `9e6a5106aa95b07b13f30e6e4b5c6977ea455837`, arbre web `f5c9649a0f5e0d42e756be0870db3e3f6e927b96`. DEV `http://127.0.0.1:3100` build `_N5nSLjJ_T9MSB80WHBDR`. RECETTE `http://127.0.0.1:3200` build `vL9pdzaXZz1lVERHc_YO2`, worktree `sfia-wt-recette-9e6a5106a`. Schéma 035. Compteurs RECETTE 39/210/10/1336 conservés. Sauvegarde `recette-pre-ml5-e1d-r01-20261229T034434Z.dump` SHA-256 `714e07497ffca35186cb496badd04db384d09d9d1a7e04183d1b89252d2a2614`, restore isolé vérifié. CI 66/66, navigateur 13/13. LIVE DEV : refus explicite au-delà de 2 000 caractères, décision 535 et révision 592 conservées intégralement. Recette métier Morris pending. Les décisions historiques Morris coupées n'ont pas été reconstruites. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 29/12/2026 — convergence E1-D intégrité, continuité et restitutions

MACRO-LOT E1 NOT ACCEPTED. Candidat E1-D `bae2badf41c86cb8731d3a874b501e0442c497b0`, arbre web `f56a0118221482c98668122a1e693ee48ab7da3f`. DEV `http://127.0.0.1:3100` build `VJGDkaAfvCTFIzZyIVFlT`. RECETTE `http://127.0.0.1:3200` build `lac5Z0X-2Eu1z4WvOhgtm`, worktree `sfia-wt-recette-bae2badf4`. Schéma 035. Compteurs RECETTE 39/210/10/1336 conservés. Sauvegarde `recette-pre-ml5-e1d-20261229T032226Z.dump` SHA-256 `8bceebe4260c3cef7ab8b403565f1c553e8ecbaaff62df50be75956f256f0f22`, restore isolé vérifié. CI 66/66, navigateur 13/13. LIVE DEV isolé : décision révisée 533 caractères, reconfirmation sans doublon, point ouvert complet, synthèse parent consolidée, recherche Microsoft honnête. Recette métier Morris pending. Les décisions et points ouverts historiques Morris coupés n'ont pas été reconstruits. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 28/12/2026 — stabilisation E1-C continuité cognitive et mémoire projet

MACRO-LOT E1 NOT ACCEPTED. Candidat E1-C `e7f4c7308dd2a081b9c0c620c664f327770583ce`, arbre web `57254a767b86eaedd30e7dec1eee7794efd4def3`. DEV `http://127.0.0.1:3100` build `efx1szJfIWOeVPvI0a6S2`. RECETTE `http://127.0.0.1:3200` build `aFXF9n_5AGH83Jmim4utp`, worktree `sfia-wt-recette-e7f4c7308`. Schéma 035. Compteurs RECETTE 38/209/7/1313 conservés. Sauvegarde `recette-pre-ml5-e1c-20261228T223511Z.dump` SHA-256 `a00533ab9a883efc751f1bf2a81b1595919d8c76ed7dc4330d4f3b8e76657a76`, restore isolé vérifié. CI 66/66, navigateur 13/13. LIVE DEV isolé : tour retour arrière COMPLETE, capitalisation SAS APPLIED, décisions enregistrées sur deux projets de test. Recette métier Morris pending. Réconciliation E1-B : le runtime réellement servi après essais était DEV `CRXucuEgz6bfdgffZvgLt` et RECETTE `1janoHxvRInEbxu7KbH16` ; l'entrée E1-B ci-dessous conserve les builds du premier cutover. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 28/12/2026 — stabilisation E1-B du candidat Orion

MACRO-LOT E1 NOT ACCEPTED. Stabilisation E1-B publiée sur `fix/next-ml5-consolidation-e1-a`. Premier commit candidat `092e9e87d65c0825a6ea56c25706af9ed677fc63`, arbre `6158ddc5683b86c25ab6b0e3ed6ba6f80a342de8`, arbre web `c441868718b21378454f5edb0a5926cdd1e82eb5`. DEV `http://127.0.0.1:3100` build `tiRe3U655hNbhAyK48eII`, digest `aa57d8ed3d160c9c97ef6ea9ea07ffae940fea8f46c007fc14be59e596697397`. RECETTE `http://127.0.0.1:3200` build `n3w62RGoRdDRfqAgYSmlS`, worktree `sfia-wt-recette-092e9e87d`. Schéma 035. Compteurs RECETTE 37/208/5/1298 conservés. Sauvegarde `recette-pre-ml5-e1b-20261228T205108Z.dump` SHA-256 `1c1fe58cc9feb9e0cb777dffeeae02b29512a610602e217a528197066fa7d28f`, restore isolé vérifié. CI 66/66, navigateur 13/13. Suite unitaire hors CI : 16 échecs identiques à la baseline `f21e863e`. LIVE cognitif NOT RUN. Recette métier Morris pending. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 28/12/2026 — correctif transverse Orion E1, livraison DEV

MACRO-LOT E1 NOT ACCEPTED. Correctif ORION-001 à ORION-012 livré en DEV uniquement. HEAD Git projet inchangé `f21e863e09944e9bd0390b69f537251c3a8df7ff` : le commit et le push projet n'ont pas été exécutés, faute de GO explicite couvrant `fix/next-ml5-consolidation-e1-a`. Le runtime DEV sert le worktree candidat non commité. DEV `http://127.0.0.1:3100` build `ctm9U_xJ9FVn2pbaSDd8E`, digest `833fd6722d9988a11fb433e4f18e68de09e96463611641094f5dcdaa9c277c73`, PID 49434. RECETTE inchangée `http://127.0.0.1:3200` build `_m0UfaNETzaPcvhxbF09q`, worktree `sfia-wt-recette-258ab7864`, PID 19217, compteurs 37/208/5/1298. Schéma 035 inchangé. CI 66/66, navigateur 13/13. Tests unitaires ciblés Orion 14/14. LIVE cognitif NOT RUN. RECETTE NOT DELIVERED. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 28/12/2026 — correction extraction isolée et finitions E1

MACRO-LOT E1 NOT ACCEPTED. Cause RECETTE : le worker isolé extrait TXT/MD/PDF, mais la lane retombait sur HTTP `:3410` injoignable ; l'échec était persisté en `UNSUPPORTED`. Candidat code `258ab786407483a7328cc7d91a160e66c882a511`, arbre web `535d0d3563e3e021c5c9d7fc93e957ac2cc820b5`. DEV `http://127.0.0.1:3100` build `BP1X1405_9WbHl0ZE44CW`, digest `7bc4e880567f72084330292aed8f13bd9807bd77f7c8bc7f576584c160a79cfa`. RECETTE `http://127.0.0.1:3200` build `_m0UfaNETzaPcvhxbF09q`, worktree `sfia-wt-recette-258ab7864`, PID 19217. Schéma 035 inchangé. CI 66/66, navigateur 13/13. Smoke DEV synthétique TXT/MD/PDF AVAILABLE. Sauvegarde RECETTE `recette-pre-ml5-e1-extraction-20261228T152752Z.dump` SHA-256 `4686d6a23c9d47b866201ae886395759583bb53934e175c8d66a8c486219e477`, restore isolé vérifié, compteurs 36/208/8/1289 conservés. Pièces Orion non reprises dans ce cycle. LIVE cognitif Morris pending. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 28/12/2026 — finitions ciblées E1 et reprise sûre des pièces

MACRO-LOT E1 NOT ACCEPTED. Finitions menu, lecteur PDF/image, fallback Office, pictogrammes et reprise compositeur. Candidat code `fd53645cc232645358bac8e1ad9d3955e80022e2`, arbre web `2e9a961b9fb5ee442090dc1970d39349208993f1`. DEV `http://127.0.0.1:3100` build `xmOzjVxzw5dl1qtOYaOmn`, digest `7bb1a9629e68fb6dda863fce85555074ffcb19892e7b3ad5c69bad3484da8c53`. RECETTE `http://127.0.0.1:3200` build `wCT7irnJvjmJ8orGDcYv-`, worktree `sfia-wt-recette-fd53645cc`, PID 74455. Schéma 035 inchangé. CI 64/64, navigateur 13/13. Sauvegarde RECETTE `recette-pre-ml5-e1-finishing-20261228T141609Z.dump` SHA-256 `f3c636969b0ed51b2532d490f86902e6dc63e9f729d4b7d2209e9a4c60d45542`, restore isolé vérifié, compteurs 36/207/3/1281 conservés. LIVE métier NOT RUN. Revue visuelle ciblée Morris pending. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 28/12/2026 — reprise corrective UX/UI E1 après revue visuelle FAIL

MACRO-LOT E1 NOT ACCEPTED. Réemploi Journal / Sources Git / cartes Documents / chips compactes. Candidat code `04d5562244d28786e5c50b02aa9c8c2e3720b8ff`, arbre web `1d81f4fa4a3147a9ad6f8cb7a98a844b19fea178`. DEV `http://127.0.0.1:3100` build `rjL5uLjrDQoP5aSPnwm6o`, digest `9ce010434b222ae42acac0fe8b6bc5da326d2201b57ed0a55f8bcd71ede69bed`. RECETTE `http://127.0.0.1:3200` build `Z_ZwYIfWwciiLCfDxJDoA`, worktree `sfia-wt-recette-04d556224`, PID 80701. Schéma 035 inchangé. CI 63/63, navigateur 12/12. Sauvegarde RECETTE `recette-pre-ml5-e1-visual-20261228T120342Z.dump` SHA-256 `ebbc2aeedee4e4b993d7f4b4781994c821fb60838d199743b371ac2ec644d50f`, restore isolé vérifié, compteurs 36/207/4/1281 conservés. LIVE métier NOT RUN. Revue visuelle Morris pending. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 28/12/2026 — macro-lot correctif E1 UX/UI

MACRO-LOT E1 NOT ACCEPTED. Seuil résiduel E-ANO-014.b / 013.a puis expérience documentaire E-ANO-014/015/016/017. Candidat code `27287599c144ea0687671778034f62ceb56686b0`, arbre web `bae79e330c9365cafebe9f440771d232fb9845a3`. DEV `http://127.0.0.1:3100` build `cjwqSZYjwCMOQRFKkule8`, digest `431637dd31f5bc33b74f268d3a9ce5c7ab8132ee20357d6405fa2c6a5d1d4e55`. RECETTE `http://127.0.0.1:3200` build `3eXXIAQy4zg-DT1Zi_7RM`, worktree `sfia-wt-recette-27287599c`, PID 10672. Schéma 035 inchangé. CI 62/62, navigateur 11/11. Sauvegarde RECETTE `recette-pre-ml5-e1-ux-20261228T102649Z.dump` SHA-256 `b7e6d056503006532f43f833e7a6b9000cb896675f3d6a37df21cf26cc52ed47`, restore isolé vérifié, compteurs 36/207/4/1281 conservés. LIVE métier NOT RUN. Revue visuelle Morris pending. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 28/12/2026 — consolidation technique finale E1

MACRO-LOT E1 NOT ACCEPTED. Correctifs E-ANO-014.b / 014.c / 013.a : payload documentaire conservé à la reprise, admission fail-closed des pièces attendues, restitution non COMPLETE si un effet n'est pas confirmé et que la continuation échoue. Candidat `b6d6576bb843bbd9bf7555f359aba90a2efc9854`, DEV `pNzCvR6PMWPqVTaS5KDrP`, digest `f4b1bfdd3a49725eccdea6eb1cac597f1d95ebcb9dc513a8b7081721a7c4de4d`. Schéma 035 inchangé. CI 62/62, navigateur 8/8. LIVE OpenAI NOT RUN, reporté en RECETTE. F05 PARTIAL. RECETTE inchangée `lBxfx0HHggDQQXJCL34h-`. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 28/12/2026 — consolidation résiduelle finale E1

MACRO-LOT E1 NOT ACCEPTED. Admission confirmée côté compositeur, admission atomique tour/message/sources, restitution des effets refusés ou échoués. Schéma 035 inchangé. CI 56/56, navigateur 5/5. LIVE DEV F05 : lecture de la note sur le tour de précision, synthèse du sujet non enrichie, décision préservée. RECETTE inchangée `lBxfx0HHggDQQXJCL34h-`. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 28/12/2026 — consolidation du correctif fonctionnel et cognitif E1

MACRO-LOT E1 NOT ACCEPTED. Consolidation E-ANO-013.a / 014.a / 014.b / 014.c : contrat d'empreinte canonique, cycle de vie de la référence jusqu'à acquittement, rattachement transactionnel, faits machine-readable conservés pour Nora. Schéma 035 inchangé. CI 55/55, build, navigateur 3/3. LIVE DEV projet : lecture attestée de l'annexe synthétique, point ouvert capitalisé avec provenance importée, décision Pilote préservée, réemploi sans relecture. RECETTE inchangée `lBxfx0HHggDQQXJCL34h-`. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 28/12/2026 — correctif intégré fonctionnel et cognitif E1

MACRO-LOT E1 NOT ACCEPTED. Correctif E-ANO-010 à 014 : acquittement des pièces sans texte, autonomie documentaire, capitalisation durable avec provenance des lectures importées, restitution métier, référence d'une pièce existante. Schéma 035 inchangé. CI 53/53, build, navigateur 2/2. LIVE DEV borné : acquittement sans lecture inventée, puis lecture attestée du brief synthétique. RECETTE inchangée `lBxfx0HHggDQQXJCL34h-`. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 28/12/2026 — consolidation résiduelle E1 et livraison RECETTE

MACRO-LOT E1 NOT ACCEPTED. Découpage des fragments d'indexation, fencing transfert/suppression/version. CI 50/50. Livraison RECETTE du même candidat après gates. E1-REC NOT RUN. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 28/12/2026 — consolidation technique finale E1

MACRO-LOT E1 NOT ACCEPTED. Correction E-ANO-008 recherche sémantique et E-ANO-009 purge des projections. CI 46/46. Restore opérationnel avec projections. RECETTE inchangée `N89uatYhPfyfysTE5FbWT`. E1-REC NOT RUN. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 28/12/2026 — candidat DEV E1 complet A+B

MACRO-LOT E1 NOT ACCEPTED. Continuité cognitive des sources importées et sécurisation résiduelle E1-A. Schéma 035. CI 44/44, build, navigateur 2/2. Restore opérationnel isolé. Worker `--network none`. RECETTE inchangée `N89uatYhPfyfysTE5FbWT`. E1-REC NOT RUN. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 27/12/2026 — consolidation technique E1-A

MACRO-LOT E1-A NOT ACCEPTED. Consolidation des anomalies E-ANO-001 à E-ANO-007. CI 42/42, build, navigateur 2/2. Restore isolé sans réexposition. DEV build `ldIoOhlRoE9JBsauQXelp`. RECETTE inchangée `N89uatYhPfyfysTE5FbWT`. E1-B non commencé. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 27/12/2026 — candidat DEV du macro-lot E1-A

MACRO-LOT E1-A NOT ACCEPTED. Branche `fix/next-ml5-consolidation-e1-a`. Base `main@dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de`. Migration additive `034_imported_sources`. CI 39/39, build, navigateur 2/2. DEV servi après sauvegarde `dev-pre-ml5-e1a-034-20261227T215837Z.dump`. RECETTE inchangée : build `N89uatYhPfyfysTE5FbWT`, schéma 033. E1-B non commencé. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 27/12/2026 — réception Morris du macro-lot D

MACRO-LOT D ACCEPTED WITH CARRIED RESERVES — INTEGRATION AUTHORIZED. SHA de construction `f54069d3219b964d2f01ad076233e7938bd06f7d`. Arbre web `6e747679a8d13a580749dde7219417c583fdbf22`. Essais RECETTE Morris corrélés : `tcmd_a060dac8` continuité sans nouvelle lecture ; `tcmd_ae473048` lecture Git dossier 03 AVAILABLE. FinOps 08/09 et cumul 0,0771 USD partiel concordants. Réserve D3 chronologie conservée. ATLAS-011 OPEN. Merge non encore exécuté. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 27/12/2026 — consolidation finale du macro-lot D

MACRO-LOT D NOT ACCEPTED. SHA de construction `f54069d3219b964d2f01ad076233e7938bd06f7d`. Arbre web `6e747679a8d13a580749dde7219417c583fdbf22`. DEV build `tthNxCqGj_cb5ZeIvFIK0`. RECETTE build `N89uatYhPfyfysTE5FbWT`. Sauvegarde `recette-pre-ml5-d-final-20261227T151923Z.dump`. Compteurs 35 / 623 / 3896 / 6 / 32 / 132 inchangés. FinOps contradictoire et couverture d’estimation partielle corrigés. ATLAS-011 OPEN, aucune écriture RECETTE. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 27/12/2026 — candidat DEV du macro-lot D

MACRO-LOT D NOT ACCEPTED. SHA de construction `ca9865f7ce0706b683568fd4b28c14ae93e26af2`. Arbre web `37eee54018f8e775f28bce7432fd986392b239d6`. Branche `fix/next-ml5-consolidation-d`. CI 37/37. C4/C5/C6/C18 requalifiés. FinOps : sortie de détail connue conservée si agrégat partiel ou zéro SDK contredit. Chronologie Git : tentative `REF_UNRESOLVED` conservée sans écraser la lecture réussie ultérieure. ATLAS-011 non clôturée : égalité de contenu RECETTE/GitHub prouvée en lecture, réconciliation RECETTE sous GO distinct. Playwright ATLAS-007 FAIL à froid. RECETTE inchangée. MACRO-LOT C INTEGRATED WITH CARRIED RESERVES sur `main@0f373839`. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 26/12/2026 — Réception Morris du macro-lot C, intégration autorisée

MACRO-LOT C ACCEPTED WITH CARRIED RESERVES BY MORRIS. INTEGRATION AUTHORIZED. Merge non encore exécuté à ce checkpoint. SHA de construction `8b7e8df73ab151f360fc6c5bdea3836150aeea92`. Arbre web `013ee11ee03ddc4e526f1385e3e594e9bee3f0d3`. DEV :3100 build `LBbICKS2A3EWwQoDY-mIZ`. RECETTE :3200 build `7Anxz_EngMLVzJUbbUM6Z`, worktree `sfia-wt-recette-8b7e8df73`. Tour Morris `tcmd_f80fb62c-16d3-4fba-9a7f-66908fb60bd7` COMPLETE en 15 701 ms. Handoff de qualification `55c0921cf3e0b62e49eb74dc82300f5ebe9ac0a1`, blob `912b10b1e28a1dd2240ea75b63dcfee617b50258`. RECETTE non redéployée. Macro-lot D non ouvert. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 26/12/2026 — candidat C consolidé, RECETTE livrée

delivery_id ML5-C-FINAL-CONSOLIDATION-RECETTE-20261226. SHA de construction `8b7e8df73ab151f360fc6c5bdea3836150aeea92`. Arbre web `013ee11ee03ddc4e526f1385e3e594e9bee3f0d3`. DEV build `LBbICKS2A3EWwQoDY-mIZ`. RECETTE build `7Anxz_EngMLVzJUbbUM6Z`. Sauvegarde `recette-pre-ml5-c-final-20261226T151941Z.dump`. Compteurs 35 / 1257 / 132 / 6 / 622 / 130 inchangés au cutover. Aucun appel Nora LIVE Cursor en RECETTE. C non réceptionné. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 24/12/2026 — qualification technique C après LIVE RECETTE Morris

Candidat RECETTE toujours servi : construction `52dd866d74f8982f45c0f4330799c7eb8994e9c8`, build `4k-80c3RNj4_FKpFxG83c`. Tours Morris `tcmd_41978fea` et `tcmd_23d873e4` corrélés. Correctif local d’attestation de modèle par consommation : pas de livraison RECETTE ni de push projet dans ce cycle. C non réceptionné. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 24/12/2026 — Candidat consolidé du macro-lot C, RECETTE mise à disposition

delivery_id ML5-C-FINAL-RECETTE-20261224. SHA de construction `52dd866d74f8982f45c0f4330799c7eb8994e9c8`. Arbre web `8cf86373f2770eb1dc706c7cb78ae206f3ffee4a`. DEV build `g2QTjJGacEUyU9xNyiqXf`. RECETTE build `4k-80c3RNj4_FKpFxG83c`. Sauvegarde `recette-pre-ml5-c-20261224T161427Z.dump`. Compteurs 35 / 1253 / 132 / 6 / 620 / 130 inchangés au cutover. Aucun appel Nora LIVE Cursor en RECETTE. C non réceptionné. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 24/12/2026 — Candidat DEV du macro-lot C

delivery_id ML5-C-DEV-CANDIDATE-20261224. Date 24/12/2026. Macro-lot C. Base `main@9d714b9728afd8a0b5097a42622f162cb8a2211f`. SHA de construction `f33c4cdd82fa77001e59d72cd099935577bc3275`. Arbre web `7e6a2d3e306cc0daccfffd4690d99f7de0929872`. DEV :3100 build `CcldRFQwE73l_yFFshFtG`. RECETTE inchangée, build `0ViqPa3tojKxc3S6Un_ND`. CI locale :5436 PASS 37/37. Correctifs : cache de préparation, activité LIVE attestée, restitution Git limitée COMPLETE, modèle fournisseur attesté, contrat snapshot HTTP, SHA DEV tamponné. Atlas RECETTE non rejoué. C non réceptionné. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 24/12/2026 — Réception Morris du macro-lot B, intégration autorisée

delivery_id ML5-B-FINAL-ACCEPTANCE-RECETTE-20261224. Date 24/12/2026. Macro-lot B. Base `main@51430bafe96396b793c6362a57f058098d5809cf`. SHA de construction `6e019a53d0b932338e2b0a30af3649ab6a6458c5`. Arbre web `32dbca97231c2b87a213d93ae5ad38b578599f6b`. DEV :3100 build `Suu_RreBKIgIGJta0f0d0`. RECETTE :3200 build `0ViqPa3tojKxc3S6Un-ND`, worktree `sfia-wt-recette-6e019a53d`. Morris a accepté la réception LIVE Atlas. Dernier rejeu S4 `tcmd_6de1e07a`. ATLAS-005 CLOSED WITH CARRIED HISTORICAL RESERVE. Intégration autorisée, merge non encore exécuté à ce checkpoint. RECETTE non redéployée. Macro-lot C non ouvert. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 24/12/2026 — Livraison RECETTE du candidat de réception B

delivery_id ML5-B-FINAL-ACCEPTANCE-RECETTE-20261224. Date 24/12/2026. Macro-lot B. Base `main@51430bafe96396b793c6362a57f058098d5809cf`. SHA de construction `6e019a53d0b932338e2b0a30af3649ab6a6458c5`. Arbre web `32dbca97231c2b87a213d93ae5ad38b578599f6b`. DEV :3100 build `Suu_RreBKIgIGJta0f0d0`. RECETTE :3200 build `0ViqPa3tojKxc3S6Un-ND`, worktree `sfia-wt-recette-6e019a53d`. Schéma 033. CI locale :5436 PASS 37/37. Sauvegarde `recette-pre-ml5-b-acceptance-20261224T112323Z.dump`. Compteurs 35 / 1251 / 132 / 6 / 619 / 130 inchangés au cutover. Manifeste `exploitation/manifestes/ml5-b-final-acceptance-recette-manifest-20261224.md`. S4 corrigé au premier maillon démontré. ATLAS-005 : EXIT CRITERIA SATISFIED — MORRIS ACCEPTANCE REQUIRED. Décision attendue : réception Morris. Statut : livré, non réceptionné. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 24/12/2026 — Livraison RECETTE du macro-lot B

delivery_id ML5-B-FINALIZATION-RECETTE-20261224. Date 24/12/2026. Macro-lot B. Base `main@51430bafe96396b793c6362a57f058098d5809cf`. HEAD / SHA de construction `f5bad9aceef22a16af841a0abbe5e08db0cfe3e4`. Arbre web `dbe1672aada057e42f14708aab5bbd560c6d8a66`. DEV :3100 build `_4tgF4Z9ImQUzQq458kRd`. RECETTE :3200 build `hgee7tsvleRsl_yKL1S81`, worktree `sfia-wt-recette-f5bad9ace`. Schéma 033. CI locale :5436 PASS 37/37. Sauvegarde `recette-pre-ml5-b-20261224T094304Z.dump`. Compteurs 35 / 1241 / 132 / 6 inchangés. Manifeste `exploitation/manifestes/ml5-b-finalization-recette-manifest-20261224.md`. Réserves : ATLAS-005, ATLAS-018, modèle appliqué UNVERIFIED, Playwright ATLAS-007. Décision attendue : réception Morris. Statut : livré, non réceptionné. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 24/12/2026 — Candidat DEV du macro-lot B

delivery_id ML5-B-DEV-CANDIDATE-20261224. SHA de construction `3d52157d91c3e5ebb24a4203454147ce657d493e`. HEAD documentaire `6cdb753122fe4681fe5d0349edf83828371ef49a`. Arbre web `74bfaccd34d6825b0425363a5ffecdbe2f9d7213`. DEV :3100 build `iceSesTGjhTZSguZnnqEJ`. RECETTE inchangée, build `jSjfPBdOmRG3eTzHw-2J9`. Handoff `e696f98f8d375c499af3e042a705cf270b88b89f`. B non réceptionné. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 24/12/2026 — Intégration du macro-lot A

PR #714 mergée sur `main@51430bafe96396b793c6362a57f058098d5809cf`. CI pré-merge `51364381895` SUCCESS. CI post-merge `51365330481` SUCCESS. Handoff `24d0c1b849a9fc6fdfc3020ce19a62ca0cc6082f`.

## ÉTAT PRÉCÉDENT — 23/12/2026 — Titres métier de l'activité Nora

delivery_id ML5-A-BUSINESS-TITLES-RECETTE-20261223. SHA de construction `1aa496310009f208c995245c77d03e225379da78`, arbre web `601e5a8c49ab6d0ba83453c2a7958a954bab2de9`. DEV build `dabUsEfqBjQ1jvHsNiAo_`. RECETTE build de construction `jSjfPBdOmRG3eTzHw-2J9`. Manifeste `exploitation/manifestes/ml5-a-business-titles-recette-manifest-20261223.md`. Le handoff constate le SHA documentaire servi. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 23/12/2026 — Robustesse de la nomenclature LIVE

delivery_id ML5-A-ACTIVITY-ROBUSTNESS-RECETTE-20261223. SHA de construction `1b8c0315678b612243a4e9ebcb321cc53f997efb`, arbre web `7634254c88433f07d02f19e82b9e5d181cbad06e`. DEV build `iZSI3LydRQ9mFD7Z6I7v9`. RECETTE build de construction `btFkqZx4A_TlUev0gv5RQ`. Manifeste `exploitation/manifestes/ml5-a-activity-robustness-recette-manifest-20261223.md`. Le handoff constate le SHA documentaire servi. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 23/12/2026 — Activité LIVE du macro-lot A

delivery_id ML5-A-LIVE-ACTIVITY-RECETTE-20261223. SHA de construction `bcbd83a597e6567f026e9b8b3e3469ba9cf9e3ea`, arbre web `66fa7f84364b8e3fca4be2a23f0d1d3659bd92e1`. DEV build `8_ERFDrgwwH1iEPv25nfX`. RECETTE build de construction `7UaFZNcIuMpl2N8X38VW0`. Diagnostic du délai : CAUSE PARTIALLY ESTABLISHED. Manifeste `exploitation/manifestes/ml5-a-live-activity-recette-manifest-20261223.md`. Le handoff constate le SHA documentaire servi. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 23/12/2026 — Livraison RECETTE du candidat A

delivery_id ML5-CONSOLIDATION-A-RECETTE-20261223. Candidat `2591581799781d58d62a194ad8292f9394c98d54`, code `96cad73c5748a0c952380426bad0ff901e9f2f85`, arbre web `7d16e857159e06d583fbece467c653753bd4d84c`. DEV :3100 build `uXjN17GfZ4GUBYD8xT-pz`. RECETTE :3200 build `0AAc7yJCNBr1DZXL7HEsP`, worktree `sfia-wt-recette-96cad73c5`. Schéma 033. Compteurs métier inchangés. Sauvegarde `recette-pre-ml5-a-20261223T104525Z.dump`. Manifeste `exploitation/manifestes/ml5-consolidation-a-recette-manifest-20261223.md`. Réception Morris en attente. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 23/12/2026 — Consolidation du candidat A

delivery_id ML5-CONSOLIDATION-A-REQUAL-20261223. Ascendance `7aee81c2` conservée. Lecteur unique des pièces Git ; déclaration à SHA invalide non attestée ; bilan apprécié par `parseBilan` et provenance. CI locale :5436 PASS. DEV reconstruit. RECETTE non relivrée. Réserves : inventaire historique 2/3, V2 non réconciliée, LIVE/REAL, six échecs d'intégration préexistants, Playwright nommé non vert. NO RELEASE. NOT ADOPTED.

## ÉTAT PRÉCÉDENT — 23/12/2026 — Macro-lot A candidat local

delivery_id ML5-CONSOLIDATION-A-20261223. Base `5f80c58e5b7af7bd8e4c64ec0a33c19d15a7373b` sur `fix/next-ml5-consolidation-a`. Correctifs candidats de conduite et de restitution : numérotation de trajectoire, défilement de comparaison, titre de mandat de publication, limite d'analyse contredite par un bilan, production déclarée à SHA incomplet. CI locale :5436 complète. DEV :3100 build `c7gSOe4tQLAsuseUAIkY3`. RECETTE non relivrée. Réserves : réconciliation Atlas V2 non écrite, inventaire historique non recollecté, LIVE/REAL à la réception Morris, six échecs d'intégration préexistants, parcours Playwright nommés en échec préexistant. NO RELEASE. NOT ADOPTED.

## ÉTAT HISTORIQUE — 18/12/2026 — Lectures groupées et livraison DEV/RECETTE

delivery_id ATLAS-TURN-IDENTITY-20261218. Le suivi d'activité identifie le tour sans restituer les effets, les bilans ni les connaissances. La récupération durable conserve la lecture complète. Sur la RECETTE `0621858d8`, le tour Atlas `op_495e4dba` était identifié avec un écart médian de 4,74 s, au-delà de l'abandon client de 4 s, alors que les événements existaient déjà. AtelierFlux restait dans le cycle de 800 ms. Le correctif est qualifié sur PostgreSQL isolé. RECETTE non relivrée. ATLAS-020/021 ouverts. NO RELEASE. NOT ADOPTED.

delivery_id ATLAS-BILAN-BATCHED-READS-20261218. Les tentatives, qualifications et handoffs absents d'un même fil sont chargés ensemble, filtrés par Pilote et projet. Sur `sfia_next_e2e` et GitHub scripté, le contexte cognitif à 150 bilans passe d'environ 1,35 s à environ 66 ms. La courbe précédente reste la référence acceptée par Morris comme base, pas comme réception. RECETTE est livrée dans ce cycle pour la qualification Atlas et Procura par Morris. ATLAS-020/021 ouverts. NO RELEASE. NOT ADOPTED.

## ÉTAT HISTORIQUE — 18/12/2026 — Complétude des lectures de bilans (DEV)

delivery_id ATLAS-BILAN-READ-COMPLETION-20261218. La disponibilité d'un bilan ne passe plus par la restitution du texte. Une ligne non canonique s'arrête avant les contrôles de sources. Une vérification de contenu ne tient pas lieu de vérification SDK. Le contexte cognitif est comparé à la sélection de l'affichage sur des historiques de 0 à 150 bilans synthétiques. Sur `sfia_next_e2e` et GitHub scripté, la médiane cognitive est 23 ms sans bilan et 1 351 ms à 150 bilans. La revalidation GitHub réelle reste hors de ce chiffre. RECETTE non livrée. ATLAS-020/021 ouverts. NO RELEASE. NOT ADOPTED.

## ÉTAT HISTORIQUE — 18/12/2026 — Réactivité des lectures de bilans (DEV)

delivery_id ATLAS-BILAN-READ-PERFORMANCE-20261218. Macro-lot O1/O2/O3/O5/O6 sur `fix/next-git-native-capabilities`. Les résolutions de bilan, de tours et de dépôt Git sont mutualisées dans une frontière de requête qui se ferme avant le conducteur. Le contexte cognitif reprend la même rédaction que l'affichage, sans horloge d'activité. Étude d'index : plans déjà indexés, aucune migration. RECETTE non livrée et non mutée. ATLAS-020/021 restent ouverts : la cible froide de 500 ms n'est pas tenue à cause de la revalidation GitHub par requête ; le pré-conducteur Atlas passe d'environ 60 s à environ 1,1 s. NO RELEASE. NOT ADOPTED.

## ÉTAT HISTORIQUE — 18/12/2026 — Conformité orchestration cognitive Nora (DEV local)

delivery_id N07-NORA-ORCHESTRATION-20261218. Sur `fix/next-git-native-capabilities` : suppression de `executeRealizationToolPlan`, des prélectures `conductRealizationAnalysis`, du parcours `d8-nora-*` et de l'injection de checklist D8 ; convergence de `analyzePersistedRealization` vers le conducteur commun avec indisponibilité explicite hors fournisseur LIVE ; correction projection activité `read_held_production` vs `git-file`. Chaîne gouvernée exécutée sur PostgreSQL synthétique :5436. L'avis passe par le conducteur réel avec le fournisseur simulé au bord du test. RECETTE non basculée dans ce cycle : le bilan navigateur a été composé, pas envoyé. N07 LIVE REQUALIFICATION PENDING. NO RELEASE.

## ÉTAT HISTORIQUE — 17/12/2026 — Git transverse finalisé (D7 + DEV + RECETTE)

delivery_id GIT-TRANSVERSE-FINAL-20261217. Finalisation sur `fix/next-git-native-capabilities` : `preparePublicationForMission` via `resolvePilotGitRepository` ; nouveaux contrats Cursor en obligations `stable` (v1 figé préservé) ; même SHA sur DEV :3100 et RECETTE :3200 ; sauvegarde PG RECETTE et manifeste ENV-01. Reprise qualification LIVE Atlas (`efx_7bf027dd`, livrable `cycle-publication-git.md` @ `08070bc`) possible sans nouvelle réalisation Cursor. N07 BEHAVIOR NOT PROVEN. NO RELEASE.

## ÉTAT HISTORIQUE — 17/12/2026 — N07 correction de l'investigation du bilan

delivery_id N07-INVESTIGATION-AUTONOMY-20261217. Correction d'implémentation sur `fix/next-git-native-capabilities`, à partir de `5432b798c`. Diagnostic de référence : handoff `a1c51db10`. Nora organise l'investigation du bilan ; Studio fournit les références structurées et conserve le bilan. `read_held_production` retiré comme lecture redondante. Les bilans historiques qui citent encore cette référence restent lisibles. RECETTE non livrée dans ce cycle. Qualification LIVE non prononcée. NO RELEASE.

## ÉTAT HISTORIQUE — 17/12/2026 — N08 découplage mission / admission

delivery_id N08-MISSION-CONTINUITY-DECOUPLE-20261217. Une mission n'est plus un veto global (retrait de `S05_MISSION_BLOCKS_*`). La projection relit l'état propriétaire de la tentative : une tentative AMBIGUOUS n'est plus présentée comme un dispatch en cours. Une préparation `git_native` du tour est restituée comme préparation, et le statut d'outil `PREPARED` n'est plus UNKNOWN. L'ancienne tentative incertaine n'est pas rejouée. Identités de build dans le handoff de ce cycle. ATLAS-018 ouverte jusqu'au retest LIVE/REAL. NO RELEASE. N08 IN PROGRESS.

## ÉTAT HISTORIQUE — 17/12/2026 — N08 autonomie Nora, finition et livraison RECETTE

delivery_id N08-NORA-OPERATIONAL-AUTONOMY-RECETTE-20261217. Finition R01–R03 : chaîne conversationnelle scriptée, corrélation par opération dans le tour, remplacement PREPARED transactionnel (`SUPERSEDED`), destination explicite y compris `main`. Identités de build dans le manifeste de ce lot. RECETTE précédente `45e492382` / `HhIOg3Pm5yywLGvisBL5M`. ATLAS-018 ouverte. NO RELEASE. N08 IN PROGRESS.

## ÉTAT HISTORIQUE — 17/12/2026 — N08 autonomie opérationnelle Nora (DEV)

delivery_id N08-NORA-OPERATIONAL-AUTONOMY-DEV-20261217. Candidat `74f0b253e`, build DEV `lOUUKQhpALBh_U9elM6MP`. Réserves alors ouvertes : suite unitaire, typecheck, chaîne conversationnelle, opérations multiples, concurrence. RECETTE inchangée `45e492382`.

## ÉTAT HISTORIQUE — 17/12/2026 — N08 publication nominale — livraison RECETTE

delivery_id N08-NOMINAL-PUBLICATION-RECETTE-20261217. Candidat applicatif [`45e492382`](https://github.com/mcleland147/sfia-workspace/commit/45e4923822eba375cb1fd8eaa99f27a8dbff0c09) sur DEV :3100 et RECETTE :3200, `build_id` `HhIOg3Pm5yywLGvisBL5M`, arbre web `59767ccf9ec5aa7c99cbd98e7a76c17c68e1dac1`. Finition : PR sur opt-in explicite (`openPullRequest === true`), parité `git_native`, détection branche existante pour `PUBLISH_FILE+OPEN_PR`, rejet `steps` mal formés. Sauvegarde RECETTE `recette-pre-n08-pub-45e4923-20261217T084819Z.dump` (SHA-256 `b7520213…`). Compteurs inchangés après cutover (35 projets, 1179 messages, 132 documents, 4 refs publication). Rollback RECETTE : SHA `2b3c8771a` / build `9XzEjc2cUC33miVgMCCZ4` / dump `recette-pre-git-native-2b3c8771a-20261217T060313Z.dump`. **READY FOR MORRIS RECETTE ACCEPTANCE** — retest Atlas LIVE/REAL (publication V1 sans PR) requis ; ATLAS-018 non clos. NO RELEASE.

## ÉTAT HISTORIQUE — 17/12/2026 — N08 publication documentaire nominale (DEV)

delivery_id N08-NOMINAL-PUBLICATION-20261217. Macro-lot fiabilisation publication D7. Cause RECETTE (lecture seule) : plan D7 incohérent avec mandat Pilote — `publicationBranch=docs/atlas-documentation` mais `targetBranch=main` par défaut, séquence toujours branche+PR ; effet partiel CREATE_BRANCH puis AMBIGUOUS sans `PUBLISH_FILE` prouvé (`efx_83572005`). Correctif [`7536eab5e`](https://github.com/mcleland147/sfia-workspace/commit/7536eab5e81d224cd470965632dac6371adca15a) : `resolvePublicationBinding`, base alignée en mission, `openPullRequest` qualifiable, preuve D8 sans PR si absent. DEV :3100 servi depuis worktree `sfia-wt-next-git-native-capabilities`, build `dL5hy9iGcx5IJhxU82b--7536eab5e81d224cd470965632dac6371adca15a`, arbre git web à relire post-build. RECETTE :3200 **inchangée** (`2b3c8771` / `9XzEjc2cUC33miVgMCCZ4`). Tests : publication-steps + branch mandate + `git-collaboration` T12b PASS ; build PASS. N08 **non clôturée**. NO RELEASE. **READY FOR MORRIS DEV ACCEPTANCE** — retest Atlas sur candidat après GO.

## ÉTAT HISTORIQUE — 17/12/2026 — livraison ENV Git natives DEV + RECETTE

delivery_id GIT-NATIVE-ENV-DELIVERY-20261217. Candidat [`2b3c8771a`](https://github.com/mcleland147/sfia-workspace/commit/2b3c8771a7201fe5e3ee2728ab0fb4c4072ee001) servi sur DEV :3100 et RECETTE :3200 (même `build_id` `9XzEjc2cUC33miVgMCCZ4`, arbre git web `59a2fc93e81301d79d4d7ab967e52f5c14ad308c`, schéma 033). Sauvegarde RECETTE `recette-pre-git-native-2b3c8771a-20261217T060313Z.dump` (SHA-256 `b80f30c0…`). Compteurs inchangés (35 projets, 1154 messages, 131 documents, 4 refs publication). Rollback RECETTE : SHA `9e955ecb7` / build `NnHPUHrRKpb6kOeLEVHr-`. Manifeste `exploitation/manifestes/git-native-delivery-manifest-20261217.md`. Réconciliation Atlas effective non exécutée (ATLAS-011 ouverte). **READY FOR MORRIS RECETTE ACCEPTANCE** — réserves Playwright auto-session (TOOLING GAP) et 17 échecs unitaires préexistants hors lot. NO RELEASE.

## ÉTAT HISTORIQUE — 17/12/2026 — finalisation Git natives (Option A Atlas)

delivery_id GIT-NATIVE-FINALIZATION-20261217. Suite de `ea193ffc0`. Option A Morris : réconciliation **historique réconciliée** (`reconciliationKind: historical_reconciled`, traces Studio ou décision `GIT_PUBLICATION_HISTORICAL_ATTACH`, `effect_attempt_id` nul si honnête) vs voie **nominale** (D7 `COMPLETED`). Verrou d'idempotence sur document/révision/chemin/commit. Archives Actions : téléchargement et décompression bornés pendant la consommation ; HTTP 410 préservé. URL GitHub encodées ; corps issue/PR vide explicite. Pont D7 inchangé (pas d'`authorizePublication` dans le bridge). `git-collaboration.pg.test.ts` 93 PASS ; build `6EMmvHMKmsXGvkvY-thqb`. Suite unitaire `2129 PASS / 17 FAIL` (comparaison baseline `80021dd52` non rejouée faute de `node_modules` isolé — échecs Nora/FinOps/visuel, pas les fichiers du lot). Navigateur : `/login` 200 sur `next start` ; Playwright `auto-session` PARTIAL (serveur production). RECETTE :3200 inchangée (`9e955ecb7`). NO RELEASE.

## ÉTAT HISTORIQUE — 17/12/2026 — complétion Git natives

delivery_id GIT-NATIVE-OPERATIONAL-COMPLETION-20261217. Suite du candidat `80021dd52`. Le pont D7 ne crée plus de mandat à partir d'un texte d'outil. La réconciliation exige une tentative D7 concordante et des faits GitHub observés ; Atlas V2 reste `STUDIO_PROVENANCE_NOT_AVAILABLE`, sans écriture RECETTE. Labels, assignations, état de PR, jobs par tentative, artefacts et statuts de commit sans hiérarchie sont couverts au niveau déterministe. `git-collaboration.pg.test.ts` : 93 PASS. Lint : warnings historiques, exit 0. Suite unitaire : 18 échecs préexistants hors de ce lot (Nora, FinOps, référence visuelle), plus les tests de ce lot au PASS. Candidat `0412817170707cd0f88ed5af6c7d641cecdd869d`, arbre web `e32abf099528fbd7fb9382a9fa14832ba7ddf5b4`, build DEV `Y6dtx8GIix6sBETos4qy2`, port 3100, version runtime `0.0.0-dev`, schéma code `032_human_expression_anchor`. RECETTE :3200 inchangée (`9e955ecb7` / `NnHPUHrRKpb6kOeLEVHr-`). NO RELEASE.

## ÉTAT HISTORIQUE — 17/12/2026 — fiabilisation Git natives (macro-lot cycle 8)

delivery_id GIT-NATIVE-OPERATIONAL-COMPLETENESS-20261217. Branche locale `fix/next-git-native-capabilities` (parent `9e955ecb7`). Axes A–D : pont D7 `publish_document_revision`, réconciliation Publications (`POST …/git/publications/reconcile`), opérations `delete_file` / `move_file` / `delete_branch` / `update_issue` / `update_pull_request` / `list_workflow_run_jobs`, logs Actions ZIP extraits, restitution statuts commit enrichie. Qualification : tests unitaires ciblés PASS, `next build` PASS. **DEV uniquement** — livraison `:3100` sur SHA candidat local ; **RECETTE :3200 inchangée** (pas de migration, pas de réconciliation Atlas effective). Handoff L3 `sfia/review-handoff`. NO RELEASE. READY FOR MORRIS DEV ACCEPTANCE.

## ÉTAT HISTORIQUE — 16/12/2026 — restauration conversationnelle Nora

delivery_id GIT-NATIVE-CONVERSATION-RESTORE-20261216. Cause : `git_native` déclarait `payload` comme objet libre (`z.record` / `z.unknown`). Le SDK refuse ce schéma en mode strict avant l'appel fournisseur (`additionalProperties: false`). Le tour tombe en `UNKNOWN` et l'interface disait « interrompue ». Correction : paramètres explicites nullables. Un échec `UNKNOWN` ou `FAILED` sans texte n'est plus libellé comme une interruption. Preuve fournisseur : deux tours `gpt-6-luna` avec l'outil exposé, réponse `ok`. RECETTE et DEV à reconstruire sur ce SHA. NO RELEASE.

## ÉTAT HISTORIQUE — 16/12/2026 — Git natif : mise à jour de fichiers, jeton d'installation, logs Actions

delivery_id GIT-NATIVE-CAPABILITIES-20261216. Suite du HEAD `e354ff8ad`. `createFileContents` met à jour un fichier existant. `createInstallationAccessToken` n'épingle plus le dépôt sandbox ni un sous-ensemble lecture. `assertSandboxRepoInList` n'est plus appelé à l'autorisation. Les logs Actions suivent la redirection et acceptent le zip GitHub. Livraison DEV :3100 et RECETTE :3200 du même SHA après build. RECETTE précédente sauvegardée. NO RELEASE. Aucune mutation GitHub métier.

## ÉTAT HISTORIQUE — 16/12/2026 — capacités Git natives complètes (DEV)

delivery_id GIT-NATIVE-CAPABILITIES-20261216. Branche `fix/next-git-native-capabilities`. Plus de `STUDIO_GITHUB_ALLOW_MUTATIONS`, plus d'allowlist READ/WRITE comme condition d'accès, plus de refus par nom de fichier. Identité d'App et propriétaire d'installation conservés. Outil Nora `git_native` : branches, fichiers, PR, commentaires, reviews, merge, issues, Actions, déploiements, lecture dépôt. Preuve scriptée, pas REAL. RECETTE non mutée. NO RELEASE.

## ÉTAT HISTORIQUE — 16/12/2026 — capacités Git natives (première passe)

delivery_id GIT-NATIVE-CAPABILITIES-20261216. Branche `fix/next-git-native-capabilities` depuis `bd519c686`. `classifyPublicationPath` n'impose plus de zone documentaire : un chemin Git valide (dont `atlas/…/v2.md`, `README.md`, sources, workflows) est publiable. Refus conservés : traversée, `.git/`, noms secret/`.env`. Mutations REAL armées par `documentary` ou `native`, sans liste `GITHUB_APP_WRITE_ALLOWED_REPOS` comme condition du gate de publication. Les protections de branche `main`/`master` ne sont plus dupliquées dans Studio. RECETTE `a70fcb6c1` / `UCNiZ_XNCEfUsNgBIYwdL` non mutée. NO RELEASE. Réception DEV Morris requise avant toute promotion.

## ÉTAT HISTORIQUE — 16/12/2026 — ATLAS Git/capitalisation RECETTE (FINAL)

delivery_id **ATLAS-GIT-CAPITALISATION-FINAL-20261216**. Candidat consolidé [`a70fcb6c1`](https://github.com/mcleland147/sfia-workspace/commit/a70fcb6c1f0ca8a3a584de9fcfd8a9e11046c3a9) sur branche review [`sfia/review-atlas-007-dev-20261216-final`](https://github.com/mcleland147/sfia-workspace/tree/sfia/review-atlas-007-dev-20261216-final) ; commit local identique sur `fix/next-cognitive-production-continuity` (**non poussé**). Arbre web `cca2676f0c5c…`. Corrections finales : extension Git raccordée à la **surface d’outils réelle** (`consultationExtensionExposedForInvoker` + liste `tools`, pas l’allowlist seule) ; paires sujet/titre D4 via `lastResolvedSubjectId` (Alpha→IA→implicite sans titre Alpha périmé). Tests ciblés **73 PASS** ; build DEV/RECETTE worktree `UCNiZ_XNCEfUsNgBIYwdL`. **RECETTE livrée** : `http://127.0.0.1:3200`, worktree `sfia-wt-atlas-git-cap-final-20261216`, `SFIA_SOURCE_SHA=a70fcb6c1`, schéma 033, sauvegarde `recette-pre-atlas-git-cap-a70fcb6c1-20261216T173200Z.dump` (SHA-256 `b30cfffe…`). RECETTE précédente `dea88e489` / `tVc2L6H_8zUojuf9J1Diq`. Playwright capitalisation : réserve `project-unavailable`. N04 reprise Morris ; ATLAS-007/008/009 non clôturés. NO RELEASE / NOT MERGED.

## ÉTAT HISTORIQUE — 16/12/2026 — closeout handoff ba31f9b69 (Git + capitalisation)

delivery_id GIT-CAPITALISATION-CLOSEOUT-20261216. Supersédé par livraison RECETTE final du même jour.

## ÉTAT HISTORIQUE — 16/12/2026 — corrections post-revue ChatGPT (Git + capitalisation)

delivery_id GIT-CAPITALISATION-REVIEW-CORRECTIONS-20261216. Supersédé par closeout du même jour (handoff entrant `ba31f9b69`).

## ÉTAT HISTORIQUE — 16/12/2026 — finalisation Git + capitalisation LIVE (post-revue ChatGPT)

delivery_id GIT-CAPITALISATION-FINALIZATION-20261216. Supersédé par corrections post-revue du même jour.

## ÉTAT HISTORIQUE — 16/12/2026 — fiabilisation consultations Git et titre capitalisation LIVE (patch initial)

delivery_id GIT-CAPITALISATION-ACTIVITY-FINISH-20261216. Base `dea88e489`. Lecteur Git : `noteConsultationBoundary` raccordé au budget partagé (`readBoundaries` sur `createSharedToolBudget`) ; épuisement caractères renvoie `CONSULTATION_BUDGET_EXHAUSTED` avec `sourceRef`, `fingerprint`, `nextCharOffset` et indication `request_consultation_extension` ; lecture progressive 64k inchangée ; pas de retry automatique. Activité LIVE : titre `Capitalisation — {sujet}` quand `subjectTitle` attesté par la proposition propriétaire D4 ; émission `nora.effect.knowledge` enrichie. Journal inchangé. PATCH `0.0.0-dev`, NO RELEASE. RECETTE `dea88e489` / `tVc2L6H_8zUojuf9J1Diq` non mutée. Supersédé par finalisation du même jour.

## ÉTAT HISTORIQUE — 16/12/2026 — sécurisation ATLAS-007 avant RECETTE

delivery_id ATLAS-007-ROBUSTNESS-FINALIZATION-20261216. Base `2fae956`. Un document, une publication ou un contrat non établi empêche de lever `restitutionPending` même si un effet knowledge est déjà APPLIED. `ownerRef` et `subjectTitle` passent l'allowlist publique sous contrôle de forme ; la déduplication suit cette identité projetée et une mise à jour ultérieure remplace le statut. Journal inchangé. NO RELEASE. RECETTE non mutée.

## ÉTAT HISTORIQUE — 16/12/2026 — finition ATLAS-007 après revue ChatGPT

delivery_id ATLAS-007-ROBUSTNESS-FINISH-2026-12-16. Base `c09d195c6`. Finition : `recoverReplyDraftField` n'accepte qu'un objet à une seule propriété `markdown|text|content` ; le garde SDK ne reprend une sortie rejetée que si les refus sont `SCHEMA_INVALID` ou `DOCUMENT_PROPOSAL_INVALID` ; un conflit source/proposition documentaire n'est pas effacé ; `ownerRestitutionStance` décide sur les états propriétaires, et un écart technique (ownership, activité non inscrite, ressources, réconciliation) maintient `restitutionPending` ; l'activité distingue un effet enregistré d'une source consultée et déduplique par `ownerRef`. Journal inchangé. NO RELEASE. RECETTE non mutée.

## ÉTAT HISTORIQUE — 16/12/2026 — macro-lot robustesse ATLAS-007 (DEV)

delivery_id ATLAS-007-ROBUSTNESS-2026-12-16. Branche `fix/next-cognitive-production-continuity`, base `70da6d640cef16777e5cbf213da026b785ae75f2`. Quatre axes, sans modification des règles de capitalisation ni du Journal : récupération bornée de `replyDraft` (champ prose unique) et conservation des intents valides indépendants ; si la continuation post-effets échoue alors que la réponse primaire est utilisable et que les faits attestés sont knowledge/pilotage (pas une identité documentaire absente), la réponse primaire reste et `restitutionPending` n'est pas levé ; l'historique d'activité reste accessible sans bulle assistant ; la présentation d'activité regroupe `d4.capitalisation` / `nora.effect.knowledge` sous « Capitalisation ». PATCH `0.0.0-dev`, NO RELEASE. RECETTE `70da6d640` / `ZfDbVYkDQaOrtoquAX_p2` non mutée. ATLAS-007 OPEN jusqu'au retest.

## ÉTAT HISTORIQUE — 16/12/2026 — régression CONSERVE_ONLY ATLAS-007

delivery_id ATLAS-007-CONSERVE-REGRESSION-2026-12-16. Branche `fix/next-cognitive-production-continuity`. Base distant publiée `08cc4df6d` (cycle 13) — **nouveau commit local uniquement**, pas de push projet dans ce mandat. Cause : `conversationalRestitutionForEffects` bloquait `replyAllowsOwnerEffects` sur le chemin Studio `CONSERVE_ONLY_NO_PROVIDER` (replyDraft vide légitime). Correction : `isExplicitConserveOnlyOwnerTurn` (empreinte `CONSERVE_ONLY_NO_PROVIDER`) borne l’admission D4 REVISE pilote sans affaiblir ATLAS-007. Oracle `structured-output-isolation` aligné sur activité durable `nora.effect.document`. Validations : **94** tests (58 unit + 36 PG cycle 13), build `8UbTKwRNn-8Gy9kQZxoSx`. ATLAS-007 OPEN. READY FOR CHATGPT TECHNICAL REVIEW.

## ÉTAT HISTORIQUE — 16/12/2026 — finition ATLAS-007 post-revue ChatGPT (DEV candidat publié)

delivery_id ATLAS-007-FINISH-2026-12-16. Branche `fix/next-cognitive-production-continuity`, base `c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4`. Historique : `3ccaeee1b…`, correctif intermédiaire `cb00708f2…`. Finition : gel E05 rétabli (`delete visualComposition` à l’admission) ; `pilotRestitutionAdmissible` = reply pilote uniquement (pas de faux COMPLETE sur `documentProposal`) ; LIVE `replyDraft.min(1)` + soft-troncature `prepareLiveStructuredOutput` ; diagnostics `zod_path` / `validation_hint` / `error_kind` dans `streamingNotes` ; `tool_calls_observed` réel sur `restitution_rejected` ; garde D3 `conversationalRestitutionForEffects` pour capitalisation/D4 ; bannière sans claim « aucune mutation » non prouvé. Incident 2 RECETTE (`tcmd_8755ca04`, ~06:32) : échec post-outils (`PROVIDER_SCHEMA_OR_OUTPUT`, usage `uncertain`, 88k in / ~4,8k out, 3+ lectures D4) — cause racine champ non persistée ; traitement par normalisation reply oversized + traçabilité schéma (re-test requis). Incident 1 : reply vide après succès fournisseur (24k in). PATCH `0.0.0-dev`, NO RELEASE, RECETTE inchangée (`78ab76967…`, BUILD `ShxbfWI1hel12IQm8rJ3U`). ATLAS-007 **OPEN** — retest Morris. READY FOR CHATGPT TECHNICAL REVIEW — NOT MERGED, pas de push projet.

## ÉTAT HISTORIQUE — 16/12/2026 — correctif ATLAS-007 restitution Nora vide (1er candidat)

delivery_id ATLAS-007-CORRECTIVE-2026-12-16 · commit `cb00708f2d949de62e2dc7bfc6993c565bd22810` · handoff `fd1813eef…` · réserves ChatGPT adressées dans la finition ci-dessus.

## ÉTAT COURANT — 16/12/2026 — correctif continuité cognitive Atlas (3ᵉ finition ciblée)

delivery_id ATLAS-COGNITIVE-CONTINUITY-FIX-FINISH2-2026-12-16. Branche `fix/next-cognitive-production-continuity`, base `c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4`. Écarts résiduels : `hasProjectScopedWork` calculé sur le catalogue complet de préparation (contre-exemple COMPLETE + OPEN orphelin), contrat probe `proposedCognitiveWorkId` pour `MATERIAL_CHANGE`, suppression des fallbacks `provenanceParent ?? proposed`, comptabilisation asTool alignée sur `bindAccountingScope` + `recordSpecialistRunUsage` attendu (comme `launchPreparedSpecialist`). SHA source code `78ab76967c0d4549e08f7fe75f6f50e388ba81ee` ; arbre repo `bd15a230c03f72073f6b9fa0b88ed1bc73c7a0fb` ; arbre web `5f0855f6d6104061b908b724932ad0de36e9fabb` (≠ arbre repo). BUILD qualité `1ZMaGWpCa6piFE0cV_2MS` ; runtime DEV `qualify:start` pid 37849 · `127.0.0.1:3100` · smoke `/login` 200 · `SFIA_SOURCE_SHA=78ab76967…`. Finition précédente doc HEAD `17e72d1e492e4eb9580f9148f466e2bf4118b020`, code `d3e38c87783ab84df76a0a509db44d0b82251d62`. 154 tests ciblés PASS (dont PG attachment 7/7, `STUDIO_DEV_TEST_LOGIN=1`). PATCH `0.0.0-dev`, NO RELEASE, RECETTE non touchée, ATLAS-003 deferred. READY FOR CHATGPT TECHNICAL REVIEW — ATLAS-004 OPEN, N02 BLOCKED.

## ÉTAT COURANT — 15/12/2026 — correctif continuité cognitive Atlas (finition post-revue)

delivery_id ATLAS-COGNITIVE-CONTINUITY-FIX-FINISH-2026-12-15. Branche `fix/next-cognitive-production-continuity`, base `c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4`. Candidat précédent : `9e58c012cf4d992c7ee7cbafc316624cdfa9ea09` (doc), code `c1407a99b45b9312b3c5a4edb1755d5ef54be001`. Finition : projection `allocationRole`, FinOps `nora.specialist_read`, traçabilité asTool specialist, `sourceEvidence` cardinalité/types, éligibilité rattachement uniforme, restitution interrupt plus factuelle. BUILD qualité `npm run build` → `1YzTYpzJXX-Pd1ko5zkdI` ; runtime DEV Turbopack distinct si servi. PATCH `0.0.0-dev`, NO RELEASE, RECETTE non touchée. ATLAS-003 deferred. SHA source HEAD=d3e38c87783ab84df76a0a509db44d0b82251d62, arbre web 339a3fad84421b87fdbcdc10e93a98a5f502e55a, BUILD qualité 1YzTYpzJXX-Pd1ko5zkdI, port 3100. READY FOR CHATGPT TECHNICAL REVIEW — ATLAS-004 OPEN."

## ÉTAT COURANT — 15/12/2026 — réception Morris et intégration Git autorisée

**MORRIS DEV AND RECETTE ACCEPTANCE WITH RESERVES** (15/12/2026). Candidat reçu inchangé : code `56381ab29dae428b164c3a04da5c59b9f88e84d3`, arbre web `8f333099a89d2e9980894cc84a4eb965c4cb90e1`, BUILD_ID `0-Rpg-Q32GoyN4SZztmNa`, schéma 033 sur DEV (:3100) et RECETTE (:3200). **INTEGRATION AUTHORIZED — MERGE PENDING** sous gates CI ; aucun merge prononcé dans cette entrée tant que la PR n’est pas qualifiée. Réserves cognitives Morris du 15/12 (proportionnalité des restitutions sur projets matures ; continuité LIVE Procura non établie — exit N08) : acceptées pour l’intégration, non diagnostiquées. Réserves techniques : B1/B2, C1, FIN-05, complétude financière, CONF-EXPORT, performance — registre inchangé. NOT MERGED. NO RELEASE.

## ÉTAT HISTORIQUE — 15/12/2026 — qualification intégrée TRA-01 et livraison RECETTE

delivery_id TRA01-INTEGRATED-QUALIFICATION-2026-12-15. Candidat unique `56381ab29dae428b164c3a04da5c59b9f88e84d3`, arbre web `8f333099a89d2e9980894cc84a4eb965c4cb90e1`, BUILD_ID `0-Rpg-Q32GoyN4SZztmNa`, version `0.0.0-dev`, NO RELEASE. DEV : port 3100, schéma 033. RECETTE : port 3200, schéma 033, migration `033_provider_usage_accounting_scope.sql`, sauvegarde `recette-pre-tra01-033-20261215T155721Z.dump`. Micro-correctifs UX-01/UX-02 et numérateur de couverture livrés. Manifeste : `exploitation/manifestes/tra01-recette-manifest-20261215.md`.

## Checkpoint de réception DEV et préparation RECETTE TRA-01 — 15/12/2026

Morris confirme le 15/12/2026 la réception fonctionnelle et visuelle DEV de FinOps avec deux finitions résiduelles à livrer (alignement pleine largeur et libellés complets des mesures secondaires ; déduplication de la provenance demandée commune dans Activité récente). Socle et LIVE restent reçus dans leur périmètre avec réserves. Qualification intégrée TRA-01 NOT RUN ; RECETTE non encore livrée ni reçue ; B1/B2 OPEN ; N08 NOT RUN ; NOT MERGED ; NO RELEASE ; NOT ADOPTED.

DEV rapportée : source `26b01252272de49d0eeff3472c1d8f5822966833`, arbre web `da3f1ee15d741b827b0d8a4567fce65bf0bbe237`, build `w9ziWDKddsnH5PTcpHq_h`, schéma 033, port 3100. RECETTE précédente rapportée : `31c982319230c38560a4b65e46d7a6f1978c0ec6`, build `3gfTFBfm5MbMCKmnkIlks`, schéma 032, port 3200. Main inchangée `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d`. État local non observé directement par ChatGPT.

Ce checkpoint enregistre une décision de réception DEV, pas un nouveau delivery de code. [Handoff final](https://github.com/mcleland147/sfia-workspace/blob/adb07d6095e9aea4be506c049c4eb167f52b2d6a/sfia-review-handoff/latest-chatgpt-review.md) : 41 tests PASS et build rapportés. La nouvelle livraison DEV et RECETTE de l'ensemble, incluant la migration additive existante 033 sous ENV-01, sera enregistrée après exécution. Le GO d'intégration Git est conditionné à la réception Morris RECETTE liée au candidat figé et aux gates de readiness, CI et post-merge. N08 sous mandat distinct. Les entrées suivantes sont historiques.

## ÉTAT COURANT — 15/12/2026 — hiérarchie finale de l'inspection FinOps

delivery_id FINOPS-HIERARCHY-2026-12-15. Lane DEV, port 3100, schéma 033, version `0.0.0-dev`. NO RELEASE. Source `26b01252272de49d0eeff3472c1d8f5822966833`, arbre web `da3f1ee15d741b827b0d8a4567fce65bf0bbe237`, BUILD_ID `w9ziWDKddsnH5PTcpHq_h`. Retour arrière : rebuild de `727e6f78138d81447ee25e139c28ffa000c897c1`, arbre `9ebb037e0810243ee3d4def05e525bda3a78866b`, build `VEpCDoir2Xh88EPDR35DU`. RECETTE inchangée : pid 52675, port 3200, source `31c982319230c38560a4b65e46d7a6f1978c0ec6`, BUILD_ID `3gfTFBfm5MbMCKmnkIlks`, schéma 032. Population PostgreSQL relue : 2068 observations, inchangée par ce correctif. Aucune migration. Aucun appel fournisseur. Réception Morris NOT PRONOUNCED.

## ÉTAT COURANT — 15/12/2026 — finition visuelle de l'inspection FinOps

delivery_id FINOPS-INSPECTION-UX-2026-12-15. Lane DEV, port 3100, schéma 033, version `0.0.0-dev`. NO RELEASE. Source `727e6f78138d81447ee25e139c28ffa000c897c1`, arbre web `9ebb037e0810243ee3d4def05e525bda3a78866b`, BUILD_ID `VEpCDoir2Xh88EPDR35DU`. Retour arrière : rebuild de `253fb448219c52fd5cffd82812e3e530c4d3689f`, arbre `96f211b892790db527ae1c3764e283e642ea719f`, build `xEo_pfv8gm825NMoW7out`. RECETTE non modifiée : pid 52675, port 3200, source `31c982319230c38560a4b65e46d7a6f1978c0ec6`, BUILD_ID `3gfTFBfm5MbMCKmnkIlks`, schéma 032. Aucune migration. Aucun appel fournisseur. Réception Morris NOT PRONOUNCED.

## ÉTAT COURANT — 15/12/2026 — convergence FinOps servie sur DEV

delivery_id FINOPS-FINAL-CONVERGENCE-2026-12-15. Lane DEV, port 3100, schéma 033, version `0.0.0-dev`. NO RELEASE. BUILD_ID `xEo_pfv8gm825NMoW7out`. Retour arrière : rebuild de `5439707e140650e78b1fff89b9721b6708f28dc6`, arbre `06eaa08ac657645f4dc72b1d274d926f2033143e`, build `cZklMIM2HBRycqaH7Z3sv`. RECETTE non modifiée : source `31c982319230c38560a4b65e46d7a6f1978c0ec6`, BUILD_ID `3gfTFBfm5MbMCKmnkIlks`, port 3200, schéma 032. Qualification intégrée TRA-01 NOT RUN. Réception Morris NOT PRONOUNCED.

La synthèse garde quatre cartes. La couverture affiche le ratio des requêtes estimées et le pourcentage d'estimations complètes. La chronologie remplace le panneau d'allocation. Une même ressource n'est plus répétée dans le tableau. L'export PostgreSQL est celui déjà publié, revérifié en lecture seule : 2068 observations, coût additif 4.6973698500 USD.

## ÉTAT COURANT — 15/12/2026 — consolidation réception LIVE / reprise FinOps

Consolidation documentaire demandée par Morris le 15/12/2026 après son contrôle visuel et sa confirmation de réception. Transcription factuelle des acquis et de la suite décidée, sans modification normative. Périmètre borné aux six documents de continuité déjà utilisés pour TRA-01, sur `feat/next-observability-finops` à partir de `9986ebb493ca59159d4ac7c8c8885361b29199e5`. Aucun changement de code, schéma, runtime, décision, SEF, méthode, main, PR, merge, promotion, émission fournisseur ni adoption. Les checkpoints antérieurs ci-dessous sont historiques et ne décrivent plus l'identité DEV ou l'état courant.

**TRA-01 IN PROGRESS — CANDIDATE ONLY / NOT MERGED / GLOBAL ACCEPTANCE NOT PRONOUNCED.** Ensemble 1 IMPLEMENTED WITH RESERVES (socle confirmé satisfaisant par Morris) ; ensemble 2 MORRIS FINAL ACCEPTANCE WITH RESERVES — DEV ; ensemble 3 Consommation et coûts PARTIALLY DELIVERED / FINISHING REQUIRED ; qualification intégrée NOT RUN. B1/B2 OPEN ; N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

DEV : source [`399c9030`](https://github.com/mcleland147/sfia-workspace/commit/399c9030043cdf7caf8a0c8bb195615aaffffaaf), arbre web `4b611cf6f46e2749b83bc9d1fccda3cff62b4699`, BUILD_ID `NRDwm8L8woC0uRTDKcdQa`, port 3100, schéma 033, version `0.0.0-dev`. HEAD avant consolidation `9986ebb493ca59159d4ac7c8c8885361b29199e5` (note de livraison, même arbre web). RECETTE inchangée rapportée : source `31c982319230c38560a4b65e46d7a6f1978c0ec6`, BUILD_ID `3gfTFBfm5MbMCKmnkIlks`, port 3200, schéma 032. Main `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d`, inchangé. Runtime local non observé directement par ChatGPT ; source et arbre web vérifiés sur Git.

[Handoff final LIVE](https://github.com/mcleland147/sfia-workspace/blob/04642cd908549b9950eac767ebe5bd3479fe2dd6/sfia-review-handoff/latest-chatgpt-review.md) (blob `1d7fbb0315507ee803e229bbabacdd9242e50cea`), relu avec le code distant ; 63 tests d'activité PASS rapportés, lint du delta sans erreur (avertissement préexistant), typecheck du delta propre, build réussi. Typecheck global non vert : 114 erreurs préexistantes dans d'autres tests d'intégration selon Cursor ; reproduire/qualifier leur impact avant gate d'intégration, sans abaisser les oracles.

Réception Morris sur les trois historiques de son projet DEV : REC-01–03 et REC-08–10 satisfaisants, socle confirmé satisfaisant. Aucun nouveau contrôle fournisseur consommé pour cette réception. Les réserves intégrées restent au suivi TRA-01. Morris accepte les trois réponses naturelles de reprise, investigation et conception. T1 maintient une ressource déjà admise ; T2 et T3 utilisent la ressource initiale Luna Medium ; aucune proposition enregistrée. Ce n'est pas une qualification explicite du maintien et la pertinence adaptative n'est pas prouvée. Le mécanisme déterministe de changement modèle/effort est rétabli ; une continuation à couple inchangé garde le travail ouvert sans segment supplémentaire, sans garantie de poursuite autonome immédiate. La qualification comportementale approfondie et les réserves B1/B2 sont à poursuivre lors de N08 sur un nouveau projet complexe du corpus Studio Next/sfia-workspace, après réception et qualification intégrée TRA-01, sous gates distincts. Aucune diversification forcée, aucune réouverture cognitive dans le lot FinOps sauf régression bloquante ou invariant compromis.

Prochaine action : Morris qualifie les deux écrans Consommation et coûts dans un nouveau chat ; ChatGPT consolide les retours avec REC-04–07 et FIN-01–07, puis prépare un seul lot de finition ciblé après pré-check et GO. Pas de nouvelle intervention Cursor dans ce checkpoint. Qualification intégrée TRA-01 et gates d'intégration distincts avant N08.

## ÉTAT COURANT — 15/12/2026 — convergence FinOps

delivery_id FINOPS-CONVERGENCE-2026-12-15. Source servie `5439707e140650e78b1fff89b9721b6708f28dc6`. Arbre web `06eaa08ac657645f4dc72b1d274d926f2033143e`. BUILD_ID `cZklMIM2HBRycqaH7Z3sv`. DEV port 3100, schéma 033, version `0.0.0-dev`. NO RELEASE. RECETTE non modifiée. Retour arrière : `97d54d71876c966229075d8dee0e12822eaf060c`, arbre `9b267794511e2025e4ad13da1a1e59ffd0a4eb2e`, build `B5bHyH13uNaWg3Y-e0IId`.

Le filtre projet n'attribue plus une observation sans projet à tous les projets. Un travail complet sans suffisance attestée reste Non déterminé. Une attente du Pilote n'est pas une interruption. La chronologie additionne les coûts avec les agrégateurs existants et garde un coût partiel visible. WEB est une ressource distincte, sans double compte avec Terra. La période couvre aujourd'hui et les jours précédents du graphique, en UTC.

## ÉTAT COURANT — 15/12/2026 — finition Consommation et coûts

delivery_id FINOPS-FINISH-2026-12-15. Source servie `97d54d71876c966229075d8dee0e12822eaf060c`. Arbre web `9b267794511e2025e4ad13da1a1e59ffd0a4eb2e`. BUILD_ID `B5bHyH13uNaWg3Y-e0IId`. Lane DEV, port 3100, schéma 033, version `0.0.0-dev`. NO RELEASE. RECETTE non modifiée. Retour arrière : rebuild de `399c9030043cdf7caf8a0c8bb195615aaffffaaf`, arbre `4b611cf6f46e2749b83bc9d1fccda3cff62b4699`, build `NRDwm8L8woC0uRTDKcdQa`.

La synthèse ne montre plus la comparaison des coûts. Le graphique part de zéro et change de métrique. Le résultat cognitif n'est plus déduit du seul état ouvert du travail. La chronologie regroupe les observations qui partagent une génération. Export `finition-consommation-et-couts/preuves/dev-finops.json`.

## ÉTAT COURANT — 15/12/2026 — lisibilité de l'activité livrée

Source servie `399c9030043cdf7caf8a0c8bb195615aaffffaaf`. Arbre web `4b611cf6f46e2749b83bc9d1fccda3cff62b4699`. BUILD_ID `NRDwm8L8woC0uRTDKcdQa`. DEV `http://127.0.0.1:3100`, schéma 033. RECETTE non modifiée, port 3200, build `3gfTFBfm5MbMCKmnkIlks`. Version `0.0.0-dev`. NO RELEASE.

## ÉTAT COURANT — 15/12/2026 — recette naturelle et activité

Source précédente `ce18319298f7d5921a57e88ec8fd2f26e235c14c`. Arbre web `5c55334e0408d9633c4988257a07debd5d543174`. BUILD_ID `3LxvyHa-4vNmgMOPMu-gV`.

Trois travaux réels du projet de synchronisation Notion ont été lus sans nouvel appel fournisseur. La qualité des réponses est favorable selon Morris. L'usage exclusif de Luna medium n'est pas un défaut. Les trois admissions n'enregistrent aucune proposition : la première maintient la ressource déjà admise, les deux suivantes appliquent la ressource initiale. L'absence de proposition n'est pas une qualification explicite du maintien. B2 reste OPEN. N08 n'est pas lancé.

Une continuation avec la même ressource laisse le travail ouvert et la production en cours, sans ouvrir un segment supplémentaire. Un changement admis ouvre toujours le segment suivant. L'investigation du dépôt tient dans un seul segment : treize requêtes fournisseur, cache croissant, coût estimé faible. Une relecture limitée puis complète d'un document n'est pas une duplication de contexte à corriger.

L'activité replie le détail de chaque opération. Un travail sans outil affiche son objectif attesté et le fait qu'aucune consultation n'a eu lieu. Le fait d'allocation distingue ressource initiale, maintien et proposition admise.

Le titre replié identifie l'objet lorsque la source est connue. L'objectif cognitif long reste entier dans le détail. Le fait d'allocation visible vient de la projection publique, pas d'un code filtré par l'API. L'effort proposé affiché est celui de l'admission ou du refus concerné. Une autre proposition du tour ne lui est pas associée.

## ÉTAT COURANT — 15/12/2026 — restitution séparée du rattachement

La qualification de rattachement n'est plus la réponse au Pilote. Elle reste comptée. Le traitement métier suit, et un COMPLETE sans texte métier n'est plus déclaré réussi. Le détail FinOps reprend la période, le projet et le modèle de la synthèse. Les deux tours LIVE précédents étaient des rattachements à contenu vide, pas une preuve de réponse.

## ÉTAT COURANT CANDIDAT — 15/12/2026 — ensemble 3 local, non publié

Candidat construit sur `5cdf5c0d7857485fd8df24bb905c8f5d23be4760`. Build DEV servi `3kF9MnD8vWo9Ljju7ALUx`, port 3100, schéma 033. Source `815d584a5a3f3a4286b148f15aeebf72857595a4`. Retour arrière : `LAgowTj62v4Q-czFB5ZGl`. Le build de retour arrière `LAgowTj62v4Q-czFB5ZGl` est conservé hors du répertoire servi. RECETTE non modifiée. Version `0.0.0-dev`. NO RELEASE.

Allocation : un travail nominal v0.2 démarre sur Luna medium. Une qualification qui continue et propose un couple différent est admise avant le segment suivant du même tour. Une réponse complète ne relance pas. Une proposition d'effort seul est tracée et appliquée. Un couple refusé sans maintien suspend le travail, sans appel fournisseur et sans substitution. La cause du Luna observé depuis le 9 décembre est le défaut opérationnel Luna-first déjà en place, plus l'arrêt systématique après un segment. `continueWork = false` est déjà présent dans `7d4e83af` ; il est introduit le 4 décembre par `2611d9372`. Le merge de délégation `8bd4c59f` ne l'introduit pas. Le catalogue v0.2 est inchangé depuis la référence du 8 décembre. Les usages Terra et Sol antérieurs correspondent au défaut `legacy_sol` ou à un autre chemin, pas à une escalade adaptative démontrée.

FinOps : la quatrième carte affiche la complétude des estimations, plus le recensement des requêtes à 100 %. Un modèle `UNVERIFIED` n'est plus traité comme modèle appliqué dans les filtres. Les opérations connues ont un libellé fonctionnel. La page est bornée à 1 358 px. Le moteur de coût n'est pas reconstruit.

Preuves déterministes ciblées : 52 tests PASS sur les suites d'allocation, de continuité, de refus, de projection et de conduite C16. Qualification naturelle LIVE non lancée : GO d'émission Morris requis. B2 reste OPEN. Réception Morris non prononcée.

## ÉTAT COURANT CANDIDAT — 15/12/2026 — DELIV-2026-12-15-TRA01-LIVE-ACCEPTANCE-DICTATION-RESTORE

**TRA-01 ensemble 2 — MORRIS FINAL ACCEPTANCE WITH RESERVES (DEV)** ; [source de réception](https://github.com/mcleland147/sfia-workspace/commit/10aba7bcc7dd1a26e491b15fb8e48003daacc3b6), BUILD_ID `EVg2G8B15XPmywuvspghK`, [handoff clôture](https://github.com/mcleland147/sfia-workspace/blob/95e9abc4f2ef0680298b814fdd7997baa8a1e153/sfia-review-handoff/latest-chatgpt-review.md). Rendu reçu : titre métier contextualisé, chronologie sans triple répétition, historique extérieur, modèle/effort admis visibles. Durées : borne transactionnelle ; API détaillée et historique à harmoniser. Candidat ultérieur dictée conserve l'activité LIVE.

**Incident dictée — rétabli fonctionnellement DEV et RECETTE, retours Morris du 15/12.** Cause : masquage ws via module natif bufferutil vide dans bundle Next ; `WS_NO_BUFFER_UTIL=1` chargé avant Node sur chaque lane et `SFIA_COMPOSER_DICTATION=1` conservé. Aucun rebuild ni promotion pour la correction configurationnelle. [Preuve bundle et UAT DEV / livraison RECETTE](https://github.com/mcleland147/sfia-workspace/blob/aa7e87c44f63c0e0e92367ba946c859057bcc99f/sfia-review-handoff/latest-chatgpt-review.md), blob `7cda83ec84c7cef28bc8845a92942c0c0e17de0c`. Une transcription DEV réelle avec session annulée, une observation, coût estimé partiel ; RECETTE transcription confirmée par Morris après le handoff, trace terminale non encore collectée. Enveloppe bornée retirée DEV, absente RECETTE selon Cursor. Retour arrière configurationnel propre à chaque lane et même build ; aucun changement de données ou de schéma pour la réparation.

| Lane | Source servie rapportée | BUILD_ID / accès | Schéma / dernier PID rapporté |
|---|---|---|---|
| DEV | [`8c04f9b9`](https://github.com/mcleland147/sfia-workspace/commit/8c04f9b9cfab7d80ebb3f0902e96fa159750e6bb) ; arbre web `29386db30a50f94b6b655f1a815a0ba1cc955ed1` | `LAgowTj62v4Q-czFB5ZGl` / 3100 | 033 / 55699 |
| RECETTE | [`31c98231`](https://github.com/mcleland147/sfia-workspace/commit/31c982319230c38560a4b65e46d7a6f1978c0ec6) ; candidat antérieur à TRA-01 | `3gfTFBfm5MbMCKmnkIlks` / 3200 | 032 / 52675 |

Les deux builds restent inchangés après la correction configurationnelle ; `0.0.0-dev`, aucun STABLE. Identités et configuration effective rapportées par Cursor dans le [handoff du 15/12](https://github.com/mcleland147/sfia-workspace/blob/aa7e87c44f63c0e0e92367ba946c859057bcc99f/sfia-review-handoff/latest-chatgpt-review.md), non réobservées directement par ChatGPT. Source Git et handoffs relus ; Git local NON OBSERVÉ.

**TRA-01 IN PROGRESS — CANDIDATE ONLY / NOT MERGED / GLOBAL ACCEPTANCE NOT PRONOUNCED.** Ensemble 1 IMPLEMENTED WITH RESERVES ; ensemble 2 MORRIS FINAL ACCEPTANCE WITH RESERVES (DEV) ; dictée DEV et RECETTE rétablies fonctionnellement (retours Morris) ; ensemble 3 NOT STARTED ; qualification intégrée NOT RUN. B1/B2 OPEN ; N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

[Suivi consolidé, détail des preuves et réserves](chantiers-actifs/observabilite-et-finops/suivi-construction.md). Consolidation documentaire directe sous GO Morris sur branche candidate, base `51c45be5afd4dfda502d8ca39c0b08968e6748e9`. Les entrées ci-dessous constituent l'historique et ne représentent plus le dernier état. Aucun nouveau build, runtime, test, PR, merge, release ou adoption par ce commit.

## ÉTAT COURANT — 15/12/2026 — dictée livrée sur DEV, REAL réservé

Le contact fournisseur n'est plus déduit de l'acceptation de `session.updated`. Un refus explicite est un contact confirmé et une session échouée. Une tentative sans réponse attestée reste incertaine. Un buffer non envoyé n'est pas un coût connu. Source servie `8c04f9b9cfab7d80ebb3f0902e96fa159750e6bb`. Arbre web `29386db30a50f94b6b655f1a815a0ba1cc955ed1`. BUILD_ID `LAgowTj62v4Q-czFB5ZGl`. DEV `http://127.0.0.1:3100`, écoute pid 28671. Le micro est proposé. Aucune session fournisseur ouverte dans ce cycle. L'enveloppe `SFIA_DICTATION_PROOF_ENVELOPE` n'est pas armée. `SFIA_COMPOSER_DICTATION=1` conservé. RECETTE pid 39419, source `31c982319230c38560a4b65e46d7a6f1978c0ec6`, schéma 032, non modifiée. Version `0.0.0-dev`. NO RELEASE. REAL NOT PROVEN.

## ÉTAT COURANT — 14/12/2026 — clôture conversationnelle livrée

La durée d'une réponse est posée au moment où le tour est durablement clos, et seulement si cette clôture est appliquée. Source servie `10aba7bcc7dd1a26e491b15fb8e48003daacc3b6`. Arbre web `691368e4728b14e5d319baf629447d33107bfd6b`. BUILD_ID `EVg2G8B15XPmywuvspghK`. DEV `http://127.0.0.1:3100`. Le rendu d'activité reçu par Morris est conservé. Schéma 033. Version `0.0.0-dev`. NO RELEASE. RECETTE non modifiée. Ensemble 3 NOT STARTED. Réception finale Morris NOT PRONOUNCED.

## ÉTAT COURANT — 14/12/2026 — correctifs résiduels, candidat local

Le modèle admis redevient visible dans le détail public. L'historique conserve les finalités successives. La durée terminale s'appuie sur l'objectif clos, pas sur le bail. Candidat local, non poussé. DEV servi inchangé : source `2ebe9c7ec2a4b38f0df1afe102f900aab227817c`, BUILD `1h6RG4XpOvrNKDfa2gFVf`. RECETTE pid 39419. Aucune invocation. Schéma 033. Version `0.0.0-dev`. NO RELEASE. Ensemble 3 NOT STARTED. Réception Morris NOT PRONOUNCED.

## ÉTAT COURANT — 14/12/2026 — consolidation UX livrée sur DEV

Le bandeau n'affiche qu'une fois la finalité courante. La chronologie garde les opérations précédentes. L'historique fermé, hors de la bulle, indique la durée et l'état du tour avant son ouverture. Source servie `2ebe9c7ec2a4b38f0df1afe102f900aab227817c`. Arbre web `fc0cd01a0eea4a301ef64600c3f2c52d812f4db9`. BUILD_ID `1h6RG4XpOvrNKDfa2gFVf`. DEV `http://127.0.0.1:3100`. Aucune invocation ajoutée. `stream: false`. Schéma 033. Version `0.0.0-dev`. NO RELEASE. RECETTE non modifiée. Tours Notion non modifiés. Réception Morris NOT PRONOUNCED.

## ÉTAT COURANT — 14/12/2026 — alignement UX de l'activité Nora

Le bandeau reprend la structure des trois maquettes : anneau, titre, description distincte, chronologie, ressources en bas. L'historique est sous la bulle, pas dedans. Aucune invocation ajoutée. `stream: false` inchangé. Candidat local, non poussé. DEV publié inchangé : source `bd67d50f5491f080339a7d9b4669260cc9a22051`, BUILD `Z-tsjH6ixwt-XmnC5pQ_M`, pid 13022. RECETTE pid 39419. Tour Notion `tcmd_34aa84c7-2248-42bb-b026-cbf7e120577a` non modifié. Version `0.0.0-dev`. NO RELEASE. Schéma 033. Ensemble 3 NOT STARTED. Réception Morris NOT PRONOUNCED.

## ÉTAT COURANT — 14/12/2026 — finition produit de l'activité Nora

Le bandeau n'affiche plus « Orientation du travail » tant que Nora n'a pas exprimé une finalité. Une allocation n'est plus une mission. Après la réponse, une seule entrée « Activité de cette réponse » reste dans le message. Source servie `bd67d50f5491f080339a7d9b4669260cc9a22051`. Arbre web `5fea33f0bcb6eefb826e7519911f93f4c7c4a2cc`. BUILD_ID `Z-tsjH6ixwt-XmnC5pQ_M`. DEV `http://127.0.0.1:3100`. La finalité d'un parcours sans outil n'est pas disponible pendant l'invocation `stream: false`. Aucune invocation ajoutée. Tour Notion `tcmd_aa7fbc4e-823f-4c03-9da2-b70789836df3` non modifié. Version `0.0.0-dev`. NO RELEASE. Schéma 033. RECETTE pid 39419. Ensemble 3 NOT STARTED. B1/B2 OPEN. N08 NOT RUN. Réception Morris NOT PRONOUNCED.

## ÉTAT COURANT — 14/12/2026 — E5 continuité de session

Une lecture en échec de session n'est plus traitée comme un tour absent. Le clic « Vérifier et reprendre » ne renvoie plus le message lorsque la réponse est 401, 403 ou une dépendance indisponible. Source servie `7c901bbb1c10c618abc81f37c4567a86403cbb76`. Arbre web `8f615ba530a77df08be5407a4e46381f591d6df0`. BUILD_ID `rVrfpXObe3g4KMWlKNQHs`. DEV `http://127.0.0.1:3100`, pid 60860. L'incident de 18h57 n'a pas persisté de message ni lancé Nora. Version `0.0.0-dev`. NO RELEASE. Schéma 033. RECETTE pid 39419. Réception Morris NOT PRONOUNCED.

## ÉTAT COURANT — 14/12/2026 — TRA-01 activité LIVE, qualification bornée

Finition F1 à F6 sur `feat/next-observability-finops`. Source servie `df55e64c4793d43c40c2c9aa201355eb7d582ef1`. Arbre web `a795629634667afbeec51f55dbad483c96c4ef2e`. BUILD_ID `2VT4T-wwt65YvrPUtkcBq`. DEV `http://127.0.0.1:3100`, pid 45200. La finalité est ajoutée avant la conversion SDK des outils de lecture. Le drainage terminal n'est plus ignoré. Un agrégat incomplet conserve sa limite de couverture. Deux tours LIVE sur le projet Adaptive S3 : `tcmd_eb5245f6-e6d7-4913-80a8-98352349ff27` et `tcmd_3798f73f-54f7-4efd-910c-1f908d04eccb`. Contributions observées : 81590 tokens d'entrée et 2398 tokens de sortie. Aucun plafond monétaire imposé par le ledger. Aucune mission spécialisée exercée. Version `0.0.0-dev`. NO RELEASE. Schéma 033. RECETTE pid 39419. Ensemble 3 NOT STARTED. B1/B2 OPEN. N08 NOT RUN. Réception Morris NOT PRONOUNCED.

## ÉTAT COURANT — 14/12/2026 — TRA-01 activité LIVE, complétion

Complétion de l'activité LIVE sur `feat/next-observability-finops`. Source servie `a4d33f3d7f1d372cae3f92086a1af18b0f13618d`. Arbre web `26b18695d19cff7bc20b336e41b398d835f72ceb`. BUILD_ID `RGZLQhqtvdhyb1qNdudNQ`. DEV `http://127.0.0.1:3100`, pid 24427. La finalité d'un outil de lecture est facultative et retirée des arguments métier. L'historique draine les pages. Le bandeau compte les sources et les consultations séparément. Un agrégat sans les deux côtés mesurés ne remplace pas une contribution certaine. Version `0.0.0-dev`. NO RELEASE. Schéma 033 inchangé. RECETTE pid 39419, port 3200. LIVE/REAL NOT PROVEN. B1 et B2 ouverts. N08 NOT RUN. Ensemble 3 NOT STARTED. Réception Morris NOT PRONOUNCED.

## ÉTAT COURANT — 14/12/2026 — TRA-01 activité LIVE

Activité LIVE de Nora sur `feat/next-observability-finops`. Source construite `538fcc04beaa9b7e96c5a4bba78eb64044d63412`. Arbre web `9d210c898282f2cf2b508350b4a25e29485e6d48`. BUILD_ID `gR4nS-ryerTiE0_G3HkCW`. DEV `http://127.0.0.1:3100`, pid 94325. Un agrégat sans mesure ne remplace plus une contribution native certaine. Le bandeau reste fermé jusqu'à « Activité détaillée ». L'historique de réponse utilise la même projection. Les lectures d'activité sont paginées. Version `0.0.0-dev`. NO RELEASE. Schéma 033 inchangé. RECETTE pid 39419, port 3200. B1 et B2 restent ouverts. N08 NOT RUN. Réception Morris NOT PRONOUNCED.

## ÉTAT COURANT — 14/12/2026 — TRA-01 intégrité comptable

Correctif C1–C3 sur `feat/next-observability-finops`. Source construite `5fa6c1630fddbf1404d42a002cb04209a70c0c6d`. Arbre web `4378f64b99db0d3e6a2ed04989082224e1cab6db`. BUILD_ID `l4s5Yf2ZMEcOvLze2Oaqr`. DEV `http://127.0.0.1:3100`, pid 47397. Un détail partiel ne remplace plus un agrégat fiable. Nora lie son périmètre avant l'émission. Une recherche WEB restaure le périmètre du parent. Les totaux de tokens et de coût restent partiels lorsqu'une limite non résolue est portée par un détail. Schéma 033 inchangé. Version `0.0.0-dev`. NO RELEASE. RECETTE pid 39419, port 3200. B1 et B2 restent ouverts. N08 NOT RUN.

## ÉTAT COURANT — 14/12/2026 — TRA-01 ensemble 1, consolidation

Consolidation des écarts E1 à E6 sur `feat/next-observability-finops`. Source construite `32e9c79acb8e46af00a231175170e7f2b8bf2bb8`. Arbre web `5fab1ebff0a26ced34d85ce6741acc30ab7236c3`. BUILD_ID `o07HSRYd0P7Sa0hxMq3FB`. DEV `http://127.0.0.1:3100`, pid 27908. Schéma `033_provider_usage_accounting_scope`, aucune nouvelle migration. Version `0.0.0-dev`. NO RELEASE. Chaque recherche WEB a son propre périmètre. Une seule représentation additive par périmètre, écrite sous verrou de transaction. Un agrégat ambigu reste hors des totaux, et sa limite reste visible. La sauvegarde d'avant migration a été restaurée sur une base isolée puis supprimée : 2398 observations, schéma sans les colonnes 033. DEV et RECETTE n'ont pas été restaurés. RECETTE pid 39419, port 3200. B1 et B2 restent ouverts. Activité LIVE et refonte Consommation non construites. N08 NOT RUN.

## ÉTAT COURANT — 14/12/2026 — TRA-01 ensemble 1, socle

Socle de traçabilité et de FinOps sur `feat/next-observability-finops`. Source construite `eb6b5c916bdefb3b32ddead6566fd05c85e73d3e`. Arbre web `d5185ecca386564925c44621b2e8b31581dcd162`. BUILD_ID `LDE1upXkEsj2fahHtGYI3`. DEV `http://127.0.0.1:3100`, pid 6738. Migration additive `033_provider_usage_accounting_scope` appliquée à DEV et à `sfia_next_e2e`. 2398 observations DEV conservées, sans rôle inventé. RECETTE non migrée, port 3200, pid 39419. Version `0.0.0-dev`. NO RELEASE. Schéma 033. B1 et B2 restent ouverts. Activité LIVE et refonte Consommation non construites. N08 NOT RUN.

## ÉTAT COURANT — 14/12/2026 — Réception DEV de la fiabilisation avant N08

**FIABILISATION PRE-N08 — MORRIS FINAL ACCEPTANCE WITH RESERVES (DEV) — INTEGRATION AUTHORIZED, NOT YET MERGED.** Le 14/12/2026 Morris a contrôlé le candidat DEV et déclaré le résultat satisfaisant sans ajout. A1/A2/A3 reçus fonctionnellement ; aucune capture indépendante ni recette RECETTE nouvelle attestée. GO explicite de consolidation documentaire sur la branche candidate, intégration Git, livraison, PR, CI, merge et post-merge, sous gates techniques SFIA/ENV-01 ; pas de GO STABLE, release, adoption ni construction TRA-01/N08 par anticipation.

[candidat DEV f14ef8ad](https://github.com/mcleland147/sfia-workspace/commit/f14ef8ad27d0f66ba702e97932302bc962921b91), arbre web `4ab502da047d2de160f64f8673f2baa2f43a244e`, BUILD_ID `Xc8THL_DddXgxf6Gs5BO3`, DEV port 3100/PID 24705 rapportés, schéma 032, version 0.0.0-dev / NO RELEASE ; [handoff FULL](https://github.com/mcleland147/sfia-workspace/blob/925ca9626140ba4317a9a69a805f1ab7764d3902/sfia-review-handoff/latest-chatgpt-review.md), SHA `925ca9626140ba4317a9a69a805f1ab7764d3902`, blob `5b34e3f2f1015634d54f0de539e109ae390ef7ef`, 415 lignes relues. 19 tests ciblés, typecheck du delta, lint et build PASS rapportés ; revue statique ChatGPT favorable. Aucun nouveau LIVE ni migration. RECETTE historique inchangée selon Cursor (3200/PID 48544) ; état local actuel NON OBSERVÉ.

B1 (entretien des sujets/synthèses) et B2 (allocation cognitive adaptative) restent NOT PROVEN / stand-by ; TRA-01 doit rendre visibles les propositions, admissions/refus, frontières et invocations, N08 qualifier le comportement. États exceptionnels AMBIGUOUS/CONFLICT/REQUIRES_REQUALIFICATION : libellé générique d'autorisation, limite de restitution sans modification des contrôles effectifs ; réserve mineure non bloquante, à réexaminer si usage pertinent. Couverture de navigation et états exceptionnels non exhaustive. Aucun claim de qualité cognitive LIVE, de clôture ML5/R5 ni d'adoption.

Les commits documentaires de réception ne changent pas le code servi. Intégration et livraison RECETTE à exécuter et vérifier par Cursor ; aucune PR/merge/promotion encore constatés. TRA-01 NOT STARTED ; N08 NOT RUN.

## ÉTAT COURANT — 14/12/2026 — Livraison RECETTE de la fiabilisation

Morris a reçu le candidat DEV `f14ef8ad` avec réserves. La RECETTE sert le même arbre web `4ab502da`, construit depuis le checkout documentaire `31c982319`. BUILD_ID `3gfTFBfm5MbMCKmnkIlks`. Port 3200. PID 39419. Lane RECETTE. Schéma `032_human_expression_anchor`. Version `0.0.0-dev`. NO RELEASE. Données mesurées avant et après : 34 projets, 1039 messages, 7 qualifications, qualification historique 6175 caractères. Sauvegarde `recette-before-reliability-20261214-111800.dump`, SHA-256 `539f3bc77a65d0eb61c0b9b52279e76b153526271ce5fd6ee00d664745844aee`. Restauration non exécutée. B1 et B2 restent ouverts. TRA-01 NOT STARTED. N08 NOT RUN.

## ÉTAT COURANT — 14/12/2026 — Finition de la fiabilisation avant N08

Le badge d'une décision d'exécution suit l'état du mandat, et la version du contrat reste visible à côté du résumé. La carte du cycle actif n'affiche plus de ligne de finalité. Les acquis montrés sont ceux du Journal. B1 et B2 restent en attente, non résolus. Version `0.0.0-dev`. NO RELEASE. Schéma `032_human_expression_anchor`. Aucune migration. RECETTE non modifiée. TRA-01 NOT STARTED. N08 NOT RUN.

## ÉTAT COURANT — 14/12/2026 — Fiabilisation du produit avant N08

Les trois projections métier sont corrigées sur la branche `fix/next-product-reliability`. Une autorisation d'exécution affiche le contrat réellement décidé, et un mandat déjà réalisé n'est plus dit en vigueur. Les acquis courants du Journal apparaissent dans le cycle actif. Les consultations récentes ne montrent plus d'identifiant technique. La capitalisation D4 et l'allocation Terra ne sont pas des pannes de persistance : des acquis ont encore été écrits le 13 décembre, et Terra a été demandé jusqu'au 9 décembre. Version `0.0.0-dev`. NO RELEASE. Schéma `032_human_expression_anchor`. Aucune migration. RECETTE non modifiée. N08 NOT RUN. TRA-01 NOT STARTED.

## ÉTAT COURANT — 14/12/2026 — N07 intégration Git et CI post-merge

**N07 ACCEPTED WITH RESERVES — MORRIS FINAL ACCEPTANCE — INTEGRATION COMPLETE — MERGED ON MAIN — POST-MERGE CI PASSED.** [PR #705](https://github.com/mcleland147/sfia-workspace/pull/705), merge `565bf7a3826eb83959bd39c48cf08c2925111487`, HEAD PR `6bf97738929a7dbb7f1e84958a97ff472133fab5`, ancien main `3532536d2a224611e99ea77f83d17d3880c1f7ca`. 39 commits, 62 fichiers Next ; zéro fichier différent HEAD PR/merge. [CI PR Next](https://github.com/mcleland147/sfia-workspace/actions/runs/49182756030) et [CI historique](https://github.com/mcleland147/sfia-workspace/actions/runs/49182755896) SUCCESS ; [CI post-merge Next](https://github.com/mcleland147/sfia-workspace/actions/runs/49183305639) SUCCESS, 5/5 jobs, Required Gate inclus. RECETTE reçue b32517a5 / BUILD_ID 0s1_WdjA4fo4UekEBeRZ2 / port 3200 / schéma 032, version 0.0.0-dev ; seuls 11 documents diffèrent du merge. Aucun nouveau LIVE, aucune modification runtime/DB, aucune promotion. Git local post-merge NON OBSERVÉ. N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

[Suivi N07 §14](chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-travaux-bilan-realisation.md). Aucun nouveau build ni release.

## HISTORIQUE — 14/12/2026 — N07 réception globale Morris

**N07 ACCEPTED WITH RESERVES — MORRIS FINAL ACCEPTANCE.** Candidat RECETTE reçu [b32517a5](https://github.com/mcleland147/sfia-workspace/commit/b32517a53a0293bb3ca934e330e56790505ecaec), arbre web 4c2ddb9931707913885d31ea20c457b5e9bb6bf9, BUILD_ID 0s1_WdjA4fo4UekEBeRZ2, port 3200, PID 48544 rapporté, next start, schéma 032, version 0.0.0-dev. [Handoff cycle 4](https://github.com/mcleland147/sfia-workspace/blob/0caebb1cbb4a0da763ce09e74c87c00296e52da6/sfia-review-handoff/latest-chatgpt-review.md), blob 5e81e0725424339dbf1246d9c12a9fe3a5c6467a. Menu secondaire PASS, alignement Consulter PASS selon Morris ; VIS-04 CLOSED. Cycle 4 : 15 tests ciblés et 20 PG PASS, typecheck source du delta, lint ciblé, build PASS rapportés. Pas de nouveau LIVE ni de migration. Réserves acceptées : [registre §31](chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md) ; [suivi N07 §13](chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-travaux-bilan-realisation.md). Sauvegarde 2 883 201 octets, SHA256 85c7c7601894ee53e7703ffed3206782972161b3904190a9bc6fac345f4095d0, 414 entrées ; restauration non exécutée. Le commit documentaire ne constitue pas un nouveau build ou une promotion. Intégration Git en attente ; N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## ÉTAT COURANT — 14/12/2026 — N07 cycle 4, qualification intégrée

Morris a reçu le cycle 3 et le lot B avec réserves. Ce cycle aligne les boutons Consulter de l'inventaire et fait tenir les cinq accès de section sur une ligne à la largeur normale de Travail. Une consultation n'est retirée des sources complémentaires que pour l'identité rapprochée, empreinte comprise. Le rapport SDK et le handoff ne sont pas présentés comme la pièce consultée lorsque l'empreinte de contenu détenue diverge. Version `0.0.0-dev`. NO RELEASE. STABLE NOT AVAILABLE. Schéma `032_human_expression_anchor`. Aucune migration.

## ÉTAT COURANT — 13/12/2026 — N07 identité des pièces et menu de sections

Une consultation n'est rattachée à une pièce que si l'identité détenue correspond. Une lecture partielle reste partielle. Le menu des sections occupe la largeur du panneau, et la dernière section est reconnue en bas du document. Version `0.0.0-dev`. NO RELEASE. La réponse cognitive déjà observée sur Procura n'est pas rejouée.

## ÉTAT COURANT — 13/12/2026 — N07 finition de lecture et livraison RECETTE

Le texte du bilan utilise la largeur du panneau. La navigation des sections reste visible pendant la lecture. L'arborescence est plus légère. Les tests sans déclaration structurée ne sont plus présentés comme une absence de test. Les futurs bilans reçoivent une consigne de rédaction plus structurée, sans changement du contrat de sortie. Version `0.0.0-dev`. NO RELEASE.

## ÉTAT COURANT — 13/12/2026 — N07 régularisation UX et livraison RECETTE

Une production n'est ouverte que si le dépôt, le chemin et le commit forment une seule identité. Les fichiers observés ne sont plus comptés comme des documents métier. Les références de Nora ne sont plus des lignes de tests. Version `0.0.0-dev`. NO RELEASE. L'identité servie en RECETTE est celle du commit de cette livraison.

## ÉTAT COURANT — 13/12/2026 — N07 lot UX/UI, RECETTE non promue

Le bilan se lit dans un seul panneau : en-tête et onglets restent hors du défilement du contenu. L'analyse garde la synthèse, quatre sections séparées et le Markdown de Nora. Les livrables métier se distinguent des restitutions techniques. Le contrat s'ouvre dans une fenêtre de consultation, sans remplacer le bilan ni réduire la visionneuse. Version `0.0.0-dev`. NO RELEASE. RECETTE reste au candidat précédent tant qu'un GO de promotion n'est pas donné. UX de session authentifiée encore à confirmer par Morris.

## ÉTAT COURANT — 13/12/2026 — N07 régularisation du lot A et livraison RECETTE

Une erreur de permission sur un fichier d'espace n'est plus lue comme une absence historique. La phrase d'enregistrement du bilan est un résultat Studio, distinct du texte de Nora, et elle n'apparaît qu'avec la réponse terminale. Les références portées par Nora ne sont plus présentées comme des tests. Une production Git identifiable s'ouvre à son commit. Une lecture de pièce lancée sur une tentative ne s'affiche plus sur une autre. Version `0.0.0-dev`. NO RELEASE. UX-01 à UX-05 restent ouverts. Cycle 4 non ouvert. L'identité exacte servie en RECETTE est celle du commit de cette livraison, consignée dans le Review Pack.

## ÉTAT COURANT — 13/12/2026 — N07 lot technique, sans finition visuelle

Ouvrir un projet réutilise les contrôles de bilan dans la même requête, au lieu de relire chaque message séparément. Consulter le bilan ne recharge plus toute la page. La réponse terminale ne cumule plus « non enregistré » et « enregistré ». L'outil de Nora demande une analyse de fond, distincte de la synthèse. Les déclarations jointes au bilan apparaissent à côté des tests, sans être prises pour des vérifications. Version `0.0.0-dev`. NO RELEASE. RECETTE non promue. UX-01 à UX-05 restent ouverts. Cycle 4 non ouvert.

## ÉTAT COURANT — 13/12/2026 — N07 consolidation finale et livraison RECETTE

Un fichier d'espace n'est restitué que si la tentative source, le dépôt courant et l'empreinte encore lisible concordent. Une ancienne référence sans tentative source reste restreinte. Résultats ouvre le contrat exact avec le lecteur existant. Travail consulte les mêmes onglets et les mêmes pièces. Une requête réutilise les résolutions et l'indique dans Server-Timing, sans cache durable. Version `0.0.0-dev`. NO RELEASE. Cycle 4 non ouvert.

## ÉTAT COURANT — 13/12/2026 — N07 consolidation des cycles 1 à 3

La lecture d'un bilan ne recalcule plus deux fois les sources dérivées et ne renvoie pas le texte lorsqu'elle est restreinte. Une même requête réutilise la résolution GitHub. Le suivi lit l'enveloppe `{ reading }` : un bilan existant propose Consulter, pas Demander. Travail ouvre la même projection que Résultats. Une décision et une trajectoire consultées ne sont plus des références inconnues. Version `0.0.0-dev`. NO RELEASE. RECETTE non modifiée. Cycle 4 non ouvert.

## ÉTAT COURANT — 13/12/2026 — N07 restitution du bilan et intégration visuelle

Les références `d8:` déjà enregistrées sont résolues vers le contrat, le rapport SDK, le Review Handoff ou la production détenue, avec les contrôles existants. Le préfixe n'autorise rien. Une référence inconnue reste restreinte. Le panneau de résultats reprend la hiérarchie du wireframe. Le registre n'a plus Consulter le bilan. Le suivi place une seule action bilan à droite. Demander le bilan prépare un brouillon éditable, sans envoi. Version `0.0.0-dev`. NO RELEASE. Cycle 3 non reçu.

## ÉTAT COURANT — 13/12/2026 — N07 remédiation UX, diagnostic sans correction fonctionnelle

Résultats n'empile plus l'ancienne lecture sous le bilan canonique. Les pièces originales restent proposées sans bilan enregistré. Travail garde son titre et un rattachement léger. Le suivi ne propose plus deux actions vers le même objet. L'activité traduit les noms d'outils. Le masquage du tour Procura `tcmd_8d159254` est diagnostiqué et non corrigé. Version `0.0.0-dev`. NO RELEASE. Cycle 3 non reçu. Cycle 4 non ouvert.

## ÉTAT COURANT — 13/12/2026 — N07 livré en RECETTE pour validation Morris

RECETTE sert `3592043f2` sur http://127.0.0.1:3200, build `XUY4B3TKHekRUKiJqn0ri`, processus 13069. Les données Procura sont inchangées. Une réponse qui dépend d'un bilan restreint est masquée en entier. Une pièce ouverte reste liée à sa réalisation. La validation fonctionnelle et visuelle reste à Morris. NO RELEASE.

## ÉTAT COURANT — 13/12/2026 — N07 cycle 3, finalisation du parcours

Le message annonce le bilan et porte une référence stable vers la tentative. La visionneuse de Travail lit cette référence. Un droit retiré retire les textes du bilan du message conservé. Résultats n'affiche pas la lecture d'une autre tentative. Version `0.0.0-dev`. NO RELEASE. Validation visuelle humaine encore attendue. Cycle 4 non ouvert.

## ÉTAT COURANT — 13/12/2026 — N07 cycle 3, parcours du bilan

Le socle du cycle 2 est reçu avec réserves. La lecture du bilan protège les sources Git, documents et contrats réellement consultés, y compris à travers un bilan antérieur. Le bail expiré redevient prenable parce que la fixture ne réouvre plus une restitution déjà close. Le Pilote consulte le même bilan depuis Résultats, avec trois onglets, et peut demander à Nora de l'établir depuis le suivi sans lancer Cursor. Version `0.0.0-dev`. NO RELEASE. Réception du cycle 3 non prononcée. Cycle 4 non ouvert.

## ÉTAT COURANT — 13/12/2026 — N07 cycle 2, finalisation ciblée

L'écriture relit l'admission stockée sur le tour. Une admission absente, divergente ou hors périmètre ne produit pas de bilan. Un effet déjà enregistré reste identifiable lorsque son texte est retiré. Les sources consultées suivent la création, le complément et la rectification. Une source complémentaire devenue inaccessible retire le texte dérivé sans effacer la ligne. La lecture du bilan et de ses livrables part du Pilote, du projet et de la tentative. Version `0.0.0-dev`. NO RELEASE. Réception non prononcée. Cycle 3 non ouvert.

## ÉTAT COURANT — 13/12/2026 — N07 cycle 2, régularisation finale

L'écriture du bilan correspond à l'opération admise dans le tour. Un rejeu retrouve l'effet déjà commis sans le réécrire. Un bilan du candidat précédent, porteur des anciens marqueurs, n'est pas lu comme un jugement. Une lecture de handoff dépasse 300 000 caractères par les pages et l'extension existantes. Version `0.0.0-dev`. NO RELEASE. Réception non prononcée.

## ÉTAT COURANT — 13/12/2026 — N07 cycle 2, régularisation

Le bilan reste dans la ligne D8. Une ligne porteuse n'est pas une qualification : le marqueur `STUDIO_JUDGMENT:ABSENT` distingue l'absence de jugement d'un INDETERMINATE historique. L'écriture est tenue par le jeton du tour. Un complément rejoué après rectification ne se duplique pas. La lecture d'une section suit la page de 64 000 caractères. Version `0.0.0-dev`. NO RELEASE. Réception non prononcée.

## ÉTAT COURANT — 13/12/2026 — N07 cycle 2, bilan canonique

Nora peut enregistrer un bilan par tentative, le compléter et le rectifier, sans verdict Studio. L'extension d'une restitution suit l'empreinte et l'offset réellement lus. Un handoff n'est plus incomplet pour un titre libre. Version `0.0.0-dev`. NO RELEASE. Le SHA est celui du commit de ce lot. Réception non prononcée.

## ÉTAT COURANT — 13/12/2026 — N07 cycle 1, régularisation de la consultation

L'extension de lecture exige une limite constatée sur la source. La pagination garde l'identité quand le texte et les métadonnées partagent le budget. Les index et les lectures débitent le solde partagé. Version `0.0.0-dev`. NO RELEASE. Le SHA de ce candidat est celui du commit de ce lot. Réception non prononcée.

## ÉTAT COURANT — 13/12/2026 — N07 cycle 1, autonomie de consultation

Nora peut, dans la conversation ordinaire, lire une réalisation pertinente, une décision et la trajectoire retenue ou proposée. L'enveloppe initiale reste 300 000 caractères. Une page supplémentaire est accordée seulement sur demande, et la consommation la compte. Version `0.0.0-dev`. NO RELEASE. Le SHA de ce candidat est celui du commit de ce lot. Le bilan N07 n'est pas persisté. Réception non prononcée.

## ÉTAT COURANT — 13/12/2026 — clôture N05–N06, intégration Git vérifiée

**N05 ACCEPTED WITH RESERVES — N06 ACCEPTED WITH RESERVES — INTEGRATION COMPLETE — MERGED ON MAIN — POST-MERGE CI PASSED.** N07 READY FOR SCOPING / NOT OPENED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

[PR #703](https://github.com/mcleland147/sfia-workspace/pull/703) mergée par merge commit classique sous GO Morris ; ancien main `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`, HEAD PR `45a0f8eb53cb3fd8efbfe8fe9e8294e2869be7a9`, merge `6665dfc74bc50802b3975950844f5a53de8cc689`. 55 commits, 89 fichiers exclusivement Next ; comparaison HEAD PR/merge : zéro fichier différent, candidat dans l'ascendance. [CI PR Next](https://github.com/mcleland147/sfia-workspace/actions/runs/49052066036) et [CI historique](https://github.com/mcleland147/sfia-workspace/actions/runs/49052066064) SUCCESS ; [CI post-merge Next](https://github.com/mcleland147/sfia-workspace/actions/runs/49052946234) SUCCESS, 5/5 jobs dont Required Gate, intégrité technique, fonctionnelle/données et navigateur (entrée/refus de connexion opérateur). Les contrôles TypeScript actifs, lint, build et tests déterministes passent ; pas de claim de résolution du tsc global hors contrôles actifs, ni de nouvelle preuve métier LIVE.

Candidat RECETTE reçu `fe90fc85f78f63b28f8304b36d36c40509042930`, BUILD_ID `CFfpaMBzm6E9HZ0O0Z2fd`, port 3200, schéma 032, version 0.0.0-dev ; seuls sept documents diffèrent entre ce SHA et le merge. [Handoff de promotion](https://github.com/mcleland147/sfia-workspace/blob/d9b32d55ffb88ab8ce7c0a3072546030bee74489/sfia-review-handoff/latest-chatgpt-review.md). Aucun changement de runtime, DB, worktree ou suppression de branche réalisé par ChatGPT ; état local NON OBSERVÉ. La RECETTE reste attachée au SHA réellement livré, non au SHA de merge.

Clôture documentaire uniquement ; aucune nouvelle livraison, aucun nouveau delivery_id. Les entrées de promotion ci-dessous restent historiques et inchangées quant aux identités de runtime.

## HISTORIQUE — 13/12/2026 — réception N05–N06 avant intégration

Morris reçoit le candidat fonctionnel fe90fc85 avec réserves (RT01 PARTIAL PASS, RT02 PASS fonctionnel ; S4/S5 prouvés sur 33c4cb39). [Suivi §40](chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md). RECETTE port 3200, build CFfpaMBzm6E9HZ0O0Z2fd, DEV port 3100 inchangé selon Cursor. N07 prochaine capacité après intégration Git, ML5 OPEN, NO RELEASE, NOT ADOPTED.

## Livraisons RECETTE consolidées — 12–13/12/2026

Ces entrées complètent les historiques de construction ; les manifestes et procédures exactes sont dans les handoffs immuables. Les preuves locales sont rapportées par Cursor, revues par ChatGPT ; elles ne sont pas des observations locales indépendantes.

| delivery_id | SHA technique servi / arbre web rapporté | BUILD_ID / PID | Handoff |
|---|---|---|---|
| recette-ml5-d7ee47c5-20261212T154643Z | d7ee47c50eaa0afa68ae907fcf4ba34ec06bf31f / 498edf90919d6144ff8eb0fa4159a5bbae50c6d2 | ZXv-czGJ0corKYJr7uemN / 87118 | [c99921ec](https://github.com/mcleland147/sfia-workspace/blob/c99921ec54e3e185e6c5a03b21ab3d54b92ca06a/sfia-review-handoff/latest-chatgpt-review.md) |
| recette-ml5-33c4cb39-20261212T203139Z | 33c4cb396523defa52de4ac1e1b2e4cd33638304 / 3c3ccbbf40ecf408cd6a059416245fe535605639 | kaMb7HMwVkTSmHPAwUC6M / 99001 | [ac2cd3fc](https://github.com/mcleland147/sfia-workspace/blob/ac2cd3fc0dd78408aed514b3aa3ed39c0349b43d/sfia-review-handoff/latest-chatgpt-review.md) |
| recette-ml5-fe90fc85-20261213T003444Z | fe90fc85f78f63b28f8304b36d36c40509042930 / 9b2f0d15e62d9e87ea42922db40fa0ca04d7cafb | CFfpaMBzm6E9HZ0O0Z2fd / 43309 | [d9b32d55](https://github.com/mcleland147/sfia-workspace/blob/d9b32d55ffb88ab8ce7c0a3072546030bee74489/sfia-review-handoff/latest-chatgpt-review.md) |

- Base main commune c2fd6f0551ae396d07a6e1d108a7b906b1702a43 ; branche fix/next-governed-realization. RECETTE 127.0.0.1:3200 next start, PostgreSQL 5434 schéma 032_human_expression_anchor ; DEV PID 64071 / 3100 / base 5433 distincte rapportés. Pas de migration ni mise à jour des dépendances sur ces promotions. Modes Nora/Cursor LIVE, GitHub REAL configurés ; aucun appel métier dans les cycles de promotion. /login 200, /api/portfolio anonyme 401 rapportés ; navigateur authentifié non exercé lors des promotions. Isolation cookies non démontrée.
- Sauvegardes hors Git, pg_restore -l vérifié par Cursor, restauration DB NOT RUN : d7ee47c5 : ml5-20261212T154128Z-pre-d7ee47c5-from-85835e4f.dump, SHA-256 169b39e67dd82f89e0f65986f91ce4ea59c7403b4d5aa9ed0fcb40029cddb17d ; 33c4cb39 : ml5-20261212T203139Z-pre-33c4cb39-from-d7ee47c5.dump, SHA-256 69ecb4acb23113731789019231fd70c80bab5fda94060daece743d3a7d9a80f8 ; fe90fc85 : ml5-20261213T003444Z-pre-fe90fc85-from-33c4cb39.dump, 2 585 937 octets, SHA-256 327b6c949c455192a4e81ccd4c2d18fb6e2eb5b1e7e518b23f90028287169261. Répertoire /Users/morris/Projects/sfia-recette-backups/.
- Dernière promotion : 21 tentatives, 20 contrats, 36 décisions, 5 qualifications, 8 handoffs, 34 projets, 205 conversations identiques avant/après ; 13 empreintes résultats et contrats V2 S4/S5 conservés selon pack. Pas de DISPATCHED. Worktree servi /Users/morris/Projects/sfia-wt-next-recette-continuity-20261213. Premier rechargement agent en échec, second réussi ; rollback non nécessaire. Retour arrière disponible vers 33c4cb39 / kaMb7HMwVkTSmHPAwUC6M en restaurant script/plist sauvegardés puis LaunchAgent ; procédure exacte dans d9b32d55, aucune restauration DB automatique.
- Version technique 0.0.0-dev, candidate_version officielle NOT AVAILABLE, STABLE NOT AVAILABLE, tag N/A, NO RELEASE. GO de livraison distincts consommés. Réception fonctionnelle N05–N06 avec réserves validée par Morris le 13/12, pas de nouvelle livraison ni de promotion de version par la consolidation. Les SHA documentaires ultérieurs ne sont pas des SHA runtime.

## ÉTAT COURANT — 12/12/2026 — continuité Nora et préparation des restitutions

La continuation après enregistrement peut relire la version exacte par les lecteurs de contrat existants, sans outil d'écriture. La préparation connaît le rapport SDK et le Review Handoff comme obligations habituelles, sans en recopier le texte et sans les interdire. Une conversation ordinaire peut identifier les réalisations du projet et consulter un résultat déjà disponible, sans le qualifier. Le manifeste n'est plus présenté comme une exigence lorsqu'il est absent. Version `0.0.0-dev`. NO RELEASE. Le SHA de ce candidat est celui du commit de ce lot. RECETTE sert `33c4cb39`, BUILD_ID `kaMb7HMwVkTSmHPAwUC6M`, port 3200, et n'est pas modifiée. DEV port 3100. S6 / CA07 LIVE DEFERRED BY MORRIS. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT COURANT — 12/12/2026 — référence transmise du Review Handoff

L'instruction réellement envoyée à Cursor demande la référence Git du Review Handoff avec `role: review-handoff`, y compris sans livrable projet, et des blocs distincts pour les livrables. Le collecteur existant lit ce rôle. Aucune couche de rétrocompatibilité des anciens contrats. Version `0.0.0-dev`. NO RELEASE. Le SHA de ce candidat est celui du commit de ce lot. RECETTE observée inchangée : `d7ee47c5`, BUILD_ID `ZXv-czGJ0corKYJr7uemN`, port 3200. DEV port 3100. Cursor LIVE NOT RUN. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT COURANT — 12/12/2026 — mandat unique et collecte du handoff

Nora indique les opérations Git utiles et, explicitement, si des livrables projet sont produits. Studio ne déduit plus d'interdiction depuis read, mutate ou none, ni une production métier depuis un commit ou un push. Une référence `role: review-handoff` est collectée dans la rubrique Review Handoff, pas comme livrable. La continuation cognitive reçoit l'empreinte de la version enregistrée. Version `0.0.0-dev`. NO RELEASE. Le SHA de ce candidat est celui du commit de ce lot. RECETTE observée inchangée : `d7ee47c5`, BUILD_ID `ZXv-czGJ0corKYJr7uemN`, port 3200. DEV port 3100. Nora LIVE NOT RUN. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT COURANT — 12/12/2026 — finalisation N05–N06 lecture et restitutions

Lecture textuelle commune à 64 000 caractères, avec demande plus petite et page suivante, pour les lecteurs D8, les contrats et la synthèse de sujet. D4 et Git restent à leur nominal déjà qualifié. Les nouvelles versions portent les trois obligations stables : rapport SDK, Review Handoff, productions Git selon la mutation métier. Le format v1 absent n'impose plus de révision. Après enregistrement, le message conserve un fait applicatif de version. Version `0.0.0-dev`. NO RELEASE. Le SHA de ce candidat est celui du commit de ce lot. RECETTE observée inchangée : `d7ee47c50eaa0afa68ae907fcf4ba34ec06bf31f`, BUILD_ID `ZXv-czGJ0corKYJr7uemN`, port 3200. DEV port 3100. Navigateur authentifié NOT RUN sur le compositeur. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT COURANT — 12/12/2026 — droits Git courants et cohérence du dossier

Un dépôt historiquement connu mais retiré n'autorise plus la consultation de son handoff, de son manifeste ni de ses fichiers. Le rapport SDK autorisé reste lisible. Un fichier seulement identifié n'est pas une production consultée. Version `0.0.0-dev`. NO RELEASE. RECETTE reste `85835e4f7e8a8ba9b704168289eabbda0d274860`, BUILD_ID `DT6oOOjTFvMJi3tN12JjD`, port 3200. 25 suites, 199 PASS. Navigateur NOT RUN. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT COURANT — 12/12/2026 — fermeture des anomalies de restitution

Les pièces HTTP et D8 sont filtrées selon leur propre droit. Un rejet de rapport n'est plus exploitable. La collecte unit les formats v1 et la fence minimale. Le dossier n'est conclu qu'après `restitutionCompletedAt`. Une heuristique de contenu n'est plus une satisfaction métier. Version `0.0.0-dev`. NO RELEASE. RECETTE reste `85835e4f7e8a8ba9b704168289eabbda0d274860`, BUILD_ID `DT6oOOjTFvMJi3tN12JjD`, port 3200. 25 suites, 197 PASS. Navigateur NOT RUN. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT COURANT — 12/12/2026 — convergence du dossier de réalisation

Les consommateurs lisent les attentes du contrat exact de la tentative. Le rapport Markdown original est consultable sans JSON v1 et sans droit Git. Les productions Git gardent le dépôt, le SHA et le chemin, et restent soumises aux droits courants. Aucun verdict métier n'est créé à la réception. Version `0.0.0-dev`. NO RELEASE. RECETTE reste `85835e4f7e8a8ba9b704168289eabbda0d274860`, BUILD_ID `DT6oOOjTFvMJi3tN12JjD`, port 3200. STABLE NOT AVAILABLE. NOT ADOPTED. Le SHA de ce candidat est celui du commit de ce lot.

## ÉTAT COURANT — 12/12/2026 — finalisation de la simplification

La reprise pré-effet transmet les octets historiques vérifiés. La référence Git minimale est corrélée au mandat. Le dossier factuel ne dépend plus d'un verdict métier automatique. Version `0.0.0-dev`. NO RELEASE. RECETTE reste `85835e4f7e8a8ba9b704168289eabbda0d274860`, BUILD_ID `DT6oOOjTFvMJi3tN12JjD`, port 3200. STABLE NOT AVAILABLE. NOT ADOPTED. Le SHA de ce candidat est celui du commit de ce lot.

## ÉTAT COURANT — 12/12/2026 — simplification de la réalisation gouvernée

Le lot retire le contrôle d'admission sans effet, rend le Oui intelligible dans la transmission, et accepte une référence Git minimale sans manifeste. Version `0.0.0-dev`. NO RELEASE. RECETTE reste `85835e4f7e8a8ba9b704168289eabbda0d274860`, BUILD_ID `DT6oOOjTFvMJi3tN12JjD`, port 3200. Aucune promotion. STABLE NOT AVAILABLE. NOT ADOPTED. Le SHA de ce candidat est celui du commit de ce lot.

## ÉTAT COURANT — 12/12/2026 — admission à l'exécution et préparation contractuelle

Le lot C1–C4 retire le blocage frontend des obligations communes, distingue le titre d'intervention du titre de contrat, et déduplique les garanties Studio déjà injectées. Version `0.0.0-dev`. NO RELEASE. RECETTE reste `1b0eb3477cf0fdb851a69cdfe3adea76b875920d`, BUILD_ID `koooTZ8aPZw3SK7H5RETm`, port 3200. Aucune promotion dans ce cycle. STABLE NOT AVAILABLE. NOT ADOPTED. Le SHA de ce candidat est celui du commit de ce lot.

## ÉTAT COURANT — 12/12/2026 — correction régression D1/D2

Candidat DEV `43135ad4edc03ff4942e829e4846e478b114087c` : préparation Nora et création API sans injection `applyCommonRestitution`. Version `0.0.0-dev`. NO RELEASE. DEV PID 64071 port 3100 mode `next dev`. RECETTE inchangée `90644d31` port 3200. NOT ADOPTED.

## ÉTAT COURANT — 12/12/2026 — fermeture revue ChatGPT ciblée D1–D5

Le candidat DEV est publié sur `fix/next-governed-realization` au commit `639a643a70473a593611664dcc22dd37801ae918` (HEAD après fermeture des écarts de revue). Version `0.0.0-dev`. NO RELEASE. Runtime DEV : `next-server` PID 64071, port 3100, worktree web du dépôt (mode développement, non équivalent au BUILD_ID du dernier `npm run build`). RECETTE reste `90644d31fba74abcc68dc61e348a5ca6e3edf7b0`, BUILD_ID `1diAzmpupgj5IV6S0gPce`, port 3200 — inchangée. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT COURANT — 12/12/2026 — candidat DEV de finalisation N05–N06

Le lot D1–D5 est publié sur `fix/next-governed-realization`. Version `0.0.0-dev`. NO RELEASE. RECETTE reste `90644d31fba74abcc68dc61e348a5ca6e3edf7b0`, BUILD_ID `1diAzmpupgj5IV6S0gPce`, port 3200. Aucune promotion. Le SHA de ce candidat est celui du commit de ce lot. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT COURANT — 11/12/2026 — RECETTE sert la supervision progressive

Le runtime RECETTE sert `90644d31fba74abcc68dc61e348a5ca6e3edf7b0`, arbre web `9aa6b6889f92334d3fc364e810a8f3e067287236`, BUILD_ID `1diAzmpupgj5IV6S0gPce`, port 3200, worktree `/Users/morris/Projects/sfia-wt-next-recette-supervision-20261211`, processus 86429. Version `0.0.0-dev`. Schéma inchangé. Comptes et horodatage S2 inchangés. Smoke `/login` 200, `/api/portfolio` 401. Retour arrière non exécuté : `be787251a246a42300cf0feed7ebb2416587cba5`, BUILD_ID `MH73y3XuW4Lvw2IApDm_B`. CA05 LIVE n'est pas prononcé. Cette note ne change pas l'arbre web servi. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT COURANT — 11/12/2026 — RECETTE sert la conservation du contenu contractuel

Le runtime RECETTE sert `be787251a246a42300cf0feed7ebb2416587cba5`, arbre web `464f5aa87a51a8ad0472d898aeedbdcda175e7d2`, BUILD_ID `MH73y3XuW4Lvw2IApDm_B`, port 3200, worktree `/Users/morris/Projects/sfia-wt-next-recette-content-20261211`, processus 23565. Version `0.0.0-dev`. Schéma inchangé. Comptes Procura inchangés. Smoke `/login` 200, `/api/portfolio` 401. Retour arrière non exécuté : `02924336`, BUILD_ID `0sXH5Cts_LeEQFCxuBhfo`. Cette note ne change pas l'arbre web servi. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT COURANT — 11/12/2026 — conservation du contenu à la reprise d'enregistrement

Le commit `fix(next): preserve contract content on preparation resume` conserve l'instruction, les critères et le résultat attendu lorsqu'on reprend l'enregistrement d'un brouillon. Une révision explicite remplace le contenu. Une autre préparation n'hérite rien. Version `0.0.0-dev`. Aucun changement de schéma. RECETTE, au moment de ce commit, sert encore `02924336`. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT COURANT — 11/12/2026 — finalisation T1 et T2 de la continuité contractuelle

Le commit `fix(next): preserve coherent contract preparation continuity` corrige deux écarts du candidat `fb359d3d`. Une contradiction non résolue n'est plus réutilisée comme rattachement. Le contenu d'une préparation n'est repris que s'il s'agit de la même préparation. Version `0.0.0-dev`. Aucun changement de schéma. RECETTE reste `0292433622c2609fbbbdab8408e0cb5f4de4285d`, BUILD_ID `0sXH5Cts_LeEQFCxuBhfo`, port 3200. Aucun basculement. Aucun dispatch. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT COURANT — 11/12/2026 — simplification de la continuité contractuelle, candidat DEV

Le commit `refactor(next): simplify governed contract continuity` porte l'option B validée par Morris, arbitrages A14 à A18. Une décision de rattachement, une écriture qui l'exécute, reprise du mandat déjà établi pour la même préparation non enregistrée, projection alignée sur le résultat. Version `0.0.0-dev`. Aucun changement de schéma. RECETTE reste `0292433622c2609fbbbdab8408e0cb5f4de4285d`, BUILD_ID `0sXH5Cts_LeEQFCxuBhfo`, port 3200. Aucun basculement. Aucun dispatch. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Le SHA complet est celui de ce commit, reporté dans le handoff.

## ÉTAT COURANT — 11/12/2026 — RECETTE sert le correctif de continuité 02924336

Le runtime RECETTE sert `0292433622c2609fbbbdab8408e0cb5f4de4285d`, arbre web `0f5b0664be4f66179ab8ed24d609c23b37cef604`, BUILD_ID `0sXH5Cts_LeEQFCxuBhfo`, port 3200, worktree `/Users/morris/Projects/sfia-wt-next-recette-continuity-20261211`. Version `0.0.0-dev`. Les comptes Procura sont inchangés. Smoke `/login` 200. Le candidat précédent `2aada527`, BUILD_ID `aIIdLpVuseL4pscFzyZ0Y`, reste le retour arrière, non exécuté. Cette note ne change pas l'arbre web servi. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT COURANT — 11/12/2026 — continuité d'intervention, candidat DEV non livré en RECETTE

Le correctif transmet la référence d'intervention explicite lors d'une nouvelle réalisation dans l'intervention existante. Version `0.0.0-dev`. RECETTE reste servie par `2aada52783fb04e147b317a0df55679d30fa8b4d`, BUILD_ID `aIIdLpVuseL4pscFzyZ0Y`. Aucun basculement. Aucun dispatch. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Le SHA de cette note est le commit `fix(next): preserve intervention continuity during contract preparation`.

## ÉTAT COURANT — 11/12/2026 — RECETTE livrée, candidat 2aada527

Le runtime RECETTE sert `2aada52783fb04e147b317a0df55679d30fa8b4d`, arbre web `a9a84c0949f45d32f1ac816b2886ff54764dac95`, BUILD_ID `aIIdLpVuseL4pscFzyZ0Y`, port 3200, worktree `/Users/morris/Projects/sfia-wt-next-recette-governed-20261211`. Version `0.0.0-dev`. Schéma inchangé. Base RECETTE conservée. Smoke `/login` 200. Aucun nouveau dispatch. Le candidat précédent `c664fdd9` et son BUILD_ID `bSNjwhFFCJnGOdOop14uv` restent le retour arrière, non exécuté. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Cette note documentaire ne change pas l'arbre web servi.

## ÉTAT COURANT — 11/12/2026 — correction visuelle avant livraison RECETTE

Le commit `fix(next): align cockpit styling before recette delivery` corrige les séparateurs Git, la typographie du panneau gauche et le lien des limites. Version `0.0.0-dev`. Le build `61NmwndRLiTq0Cj7v3_Oi` du candidat `5ab19bb0` n'est plus le build à livrer. RECETTE reste servie par `c664fdd9` jusqu'au basculement de ce même cycle. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## ÉTAT COURANT — 11/12/2026 — finition graphique et préparation RECETTE, sans basculement

Delivery de finition sur `fix/next-governed-realization`, base technique `22b41f95a7baad3770cf1f8643379cb20739af6e`, main `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`. Version `0.0.0-dev`. Schéma inchangé par rapport à RECETTE `c664fdd9`. SDK `@cursor/sdk` 1.4.2. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Le SHA de cette note est le commit `fix(next): refine realization cockpit and prepare recette candidate`. RECETTE servie inchangée : port 3200, BUILD_ID `bSNjwhFFCJnGOdOop14uv`, processus 90663. Aucun basculement. Aucun dispatch réel. Le BUILD_ID du candidat préparé est celui du build isolé reporté dans le Review Pack, distinct du runtime actif.

## ÉTAT COURANT — 11/12/2026 — finalisation ciblée N05–N06, candidat DEV à publier

Delivery de finalisation sur `fix/next-governed-realization`, base documentaire `2d617d9d135df936816604a22409bdfb3d7c0bb0`, main `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`. Version technique `0.0.0-dev`. Schéma inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Le SHA du candidat est le commit `fix(next): finalize realization collection and cockpit`. RECETTE reste `c664fdd9eb7a8e8fc25da61b16bee6eb739e551a`, BUILD_ID `bSNjwhFFCJnGOdOop14uv`, port 3200. Aucun dispatch réel. Aucune PR, aucun merge. T1 collecte terminale sans claim, T2 faits d'observation sous verrou, UX1 à UX4. N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS. N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED. N05–N06 FINAL CANDIDATE SUBJECT TO REVIEW.

## ÉTAT COURANT — 11/12/2026 — candidat N05–N06 consolidé, publication de branche autorisée

Delivery consolidé sur `fix/next-governed-realization`. Version technique `0.0.0-dev`. Schéma inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Le SHA du candidat est celui du commit de ce cycle. RECETTE reste `c664fdd9eb7a8e8fc25da61b16bee6eb739e551a`, BUILD_ID `bSNjwhFFCJnGOdOop14uv`, port 3200. Aucun dispatch réel. Aucune PR, aucun merge. N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS. N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED.

## ÉTAT COURANT — 11/12/2026 — remédiation N05–N06 en DEV, sans commit ni promotion

Delivery non commité sur `fix/next-governed-realization`, base documentaire `12aaa8313ecca3c5021de3a229be304161c79b21`, main `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`. Version technique `0.0.0-dev`. Schéma inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Aucun nouveau BUILD_ID. RECETTE reste `c664fdd9eb7a8e8fc25da61b16bee6eb739e551a`, BUILD_ID `bSNjwhFFCJnGOdOop14uv`, port 3200. DEV visuel 3100, Cursor SCRIPTED, aucun dispatch réel. SDK `@cursor/sdk` 1.4.2 conservé. Le SHA de cette note n'existe pas encore : le diff projet est laissé pour revue. N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS. N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED. N07 DEFERRED. N08 NOT RUN.

## ÉTAT COURANT — 09/12/2026 — RECETTE réceptionnée ; N05 intégré sur main, CI post-merge verte

Delivery `2026-12-09-next-n05-integrated-recette`. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Le SHA servi en RECETTE reste `c664fdd9eb7a8e8fc25da61b16bee6eb739e551a`, BUILD_ID `bSNjwhFFCJnGOdOop14uv`, port 3200. Le SHA de cette note est le commit documentaire qui la contient : il ne remplace pas le build servi. Arbre `web/` `de725dd3f18502516b8e679cdf040cf336e13b1b`, identique à `8d0b6357` et à `c664fdd9`.

Morris réceptionne le candidat RECETTE avec réserves le 09/12/2026 après qualification utilisateur (identité Studio, portefeuille, GitHub connecté, rattachements Procura, lecture `sfia-notion-sync` README/ROADMAP, continuité Nora, inspection du contrat d'éligibilité sans exécution). GitHub App RECETTE `sfia-studio-next-recette` (App ID 5677465) alignée sur le référentiel DEV du 07/12 : privée, callbacks distincts `:3200`, neuf permissions sélectionnées plus Metadata, dépôts `chantiers360` et `sfia-notion-sync`. Confirmation Morris + ChatGPT ; Cursor n'a pas revu GitHub.com. Aucune écriture Git métier qualifiée. GO push / PR / CI et merge distinct consommés le 09/12. [PR #701](https://github.com/mcleland147/sfia-workspace/pull/701), HEAD PR `a7841eba254be50ff5dbcd4775d961162b03aa95`, merge sur `main` `8bd4c59fd14c2778c4d60cefd3dabcedfd22bc6f`, [CI post-merge Next 48311453057](https://github.com/mcleland147/sfia-workspace/actions/runs/48311453057) SUCCESS (5/5 jobs, dont navigateur et Required Gate). Arbre complet du merge `f23f7cca6e1680a2fb3250fade8cdb0fc5d8c15c` ; `web/` identique au build réceptionné. Pas de nouvelle livraison ni de BUILD_ID attribué ; état local post-merge NON OBSERVÉ. N06 NOT AUTHORIZED.

## Checkpoint — 09/12/2026 — candidat intégré préparé pour RECETTE (avant réception utilisateur)

Base technique `8d0b6357d67c8ad5968e6549900ead1e1504dfef`. Base documentaire `9f4fb6b713c94c57ef6f37d94c4679538e98dccf`. Ancêtre commun `aa467df5a4a704340d5e4a3e260cd33167409ade`. Le SHA de cette note est le commit qui la contient (`c664fdd9`). Delivery `2026-12-09-next-n05-integrated-recette`. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

E4 ACCEPTED WITH RESERVES BY MORRIS. Macro-lot délégation parallèle réceptionné. N05 EXIT VALIDATED WITH RESERVES. Arbre `web/` identique au candidat technique `de725dd3`. Au moment de cette entrée, la branche n'était pas poussée et l'alignement GitHub App RECETTE était encore PENDING. L'état courant ci-dessus prime.

## ÉTAT COURANT — 08/12/2026 — E4-A production gouvernée en contexte projet (C strict PASS)

Base `d00ccd841769f73f910a73aeaefeb60be09598d3`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-integrated-qualification`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. E4-A : scénario C — `realProject` (outil `submit_cursor_contract_production` exposé parent uniquement) ; `function_call_output` `call_prod_early` avec `NOT_READY` / `MISSION_NOT_CONSOLIDATED` / `versionWritten:false` ; zéro contrat sur le `projectId` ; tour COMPLETE après récupération. A strict et P4 SDK préservés. E4-B non autorisé. Handoff FULL.

## ÉTAT COURANT — 08/12/2026 — E4-A finalisation assertions (A strict / C bloqué)

Base `3143f7d312202e8a47f095ed070f8f495efcff5a`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-integrated-qualification`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. E4-A : scénario A — chevauchement + expiration synchrone du bail + `heartbeatCognitiveWork` refusé (pas d’oracle 168/64) ; scénario C — assertion stricte `call_prod_early` / `NOT_READY` / `MISSION_NOT_CONSOLIDATED` : **BLOCKED** sur parcours produit (tour UNKNOWN après offre fournisseur, aucun `function_call_output` observé ; P4 SDK inchangé). E4-B non autorisé. Handoff FULL E4-A.

## ÉTAT COURANT — 08/12/2026 — E4-A qualification technique intégrée

Base `b06a414284abea19f199608452416e027855a3eb`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-integrated-qualification`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. E4-A : assertions renforcées sur `function_call_output` D4/Git, lease pendant overlap, refus production `call_prod_early` sur parcours produit (campagne enveloppe). E4-B non autorisé. Handoff FULL E4-A.

## ÉTAT COURANT — 08/12/2026 — QA résiduelle E3 scénarios A/B/C

Base `e6c42ab78d51d8f1ae5c5afcfa4cebf0e30f0d3a`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-qualification-completion`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Parcours produit : overlap parent/enfant (A), D4 et Git enfant (B), zéro contrat technique après tour délégation + production (C partiel ; refus complet P4 SDK). Lease continuation produit : réserve (P2 conducteur). Handoff FULL mis à jour. E4 non autorisé.

## ÉTAT COURANT — 08/12/2026 — régularisation E3 probe + handoff FULL

Base `bfcdd22d231c83f580ec353f703d9d8d03f628d4`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-qualification-completion`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Reliquat travail 168/64 = probe conducteur 12/4 + incorporation durable 156/60 (§3.11). Handoff FULL republié. E4 non autorisé.

## ÉTAT COURANT — 08/12/2026 — qualification intégrée E3

Base `e46e3bfb194e982d3d6f9b4c28adef7d2cabc9c7`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-integration-qualification`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Réception E3 Morris en attente. E4 non autorisé.

La provenance D4 suit le JSON effectivement publié après `publishWithinSharedChars`. Les preuves P1–P4 rejouent le parcours nominal intégré, le conducteur sur perte de bail, le budget concurrent D4 et le refus de production avant consolidation de mission.

## ÉTAT COURANT — 08/12/2026 — finalisation de l'intégration parallèle

Base `dff7d2675b5cac13bbf3c5e51207d3ed4931cd97`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-integration-completion`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Revue Morris en attente. E4 non autorisé.

Les usages sont lus après la fermeture des missions. Un résultat terminé mais non récupéré devient inutilisable si le signal du tour est invalidé. Une mission abandonnée bloque une production tant que sa promesse n'est pas terminée. Le bail non renouvelé n'écrit pas le checkpoint terminal. Le budget D4 débite le JSON publié, pas un texte plus grand que le disponible.

## ÉTAT COURANT — 08/12/2026 — délégation intégrée au parcours Nora

Base `5b9587617f1056394aa8c792a487d3d0a769bc81`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-cognitive-integration`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Revue Morris en attente. E4 non autorisé.

Dans la conversation ordinaire, Nora lance, récupère ou abandonne une mission de lecture. Le spécialiste synchrone reste sur les parcours courts : probe, restitution, finalisation, D8. Le registre se ferme avec le tour, y compris si deux fermetures se rejoignent. Un résultat non récupéré ne devient pas une production. Le renouvellement de bail refusé arrête le segment. Deux versions d'une même référence restent distinctes.

## ÉTAT COURANT — 08/12/2026 — finalisation de la délégation indépendante

Base `24d597a456ee7441241a0c671c901856d01abcfb`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-independent-delegation-completion`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Revue Morris en attente. E3 non autorisé.

Le spécialiste indépendant reçoit la mission admise et seulement les outils de lecture de cette mission. Nora récupère le résultat dans son propre Runner. Le registre appartient au tour : la fermeture le supprime, un tour inconnu n'est pas recréé, et un succès tardif après annulation n'est pas utilisable. Une page Git qui atteint la fin du fichier n'est complète que si les plages déjà lues couvrent le fichier sur le même commit. La page suivante relit ce commit, même si la branche a bougé. Le budget compte le JSON réellement rendu.

## ÉTAT COURANT — 08/12/2026 — délégation cognitive indépendante

Base `496af8a3859a6c3b469c94054aa736fad8990ca5`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-independent-cognitive-delegation`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Revue Morris en attente. E3 non autorisé.

Une mission de lecture se lance sans attendre sa conclusion. Le Runner enfant est distinct du Runner Nora. Un seul enfant est actif. Nora peut reprendre le même résultat, ou abandonner la mission. La clôture du tour refuse un résultat tardif. Le spécialiste synchrone reste le seul branchement nominal. La lecture textuelle Git retourne au plus 64 000 caractères, avec l'offset suivant et le commit déjà observé. Les calibrations E1 ne changent pas.

## ÉTAT COURANT — 08/12/2026 — séparation des incorporations

Base `0b6dd1b959499376a0a6a9019e35e49b6fc74ced`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-cognitive-resource-ownership`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Revue Morris en attente.

Un appel lancé avec un contexte durable est incorporé par la frontière seule. Le conducteur n'ajoute plus l'agrégat SDK de cet appel. Le checkpoint ajoute seulement un reliquat explicite, nul par défaut : probe non consommé, ou usage d'une réponse qui n'a pas eu ce contexte. Une copie du compteur persisté n'est pas un delta. Un règlement durable refusé laisse le hold engagé et ne copie pas l'agrégat.

## ÉTAT COURANT — 08/12/2026 — simplification de l'incorporation

Base `b2d756500bc77f55b42f2fade3fe5536e9834a2e`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-cognition-e1-simplification`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Revue Morris en attente.

Le compteur persisté est la vérité des consommations déjà incorporées. Le checkpoint conserve le maximum du compteur persisté et du cumul du segment. Il ne retire plus les holds historiques. Une reprise sans mesure nouvelle laisse 1500. Une mesure nouvelle de 200, déjà réglée par la frontière et présente dans le cumul, donne 1700. Un règlement durable refusé laisse la mesure connue sur l'observation et la réservation engagée. Une reprise valide ne l'ajoute pas une seconde fois. La cause d'un marqueur non écrit survit au changement de propriétaire.

## ÉTAT COURANT — 08/12/2026 — finalisation du socle concurrent E1

Base `eae6efd07c5a4485e98a325f951e658461ab06d5`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-cognition-e1-finalization`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Revue Morris en attente.

Le checkpoint additionne un delta distinct au compteur durable et n'additionne pas une seconde fois une consommation déjà incorporée. Le règlement d'une tentative laisse l'incertitude d'une autre tentative. Une restitution recharge les holds du travail. Une perte d'autorité avant le contact empêche la génération. Un marqueur non écrit suspend le travail au lieu de le laisser repartir comme si le budget était certain. La délégation nominale n'est pas activée.

## ÉTAT COURANT — 08/12/2026 — correction du socle concurrent E1

Base technique `02ceba9a11035e9db1a6305df1a595f2e7dc7189`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-cognition-e1-remediation`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE.

La première livraison E1 avait les primitives de réservation, sans les raccorder au contact fournisseur ni au checkpoint. Cette correction confirme la réservation durable avant le contact, incorpore une mesure connue dans les compteurs du même écrit, et laisse un checkpoint métier réussir après ces écritures sans écraser les holds. Un marqueur non écrit reste un échec. Une collecte pendant qu'une branche enfant est ouverte est marquée incomplète. La délégation nominale n'est pas activée.

## ÉTAT COURANT — 08/12/2026 — socle concurrent E1

Base `7d4e83afb91c42eef13a8162c72d16ac29a07ce1`. Le SHA de cette note est le commit qui la contient. Macro-lot délégation cognitive parallèle, cycle E1. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. La capacité parallèle n'est pas exposée au Pilote.

Deux branches cognitives peuvent tenir une génération en même temps, sous le même plafond, la même réserve et le même garde. Une troisième branche, ou une seconde génération sur la même branche, est refusée. Le règlement d'une requête ne libère pas l'autre. L'enfant ne dépense pas la réserve de restitution. Une réservation écrite avant le contact reste visible après relecture du travail. Un échec d'écriture du marqueur, y compris pour un propriétaire qui ne correspond pas, ne dit pas que l'état a été conservé. Les calibrations 100/50/300000, la lecture interne 64000, les 32 tours et les plafonds 1M/2M/120 restent inchangés.

## ÉTAT COURANT — 08/12/2026 — autonomie de consultation et confirmation d'exécution

Base immédiate `2e488ab046abfb62a178e2fdf1a6bdf7b049bb00`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. N06 non autorisé. RECETTE non modifiée.

Les trois profils opérationnels disposent de la même capacité de consultation : 100 appels Git, 50 lectures internes, 300 000 caractères partagés. Ce sont des plafonds disponibles, pas un objectif de consommation. Le profil de stress TEST_BOUNDARY, les 32 tours SDK, l'enveloppe de 12 000 tokens, la réserve de 12 000 tokens et les plafonds 1 M / 2 M / 120 segments restent inchangés. Une lecture de document interne retourne jusqu'à 64 000 caractères, ou moins si le Pilote ou le budget restant l'exige. Au-delà, la pagination indique la suite et ne prétend pas à une lecture intégrale. Une consommation connue d'un seul côté reste partielle. Une incertitude déjà portée par le travail n'est pas effacée par une mesure ultérieure. La racine de travail Cursor DEV reste celle déjà configurée, hors des arbres produit. Aucun dispatch réel.

## ÉTAT COURANT — 08/12/2026 — intégrité des usages et des refus

Base immédiate `9961f52fdb186803a55151e770630946d8fafd22`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE.

Une restitution dont la comptabilité échoue ou reste inconnue marque le travail (`usageReconciliation`). La reprise de ce travail ne traite plus le cumul comme fiable. L'identité de génération comptée ne dépend plus de la liste de diagnostics bornée à 40. Un refus qui ne tient pas dans les douze motifs n'est pas exécuté : l'intention est retirée. RECETTE n'est pas modifiée. Réception LIVE Morris en attente.

## Checkpoint — 08/12/2026 — complétion de la conduite de Nora

Base immédiate `9e4bc73dc616cdc23183eed9e54e1752fc5f31fa`. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE.

Studio ne formule plus la question de rattachement. Une réponse ordinaire reste, mais une opération n'est exécutée qu'après le validateur métier existant. La consommation de restitution est écrite sous contrôle de révision, une seule fois par génération. La réserve ne reste ouverte que pour cet appel. RECETTE n'est pas modifiée. Réception LIVE Morris en attente.

## Checkpoint — 08/12/2026 — conduite cognitive et conversationnelle de Nora

Base immédiate `5e7a6e1e887d62dd03a1a78ae21b0eb3ddfadf75`. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE.

Nora reste la seule autrice du texte affiché. Une conversation ordinaire peut aboutir sans valider toute la qualification métier. Le plafond nominal de la conduite est de 32 tours SDK, distinct du budget historique d'appels. Les messages récents complets tiennent dans une enveloppe de 12 000 tokens. La restitution finale peut utiliser la réserve existante, sous le plafond de 2 M. Une ressource de travail illisible n'ouvre pas une émission à zéro. RECETTE n'est pas modifiée. Réception LIVE Morris en attente.

## Checkpoint — 07/12/2026 — continuité des ressources de restitution

Base immédiate `7ba76ff7b577b3bfd120612db52737fd52ae704d`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE.

La restitution des faits reste le même appel de Nora, sans outil. Elle reçoit les ressources déjà comptées sur le travail cognitif du tour, et l'émission fournisseur reste soumise au garde existant, y compris la réserve de 12 000 tokens. Les quatre échecs de révision documentaire sont déjà présents sur `085283aa`. RECETTE n'est pas modifiée.

## Checkpoint — 07/12/2026 — exclusivité conversationnelle de Nora

Base immédiate `085283aa65fc13ae2d8bc2c76ac4ccc3d5a4760c`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE.

Le corps persisté comme réponse de Nora vient de sa production ou de la poursuite unique qui lui rend les faits du tour. Studio n'y ajoute plus d'annexe documentaire, de pilotage, de capitalisation ou de publication. Si cette poursuite n'aboutit pas, le texte antérieur de Nora reste, avec un bandeau distinct, et l'effet déjà réalisé n'est pas rejoué. RECETTE n'est pas modifiée.

## Checkpoint — 07/12/2026 — voix conversationnelle de Nora

Base immédiate `db69c4e39a87b8b9f06b7c99bb48d4e849fcb5a6`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE.

Studio n'écrit plus de réponse à la première personne à la place de Nora. Une interruption s'affiche dans un bandeau système. Les faits d'outils restent dans le journal. La poursuite après un effet documentaire confirmé reste un appel de Nora, pas une phrase Studio. RECETTE n'est pas modifiée.

## Checkpoint — 07/12/2026 — confirmation Exécuter

Base immédiate `aa67009e62a2d73f75d04a8fa2ad089617597da5`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE.

Le clic Exécuter affiche l'erreur de préparation à côté du bouton, puis la confirmation Oui/Non lorsque l'espace de travail configuré est disponible. Le contrat V1 Markdown n'est pas modifié. RECETTE n'est pas modifiée.

## Checkpoint — 07/12/2026 — délégation Cursor simplifiée

Base immédiate `4a6a5df5c747b8ee205ee7b4369fba4813e322f4`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE.

Le contrat autorisé par le Pilote est transmis sans second contrôle de périmètre Git ou local. Le rattachement GitHub natif et les contrats déjà enregistrés restent. RECETTE n'est pas modifiée. La reprise du contrat Markdown local reste à Morris, sans dispatch réel dans ce cycle.

## Checkpoint — 07/12/2026 — retrait effectif d'un dépôt GitHub

Base immédiate `7fef61d5c91ae75578087acce93fb20c57217840`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE.

Une lecture produit ne traite plus un ancien statut actif, ni une réponse GitHub sur un dépôt public, comme une autorisation Studio. Le rattachement et l'historique restent. RECETTE n'est pas modifiée. Le retest authentifié reste à Morris.

## Checkpoint — 07/12/2026 — continuité d'origine DEV

Base immédiate `701a6e9e2ff88c7f8b61d8c169d16630d3f6f00b`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE.

`localhost:3100` est ramené vers l'origine configurée `http://127.0.0.1:3100`. Les sessions de test restent désactivées. L'application GitHub externe n'est pas modifiée. RECETTE n'est pas modifiée. Le consentement OAuth réel reste à reprendre par Morris.

## Checkpoint — 07/12/2026 — retrait R24 et mire nominale DEV

Base immédiate `c1d7707068cdfd3624ef9e2fac2d0fa3ccfd20e2`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE.

Le contrôle de fraîcheur documentaire des contrats est retiré. L'applicabilité reste celle de la version et de l'empreinte du contrat. La configuration DEV de qualification désactive la session de test automatique sans supprimer son implémentation. L'OAuth GitHub réel reste à qualifier par Morris. RECETTE n'est pas modifiée. N06 n'est pas autorisé.

## Checkpoint — 07/12/2026 — complétion disponibilité et autorité

Base immédiate `422b0ff0bbf078c9da3f3a6901b753c38ab5dbf4`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

Les lectures Git produit passent par le jeton utilisateur du Pilote. Un refus de ce jeton ne déclenche pas le jeton d'installation. L'inventaire parcourt les installations de l'application de la lane et toutes les pages de dépôts. Une sélection vide reste vide. Une lecture Git n'ajoute plus d'opérations de publication. Un mode GitHub ou Cursor absent ou inconnu n'est plus traité comme un mode de qualification. Le refus affiché vient du fait `CURSOR_EXECUTION_REFUSAL`. L'action visible de suivi est Actualiser, sur la même tentative. L'axe E et la réception D06 ne sont pas construits. RECETTE n'est pas modifiée. Une lecture seule y a observé le refus Procura `efx_6f9363e5-431d-4e09-b837-f9d9b81b3905`.

## Checkpoint — 07/12/2026 — disponibilité et autorité, livraison partielle

Base immédiate `4902f21a7abcff0e896206729a29cc6f724e9ee9`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

L'inventaire Git n'est plus réduit au dépôt de campagne. Une mission sans Git n'exige pas de destination. Un refus avant envoi n'est plus présenté comme une tentative préparée. L'axe E et la réception D06 ne sont pas construits. RECETTE n'est pas modifiée.

## Checkpoint — 07/12/2026 — puces du contrat dans l'exécution

Base immédiate `0718ebf7951180f9c3806527febb8e5f0ed0a4f7`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

Les listes du contrat restent des listes à l'intérieur de la surface Exécution. La police est celle déjà chargée par Studio. Une lecture paginée reste attachée à la version et à l'empreinte ouvertes. Les contrats enregistrés ne sont pas réécrits. RECETTE n'est pas modifiée.

## Checkpoint — 07/12/2026 — grammaire visuelle du contrat

Base immédiate `1f803c0a212cad446e86c9371eda27db3845421d`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

La visionneuse aligne les rubriques, les listes et l'instruction sur la typographie des quatre engagements. Les contrats déjà enregistrés ne sont pas réécrits. L'axe D reste différé. RECETTE n'est pas modifiée.

## Checkpoint — 07/12/2026 — découverte contractuelle et livraison DEV

Base immédiate `aa24112b81ceb8a0d978cb02ed8b76b233e89721`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

Nora peut lister les contrats du projet et relire une version exacte, courante ou historique, sans l'écrire. La confirmation qu'un contrat reste applicable utilise la même résolution d'identité que la révision. L'axe D reste différé par Morris. Le candidat est destiné au runtime DEV du port 3100. RECETTE n'est pas modifiée.

## Checkpoint — 07/12/2026 — correctif après qualification DEV

Base immédiate `8180a721ecb3dc7ea1dedae2ec01cc8cda8d4737`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Aucune bascule DEV. RECETTE non modifiée.

Un contrat nommé par son id, parmi plusieurs, est révisé sur sa clé. Une référence absente, étrangère ou contradictoire n'écrit rien. L'ambiguïté sans référence est conservée. Le titre affiché est le titre produit. Les rubriques 4 et 5 séparent la lecture courante et le détail technique, sans changer les obligations canoniques. L'activité d'une préparation non identifiée n'est plus un succès. La réponse conversationnelle précède toujours la matérialisation.

## Checkpoint — 07/12/2026 — finalisation du cycle 2 et mise à disposition DEV

Base immédiate `71cf03cf631db259ba6d8caa41778bb3d1804d12`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. RECETTE non modifiée.

Le badge d'activité suit l'événement durable `nora.objective`, pas la dernière étape terminée. C6 résout la révision explicitement demandée ; la publication reste bloquée tant que sa condition n'est pas qualifiée. Cette protection n'est pas levée. Le candidat est destiné au runtime DEV existant, port 3100, base `sfia_next_dev`. Le build effectif est consigné dans le Review Handoff de ce cycle.

## Checkpoint — 07/12/2026 — expérience et continuité du contrat

Base immédiate `8767c39ae39c7244a3adf2c8d88965d6330d70b0`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. DEV et RECETTE non remplacés.

Cycle 2 : la couverture documentaire suit le texte renvoyé. Le registre distingue intervention, contrat, version et tentative. La rubrique 5 lit `volets.realizationSources` sans inventer de liste historique. Une activité terminée n'est plus affichée suspendue pour une étape annoncée non close. Comparaison Figma non produite. R24 et les preuves naturelles restent ouvertes.

## Checkpoint — 07/12/2026 — reprise du socle contractuel

Base immédiate `3b4dc3dd9becc520d08ed6c508676ced487408d0`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. DEV et RECETTE non remplacés.

Reprise corrective : le besoin Git n'est plus confondu avec l'autorisation de publication. La branche effective de publication est restituée lorsqu'elle est enregistrée. Les sources observées du tour entrent dans le contrat natif. Le stub `opposableRealizationRestrictions` est retiré. R24 reste ouverte. La preuve naturelle Nora n'est pas produite dans cette reprise.

## Checkpoint — 07/12/2026 — socle contractuel et documentaire

Candidat de construction du cycle 1, branche `fix/next-contract-reliability-experience`, base `aa467df5a4a704340d5e4a3e260cd33167409ade`. Le SHA servi par cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Aucune promotion. DEV et RECETTE non remplacés. Le runtime RECETTE reste `d7308336`.

Nora produit l'instruction technique et le titre. Studio les conserve et distingue ses repères, les sources consultées et les sources nécessaires à la réalisation. La lecture d'un document restitue ses publications enregistrées, y compris les plus anciennes. L'admission, le fencing, l'empreinte et la transmission intégrale sont conservés. R24 reste ouverte. N06 n'est pas autorisé. Le détail est dans `construction/as-built/as-built-socle-contractuel-documentaire.md`.

## ÉTAT COURANT — 08/12/2026 — livraison DEV 7d4e83af reçue avec réserves / cible C validée

Morris confirme le 08/12 les trois tests naturels de réception du candidat [7d4e83af](https://github.com/mcleland147/sfia-workspace/commit/7d4e83afb91c42eef13a8162c72d16ac29a07ce1) (investigation Git, documents internes dont une révision longue, Exécuter puis Non). Réception fonctionnelle ciblée avec réserves. [Handoff 92372e8a](https://github.com/mcleland147/sfia-workspace/blob/92372e8aeb906173850fbf1145356de9f97532e8/sfia-review-handoff/latest-chatgpt-review.md), blob 03888ee59fdde6dac0f5a8b8e74b3c7d6253d593, et diff distant vérifiés. Les résultats techniques restent rapportés par Cursor, pas réexécutés par ChatGPT ; aucune preuve de dispatch ni clôture globale N05.

DEV rapporté : SHA 7d4e83afb91c42eef13a8162c72d16ac29a07ce1, port 3100, PID 20837, build aJbITGw3sRmXSx-k3_FQP, schéma 032, 0.0.0-dev, Nora LIVE/GitHub REAL/Cursor LIVE, lane DEV, racine /tmp/sfia-c12-cursor-live-ws rétablie. RECETTE rapportée inchangée : PID 985, port 3200, SHA 50c4bce3 ; divergence avec checkpoint du 06/12 ouverte. Main 48314eb3f66ce4df7d1b7736196da12d78991cce inchangé. État local NON OBSERVÉ.

Acquis à 7d4e83af : 100 appels Git, 50 internes, 300 000 caractères partagés sur chaque profil opérationnel, D4 défaut/max 64 000 caractères avec pagination ; 32 tours SDK, contexte récent 12 000 tokens, seuils 1M/2M/120, réserve 12 000 et TEST_BOUNDARY distinct inchangés. Usage d'un seul côté PARTIAL et incertitude antérieure conservée sur le chemin restitution ; rejeu DUPLICATE testé. Git textuel reste 8 000 caractères sans offset à ce SHA.

Tests Cursor rapportés : typecheck, 8 politique, 4 PostgreSQL, 6 workspace, 70 Git/investigation/frontière, build PASS ; un test réserve finalizationOnly FAIL préexistant, trois suites NOT RUN. E1 : qualifier et traiter réconciliation nominale, marqueur non écrit après conflits CAS et test réserve finalizationOnly à 1,99 M sans affaiblir les garanties ; E3 : persistance, fencing/heartbeat et continuité. E4 : rejouer ml4c-history-tools.pg.test.ts, ml5-c15-cognitive-work.pg.test.ts, ml5-c22-restitution-cas.pg.test.ts (NOT RUN) et régressions pertinentes. Reproduire les réserves sur baseline avant modification ; distinguer préexistant/régression. Autres réserves N05 et RECETTE ouvertes selon registre ; aucune clôture implicite.

Un macro-lot Critical, quatre ensembles intégrés : E1 socle concurrent, E2 délégation indépendante et lecture Git, E3 intégration Nora, E4 qualification intégrée (code distant, runtime DEV exact, Review Pack FULL et Handoff publié, revue indépendante et réception Morris). Avant code : revue critique des deux dossiers dans un nouveau chat, contrôle des dépendances inverses locales par Cursor dans le cycle, qualification SFIA v2.6 depuis Git, branche/HEAD/base et mandat explicite. Aucun prompt Cursor ni GO technique consommé ici ; construction NOT STARTED. Après réception C, arbitrage Morris de poursuite N06 sous réserve des autres préalables.

Consolidation documentaire seule, pas de nouvelle livraison de code. [Décision Morris](../governance/decisions/2026-12-08-delegation-cognitive-parallele.md) · [Dossier architecture](../construction/chantiers-actifs/delegation-cognitive-parallele/dossier-architecture.md) · [Suivi macro-lot](../construction/chantiers-actifs/delegation-cognitive-parallele/suivi-macro-lot.md). R5 IN PROGRESS ; ML5 OPEN ; N05 ACCEPTED WITH RESERVES ; N06–N08 NOT RUN / N06 NOT AUTHORIZED ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## Checkpoint historique — 06/12/2026 — N05 reçu avec réserves, remédiation avant N06

**N05 ACCEPTED BY MORRIS WITH RESERVES — périmètre fonctionnel exercé ; traitement des réserves OPEN avant N06.** Morris confirme le passage de N05 et demande de consolider les travaux sur Git, puis de traiter les anomalies/réserves dans un nouveau chat avant de commencer N06. Ce n'est ni une clôture sans réserve, ni un GO technique de correction, ni un GO N06. N06–N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

Consolidation documentaire uniquement : aucune livraison de code. Le runtime RECETTE reste le SHA d7308336, build 9wEaE4oJwCrvn1ofMhYSS, DEV f1bdbc68 conservé, selon handoff. Le commit documentaire qui porte cette note ne devient pas le SOURCE_SHA runtime. NO RELEASE.

[Rapport N05 — consolidation et registre de réserves](../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md). Les sections et checkpoints antérieurs ci-dessous sont historiques à leurs refs ; en cas de divergence d'état, ce checkpoint prime. Aucun nouveau choix de conception ou de réalisation implicite.

## Livraison RECETTE — 06/12/2026 — usage réel sans gate de campagne

Base documentaire `f9545e8c`. Le SHA servi est le commit de cette note. Lane RECETTE uniquement. Schéma 032. Version `0.0.0-dev`. NO RELEASE. Le parcours Exécuter n'exige plus le gate C5 ni un préflight MCP. Nora LIVE et Git REAL restent sur leur configuration durable, sans enveloppe de campagne au démarrage. Racine workspace RECETTE dédiée, hors `/tmp` et hors arbre produit. DEV non reconstruit. N05 non reçu. N06 non autorisé.

## Complément DEV — 06/12/2026 — admission durable et fencing du contrat

Parent `a97a9c57`. Objectif : persister l'opération canonique avant l'écriture, vérifier la propriété dans la transaction de version, et retrouver le contrat si le résultat terminal est perdu. Base `a97a9c57`. Le SHA servi est le commit de cette note. Lane DEV. Schéma 032. Version `0.0.0-dev`. NO RELEASE. L'opération est stockée sur la commande du tour, distincte de la qualification conversationnelle. Le verrou de propriété est pris avant le verrou de réalisation. Une perte de propriété dans cette transaction n'écrit rien. Une commande redevenue UNKNOWN après un contrat déjà commité restitue le même identifiant, la même version et la même empreinte. Une sortie finale rejetée laisse le tour UNKNOWN et conserve le contrat. `canonicalProductionFromExplicitFields` est retiré. L'investigation n'est pas évaluée pour cette écriture. Un contrat inchangé n'est annoncé que si son identité est établie. Réserve D4 ouverte : aucune nouvelle liste de dépendances, aucun effet REAL. N05 non reçu. RECETTE non modifiée. Rollback du build `d7_W6B2vH8gKBpVR0EacU` conservé avant compilation.

## Complément DEV — 06/12/2026 — complétion de la production contractuelle native

Parent `a83b8a7d`. Objectif : une admission, une matérialisation, une investigation facultative. Base `a83b8a7d`. Le SHA servi est le commit de cette note. Lane DEV. Schéma 032. Version `0.0.0-dev`. NO RELEASE. L'appel `submit_cursor_contract_production` est admis après `stashTurnQualification` et un second contrôle de propriété. Une intention seule, un tool invalide et une perte de propriété ne créent pas de contrat. Une enveloppe finale invalide ne retire pas un appel déjà admissible. Le rejeu de la même commande retrouve la version. L'investigation historique n'est pas recopiée dans l'instruction. Réserve D4 ouverte. N05 non reçu. RECETTE non modifiée. Rollback du build `0tbmGoHJumccwNhtpO6m_` conservé avant compilation.

## Complément DEV — 06/12/2026 — production contractuelle native

Parent `719bd844`. Le contrat d'architecture `23192265` est intégré à l'identique. La préparation D7 est le tool `submit_cursor_contract_production`. Une enveloppe finale invalide ne retire plus un appel valide, et une intention d'enveloppe sans tool ne crée pas de contrat. L'investigation n'est plus une condition de création. Le dernier tour EquipLoans `tcmd_36f157b8` est UNKNOWN sur `resourceReferences.0.revisionId`, instruction 916 caractères, aucun contrat. NO RELEASE. `0.0.0-dev`. N05 non reçu. RECETTE non modifiée.

## Complément DEV — 06/12/2026 — première matérialisation sans contrat courant

Parent `fba48593`. Tour EquipLoans `tcmd_e5753999` : qualification QUALIFIED, opération `revise`, aucune clé, aucun contrat en base, motif « Révision sans contrat courant ». Une préparation sans contrat enregistré et sans clé explicite crée maintenant la version 1. Une clé explicite absente reste refusée. Le résultat `contractPreparation` est affiché dans le fil et relu au chargement. NO RELEASE. `0.0.0-dev`. N05 non reçu. RECETTE non modifiée.

## Complément DEV — 06/12/2026 — parcours d'exécution sans qualification READY

Parent `6ed8f3be`. Arbitrage Morris : le contrat est inspecté puis confirmé, il n'est plus certifié par un gate READY. Un DRAFT ou une version `NEEDS_REVISION` courante peut être exécutée après la pop-up. Les boutons « Vérifier si le contrat est prêt » et « Reprendre la qualification », ainsi que les routes `ready` et `resume-wait`, sortent du parcours. Le statut READY historique reste exécutable et n'est pas réécrit. L'applicabilité au point d'effet contrôle la version, l'empreinte, l'intervention, la décision humaine, les restrictions et la restitution. Une révision cognitive ultérieure ne retire pas un contrat inchangé. Une collection structurée partiellement invalide est écartée entière, les acquis antérieurs restent. Le résultat de préparation est une projection propriétaire, pas une phrase ajoutée à la prose de Nora. NO RELEASE. `0.0.0-dev`. N05 non reçu. RECETTE non modifiée.

## Complément DEV — 06/12/2026 — sortie structurée et verrou de reprise

Parent local `af03c6fb`. Tour EquipLoans `tcmd_223f4ddb` : `PROVIDER_SCHEMA_OR_OUTPUT`, chemin `remainingWorkItems.1.status`, règle `invalid_value`, 36448/3880 jetons, aucun plafond. Une instruction technique de 1433 caractères était déjà captée et n'a pas été consolidée. Aucun contrat créé. Le statut hors contrat d'un item facultatif est écarté avant la validation, sans inventer de statut. La reprise d'attente prend le verrou de réalisation du projet avant de relire la version applicable. Tests de continuité PASS sur `sfia_next_e2e`. NO RELEASE. `0.0.0-dev`. Le SHA servi est celui du commit de cette note. N05 non reçu. RECETTE non modifiée.

## Complément DEV — 06/12/2026 — continuité d'investigation EquipLoans

Parent du candidat précédent `b0744e48`. Sur EquipLoans Cap 595564f0, les questions ouvertes étaient présentées sans identifiant, donc une réponse structurée avec un nouvel identifiant ne les mettait pas à jour. Une clé de contrat proposée sans ligne existante était traitée comme une mission déjà créée, d'où « prepared null » alors que l'exécution n'avait aucun contrat. La réponse annonçait un contrat sans production propriétaire. La reprise READY verrouille maintenant le contrat et le travail avant d'écrire, sur la révision évaluée. Huit tests de continuité plus le cas de clé proposée, et le contexte d'investigation, PASS sur `sfia_next_e2e`. NO RELEASE. `0.0.0-dev`. Le SHA servi est celui du commit de cette note. N05 non reçu. RECETTE non modifiée. Les questions RM-03 encore ouvertes restent une contradiction non arbitrée.

## Complément DEV — 06/12/2026 — cohérence de la reprise READY

Parent `23897a3a`. L'attente du Pilote n'est conservée que si le DRAFT reste applicable ; sinon la cause précédente est restituée. L'alignement relit l'état après le claim. Une sauvegarde technique ne transforme plus une suspension en travail ouvert. La reprise exige la version applicable, la même révision que le contrat, et une trace `INVESTIGATION_SAVE` ou `CONTINUE`. Le bouton de reprise suit `resumeAvailable`, pas le libellé. Huit tests sur `sfia_next_e2e`. NO RELEASE. `0.0.0-dev`. Le SHA servi est celui du commit de cette note. N05 non reçu. RECETTE non modifiée.

## Candidat DEV — 06/12/2026 — continuité du contrat et qualification READY

Branche locale `fix/next-contract-readiness-continuity`, base documentaire `984e5101`. La sauvegarde d'investigation conserve la cause d'avant le claim. Un nouveau DRAFT aligne un travail ouvert sans attente, ou en `CONTINUE`, sur `AWAIT_PILOT` avant d'enregistrer la version. Un DRAFT déjà dans cet état perdu se reprend explicitement, même révision, même empreinte, sans READY automatique. Le motif du serveur s'affiche à côté du bouton. Tests sur `sfia_next_e2e` : attente conservée, `CONTINUE` refusé puis repris, cause nulle reprise, suspension non convertie. Aucune autorisation, aucune tentative. Qualification conversationnelle non implémentée. RECETTE non modifiée. NO RELEASE. `0.0.0-dev`. Le SHA servi en DEV est celui du commit de cette note. N05 non reçu. N06 non autorisé.

## Livraison RECETTE — 06/12/2026 — convergence N04, candidat c37b3026

Delivery technique figé : [candidat](https://github.com/mcleland147/sfia-workspace/commit/c37b30260abb96e2eeb40aef0be2d91d637379bb), [handoff de livraison](https://github.com/mcleland147/sfia-workspace/blob/d7bb3c036e2bfc649da36f1ad42bad969115a7ea/sfia-review-handoff/latest-chatgpt-review.md). Base main `c767ec60`, branche `fix/next-structured-output-isolation`, arbres web `007b08a2` et web/src `1fa18faf`. NO RELEASE / version technique `0.0.0-dev` / STABLE NOT AVAILABLE. RECETTE : port 3200, worktree détaché `sfia-wt-next-recette-c37b3026`, build `SOI04SIZu7eLTtxuYaeT2`, PID 99049, PostgreSQL 5434 `sfia_next_recette_ml4`, schéma 032 déjà présent ; aucun runner ni migration exécuté. Auth GitHub OAuth sans bypass : login 200, portfolio 401, test login et auto-session 403, callback non exercé. DEV même SHA, port 3100, build `ld6No00XZuQl2atvhv3_B`, PID 93958, inchangé.

Sauvegarde hors Git : dump 2 355 550 octets, SHA-256 `a444b1fdf019499386bd7c5e1d4b39f1076179e5542ad1449caa92952fea34ac` ; restauration de contrôle jetable puis suppression. Avant/après : 34 projets, 25 décisions, 975 messages, 482 tours, 130 documents, 206 révisions ; Procura 6 décisions/1 explication, 16 acquis, trajectoire retenue 8 étapes, cycle actif, 2 documents/3 révisions ; empreinte décisions inchangée `f638f25fda9482187089fa2f2bdbde74`. Rollback runtime : ancien build `bWwDEsIys_5gXYEYMFHKR` conservé ; aucune restauration DB sur contributions nouvelles sans GO Morris. Aucun nouvel effet externe. Identités et données locales rapportées par Cursor, handoff distant relu.

Morris confirme N04 terminé et GO consolidation Git puis PR/CI. Réception du périmètre exercé avec réserves (voir dossier et registre ML5) ; J03/J05/A02/DEV-04 non globalement prouvés, aucune réécriture historique. La consolidation documentaire ne modifie pas le SOURCE_SHA runtime ni ne déclenche de nouvelle livraison. Pas de merge, release, STABLE ou adoption anticipés.

## Complément DEV — 06/12/2026 — observations éditoriales jusqu'à la relecture

Parent `5f7c7466`. Le garde-fou SDK transporte l'observation Studio calculée avant le retrait des champs. Une relecture durable conserve UNUSABLE, PARTIAL et les champs écartés. Une note fournie par le modèle est ignorée. Une proposition nouvelle sans orientation métier est refusée, sans recopier le résumé. Une décision déjà présente sur un schéma 031 garde son identité et son énoncé après 032, avec une ancre nulle. NO RELEASE. `0.0.0-dev`. Le SHA servi est celui du commit de cette note.

## Complément DEV — 06/12/2026 — fiabilité des productions de pilotage

Diagnostic N04 `tcmd_6478194b` : la rétention est valide et la qualification persistée n'a pas de `decisionPresentation`. Le résumé d'intention a été stocké comme orientation. Ce candidat demande la présentation sur chaque décision typée sans en faire une condition d'enregistrement, distingue une présentation non établie d'une écriture non conservée, et enregistre `trajectoryOrientation` sans recopier le résumé. Le runner de migration applique 032. Aucune réécriture de Procura ni d'Equipéo. NO RELEASE. `0.0.0-dev`. Le SHA servi est celui du commit de cette note.

## Complément DEV — 06/12/2026 — restitution groupée des insuffisances éditoriales

Parent `3e5c3bf1`. Revue `5ca8a59f`. R01, R03 et R04 acceptés. R02 accepté avec réserve. Dans un groupe de décisions, chaque note d'explication non conservée reste attachée à son arbitrage. L'activité de la décision APPLIED reste COMPLETED. L'insuffisance éditoriale est LIMITED, avec la même référence. Aucune note n'est ajoutée lorsqu'aucune insuffisance n'existe. Contrats de qualification et services propriétaires inchangés. Aucune migration. Données Equipéo non reprises. NO RELEASE. `0.0.0-dev`. Le SHA servi est celui du commit de cette note.

## Complément DEV — 06/12/2026 — contrat éditorial et objectif de cycle

Parent `3c802f0a`. Revue `ab68d598`. Quatre écarts fermés dans le même lot ML5. Une présentation partielle conserve chaque contribution valide. Le titre de repli n'est pas enregistré comme un titre de Nora. Le résultat d'écriture de l'explication est distingué : enregistrée, absente, non conservée, échec, conflit. L'échec n'annule pas la décision. La reconnaissance lexicale de l'objectif de cycle est supprimée. L'absence est le jeton `CYCLE_OBJECTIVE_ABSENT`. L'énoncé d'ouverture ne reprend ni l'objectif ni le résumé. Aucune migration. Données Equipéo non reprises. NO RELEASE. `0.0.0-dev`. Le SHA servi est celui du commit de cette note.

## Complément DEV — 06/12/2026 — qualité éditoriale du Journal

Parent `ec1367c3`. Le tour Equipéo `tcmd_b63b5a7c-caa6-4424-bbb8-18da16b0b0f1` a retenu la trajectoire et ouvert le cycle, puis a aussi enregistré un `RECORD_DECISION` redondant. Aucune des trois décisions n'avait de `decisionPresentation`. Aucune explication n'a été écrite. L'objectif du cycle a repris le résumé d'ouverture. La restitution de rétention annonçait encore une ouverture à venir. Ce correctif demande à Nora le titre, le résumé et la motivation, sans en faire une condition d'enregistrement. L'objectif du cycle vient de `cycleObjective`, pas du résumé d'ouverture. Une opération métier déjà décisive ne doit pas être répétée par `RECORD_DECISION`. Les données Equipéo ne sont pas reprises. NO RELEASE. `0.0.0-dev`. Le SHA servi est celui du commit de cette note.

## Complément DEV — 06/12/2026 — contrat canonique d'intention

Parent `18d4618c`. Diagnostic `615620c8`. Morris valide l'option B : pour un acte ordinaire, `REQUEST_EFFECT`, l'opération et ses paramètres métier suffisent. `humanAct` n'est plus un second contrat. La rétention lit `objectRef`. Une version explicitement qualifiée reste vérifiée. La levée d'une restriction reste un geste explicite. Un statut de condition absent n'est pas `NONE`. Le dépôt et la branche de base désignés ne sont pas remplacés en silence. Les écritures GitHub DEV restent activées, par décision de Morris, sans effet réel dans ce delivery. Aucune migration. NO RELEASE. `0.0.0-dev`. RECETTE non touchée. Le SHA servi est celui du commit de cette note. Equipéo n'a pas été modifié. Qualification naturelle DEV-03C non rejouée.

## Complément DEV — 06/12/2026 — convergence linguistique et autorisations structurées

Parent `76f6095b`. Précision Morris du 06/12 : Nora qualifie l'autorisation, sa portée, sa cible et les conditions. Studio contrôle les préconditions applicatives et les conditions objectivement vérifiables. Une demande conditionnelle, une préparation, une publication et une condition déclarée satisfaite ne sont pas des autorisations immédiates. Aucune seconde confirmation systématique. Les gates sensibles existants restent, dont le refus conversationnel de lever une restriction.

La confrontation lexicale des décisions, les signaux de niveau A et le champ `fragments` du contrat courant sont retirés. L'ancre nouvelle référence le message, l'intention et le référent, sans extrait. Un refus d'acte restitue son motif réel. Publication et merge exigent un statut de condition explicite `NONE` au point d'admission pour un effet immédiat. Une préparation seule ne crée pas de mandat. Le texte transmis n'est plus comparé comme preuve ; le message USER persisté et son empreinte le sont. Le contexte de Nora porte les trajectoires proposées et retenue, leurs étapes dans l'ordre, et signale une liste bornée ou un texte tronqué. Une présentation explicitement nulle est isolée. La fusion de provenance relit la ligne verrouillée dans la transaction. Aucune migration. NO RELEASE. `0.0.0-dev`. RECETTE non touchée. Le SHA servi est celui du commit de cette note, vérifié dans le handoff. Qualification Equipéo non rejouée.

## Complément DEV — 05/12/2026 — exclusivité cognitive de Nora

Base documentaire `89e6f207`. Nora qualifie la posture, la motivation, la cible et les opérations. Studio n'exige plus d'extrait, ne choisit plus une trajectoire non désignée, et ne lit plus la phrase pour admettre une publication ou un merge. Les gates de plan, d'empreinte, de PR, de condition structurée, de restriction et de geste explicite restent. Une présentation éditoriale invalide est isolée par son schéma. La provenance d'équivalence passe par le fence du tour. Aucune migration. NO RELEASE. RECETTE non touchée. Le SHA servi est celui du commit de cette note, vérifié dans le handoff.

## Complément DEV — 05/12/2026 — intégrité de la motivation, de la restitution et de l'équivalence

La présence d'une motivation proposée ne pose plus une provenance humaine observée. L'attribution exige des extraits présents dans le message USER persisté. À défaut, l'explication est une lecture de Nora. Le regroupement « J'ai enregistré N arbitrages » ne couvre que des enregistrements de décision consécutifs. L'énoncé affiché est relu sur la décision. `EQUIVALENT` avec `supersedesAcquisId` est refusé. Une cible équivalente inutilisable ne crée pas de ligne et n'est pas annoncée comme une révision. Aucune migration. RECETTE non touchée.

## Complément DEV — 05/12/2026 — restitution et Journal

Le titre affiché n'est plus une coupe des huit premiers mots. Sans proposition de Nora, le Journal dit « Arbitrage sans titre éditorial » plutôt qu'une phrase tronquée. L'explication est une révision D4 reliée à la décision, idempotente, et elle ne change pas l'énoncé. Un acquis désigné comme équivalent à un acquis existant n'en crée pas un second. Une consultation de document au-delà de la lecture bornée reste partielle.

## Complément DEV — 05/12/2026 — rétention de la trajectoire vérifiée

Le référent vérifié est recopié sur la commande propriétaire, pas seulement dans l'ancrage. `RETAIN_TRAJECTORY` consomme cette trajectoire, son orientation et son forecast. Sans cible établie, la plus récente n'est plus choisie. Deux propositions sans référent n'entraînent aucune rétention.

## Complément DEV — 05/12/2026 — protections et référents

La conversation peut expliquer une levée. Elle ne l'enregistre pas. Le même refus vaut pour une commande directe `USER_MESSAGE`. L'interaction explicite du panneau, sur la restriction du projet et la révision courante, lève toujours. Un référent est lu dans les décisions, restrictions, trajectoires, cycles ou méthodes du projet. L'ancrage persiste l'identité et l'état vus par Studio. Schéma 032 inchangé. RECETTE non touchée.

## Livraison DEV — 05/12/2026 — ancrage des actes humains

Un acte conversationnel D5/D6 n'est enregistré que si les extraits cités figurent dans le message USER persisté. Le propriétaire recontrôle ce point, y compris hors du pont conversationnel. `PROPOSE_TRAJECTORY` ne devient pas une décision. Les décisions historiques restent sans ancrage. Une question citée exactement et qualifiée à tort comme établie peut encore passer : risque accepté, non présenté comme bloqué. Migration 032 additive. RECETTE non migrée.

## Complément DEV — 05/12/2026 — motif durable, projection limitée, écart D6

Le motif d'isolation est un champ de la qualification canonique, absent des schémas live et agent. La validation directe l'écrit à partir du détachement Studio et le conserve à la relecture. L'activité du document refusé est `LIMITED`. Une révision invalide ne crée pas de nouvelle révision.

Preuve positive : un message qui énonce l'arbitrage produit une décision `USER_MESSAGE`, `APPLICABLE`, portée projet, sans tentative d'effet technique. Preuve négative : le même propriétaire, sur une qualification structurellement valide, persiste un énoncé absent du message. `conversation-authority.ts` est identique à `c767ec60`. Réception DEV favorable non prononcée.

## Livraison DEV — 05/12/2026 — isolation d'une production documentaire invalide

Base `c767ec60d52e0dedc6943fc278eb8dc25150f9cb`, PR #699 mergée, CI post-merge `47533254370` PASS. N03 ACCEPTED WITH RESERVES. Incident N04-01 : tour `tcmd_1a606cd8`, qualification indisponible, chemin `documentProposal.title`, type invalide, aucun effet propriétaire. Diagnostic `1ffbb9806c18b43b65b4227c3217e2b47e944e52`.

Le garde-fou de sortie structurée retire la proposition invalide et conserve le motif jusqu'à l'admission. Les intentions `d4.create_document` et `d4.revise_document`, en PREPARE ou REQUEST_EFFECT, sont refusées. Leurs dépendants sont bloqués. Le repli par fence, consolidation ou titre dérivé ne reconstruit pas la production refusée. Une sortie qui reste non récupérable est dite non conforme, sans être présentée comme un plafond de génération.

Environnement autorisé : DEV uniquement. RECETTE sur le port 3200, SHA `2fcf4c71`, non modifiée. Aucune réception DEV n'est déclarée. N04-01 BLOCKED PENDING RECEPTION. N04-02 EXERCÉ — NON QUALIFIÉ. N04-03 et N04-04 NOT RUN.

## Clôture technique N03 — 05/12/2026 — lectures RECETTE

Lecture seule après la réception fonctionnelle. Aucun rejeu.

N03-03, `tcmd_3000f04a`, 14:21:05Z. Trois intentions distinctes, trois effets APPLIED : `dec_604762f3` (validation DSI), `dec_b0ead18c` (pas d'auto-approbation), `dec_c60755bb` (pas de catalogue en V1). Source commune `msg_92908382`. Pas de décision sur les seuils.

N03-04, proposition `tcmd_c1b0b024` : `documentSave` NOT_EXECUTED, candidat `pdoc_23a402da`, base V1 `drev_679d0fae`. Conservation `tcmd_1122d428` : V2 `drev_66e4302a` AVAILABLE, même empreinte de candidat `2d425bd0`. V1 inchangée de date et de longueur. La provenance relie la V2 au tour de proposition, pas aux identifiants de décision. Le texte V2 contient les trois règles et mentionne encore les seuils.

Historique intact : `tcmd_57ea5375` COMPLETE, `tcmd_217af93d` UNKNOWN, relation contradictoire OPEN, trois acquis historiques CURRENT, contrat `tctr_916d77f8` DRAFT v1, zéro tentative d'effet externe. Intervenio inchangé. À 14:39Z, ouverture explicite du cycle de conception de Procura, hors du périmètre qualifié de N03.

## Réception RECETTE — 05/12/2026 — réception RECETTE et qualification fonctionnelle N03

Morris valide la réception fonctionnelle avec réserves du candidat `2fcf4c718df1e5f0e11cd102514be7ef02202da7` (RECETTE, build `0okhoVe3MrL9ZDTdYWAYr`) et la consolidation N03 avant intégration Git. État : **RECETTE ACCEPTED WITH RESERVES — N03 ACCEPTED WITH RESERVES (parcours fonctionnel observé)**. Les contrôles techniques de clôture restent requis avant PR ; aucun GO merge.

N03-01 PASS WITH MINOR RESERVES (continuité, trois acquis compatibles, synthèse rev2) ; N03-02 PASS (position locale contradictoire, relation ouverte, synthèse rev3) ; N03-03 PASS sur le parcours observé après correctif (nouvel acte Pilote, trois décisions distinctes, en vigueur, portée projet : DSI obligatoire quel que soit le montant en complément des validations financières, interdiction de l'auto-approbation, catalogue prévalidé exclu de la V1 ; seuils 1 000 € / 5 000 € encore ouverts ; tour COMPLETE, six lignes d'activité DONE, deux sources internes consultées, aucun cycle ouvert) ; N03-04 PASS sur le parcours observé (révision proposée du dossier initial, conservation explicite par le Pilote, V2 courante et V1 historique visibles, tour COMPLETE).

Document observé : `doc_8918b034-f7e7-4c78-b880-713c77da9c35`, nouvelle révision `drev_66e4302a-023d-497d-9dd8-c242d7910ac3` (identifiants affichés par Nora, à confirmer en DB), numéro 2. La réponse de conservation indique que l'effet confirmé n'est pas relancé ; cela ne constitue pas un test de rejeu. Le candidat technique et son build restent inchangés ; aucune nouvelle livraison technique ni promotion de version.

Réserves : granularité naturelle démontrée pour les trois arbitrages distincts de Procura, pas pour toutes les formulations (Equipéo : une décision pour deux règles) ; titres tronqués, justification contextuelle indisponible, confirmations répétées, identifiants techniques dans la restitution documentaire. Lecture dédiée du registre D6 et filiation technique de la V2 aux décisions non démontrées ; conservation exacte de la V1, provenance, relation historique, acquis et points ouverts, absence de contrat/dispatch/publication parasite et idempotence à contrôler en lecture seule. La divergence historique n'est pas résolue factuellement par l'acte humain ; ne pas effacer l'historique ni imposer sa clôture. Les réserves D7 mixte, C4/C5, typecheck des anciens tests, lint, isolation des cookies et main local divergent restent ouvertes. Les réserves Intervenio restent affectées à N04.

Suite : contrôles de clôture read-only sur Procura, synchronisation factuelle si nécessaire, publication de la branche candidate, PR et CI sur le HEAD exact ; STOP avant merge (GO Morris distinct). Aucun rejeu N01/N02/N03, aucun nouveau LIVE ni correctif par défaut. N04 dans Procura après intégration et GO de reprise. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / V01–V12 DEFERRED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.

Références : [livraison RECETTE](https://github.com/mcleland147/sfia-workspace/blob/c4ec89b18aabe3c22508b484ea1148c3097e894a/sfia-review-handoff/latest-chatgpt-review.md), [code candidat](https://github.com/mcleland147/sfia-workspace/tree/2fcf4c718df1e5f0e11cd102514be7ef02202da7/projects/sfia-studio-next), [diagnostic](https://github.com/mcleland147/sfia-workspace/blob/447a9236a0745bf676e66bc960243a362c773eed/sfia-review-handoff/latest-chatgpt-review.md). Preuves de réception : captures Morris Procura du 05/12/2026 (vers 15:22 et 15:32 CET) et proposition de révision revue dans la conversation ChatGPT ; ce ne sont pas des lectures DB.

## Livraison RECETTE — 05/12/2026 — décisions humaines, réception en attente

**DEV ACCEPTED WITH RESERVES — HUMAN DECISION FORMALIZATION AND EFFECT DEPENDENCY INTEGRITY.** Morris, 05/12/2026, Equipéo `proj_f25869b4`, candidat `2fcf4c718df1e5f0e11cd102514be7ef02202da7`, build DEV `cMsPvf6QUyfPzQ27z1VFz`.

DEV-02, tour `tcmd_a890b447`, message `msg_0d0e4c3b`, 13:58:57Z. Une intention `RECORD_DECISION`. Décision `dec_0e14bcc2`, APPLICABLE, portée projet, source ce message. Les deux règles sont dans le même énoncé. Acquis `acq_dc53d060` en hypothèse, synthèse révision 2, point ouvert. Aucun cycle. Aucun contrat nouveau. DEV-02 PASS WITH RESERVES : granularité, titre, justification, provenance affichée.

DEV-03, tour `tcmd_6b9ca395`, message `msg_7db83f2b`, 14:02:59Z. Intention d'explication seulement. Aucune nouvelle décision, aucun outil, aucun effet. Le contexte présélectionné contient l'acquis du tour précédent. L'identifiant de décision n'apparaît pas dans le résultat. Continuité PASS. Lecture D6 dédiée NON OBSERVÉE.

RECETTE livrée sans changement de code. Worktree détaché `sfia-wt-next-recette-2fcf4c71`. Build `0okhoVe3MrL9ZDTdYWAYr`. PID 19349. Port 3200. PG 5434 / `sfia_next_recette_ml4`. Schéma 031. Sauvegarde `024ef57d12938720997cb02e0a1e4bd16cff4f8e58f50e7af0acaa502a48feda`, 2 269 814 octets, liste de restauration lisible. Empreintes Procura et Intervenio identiques avant et après. Ancien build `yXK9mZxCEnv10DppuYQrI` conservé. Réception RECETTE non prononcée. N03 non repris.

## Complément DEV — 05/12/2026 — garde transverse des dépendances

La revue du candidat `12715218` a montré que seul le conducteur D4-connaissance/D5/D6 exploitait le refus d'une intention sans opération. Le complément étend ce refus au graphe `dependsOn` avant les sélecteurs documentaires, de publication et de contrat Cursor. Les tests couvrent le document dépendant, la publication transitive, le contrat dépendant, l'acquis indépendant, et deux décisions issues du même message humain. Base `sfia_next_e2e`. Aucun LIVE.

## Livraison DEV — 05/12/2026 — formalisation des décisions humaines

Correctif interne PATCH. Branche `fix/next-human-decision-formalization`, base `5806a810`. Diagnostic `447a9236`. PR #698 mergée, CI post-merge `47514459299` SUCCESS. RECETTE reste sur `bcb9365d` / `yXK9mZxCEnv10DppuYQrI`.

N03-01 et N03-02 sont favorables. N03-03 n'est pas reçu. Le tour `tcmd_57ea5375` n'a émis que de la connaissance. Le tour `tcmd_217af93d` a été rejeté en entier faute de `pilotageOperation`. Les pages WEB affichées étaient héritées.

Le correctif ajoute la recette `RECORD_DECISION`, isole le refus d'une intention incomplète, exige un énoncé borné, et distingue les sources du tour des sources antérieures. La transition de cycle reste l'oracle D5. Aucun appel Nora LIVE dans cette livraison. Réception Morris distincte.

## Réception RECETTE — 05/12/2026 — cohérence sémantique du Journal

**RECETTE ACCEPTED WITH RESERVES — JOURNAL SEMANTIC CONSISTENCY.** Morris reçoit le 05/12/2026 le candidat `bcb9365d02b58df22ba9091cb183ff5eb10c8108`, build `yXK9mZxCEnv10DppuYQrI`, servi en DEV (PID 49725, PG 5433 / `sfia_next_dev`) et en RECETTE (PID 50055, PG 5434 / `sfia_next_recette_ml4`). Schéma 031. Version `0.0.0-dev`. NO RELEASE. NOT ADOPTED.

Morris confirme Procura accessible, trois acquis compatibles coexistants, plus de fausse contradiction sur le parcours observé, dépliage, navigation et documents conservés. Lecture RECETTE au moment de l'intégration : 2 documents, 8 acquis CURRENT, 3 sur `subj_bafeeadd`, synthèse révision 1, 0 relation, `opn_a4880065` OPEN, contrat `tctr_916d77f8` DRAFT v1.

Le candidat DEV `83810298` reste la réception antérieure avec réserves. Le commit `f64f216d` est documentaire, arbre web inchangé. Le delta `bcb9365d` aligne la citation d'un document sur sa révision courante et le remplacement d'un acquis sans `project_id`. Le tour Equipéo `tcmd_b6be924f` n'a pas été rejoué. N03 reste BLOCKED jusqu'au merge et au GO de reprise.

## Complément de réception DEV — 05/12/2026 — cohérence sémantique du Journal

Rattachement aux quatre entrées de delivery Journal du 05/12 : cohérence sémantique, cycle de vie, qualification/navigation et restitution/navigation. Historique conservé, aucune nouvelle livraison par cette écriture documentaire.

**DEV ACCEPTED WITH RESERVES — JOURNAL SEMANTIC CONSISTENCY**, réception fonctionnelle bornée prononcée par Morris le 05/12/2026 sur `8381029883d8db4973434b32eb27ca1a71ff5426`, build DEV `lES-9GAY23NbNuye9uBQm`. PID 34109, PG 5433 / `sfia_next_dev`, schéma 031, `0.0.0-dev`, login 200 rapportés. 43 tests ciblés PASS selon Cursor ; navigateur authentifié non rejoué par Cursor ; navigation exacte confirmée par Morris. [Handoff livraison DEV](https://github.com/mcleland147/sfia-workspace/blob/be59c0a80fdc2c3427b21f39a75a1a70bb544d0c/sfia-review-handoff/latest-chatgpt-review.md) ; [diagnostic résiduel](https://github.com/mcleland147/sfia-workspace/blob/326ddd440a3de4709540a08855b8f70c657abb74/sfia-review-handoff/latest-chatgpt-review.md).

Equipéo : DEV-01 coexistence des quatre acquis et absence de fausse contradiction sur le scénario (comptage Cursor). DEV-02 initial 07:31 UTC PARTIAL historique conservé ; essai 08:43 UTC : relation OPEN persistée entre acq_1032a85f et acq_539aafad, seconde proposition inter-sujets refusée. DEV-03 (10:56 CET) : consultation du sous-sujet, continuité cognitive sans nouvel effet affiché ; focus Journal → message exact après envoi confirmé par Morris. DEV-04 (10:58–11:01 CET) : confirmation rapportée du responsable du parc, validation centrale avant expédition, pas de délégation locale ; aucune prétention de lecture d'un document officiel distinct ; activité COMPLETE, 3 DONE dont résolution sourcée, contradiction absente de la vue ouverte, point sur l'autorité retiré, synthèse du sous-sujet actualisée. Parent encore obsolète, puis consolidé sur demande à 11:04 CET (captures 11:06–11:09) : parent et scénario cohérents, aucune contradiction ouverte visible, questions opérationnelles préservées, divergence dite résolue historiquement ; COMPLETE, production LIMITÉE, 4 DONE / 1 FAILED, consultation LIMITÉE. Statuts DB, sources persistées, compteurs D6/D7 des derniers tours NON OBSERVÉS directement ; aucun nouvel arbitrage/contrat affiché. Consolidation cognitive sur demande, pas de propagation automatique.

Réserves : motif et impact du dernier refus de capitalisation, conservation DB des relations/révisions historiques, restitution exacte du cas mixte de deux contradictions non rejoué ; admission par ID de document moins stricte que par révision (version constitutive et message source à sécuriser) ; pagination partielle, idempotence du rejeu conducteur et autres cas navigateur non exhaustifs. Un refus légitime ne doit pas être contourné.

GO Morris : consolidation documentaire sur la branche candidate, puis préparation/livraison RECETTE par Cursor ; contrôles read-only ciblés, traitement minimal de la provenance avant promotion, tests utiles seulement, publication du code effectivement servi. Si le code change, nouveau SHA et qualification du delta avant réception. Pas de migration, réinitialisation, nouvel appel fournisseur de preuve ou nouveau moteur. Réception RECETTE, intégration PR/CI, merge et reprise N03 restent distincts et soumis aux gates Morris ; regrouper les travaux d'intégration après réception. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / N03 BLOCKED / N03-02 ON HOLD / N03-03/04 NOT RUN / N04–N08 NOT RUN / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.

## delivery_id: DELIV-2026-12-05-STUDIO-NEXT-JOURNAL-RECETTE

- **Date** : 05/12/2026. Réception DEV de `83810298` avec réserves, puis delta de provenance et de remplacement. RECETTE livrée. Release non faite.
- **Réception Equipéo** : contradiction résolue sur le message du Pilote `msg_80efab62`. Historique conservé. Le refus de 11:04 UTC+1 portait sur le remplacement de `acq_6007c1e2`, acquis sans `project_id`. Le motif affiché `FACT_PROMOTION_REFUSED` masquait `SUPERSEDES_FOREIGN_OR_UNKNOWN`.
- **Delta** : un identifiant de document suit la révision courante et les mêmes contrôles qu'une révision. Un acquis sans projet, dans la préparation liée, peut être remplacé. Le refus FACT n'est annoncé que si l'acquis a réellement été écrit en hypothèse.
- **Versioning** : 0.0.0-dev. Schéma 031. NO RELEASE. NOT ADOPTED.
- **Base** : le commit de cette entrée, parent documentaire `f64f216d`, code reçu `83810298`.
- **Campagne** : N03 reste BLOCKED. N03-02 ON HOLD.

## delivery_id: DELIV-2026-12-05-STUDIO-NEXT-JOURNAL-RESTITUTION-NAVIGATION

- **Date** : 05/12/2026. Complément du candidat `c572680c`. DEV uniquement. RECETTE non livrée.
- **Nature** : PATCH. Une synthèse écrite n'est plus présentée comme partielle parce qu'une relation du même tour est refusée. Un acquis sans projet, rattaché à la préparation du projet, n'est plus traité comme un projet étranger. Une révision sans provenance positive ne résout pas une contradiction. Un envoi déjà fait ne ramène plus le fil en bas lorsqu'on ouvre un message exact.
- **Persistance** : mêmes événements D4. Aucune migration. Equipéo et Procura non modifiés.
- **Versioning** : 0.0.0-dev. Schéma 031. NO RELEASE. NOT ADOPTED.
- **Base** : le commit de cette entrée, parent `c572680c`, branche `fix/next-knowledge-semantic-consistency`.
- **Historique** : DEV-02 reste PARTIAL jusqu'à la réception Morris. N03 reste BLOCKED.

## delivery_id: DELIV-2026-12-05-STUDIO-NEXT-KNOWLEDGE-QUALIFICATION-AND-JOURNAL-NAV

- **Date** : 05/12/2026. Complément du candidat `ae6709af`. DEV uniquement. RECETTE non livrée.
- **Nature** : PATCH. Une incompatibilité conservée dans la mémoire est proposée comme relation D4, y compris entre deux hypothèses. La lecture d'un sujet restitue les relations admises. Une résolution factuelle n'accepte ni un message de Nora ni un document qu'elle a produit. Le conducteur réel enchaîne, dans un même tour et une même génération, la création d'un acquis et la relation qui le référence. La restitution conserve la relation à côté de l'acquis. Depuis le Journal, ouvrir un message exact place ce message dans le fil ; une ouverture ordinaire de Travail reste en fin de fil.
- **Persistance** : mêmes événements D4, payload v1. Aucune migration. Aucune correction rétroactive d'Equipéo ou de Procura.
- **Versioning** : 0.0.0-dev. Schéma 031. NO RELEASE. NOT ADOPTED.
- **Base** : le commit de cette entrée, parent `ae6709af`, branche `fix/next-knowledge-semantic-consistency`.
- **Historique** : DEV-01 reste PASS sur son scénario. DEV-02 reste PARTIAL. N03 reste BLOCKED.
- **Limite** : le jugement spontané LIVE de Nora n'est pas exercé par ce lot.

## delivery_id: DELIV-2026-12-05-STUDIO-NEXT-KNOWLEDGE-RELATION-LIFECYCLE

- **Date** : 05/12/2026. Complément du candidat `a9e335c3`. DEV uniquement. RECETTE non livrée.
- **Nature** : PATCH. Une résolution de contradiction exige une qualification FACTUAL et des sources explicitement citées. Le message du tour n'est pas une preuve par défaut. Une vague ultérieure peut référencer un acquis confirmé du même tour. L'échec d'une relation reste visible. Une relation persistée se retrouve par sa génération, pas par un message partagé. La supersession et l'admission sont revérifiées sous verrou.
- **Persistance** : mêmes événements D4, payload v1. Aucune migration.
- **Versioning** : 0.0.0-dev. Schéma 031. NO RELEASE. NOT ADOPTED.
- **Base** : le commit de cette entrée, parent `a9e335c3`, branche `fix/next-knowledge-semantic-consistency`.
- **Campagne** : N03 reste BLOCKED.

## delivery_id: DELIV-2026-12-05-STUDIO-NEXT-KNOWLEDGE-SEMANTIC-CONSISTENCY

- **Date** : 05/12/2026. Candidat DEV, non reçu. RECETTE non livrée.
- **Nature** : PATCH. Le Journal ne fabrique plus une contradiction ni un remplacement à partir des mots communs. Nora qualifie la contradiction matérielle. Studio contrôle les identités, la provenance, l'historique et la restitution.
- **Persistance** : événements D4 existants `knowledge_subject_events`, payload version 1. Aucune nouvelle table, aucune migration.
- **UX** : un acquis long replié montre l'aperçu ; déplié, le texte intégral une seule fois.
- **Versioning** : 0.0.0-dev. Schéma 031. NO RELEASE. NOT ADOPTED.
- **Base** : `main@8f800142`, parent documentaire `5660c0bc`, branche `fix/next-knowledge-semantic-consistency`. Le SHA du commit qui contient cette entrée est le SHA source publié.
- **Campagne** : N03-01 non conforme sur la capitalisation. N03 BLOCKED jusqu'à réception de ce correctif. N03-02 ON HOLD.
- **Statut** : CANDIDATE DEV, réception Morris en attente.

## Complément post-merge et réception N02 — 05/12/2026

Rattachement aux entrées DELIV-2026-12-05-STUDIO-NEXT-CAPABILITY-EFFECT-ADMISSION et DELIV-2026-12-05-STUDIO-NEXT-DOCUMENT-WORKSPACE-HEIGHT ; historique de delivery inchangé.

- PR #697 mergée le 05/12/2026 à 05:47:59 UTC ; `main@8f8001420818415b9e986c55cf96bb98704b57d4`, parents `44130ac2` et `1434b5f5`, arbre dépôt `8afb0ccba433f6380a8aeaf70fc0a77e68d13790`. CI Next post-merge SUCCESS (5 jobs), CI historique SUCCESS sur PR et non déclenchée sur le merge hors périmètre. Git, filiation, arbres et CI vérifiés par ChatGPT. POST-MERGE COMPLETE WITH RESERVES.
- Source des runtimes reçus `131f4eac1fac490b6ecf21d712bbcea7ab475ad5`, arbre web `4826bf91dc18bde15de791fa0e175c213a7820c6` et web/src `1d262263d52eb9b813be06cc328e93f83a59f776`, identiques à main intégré. DEV `PXCKhpdrWxkWlx10a-oTs` (3100), RECETTE `XMT3gYy4lti5CIgYu3bWO` (3200), schéma 031, version 0.0.0-dev ; santé et isolation rapportées par Cursor, aucune reconstruction ni migration. Cleanup SKIPPED — ACTIVE RUNTIME / ROLLBACK PRESERVATION ; checkout historique divergent non aligné.
- Le 05/12/2026, Morris reçoit N02 avec réserves (« ok validé, on peut passer a N03 ») et autorise la poursuite N03 ainsi que la consolidation documentaire Git. N01 ACCEPTED WITH MINOR RESERVES, N02 ACCEPTED WITH RESERVES BY MORRIS, N03 GO — à exercer, N04–N08 NOT RUN, V01–V12 DEFERRED. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.
- Réserves actualisées : dix tests d’admission rapportés PASS ; cinq échecs C4/C5 reproduits selon Cursor sur baseline et candidat, assertions identifiées (D8 autonome, timeout collectes concurrentes, qualification après détachement, pièce inaccessible, HTTP 500 après révocation). Préexistence rapportée, pas de régression démontrée ; vigilance révocation, aucune conclusion de non-fuite. Comparaison documentaire EquipLoans longue accessible selon test navigateur rapporté ; risque de masquage levé sur ce scénario seulement. Figma non relu, ancien handoff Full partiellement régularisé, ruleset 19798462 n’exige pas le gate Next malgré CI Next verte ; réserves WEB/PDF, modèle appliqué, observabilité, délégation/Git LIVE, FinOps CT-10/11 et qualification D7/N05 maintenues. Pas de nouveau hardening avant N03 sans impact réel.
- [Handoff intégration](https://github.com/mcleland147/sfia-workspace/blob/ae9126630057e4605c9d7ca2a8a5eb5d5c4b0663/sfia-review-handoff/latest-chatgpt-review.md) · [Handoff post-merge](https://github.com/mcleland147/sfia-workspace/blob/342e20a22ea95492da2a2c3a20360f732e057bd5/sfia-review-handoff/latest-chatgpt-review.md) · [PR #697](https://github.com/mcleland147/sfia-workspace/pull/697) · [CI post-merge 47485657183](https://github.com/mcleland147/sfia-workspace/actions/runs/47485657183).

## Complément de réception — 05/12/2026 — admission et hauteur documentaire

Rattachement aux entrées DELIV-2026-12-05-STUDIO-NEXT-CAPABILITY-EFFECT-ADMISSION et DELIV-2026-12-05-STUDIO-NEXT-DOCUMENT-WORKSPACE-HEIGHT ci-dessous, dont les états à livraison sont conservés comme historiques.

- Admission : SHA code `005ae2a59e3ebe0b74122105efca5a9a5e5ac5b9`, DEV `1fb1I78fmanHXQwKVuj3n`, RECETTE `rcVrBzLKyibCdaC_BUj22`. Réceptions DEV/RECETTE avec réserves.
- UX : Branche `fix/next-capability-effect-admission`, base `main@44130ac2`. Correctif admission `005ae2a59e3ebe0b74122105efca5a9a5e5ac5b9` ; candidat code cumulé `131f4eac1fac490b6ecf21d712bbcea7ab475ad5`, arbre web `4826bf91dc18bde15de791fa0e175c213a7820c6`, web/src `1d262263d52eb9b813be06cc328e93f83a59f776`. DEV `PXCKhpdrWxkWlx10a-oTs` (3100), RECETTE `XMT3gYy4lti5CIgYu3bWO` (3200), schéma 031, version `0.0.0-dev`, sans migration. Identités Git vérifiées par ChatGPT ; processus, sauvegardes et mesures locales rapportés par Cursor.
- Morris reçoit le correctif d'admission en DEV et RECETTE avec réserves, puis valide visuellement le correctif UX le 05/12 (« c'est ok »). Essai documentaire RECETTE Procura au candidat admission : 1→2 documents (`doc_8918b034`, `doc_25890667`), 1 intervention, 1 contrat DRAFT v1 (`tctr_916d77f8`), 1 version contractuelle, 0 tentative, compteurs contractuels inchangés ; données préservées lors de la livraison UX selon Cursor. Aucun nouveau test contractuel RECETTE demandé. Réception bornée, pas de qualification LIVE globale ni de preuve de tous les modes D7.
- Réserves maintenues : cinq échecs C4/C5 rapportés identiques sur baseline, sorties comparatives à établir ; handoffs DEV admission et UX incomplets au regard du Full (code distant accessible, preuve/captures à régulariser) ; couverture D1–D9 non exhaustive, révision/indisponibilité D4 et reprises D7 à compléter selon risque ; Figma indisponible, Playwright Documents non relancé, smoke authentifié de livraison non exécuté par Cursor ; risque potentiel de contenu masqué en comparaison de versions longues (overflow hidden), à contrôler en N03 ou par test ciblé ; réserves historiques WEB/PDF, identité des outils et modèle appliqué, délégation/Git LIVE et FinOps CT-10/11 maintenues.
- Prochaine étape décidée par Morris : consolidation documentaire directe sur la branche candidate, puis mandat Cursor unique d'intégration (contrôles prospectifs, régularisation des preuves, commit si modifications autorisées, push, PR et CI). Merge soumis à GO distinct, suivi du contrôle post-merge. N02 reste suspendu jusqu'à intégration et décision de reprise ; reprendre Procura sans recommencer N01. N03 ON HOLD ; N04–N08 NOT RUN ; V01–V12 DEFERRED ; R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.
- Preuves : [Diagnostic](https://github.com/mcleland147/sfia-workspace/blob/64d351d69aef4dc55696f19a46f511ce76941a39/sfia-review-handoff/latest-chatgpt-review.md), [DEV admission](https://github.com/mcleland147/sfia-workspace/blob/6d392a0b221a512503d780dd0b9e17de8ba18b04/sfia-review-handoff/latest-chatgpt-review.md), [livraison RECETTE admission](https://github.com/mcleland147/sfia-workspace/blob/8a0568344d0a9c852cec1f88d7a75b452974c143/sfia-review-handoff/latest-chatgpt-review.md), [delivery UX](https://github.com/mcleland147/sfia-workspace/blob/cf13e298e25a2e49098542d340f316bcf83b1941/sfia-review-handoff/latest-chatgpt-review.md).

## delivery_id: DELIV-2026-12-05-STUDIO-NEXT-DOCUMENT-WORKSPACE-HEIGHT

- **Date** : 05/12/2026. Candidat DEV puis RECETTE, réception visuelle Morris en attente.
- **Nature** : PATCH UX. Les panneaux Documents Nora remplissent la hauteur utile du shell, comme Exécution. Le plancher de 634 px et le plafond de lecture de 560 px sont retirés. Ratio 70/30 conservé.
- **Cause mesurée** avant correction, viewport 1080 px : bibliothèque et lecture à 634 px, bas à 814, espace principal jusqu'à 1080. Corps de lecture plafonné à 560 px.
- **Après** : bibliothèque et lecture à 872 px, bas à 1052, écart de 28 px correspondant au padding du shell. `max-height` de lecture : none. Exécution inchangée, bas à 1064.
- **Versioning** : 0.0.0-dev. Schéma 031. NO RELEASE. NOT ADOPTED. Aucune migration.
- **Base** : descendant de `005ae2a5`, branche `fix/next-capability-effect-admission`, main `44130ac2`. Le SHA publié est celui du commit qui contient cette entrée.
- **Statut** : CANDIDATE NOT VISUALLY RECEIVED. N02 BLOCKED. N03 ON HOLD.

## delivery_id: DELIV-2026-12-05-STUDIO-NEXT-CAPABILITY-EFFECT-ADMISSION

- **Date** : 05/12/2026. Candidat DEV, non reçu.
- **Macro-lot** : ML5, correctif d'admission des effets cognitifs. Cycle 08 Delivery / Standard / RUN.
- **Base** : `origin/main` `44130ac2236d207ab3f27d2b3f2ebbb3cc0aa372`. Branche `fix/next-capability-effect-admission`. Le SHA du commit qui contient cette entrée est le SHA source publié ; il n'est pas recopié ici pour éviter une référence circulaire.
- **Cause** : diagnostic `64d351d69aef4dc55696f19a46f511ce76941a39`, blob `d56388583e264ddc7de3691c22e9a6459babb19c`. Tour Procura `tcmd_c5e340dd-d051-4466-843f-dda4555e68b0`. Document `doc_8918b034` conservé. Contrat parasite historique `tctr_916d77f8` non supprimé.
- **Correctif** : une intention D7 applicable est nécessaire pour préparer un contrat. `productionInstruction`, `acceptanceCriteria` et `submit_cursor_contract_production` fournissent le contenu, ils ne l'autorisent pas. Le document interne reste D4. La visionneuse ouvre le contrat seulement s'il est le seul effet admis du tour.
- **Versioning** : 0.0.0-dev. Schéma 031 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
- **Environnement** : DEV uniquement. RECETTE `a981d4bf` / `IDaNdVguUqQuRuQIiLmOF` / PID 95894 protégée. Aucune migration. Aucun appel fournisseur de ce cycle.
- **Tests** : reproduction du DRAFT parasite avant correction ; après correction, persistance e2e du document sans contrat, soumission typée sans intention, contrat D7 légitime sans dispatch, deux effets légitimes, discussion sans version, document après un contrat antérieur, rejeu idempotent. Suites C1, autorité contractuelle et finalisation d'analyse vertes. Cinq échecs C4/C5 identiques sur l'arbre précédent, hors de ce correctif.
- **Statut** : CANDIDATE NOT RECEIVED. N02 Procura BLOCKED. N03 ON HOLD. Aucune PR, aucun merge, aucune promotion.

## delivery_id: DELIV-2026-12-04-STUDIO-NEXT-COGNITIVE-WEB-RECETTE

- **Date** : livraison 04/12/2026 23:55 Europe/Paris (rapport Cursor) ; réception Morris actée ensuite, sans nouvel essai RECETTE.
- **Cycle** : 08 Delivery / Standard / INC ; correctif de rattachement, récupération et qualité de lecture WEB.
- **Base** : `28b4c93cca6b9a87440eb236b4bf128d7d0918e7` ; candidat `a981d4bf6e309ba46ddde9bfd8d9847baa31c736` (6 commits ahead, 0 behind, delta Next uniquement à la réception) ; arbre web `505155783d326d2d95e7ae0727c63e4232187245`, web/src `d665947e5e6961cb17150689c8185b62d2e8b384`.
- **Versioning** : 0.0.0-dev / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED ; aucune migration, schéma 031 inchangé.
- **DEV** : build NNu9ZYGtysgWqqdjQd2XP, port 3100, préservé. **RECETTE** : build IDaNdVguUqQuRuQIiLmOF, port 3200, PID 95894 au contrôle ; base et volume RECETTE distincts, données préservées, sauvegarde restaurée en environnement jetable, rollback prêt. AUTHENTICATED SMOKE NOT RUN ; zéro nouvel appel fournisseur.
- **QA** : 41 + 33 + 14 tests verts rapportés et réutilisés, build dédié réussi ; réception fonctionnelle DEV Morris favorable avec réserves, réception RECETTE prononcée sur les preuves existantes, pas de nouveau test LIVE RECETTE.
- **Sources** : [correctif](https://github.com/mcleland147/sfia-workspace/blob/83fe06c3331f8a247f48435bf3c7f8789615350e/sfia-review-handoff/latest-chatgpt-review.md), [livraison](https://github.com/mcleland147/sfia-workspace/blob/6ce864762bbdcc195f8d4723f582d1b1b2657bf6/sfia-review-handoff/latest-chatgpt-review.md), [Arbitrage Morris §6](../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md#6-arbitrage-morris--réception-du-correctif-et-reprise-de-la-campagne).
- **Statut** : RECEIVED WITH RESERVES — integration pending ; aucune PR/merge constatée pour ce candidat. Ancienne séquence N01/N02 clôturée par décision, nouvelle campagne NOT RUN, N03 ON HOLD. Réserves suivies dans le dossier de qualification.

## delivery_id: DELIV-2026-12-04-STUDIO-NEXT-COGNITIVE-WORK-ATTACHMENT

- **Date** : 2026-12-04
- **Cycle** : 08 Delivery / Standard / INC
- **Nature** : le probe de rattachement ne répond plus à la demande. Il ne qualifie que la relation. Le conducteur suivant retrouve les outils admis. Une relation CLARIFY n'attache plus un travail. Branche `fix/next-cognitive-work-attachment`, base `28b4c93c`. RECETTE non mise à jour. N02 non reçu définitivement.
- **Versioning** : 0.0.0-dev · schéma 031 · NO RELEASE · NOT ADOPTED
- **Statut** : DEV — fenêtre de lecture WEB distincte de la citation, page PDF désignée, lectures complémentaires et restitution d'interruption ; plafonds inchangés ; RECETTE `4ba2ce87` non remplacée ; N02 non reçu

## delivery_id: DELIV-2026-12-04-STUDIO-NEXT-COGNITIVE-INTEGRATION-PREPARATION

- **Date** : 2026-12-04
- **Cycle** : 08 Delivery / Standard / EVOL
- **Nature** : capitalisation de la réception Morris ACCEPTED WITH RESERVES — COGNITIVE REFACTORING. Aucune modification fonctionnelle. Snapshot reçu `d6a5fa36768d8a967e2e84c94d5b6b15855c1bfb`, arbre web `a1b08e51fcc01d75c617c96d8337cbf422bed0fe`, handoff `f71a9ef1`, build historique `46jsEaAfwGwF-AyLHP3hc` non reporté sur le SHA produit.
- **Versioning** : 0.0.0-dev · schéma `031_realization_continuity_operations` · NO RELEASE · NOT ADOPTED
- **Statut** : READY FOR RECETTE PREPARATION — commit produit local soumis à GO ; push, PR, merge et RECETTE non engagés

## delivery_id: DELIV-2026-12-04-STUDIO-NEXT-COGNITIVE-FINAL-RECEPTION-CHECK

- **Date** : 2026-12-04
- **Cycle** : 09 QA / Critical / INC
- **Nature** : trois contrôles de sortie. Rattachement non inventé. Extrait documentaire borné. Page HSE lue sans projet, couverture PARTIAL, 0,0226 USD, build `46jsEaAfwGwF-AyLHP3hc`. Réception non prononcée.
- **Versioning** : 0.0.0-dev · NO RELEASE · NOT ADOPTED
- **Statut** : READY FOR RECEPTION WITH RESERVES

## delivery_id: DELIV-2026-12-04-STUDIO-NEXT-COGNITIVE-EXIT-CORRECTIONS

- **Date** : 2026-12-04
- **Cycle** : 08 Delivery / Critical / INC
- **Nature** : causes établies sur la qualification du matin, corrections de restitution, de terminaison et de recherche, rejeu documentaire et web sous GO. Coût du rejeu 0,0885 USD. Travail final OPEN / AWAIT_PILOT / SUFFICIENT. Git non joué. Réception non prononcée.
- **Versioning** : 0.0.0-dev · NO RELEASE · NOT ADOPTED
- **Statut** : READY FOR RECEPTION WITH RESERVES

## delivery_id: DELIV-2026-12-04-STUDIO-NEXT-INTEGRATED-COGNITIVE-QUALIFICATION

- **Date** : 2026-12-04
- **Cycle** : 09 QA / Critical
- **Nature** : qualification cognitive sur runtime isolé `xniGB4Gwgsx_F2Hn7N4bd`, cinq demandes dans une préparation, web réel, Git non joué faute de dépôt autorisé. Coût enregistré 0,1159 USD, couverture PARTIAL et UNKNOWN. Travail laissé OPEN / CONTINUE malgré une suffisance SUFFICIENT. Pas de réception, pas de N03.
- **Versioning** : 0.0.0-dev · NO RELEASE · NOT ADOPTED
- **Statut** : PASS WITH RESERVES

## delivery_id: DELIV-2026-12-04-STUDIO-NEXT-COGNITIVE-PATH-CONVERGENCE

- **Date** : 2026-12-04
- **Cycle** : 08 Delivery / Critical
- **HEAD documentaire** : `be1faaaa39576468d0f937d38c80ebb9b687c902`
- **Nature** : le parcours produit `postUserMessageAndNora` traverse l'admission, Nora et le Runner. Une délégation Terra medium part dans ce parcours. Une proposition admise est demandée au fournisseur à la poursuite du même travail. Terra high n'est pas émis. Une recherche scriptée suivie d'une ouverture refusée se termine sans seconde génération. Une URL découverte ne crée plus de travail. Pas de LIVE.
- **Versioning** : 0.0.0-dev · NO RELEASE · NOT ADOPTED
- **Statut** : READY WITH RESERVES · qualification cognitive intégrée non engagée

## delivery_id: DELIV-2026-12-04-STUDIO-NEXT-COGNITIVE-PILOTAGE-DOC

- **Date** : 2026-12-04
- **Nature** : arbitrage Morris et synchronisation documentaire directe ; aucun delivery technique.
- **Base** : `d5558d648849831f2ff986f9076a9beca392d6ee` ; branche `fix/next-cognitive-investigation-efficiency`, main inchangée.
- **Décision** : [conduite cognitive et délégation §5](../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md) ; construire par capacités, vérifier localement (2–3 demandes LIVE ponctuelles sous GO distinct pour le socle), qualifier globalement en fin de macro-lot. L'ancienne campagne reste PREPARED — NOT RUN ; pas de budget ni de paramètres nouveaux adoptés.
- **Suivi** : [trajectoire et réserves](chantiers-actifs/convergence-openai-studio/suivi-conduite-cognitive-et-delegation.md). Socle 9f3dceaa reçu techniquement avec réserves ; aucun nouveau test, LIVE, code, PR, merge, promotion ou adoption. Qualification cognitive intégrée différée à la cible suffisamment complète, sans modifier les oracles ou protections.
- **Statut** : DOCUMENTED CANDIDATE / NO LIVE OR BUILD GO / NO RELEASE / NOT ADOPTED.

## delivery_id: DELIV-2026-12-04-STUDIO-NEXT-COGNITIVE-CONVERGENCE-CONTINUATION

- **Date** : 2026-12-04
- **Cycle** : 08 Delivery / Critical
- **HEAD documentaire** : `be1faaaa39576468d0f937d38c80ebb9b687c902`
- **Nature** : correction de l'admission, du bornage et de l'isolation du spécialiste de lecture. Allocation du parent sur la prochaine invocation, pas au milieu du Runner. Plafond enfant de 4 tours retiré. Identité de build isolé inconnue si le fichier manque. Pas de LIVE.
- **Versioning** : 0.0.0-dev · NO RELEASE · NOT ADOPTED
- **Statut** : READY WITH RESERVES · convergence non achevée · qualification intégrée non faite

## delivery_id: DELIV-2026-12-04-STUDIO-NEXT-ADAPTIVE-COGNITIVE-CONVERGENCE

- **Date** : 2026-12-04
- **Cycle** : 08 Delivery / Critical
- **HEAD documentaire** : `be1faaaa39576468d0f937d38c80ebb9b687c902`
- **Nature** : délégation facultative en lecture seule via Agents SDK `asTool`. Nora reste l'interlocutrice. Le spécialiste n'a ni web, ni mutation, ni récursion. Une ressource hors catalogue est refusée avant émission. Le garde cognitif est partagé. Les 32 tours ne sont pas activés.
- **Versioning** : 0.0.0-dev · NO RELEASE · NOT ADOPTED
- **Statut** : READY WITH RESERVES · qualification intégrée non faite · pas de LIVE de cette capacité

## delivery_id: DELIV-2026-12-04-STUDIO-NEXT-VIABILITY-CHECKS

- **Date** : 2026-12-04
- **Cycle** : 09 QA / Standard
- **HEAD documentaire** : `be1faaaa39576468d0f937d38c80ebb9b687c902`
- **Nature** : trois demandes LIVE ponctuelles sur un runtime isolé, build `4lIup-GXI-RfHoa3kFY_M`, port 3197, base `sfia_next_e2e`. Pas de campagne 32 tours. Coût estimé enregistré environ 0,08 USD, couverture PARTIAL.
- **Versioning** : 0.0.0-dev · NO RELEASE · NOT ADOPTED
- **Statut** : VIABILITY OBSERVED WITH RESERVES · pas de réception cognitive exhaustive

## delivery_id: DELIV-2026-12-04-STUDIO-NEXT-LIVE-PREP

- **Date** : 2026-12-04
- **Cycle** : 09 QA / Critical
- **Base** : `9a183b56dc9dd229bc51275d9a9611c012fd345d`
- **Réception** : candidat `9f3dceaa` ACCEPTED WITH RESERVES BY MORRIS
- **Nature** : préparation d'une campagne LIVE bornée. Aucun appel fournisseur. Le prix de `POST /responses/input_tokens` n'est pas publié ; au tarif Terra pessimiste, l'exposition dépasse 5 USD. Campagne `native-mono-agent-live-20261204-01` non créée.
- **Versioning** : 0.0.0-dev · NO RELEASE · NOT ADOPTED
- **Statut** : PREPARED — NOT RUN · STOP — LIVE BUDGET NOT QUALIFIED
- **Snapshot / Handoff / build** : 813062574b0490db4ae92b4e5ee60f3fad2542ce / c897456b88c81e968da6a06010927337761e031f / 4lIup-GXI-RfHoa3kFY_M (non démarré) ; revue delta en attente ; aucun GO financier/REAL.
- **Précision** : coût de comptage inconnu selon rapport ; hypothèse pessimiste à vérifier, pas une facture. Proposition 5 USD non autorisée pour dépense.

## delivery_id: DELIV-2026-12-04-STUDIO-NEXT-NATIVE-EXIT-QA

- **Date** : 2026-12-04
- **Cycle** : 09 QA / Critical
- **Base** : `9a183b56dc9dd229bc51275d9a9611c012fd345d`
- **Candidat d'entrée** : `fe4c7e7683e7495ec7a66cc0bad82490d6b19102`
- **Nature** : preuves PostgreSQL, D7 de composant, et reprise navigateur après perte de la réponse HTTP. Build isolé `qc93WWKaftHacxsbF9Jbg`, port 3198, transport substitué. Aucun appel fournisseur réel.
- **Schéma** : 031 inchangé
- **Versioning** : 0.0.0-dev · NO RELEASE · NOT ADOPTED
- **Réserve** : restitution sous contrainte non démontrée ; adaptation de modèle non appliquée au-delà de Luna Medium ; `g-live-env-test` non réutilisable. Réception Morris distincte.
- **Statut** : qualification locale · pas de commit produit technique · pas de promotion
- **Réception ultérieure** : 9f3dceaa ACCEPTED WITH RESERVES BY MORRIS (04/12) ; Handoff 3473e6a2cae81d466168f82d33429746bc31e44a ; aucune réception cognitive ou adoption.

## delivery_id: DELIV-2026-12-04-STUDIO-NEXT-NATIVE-CATALOG-BOUND

- **date_local**: 2026-12-04 (Europe/Paris)
- **base**: `9a183b56dc9dd229bc51275d9a9611c012fd345d` après fast-forward documentaire depuis `72509f5a`. Aucun commit produit de ce passage.
- **borne**: sortie effective = minimum du reliquat d'enveloppe, du catalogue (128 000) et de la fenêtre de contexte. Les 32 tours exigent un transport substitué.
- **preuves**: tests de borne, nominal simple, neuf tours hors campagne, PostgreSQL e2e déjà établi. Navigateur cognitif non rejoué.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-04-STUDIO-NEXT-NATIVE-APPLICATION

- **date_local**: 2026-12-04 (Europe/Paris)
- **lane**: construction locale, PostgreSQL `sfia_next_e2e`, build isolé. DEV servi et RECETTE non redémarrés.
- **head_produit**: `72509f5a51315a04254708654a8a5f799d8459c3`
- **construction_sha**: non attribué. Aucun commit produit.
- **preuve**: `postUserMessageAndNora` sans campagne, transport substitué, réponse persistée, rejeu de la même clé sans nouvelle génération.
- **campagne**: les tests écrivent dans un fichier temporaire. Une enveloppe protégée n'est pas remplacée. `g-live-env-test` n'est pas reconstruit.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-04-STUDIO-NEXT-NATIVE-FOUNDATION-INTEGRATED

- **date_local**: 2026-12-04 (Europe/Paris)
- **lane**: construction locale et build isolé. Le DEV servi et la RECETTE ne sont pas redémarrés.
- **branch**: `fix/next-cognitive-investigation-efficiency`
- **head_produit**: `72509f5a51315a04254708654a8a5f799d8459c3`
- **construction_sha**: non attribué. Aucun commit produit.
- **capacite**: qualification intégrée du socle mono-agent. La délégation n'est pas activée.
- **preuves**: garde d'émission, parcours `generateNoraReply` sous transport substitué, arrêt naturel à 9 réponses, arrêt SDK à 32, réserve tenue sans génération.
- **reserves**: la synthèse sous contrainte est la restitution technique existante, pas une génération cognitive supplémentaire. PostgreSQL et navigateur de ce cycle sont distingués dans le pack. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-04-STUDIO-NEXT-NATIVE-CONDUCTION-LOCAL

- **date_local**: 2026-12-04 (Europe/Paris)
- **lane**: construction locale. Aucun redémarrage DEV ni RECETTE. Aucune migration.
- **branch**: `fix/next-cognitive-investigation-efficiency`
- **base_main**: `d0544f44d8d9676dbe04682948f6daf90ec3a6a7`
- **head_initial**: `72509f5a51315a04254708654a8a5f799d8459c3`
- **construction_sha**: non attribué. Le commit produit n'est pas autorisé par ce mandat.
- **capacite**: socle nominal mono-agent. La délégation n'est pas activée.
- **schema_revision**: inchangé, `031`.
- **calibration**: `maxTurns` 32 uniquement si `SFIA_EXPERIMENTAL_SDK_MAX_TURNS=32`. Les profils opérationnels restent 2/8/8. Seuils 1M et 2M inchangés. Réserve 12 000 tokens : l'émission suivante est refusée et les acquis suivent la restitution technique existante.
- **preuves**: tests unitaires du conducteur, de la terminaison, de la restitution, de l'allocation initiale, du garde d'émission, d'un arrêt SDK à 2 tours et d'un arrêt naturel après plus de 8 tours sous transport substitué. Pas de LIVE. Le runtime DEV servi n'est pas basculé.
- **reserves**: référence mono-agent non reçue. Qualité cognitive et efficience non mesurées. Build expérimental isolé non produit. Délégation en attente du gate.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-03-STUDIO-NEXT-FINOPS-OBSERVABILITY-FINALIZATION

- **date_local**: 2026-12-03 (Europe/Paris)
- **lane**: DEV `127.0.0.1:3100`, base `sfia_next_dev` port 5433. RECETTE PID 96312 non modifiée.
- **branch**: `fix/next-cognitive-investigation-efficiency`
- **base_main**: `d0544f44d8d9676dbe04682948f6daf90ec3a6a7`
- **head_initial**: `65fc7aa43d299193114b953c90d7e5495d76c697`
- **construction_sha**: `822bead2eb1a6bdf8b8593737f28eacf2835d259`
- **web_tree**: identique entre ce commit documentaire et `822bead2`
- **build_id**: `WbRA397NzCIeK0Hi_0fLt`
- **schema_revision**: inchangé, `031`. Aucune migration.
- **checkpoint_b**: B RESIDUAL REGULARIZATION VERIFIED — DETERMINISTIC INTEGRATION. Un chemin listé n'est couvert que par une identité unique de dépôt, de chemin exact et de version. Une restriction web postérieure bloque la lecture de la session.
- **ct10**: la filiation parent/enfant est un marqueur exact. Le rejeu après attribution ne crée pas une seconde observation. Un autre projet est refusé.
- **ct11**: deux segments identifiés ne deviennent pas trois. L'entrée cumulée reste distincte de l'entrée maximale. Les frais web non tarifés laissent l'estimation en couverture partielle. L'inspection affiche Estimation Studio, la durée des générations observées et les observations non attribuées.
- **preuves**: consultation, projection, frontière web, attribution PostgreSQL sur `sfia_next_e2e`. Exemple simulé : 0,10 + 0,025 + 0,025 + 0,01 = 0,16 USD, couverture partielle, frais web non déterminés. Ce n'est pas une facture.
- **reserves**: dix-huit erreurs TypeScript historiques. Deux échecs unitaires historiques hors diff. Aucune campagne LIVE. Les usages historiques non rattachés ne sont pas réécrits. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED
- **note_sha**: le SHA de ce commit documentaire n'est pas le SHA du build. Le build correspond à `822bead2`.

## delivery_id: DELIV-2026-12-03-STUDIO-NEXT-INVESTIGATION-OBSERVABILITY-FINOPS

- **date_local**: 2026-12-03 (Europe/Paris)
- **lane**: DEV `127.0.0.1:3100`, base `sfia_next_dev` port 5433. RECETTE PID 96312 non modifiée.
- **branch**: `fix/next-cognitive-investigation-efficiency`
- **base_main**: `d0544f44d8d9676dbe04682948f6daf90ec3a6a7`
- **head_initial**: `314b827f4d1e57e15bf7e28f0bc4bc876dda7f40`
- **construction_sha**: `c2882324b795df68b967a3325119a8bd01374664`
- **web_tree**: `8a8c10fa0f3736d2ceb32387f7f0a039fb7301ce`
- **build_id**: `zzCzthHdSTnrHbr_edw9j`
- **schema_revision**: inchangé, `031`. Aucune migration.
- **scope**: régularisation B-R01 à B-R04, puis lot C. Une page déjà vue peut être rouverte si la session n'est plus valable. Une restriction de document s'applique à ses révisions. Les notes réinjectées ne se dupliquent pas. Les appels web comptent les exécutions, pas les sources du journal. Un segment absent n'est pas le segment zéro. Un frais web non tarifé laisse le coût token en couverture partielle.
- **checkpoint_b**: B REGULARIZATION DETERMINISTICALLY VERIFIED. Preuves dans `consultation-evidence-integration.test.ts`, provenance, c14, c19, c15, c16 et conducteur web.
- **preuves_c**: projection FinOps, comptabilité d'usage et tarif. Exemple déterministe : 0,10 connu + 0,05 partiel + frais inconnus = 0,15 en couverture partielle. Aucun appel OpenAI, WEB LIVE ou Admin API.
- **reserves**: deux échecs unitaires historiques hors diff. Dix-huit erreurs TypeScript historiques. Le test `reattaches the same counters` passe lorsque l'empreinte de clé attendue correspond à la lane ; sans cette liaison il est refusé par le garde de lane. Durées LIVE non mesurées. Les neuf usages historiques non rattachés ne sont pas réécrits. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED
- **note_sha**: le SHA de ce commit documentaire n'est pas inscrit ici. L'arbre web est celui de `c2882324`. Ce commit ne modifie pas `web/`.

## delivery_id: DELIV-2026-12-03-STUDIO-NEXT-INVESTIGATION-CONSULTATION-FINALIZATION

- **date_local**: 2026-12-03 (Europe/Paris)
- **lane**: DEV `127.0.0.1:3100`, PID 74814, base `sfia_next_dev` port 5433. RECETTE PID 96312 non modifiée.
- **branch**: `fix/next-cognitive-investigation-efficiency`
- **base_main**: `d0544f44d8d9676dbe04682948f6daf90ec3a6a7`
- **head_initial**: `ef419bb8970f96e6dec4bba08688a157a15070c9`
- **construction_sha**: `986101ccdc9e4f3dccbb382f4c4c96fbe012abf2`
- **web_tree**: `aa1859d9e9143dc452be651eddd347a081eae658`
- **build_id**: `HAQwdkR8lqe1e_k1D-tZa`
- **schema_revision**: inchangé, `031`. Aucune migration.
- **scope**: finalisation du lot B. Les outils web, Git et documentaires écrivent l'empreinte, les plages et le refus réellement observés. Une page tronquée reste partielle. L'inventaire ne transfère pas la couverture d'un dépôt ou d'une version à un autre. Le bloc de reprise conserve les acquis déterminants. Le lot C n'est pas commencé.
- **preuves**: `consultation-evidence-integration.test.ts`, provenance, conducteur, frontières web c14 et c19, lecture documentaire PostgreSQL, continuité et autorité. `tsc --noEmit` : 18 erreurs historiques. Build de production DEV. Login DEV 200. Aucun appel OpenAI, WEB LIVE ou Cursor REAL.
- **reserves**: deux échecs unitaires historiques hors de ce raccordement (`d4-record-knowledge-conduction`, `ml4c-s01-s03-guards`). Dix-huit erreurs TypeScript historiques. Le gain de temps LIVE n'est pas mesuré. Attribution FinOps transmise au lot C. N03 ON HOLD. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED
- **note_sha**: le SHA de ce commit documentaire n'est pas inscrit ici. L'arbre web ci-dessus est celui du commit de construction, et ce commit ne modifie pas `web/`.

## delivery_id: DELIV-2026-12-03-STUDIO-NEXT-INVESTIGATION-CONSULTATION-EFFICIENCY

- **date_local**: 2026-12-03 (Europe/Paris)
- **lane**: DEV `127.0.0.1:3100`, base `sfia_next_dev` port 5433. RECETTE non modifiée.
- **branch**: `fix/next-cognitive-investigation-efficiency`
- **base_main**: `d0544f44d8d9676dbe04682948f6daf90ec3a6a7`
- **head_initial**: `4fbae98e38c0dc0141af968029b5734f5f29b80f`
- **construction_sha**: `ffa9999e627b27fdd0e8f783ee80621f426a0b46`
- **web_tree**: `3e31eabb86d41098d26de234d8a89072a5794d8a`
- **build_id**: `Qt-svThAHDedWdoj0eLvG`
- **schema_revision**: inchangé, `031`. Aucune migration.
- **scope**: lot B, consultations, réutilisation et provenance. Morris a reçu le lot A avec réserves et a intégré à ce cycle la régularisation de continuité : un échec technique ne fabrique plus `AWAIT_PILOT`, une attente réelle survit à la prise de possession, et un nouvel acte du Pilote peut la lever. La couverture conserve la lecture historique, la version et les plages. Une découverte n'est pas présentée comme une lecture. Le lot C n'est pas commencé.
- **preuves**: tests de couverture, de conducteur, de frontières Git et WEB, de continuité PostgreSQL et d'autorité. Build de production DEV. Aucun appel OpenAI, WEB LIVE ou Cursor REAL.
- **reserves**: quatre échecs unitaires historiques, dont deux frontières WEB AVAILABLE/DENIED inchangées par ce lot. Dix-huit erreurs TypeScript historiques. Durées 120 s / 360 s non mesurées en LIVE. Attribution FinOps transmise au lot C. N03 ON HOLD. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED
- **note_sha**: le SHA de ce commit documentaire n'est pas inscrit ici. L'arbre web ci-dessus est celui du commit de construction.

## delivery_id: DELIV-2026-12-03-STUDIO-NEXT-COGNITIVE-CONDUCT-RESIDUAL

- **date_local**: 2026-12-03 (Europe/Paris)
- **lane**: DEV `127.0.0.1:3100`, base `sfia_next_dev` port 5433. RECETTE non modifiée.
- **branch**: `fix/next-cognitive-investigation-efficiency`
- **base_main**: `d0544f44d8d9676dbe04682948f6daf90ec3a6a7`
- **head_initial**: `1f110132f7cf80c402401764c50ac2b413baef2d`
- **construction_sha**: `a468e06ff44bb63a7a86e413ad56d19f04de379b`
- **web_tree**: `6518e209e674daf8c708d14b5f17171e9fae1b32`
- **build_id**: `2z6tr3HFzUsY8UE00S-L1`
- **schema_revision**: inchangé, `031`. Aucune migration.
- **scope**: correction résiduelle du lot A. Un achèvement déclaré ne ignore plus un travail nécessaire encore ouvert. Un travail facultatif ou résolu peut se terminer. Un travail OPEN n'est admis que si l'attente du Pilote est positivement établie. Une qualification réutilisée suit la filiation du travail, pas une inclusion de texte. Morris accepte les réserves non bloquantes déjà qualifiées. Les lots B et C ne sont pas commencés.
- **preuves**: tests R01 sur la fonction terminale et le conducteur, R02 sur les deux consommateurs PostgreSQL, R03 sur la filiation, la négation, la révision et l'attente persistée. Suites d'autorité et de continuité cognitive rejouées. Build de production DEV. Aucun appel OpenAI, WEB LIVE ou Cursor REAL.
- **reserves**: quatre échecs unitaires historiques et dix-huit erreurs TypeScript historiques inchangés. Sources PARTIAL et qualification LIVE réservées aux lots suivants. Objectifs 120 s / 360 s indicatifs. N03 ON HOLD. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED
- **note_sha**: le SHA de ce commit documentaire n'est pas inscrit ici. L'arbre web ci-dessus est celui du commit de construction.

## delivery_id: DELIV-2026-12-03-STUDIO-NEXT-COGNITIVE-CONDUCT-FINALIZATION

- **date_local**: 2026-12-03 (Europe/Paris)
- **lane**: DEV `127.0.0.1:3100`, base `sfia_next_dev` port 5433. RECETTE non modifiée.
- **branch**: `fix/next-cognitive-investigation-efficiency`
- **base_main**: `d0544f44d8d9676dbe04682948f6daf90ec3a6a7`
- **head_initial**: `9cf674d19084f9dbe01406fc25425bfbaefdb8ca`
- **construction_sha**: `30495bf0436cef9aa3174d8b7af4bb3f1857187e`
- **web_tree**: `bcaa2692b575cc762f24af321f9897680ee761f9`
- **build_id**: `0dKMLHXJ1teiSK_XbWhhN`
- **schema_revision**: inchangé, `031`. Aucune migration.
- **scope**: finalisation du lot A. Une frontière technique réutilise la dernière qualification applicable. Sans qualification exploitable, une seule réévaluation est possible si l'objectif et les acquis le justifient. Une question ouverte ou bloquée ne déclenche plus une continuation autonome. Un objectif insuffisant, un déterminant encore ouvert ou un audit exhaustif incomplet ne sont plus déclarés achevés. Une suspension n'est plus présentée comme une attente du Pilote. La progression utile ignore les refus répétés et la réécriture du travail restant. Les deux consommateurs d'exécution autorisés refusent un budget encore marqué épuisé et un travail OPEN encore en continuation. Le dépassement de périmètre du premier delivery n'est pas effacé ; Morris l'a régularisé pour ces deux fichiers seulement.
- **preuves**: tests de conduite F01–F21, suites cognitives unitaires et PostgreSQL sur `sfia_next_e2e`, build de production DEV. Quatre échecs unitaires et 18 erreurs `tsc --noEmit` identiques sur main `d0544f44`, le candidat `9cf674d1` et ce candidat. Aucun appel OpenAI, WEB LIVE ou Cursor REAL.
- **reserves**: la reformulation sémantique générale et la déduplication des sources PARTIAL restent au lot B. Les objectifs 120 s / 360 s ne sont pas démontrés. Les réserves N01 et N02 restent ouvertes. N03 reste ON HOLD. NO RELEASE. NOT ADOPTED. Lot A : FINALIZATION DELIVERED — REVIEW PENDING.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED
- **note_sha**: le SHA de ce commit documentaire n'est pas inscrit ici. L'arbre web ci-dessus est celui du commit de construction. Ce commit ne modifie pas `projects/sfia-studio-next/web`.

## delivery_id: DELIV-2026-12-03-STUDIO-NEXT-COGNITIVE-CONDUCT-EFFICIENCY

- **date_local**: 2026-12-03 (Europe/Paris)
- **lane**: DEV `127.0.0.1:3100`, base `sfia_next_dev` port 5433. RECETTE non modifiée.
- **branch**: `fix/next-cognitive-investigation-efficiency`
- **base_main**: `d0544f44d8d9676dbe04682948f6daf90ec3a6a7`
- **construction_sha**: `f10b5b412711d1ab917510fce33814639d0e78ac`
- **web_tree**: `d1a1687dc9e9421cc11748f01f7f46ba9a923dca`
- **build_id**: `PSb0F0xKqGWPIMg3zh9zc`
- **schema_revision**: inchangé, `031`. Aucune migration.
- **scope**: lot A seulement. Une limite technique de segment ne fabrique plus une qualification, une question `seg-boundary-remaining`, ni un travail restant. La continuation autonome ne repart que si le travail réel de Nora est encore ouvert. La suffisance cognitive n'est plus écrasée par la readiness du contrat. Une liste de travail explicitement vide peut clore le travail restant. La stagnation ignore les simples découvertes et les reformulations. Les lots B et C ne sont pas implémentés.
- **preuves**: tests unitaires de conduite, suite unitaire hors échecs préexistants non liés, tests PostgreSQL cognitifs et d'autorité sur `sfia_next_e2e`. Build de production DEV. Aucun appel OpenAI, WEB LIVE ou Cursor REAL.
- **reserves**: les objectifs 120 s / 360 s ne sont pas démontrés. Les réserves N01 et N02 restent ouvertes. N03 reste ON HOLD. Deux tests unitaires WEB et deux tests de source préexistants échouent sur cette baseline sans lien avec le lot A. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED
- **note_sha**: le SHA de ce commit documentaire n'est pas inscrit ici. L'arbre web ci-dessus est celui du commit de construction. Le commit documentaire ne modifie pas `projects/sfia-studio-next/web`.

## delivery_id: DELIV-2026-12-03-STUDIO-NEXT-JOURNAL-RECONCILIATION

- **date_local**: 2026-12-03 (Europe/Paris)
- **lane**: DEV `127.0.0.1:3100`, base `sfia_next_dev` port 5433. RECETTE non modifiée.
- **branch**: `fix/next-initial-context-consolidation`
- **HEAD_base**: `bf4c95a5def1d674cba45a31c0b0de121fb202ff`
- **schema_revision**: inchangé, `031`. Aucune migration.
- **scope**: la consolidation initiale peut organiser plusieurs sujets et sous-sujets sans quota. Un fil multisegment relit le Journal entre les segments et se termine par une réconciliation. La propriété de l'opération est contrôlée dans la transaction d'écriture. Une synthèse plus récente est conservée. Le verbe métier « confirme » ne bloque plus une synthèse. Les écarts d'interface de la réception Equipéo sont corrigés ou qualifiés. Equipéo et Intervenio ne sont pas réécrits.
- **preuves**: tests unitaires d'honnêteté de synthèse. Test PostgreSQL sur `sfia_next_e2e` : perte de propriété avant écriture, perte de propriété dans la transaction, segment suivant qui voit l'acquis du précédent, appel de réconciliation seulement si plusieurs segments. Qualification LIVE DEV, Luna medium, projet isolé Réseau Valclaire : parent et deux sous-sujets, puis révision de la livraison hebdomadaire en mardi et vendredi avec historique conservé, point ouvert maintenu sur la signature des achats.
- **reserves**: la consolidation initiale de ce scénario n'a pas créé d'acquis ni le point ouvert ; ils sont apparus au tour d'évolution. La réconciliation multisegment est prouvée sur un double déterministe, pas sur un appel LIVE long. Les écrans authentifiés n'ont pas été reparcourus dans ce cycle. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-03-STUDIO-NEXT-CONTEXT-JOURNAL-EXPLOITATION

- **date_local**: 2026-12-03 (Europe/Paris)
- **lane**: DEV `127.0.0.1:3100`, base `sfia_next_dev` port 5433. RECETTE non modifiée.
- **branch**: `fix/next-initial-context-consolidation`
- **HEAD_base**: `92544383b0fb8ce94082b91628a1337344e3ed49`
- **schema_revision**: inchangé, `031`. Aucune migration.
- **scope**: la consolidation initiale analyse le fil complet, par segments de messages entiers si un appel ne suffit pas. Chaque proposition cite ses messages sources, vérifiés par Studio. Le Journal devient un outil de lecture de Nora (`read_subject_knowledge`, historique au-delà des messages rattachés). La propriété de l'opération est revérifiée avant l'écriture. Le sas reste non bloquant. Les projets déjà créés ne sont pas reconsolidés.
- **preuves**: tests unitaires de couverture (message au-delà de 4 000 caractères, fait au milieu d'un fil au-delà de 24 000, correction finale, segmentation sans perte, refus d'un identifiant étranger). Test PostgreSQL sur `sfia_next_e2e` : provenance du message ancien, synthèse à plusieurs messages, identifiant étranger écarté, aucune écriture si la propriété est perdue, reprise sans doublon. Qualification LIVE DEV sur un projet isolé : consolidation confirmée, acquis sourcés sur les messages réels, puis lecture du fait placé en fin de message long.
- **reserves**: la première consolidation n'a pas retenu ce fait de fin de message. Nora l'a retrouvé ensuite en relisant le fil. La réception utilisateur n'est pas faite. Intervenio RECETTE inchangé. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-03-STUDIO-NEXT-INITIAL-CONTEXT-CONSOLIDATION

- **date_local**: 2026-12-03 (Europe/Paris)
- **lane**: DEV `127.0.0.1:3100`, base `sfia_next_dev` port 5433. RECETTE non modifiée.
- **branch**: `fix/next-initial-context-consolidation`
- **HEAD_base**: `a7942d3ffb3374069dc6a2c6b813c68cf29c601b`
- **schema_revision**: inchangé, `031`. Aucune migration.
- **scope**: l'étape 2 de la création devient une consolidation cognitive de Nora, obligatoire après la création durable. Elle consomme le fil du sas et le Journal existant, écrit par les propriétaires D4, puis la trajectoire consomme ce résultat. Le spinner de progression utilise un arc asymétrique. Les libellés de clarification, de confirmation et de trajectoire proposée sont alignés sur leur état.
- **preuves**: tests unitaires du statut, de la troncature et de la forme animée. Test PostgreSQL déterministe sur `sfia_next_e2e` : écritures, hiérarchie, synthèse, point ouvert, absence de décision, dépendance de la trajectoire, reprise sans doublon. Une consolidation LIVE DEV, Luna medium, a confirmé des synthèses et des points ouverts sur un projet synthétique isolé. Le même appel n'a pas ajouté d'acquis nouveau.
- **reserves**: la réception RECETTE et la reconsolidation d'Intervenio ne sont pas faites. N01 reste accepté avec réserves. N02 reste suspendu. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-COMMON-CANDIDATE

- **date_local**: 2026-12-02 (Europe/Paris)
- **lane**: branche `fix/next-public-web-search`, puis RECETTE `127.0.0.1:3200` au SHA de ce commit. DEV `127.0.0.1:3100` reste sur `d2623541` jusqu'au prochain remplacement.
- **branch**: `fix/next-public-web-search`
- **HEAD_base**: `d2623541a769056c5938e6223caf7b5df4e93e8f`
- **schema_revision**: inchangé, `031`. Aucune migration.
- **scope**: le candidat commun conserve la dictée reçue, le service WEB Responses direct, la suppression de l'agent imbriqué et l'isolation des admissions. Luna medium devient aussi la ressource initiale de la RECETTE lorsque v0.2 est admis par `qualified-v0.2`. Le gate RECETTE, les admissions, les efforts et l'allocation adaptative ne changent pas. Le service WEB reste Terra medium.
- **preuves**: `3fe150b7` est ancêtre. Morris a reçu la dictée avec réserves et, vers 20:53, une réponse USB-C COMPLETE en environ deux minutes, avec une couverture FinOps partielle. Les tests de politique couvrent DEV v0.2, RECETTE qualifiée, RECETTE non qualifiée, v0.1 et une lane non autorisée.
- **reserves**: fidélité et confort de dictée. Couverture FinOps WEB partielle. Allocation adaptative LIVE non démontrée. Confidentialité absolue non démontrée. G-WEB-MIXED non prouvé. MP06 et MP07 reçus avec réserves, non clos. Réception RECETTE à faire. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-WEB-DIRECT-RESPONSES

- **date_local**: 2026-12-02 (Europe/Paris)
- **lane**: DEV `127.0.0.1:3100`. RECETTE non modifiée.
- **branch**: `fix/next-public-web-search`
- **HEAD_base**: `4cbfaef855ee1c1c00043896d5ca3b126c7ca710`
- **schema_revision**: inchangé, `031`.
- **scope**: le service WEB n'instancie plus d'agent. Il appelle Responses avec `web_search` sur Terra medium. L'admission de cet appel a son propre modèle et son propre effort, et n'emporte pas le `previous_response_id` de Nora. Luna medium reste la ressource initiale. Une citation rapportée n'est pas marquée comme une page consultée.
- **preuves**: avant correction, Luna puis Terra puis Luna est refusé `MODEL_EFFORT_NOT_ADMITTED` et la troisième requête ne part pas. Après correction, les trois requêtes partent et le parent reste Luna. L'appel direct envoie seulement la requête publique. Aucune émission LIVE nouvelle.
- **reserves**: la compatibilité documentée de `web_search` n'est pas une preuve LIVE du projet OpenAI. Le tarif token n'inclut pas le frais de recherche hébergée. La réception utilisateur reste à Morris. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-WEB-EMPTY-GOAL-READ

- **date_local**: 2026-12-02 (Europe/Paris)
- **lane**: DEV `127.0.0.1:3100`. RECETTE non modifiée.
- **branch**: `fix/next-public-web-search`
- **HEAD_base**: `f141547a49a1ba62d818751edf07d8da611fb82a`
- **schema_revision**: inchangé, `031`.
- **scope**: le tour USB-C de 20:02 sur Prototype situations fictives a découvert les sources puis s'est arrêté, catégorie PROVIDER_ERROR, sans lecture. La qualification indisponible a un objectif vide, et cette absence bloquait la lecture unique. La demande du Pilote suffit désormais à lire une fois les URL attestées. La qualification n'est pas rendue valide. Luna medium reste la ressource initiale. Le worker reste à une recherche puis sa réponse.
- **preuves**: reproduction déterministe du retour à une génération. Après correctif, le même chemin ouvre la page attestée et restitue. Aucune nouvelle émission LIVE.
- **reserves**: la cause exacte du message fournisseur n'est pas stockée. La réception utilisateur reste à Morris. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-LUNA-FIRST-EFFICIENCY

- **date_local**: 2026-12-02 (Europe/Paris)
- **lane**: DEV `127.0.0.1:3100`, base `sfia_next_dev` port 5433. RECETTE non redémarrée et non basculée.
- **branch**: `fix/next-public-web-search`
- **HEAD_base**: `73b47b21cac2204e2477d3446ce6ee1d0e21b041`
- **schema_revision**: inchangé, `031`.
- **scope**: le tour USB-C a coûté environ 0,53 USD estimés, surtout des recherches isolées répétées sur Terra medium. Le worker fait désormais une recherche et sa réponse JSON, avec un contexte de recherche réduit. Nora démarre sur Luna medium uniquement en DEV sous la politique v0.2. Terra medium reste admis et reste la ressource initiale de la RECETTE qualifiée. Une proposition structurée change le segment suivant ; une proposition refusée ne substitue pas un autre modèle.
- **preuves**: diagnostic des tours existants, sans nouvelle émission. Tests déterministes du démarrage Luna, de la proposition Terra, du maintien, de la désescalade et du refus. Continuité WEB précédente conservée. La comparaison LIVE reste à Morris.
- **reserves**: le worker reste sur Terra medium. La compatibilité Luna de l'outil de recherche hébergé n'est pas essayée. Un coût plus bas dû au seul prix de Luna ne prouve pas l'efficience. MP06 OPEN. MP07 OPEN. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-PUBLIC-WEB-INITIAL-CONTINUITY

- **date_local**: 2026-12-02 (Europe/Paris)
- **lane**: DEV `127.0.0.1:3100`, base `sfia_next_dev` port 5433. Recherche publique active, sans enveloppe de campagne. RECETTE non modifiée.
- **branch**: `fix/next-public-web-search`
- **HEAD_base**: `af66e19d07aaf903c2a3ed1d72b5020da3bdbd28`
- **schema_revision**: inchangé, `031`.
- **scope**: la qualification initiale d'un tour Travail pouvait sortir avant le conducteur. Une découverte publique avec un objectif intelligible n'emprunte plus ce retour. Elle poursuit dans une enveloppe nouvelle, sans rattacher la qualification indisponible à un travail existant. Les erreurs sans acquis, les échecs fournisseur et les clarifications gardent le retour anticipé.
- **preuves**: reproduction déterministe du retour sur `af66e19d` (une génération, aucun segment). Après correctif, le même chemin lit la page attestée par la frontière substituée et restitue. Les contrôles négatifs passent. La réception LIVE reste à Morris.
- **reserves**: le segment de lecture dépend encore de l'appel d'ouverture. S'il ne lit pas, il n'y a pas de boucle. Un filtre lexical ne garantit pas la confidentialité absolue. MP06 OPEN. MP07 OPEN. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-PUBLIC-WEB-OPEN

- **date_local**: 2026-12-02 (Europe/Paris)
- **lane**: DEV `127.0.0.1:3100`, base `sfia_next_dev` port 5433. Recherche publique active, sans enveloppe de campagne. RECETTE non modifiée.
- **branch**: `fix/next-public-web-search`
- **HEAD_base**: `05768804c15ec951b3a4b47057a92c8585727b34`
- **schema_revision**: inchangé, `031`.
- **scope**: l'essai de 18:18 a découvert les pages PostgreSQL sans les ouvrir, puis la qualification UNAVAILABLE a terminé le tour en UNKNOWN. Le correctif laisse une découverte non lue poursuivre une fois, conserve l'admissibilité d'une URL déjà attestée lorsque la note contient un extrait, et n'affiche plus cette découverte comme une consultation en cours. Aucun catalogue ni autorisation n'est réintroduit.
- **preuves**: tests déterministes de frontière, de continuation et d'activité PASS. La réception LIVE reste à Morris. Aucune nouvelle recherche facturable lancée pour reproduire l'échec.
- **reserves**: un filtre lexical ne garantit pas la confidentialité absolue. Si le segment suivant ne lit toujours pas la page, le tour s'arrête sans boucler. MP06 OPEN. MP07 OPEN. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-PUBLIC-WEB-SIMPLE

- **date_local**: 2026-12-02 (Europe/Paris)
- **lane**: DEV `127.0.0.1:3100`, base `sfia_next_dev` port 5433. Recherche publique active, sans enveloppe de campagne. RECETTE non modifiée.
- **branch**: `fix/next-public-web-search`
- **HEAD_base**: `6e4e2d785675726076befb92de2b481239943bd1`
- **schema_revision**: inchangé, `031`.
- **scope**: une recherche publique ordinaire n'a plus de catalogue, de référence de sujet, ni d'acte d'autorisation. Nora choisit la requête. Le serveur n'émet que cette requête, après retrait ou refus des secrets, identifiants et marqueurs privés. Le worker isolé, les lectures, les extraits et la restitution restent. Une frontière technique de segment ne déclare plus l'investigation suffisante.
- **preuves**: tests de frontière, de confidentialité et de dictée PASS. La réception LIVE est laissée à Morris dans le DEV normal. Aucune nouvelle campagne.
- **reserves**: les campagnes précédentes et leurs STOP restent historiques. Elles ne sont plus la règle produit. MP06 OPEN. MP07 OPEN. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-PUBLIC-WEB

- **date_local**: 2026-12-02 (Europe/Paris)
- **lane**: DEV `127.0.0.1:3100`, base `sfia_next_dev` port 5433. Après la troisième campagne, l'enveloppe est retirée. Morris confirme que la recherche publique reste active en DEV normal, sans enveloppe. RECETTE non modifiée.
- **branch**: `fix/next-public-web-search`
- **HEAD_base**: `3fe150b7a359cc23383809705e520a35b056f24b`
- **schema_revision**: inchangé, `031`.
- **scope**: l'acte d'autorisation est le message entier. Une recherche de catalogue n'a lieu que si Nora passe la référence enregistrée. Les extraits WEB restent dans le journal de sources. Une recherche supplémentaire est refusée lorsqu'il reste moins de quatre tentatives HTTP, afin de conserver la restitution. Une interruption ultérieure ne remplace plus ces lectures par un message vide.
- **preuves**: 166 tests ciblés PASS, dont l'autorité, la frontière, l'enveloppe à 120 000 tokens de sortie et la non-régression du compositeur. Première campagne `g-web-public-20261202-proof` suspendue sur `CAMPAIGN_OUTPUT_TOKENS_EXHAUSTED` (HTTP 6/12, hosted mesuré 1, ouvertures 2/4, sortie mesurée 772, réservation 60 000). Seconde campagne `g-web-public-20261202-final-proof` : HTTP 12/12, hosted mesuré 2, ouvertures 3/4, entrée mesurée 174 259, sortie mesurée 1 542, réservation de sortie 120 000, motif `CAMPAIGN_HTTP_ATTEMPTS_EXHAUSTED`. Troisième campagne `g-web-public-20261202-convergence`, mêmes plafonds, non suspendue : HTTP 10/12, hosted mesuré 1, ouvertures 3/4, entrée mesurée 142 768, sortie mesurée 1 722, réservation de sortie 100 000. La réponse COMPLETE du 2 décembre 2026 indique Node.js 26.14.0 LTS, branche 26 Lithium, mises à jour jusqu'à fin avril 2029, avec `https://nodejs.org/en/download/current/` et `https://nodejs.org/en/blog/release/v26.13.0`. Ces deux pages publiques confirment respectivement la version LTS affichée et la phrase « through to the end of April 2029 ».
- **reserves**: les deux STOP précédents restent. Le hors catalogue n'a pas été relancé : il restait 2 tentatives HTTP et 20 000 tokens de sortie réservables. Les messages antérieurs du même fil ne sont pas la preuve. `max_tool_calls` n'est pas un plafond facturé. Fidélité de dictée non bloquante. MP06 OPEN. MP07 OPEN. NO RELEASE. NOT ADOPTED. L'enveloppe consommée n'est pas la limite permanente.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-DICTATION-FINISH

- **date_local**: 2026-12-02 (Europe/Paris)
- **lane**: DEV `127.0.0.1:3100`, base `sfia_next_dev` port 5433. Enveloppe d'essai non armée. RECETTE non modifiée.
- **branch**: `fix/next-composer-dictation`
- **HEAD_base**: `ddd4cbc89ca8baa062785e836b89ab2aeb0ce645`
- **schema_revision**: inchangé, `031`.
- **scope**: agrandissement du champ de dictée, paramètres officiels de transcription, onde temporelle. Les six parcours reçus sur `ddd4cbc8` restent le comportement de référence.
- **preuves**: tests de hauteur, d'historique d'amplitude, de `session.update` et de non-régression de correction. Aucune émission fournisseur. Fidélité non mesurée.
- **reserves**: fidélité de transcription soumise à réception. MP06 OPEN. MP07 OPEN. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-DICTATION-EDIT

- **date_local**: 2026-12-02 (Europe/Paris)
- **lane**: DEV `127.0.0.1:3100`, base `sfia_next_dev` port 5433. Enveloppe d'essai retirée du processus normal. RECETTE non modifiée.
- **branch**: `fix/next-composer-dictation`
- **HEAD_base**: `f5285110690fe38f7432760d528c0a50f9fb08f7`
- **schema_revision**: inchangé, `031`.
- **scope**: édition du texte pendant l'écoute et réconciliation déterministe. Le transport audio n'est pas modifié.
- **preuves**: tests de réconciliation. Aucune nouvelle émission fournisseur lancée par Cursor.
- **reserves**: MP06 OPEN. MP07 OPEN. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-DICTATION-VISIBLE-ERROR

- **date_local**: 2026-12-02 (Europe/Paris)
- **lane**: DEV `127.0.0.1:3100`, base PostgreSQL `sfia_next_dev` port 5433. RECETTE non modifiée.
- **branch**: `fix/next-composer-dictation`
- **HEAD_base**: `dba50a0252e382df7128a5d0d95d422ad96f5ff4`
- **schema_revision**: inchangé, `031`.
- **scope**: l'échec micro reste visible dans le compositeur, avec une phrase selon la cause. Le brouillon n'est pas modifié. Aucune ouverture fournisseur.
- **preuves**: tests du message et du placement. Micro physique NOT RUN. Fournisseur LIVE NOT RUN. Le GO LIVE précédent est consommé.
- **reserves**: MP06 OPEN. MP07 OPEN. L6 DEFERRED. LIVRAISON 1 NOT ACCEPTED. QUALIFICATION INTÉGRÉE NOT STARTED. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-DICTATION-ENVELOPE

- **date_local**: 2026-12-02 (Europe/Paris)
- **lane**: DEV isolé. Aucun fournisseur. RECETTE non modifiée.
- **branch**: `fix/next-composer-dictation`
- **HEAD_base**: `ade156458be561e5352ceb3deaf867cecb462a9f`
- **schema_revision**: inchangé, `031`.
- **scope**: garde d'essai bornée. Une ouverture fournisseur pour le processus, 1 440 000 octets PCM non contournables, fermeture de socket à 60 secondes, aucun retry.
- **preuves**: tests unitaires de la garde. Aucun appel fournisseur.
- **reserves**: MP06 OPEN. MP07 OPEN. LIVE NOT RUN. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-DICTATION-FRAMING

- **date_local**: 2026-12-02 (Europe/Paris)
- **lane**: DEV isolé, port 3101, DSN factice `127.0.0.1:5437` non démarré. RECETTE non modifiée.
- **branch**: `fix/next-composer-dictation`
- **HEAD_base**: `6042d4ff1ca8ac42f0f66f1486b0520f952fa548`
- **commit**: voir le commit de ce cycle sur la branche locale. Aucun push.
- **schema_revision**: inchangé, `031`.
- **scope**: cadrage WebSocket de la dictée dans le build Next. Masque JS de `ws` lorsque le bundle remplace `bufferutil` par un module vide. Enveloppe de preuve bornée, inactive par défaut.
- **preuves**: sonde locale sans fournisseur, une trame de 150 octets acceptée. Micro physique NOT RUN. Fournisseur LIVE NOT RUN.
- **reserves**: MP06 OPEN. MP07 OPEN. L6 DEFERRED. LIVRAISON 1 NOT ACCEPTED. QUALIFICATION INTÉGRÉE NOT STARTED. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-CI-ACCEPTANCE

- **date_local**: 2026-12-02 (Europe/Paris)
- **lane**: construction CI isolée. RECETTE non modifiée. DEV non relancé.
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `d265611b19508401df2f53b9808bb6dc04ba4c82`
- **commit**: aucun commit produit.
- **schema_revision**: inchangé, `031`.
- **scope**: session Better Auth signée dans le test, parcours navigateur authentifié, publication documentaire substituée, continuité sans second envoi, oracle Nora `COMPLETE`, confirmation C4-R01. Pas de CI distante.
- **preuves**: copie isolée, `npm ci` 508 paquets, TypeScript CI 0 erreur, scan secret pass, migrations 31, évolution 029 vers le schéma courant, Vitest 36/36, Playwright 2/2, build opérateur `DLs9abZnsJOcVhTkY-dAz` inchangé. Durée 64 s. Empreinte `7809d5d3209d3140c7dce59e6eb2bee43bdfb40f`, arbre `96775fbff819f3f0efc4b92f855373a4eb343be9`. CI GitHub non exécutée.
- **reserves**: confinement réseau non revendiqué. C4-R04 OPEN. Livraison 1 NOT ACCEPTED. Lot 1 NOT ACCEPTED. Lot 2 ACCEPTED IN DEV WITH DOCUMENTED RESERVES. Lot 3 FINAL ACCEPTANCE PENDING. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-CI-FINALIZATION

- **date_local**: 2026-12-02 (Europe/Paris)
- **lane**: construction CI isolée. RECETTE non modifiée. DEV non relancé.
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `d265611b19508401df2f53b9808bb6dc04ba4c82`
- **commit**: aucun commit produit.
- **schema_revision**: inchangé, `031`.
- **scope**: blocages du gate, du runtime PostgreSQL et du scan ; tour Nora substitué par le conducteur ; contrôle commun C4-R01. Pas de session navigateur signée. Pas de CI distante.
- **preuves**: copie isolée, `npm ci` 508 paquets, TypeScript CI 0 erreur, Vitest 33/33, Playwright 1/1, migrations 31, évolution 029 vers le schéma courant, build opérateur `DLs9abZnsJOcVhTkY-dAz` inchangé. Durée 62 s. Empreinte `8856078bd659cc754fac33937ded564bae5a470e`, arbre `3e6fd0fa8722a1ac2a75c196e01fa03c938df044`. CI GitHub non exécutée.
- **reserves**: session Better Auth navigateur non établie. C4-R04 OPEN. Livraison 1 NOT ACCEPTED. Lot 1 NOT ACCEPTED. Lot 2 ACCEPTED IN DEV WITH DOCUMENTED RESERVES. Lot 3 FINAL ACCEPTANCE PENDING. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-CONTINUOUS-INTEGRATION-COMPLETION

- **date_local**: 2026-12-02 (Europe/Paris)
- **lane**: construction CI isolée. RECETTE non modifiée. DEV non relancé.
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `d265611b19508401df2f53b9808bb6dc04ba4c82`
- **commit**: aucun commit produit. Le dispositif reste local.
- **schema_revision**: inchangé, `031`. Aucune migration nouvelle.
- **scope**: finalisation du socle CI. Détection et gate testés, build isolé, identité PostgreSQL, non-émission, parcours de connaissance, document, cognition, Git scripté et réalisation scriptée.
- **preuves**: copie isolée, `npm ci` 508 paquets, TypeScript CI 0 erreur, Vitest 31/31, build production, Playwright 1/1, migrations 31, évolution 029 vers le schéma courant, build opérateur `DLs9abZnsJOcVhTkY-dAz` inchangé. Durée murale de la qualification finale : 89 s. Empreinte synthétique `ae834d253da0c241d0d7fb73e313dee28c00d253`, arbre `ce257cd751a29397f48624d38fd4eb60e852cdbe`. CI GitHub non exécutée. Couverture fonctionnelle partielle : pas de tour Nora de bout en bout, pas de session navigateur authentifiée, C4-R01 ouvert.
- **reserves**: C4-R01 OPEN. C4-R04 OPEN. Livraison 1 NOT ACCEPTED. Lot 1 NOT ACCEPTED. Lot 2 ACCEPTED IN DEV WITH DOCUMENTED RESERVES. Lot 3 FINAL ACCEPTANCE PENDING. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-CONTINUOUS-INTEGRATION

- **date_local**: 2026-12-02 (Europe/Paris)
- **lane**: construction locale isolée. RECETTE non modifiée. DEV non relancé.
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `d265611b19508401df2f53b9808bb6dc04ba4c82`
- **commit**: aucun commit produit dans ce cycle. Le dispositif reste local jusqu'au GO de publication.
- **schema_revision**: inchangé, `031`. Aucune migration nouvelle. Le dispositif applique les migrations existantes sur une base synthétique.
- **scope**: socle d'intégration continue neuf, conçu depuis le produit actuel. Workflow Next remplacé. Contrôles de compilation, de données, de frontières et de parcours. Les tests historiques ne sont pas collectés et ne sont pas supprimés.
- **preuves**: qualification locale. CI GitHub non exécutée.
- **reserves**: C4-R01 OPEN. C4-R04 OPEN. Livraison 1 NOT ACCEPTED. Lot 1 NOT ACCEPTED. Lot 2 ACCEPTED IN DEV WITH DOCUMENTED RESERVES. Lot 3 FINAL ACCEPTANCE PENDING. NO RELEASE. NOT ADOPTED.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-02-ML5-L3-C4-FINAL-CORRECTION

- **date_local**: 2026-12-02 (Europe/Paris)
- **lane**: DEV only — identité des lectures Git, dépendances transitives, indentation du registre
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `c1be74692d3056d666984875edc70210cf8f5acb`
- **commit**: `fix(next): finalize realization evidence confidentiality and registry hierarchy`. Le SHA résultant est consigné dans le handoff.
- **schema_revision**: inchangé, `031`. Aucune migration.
- **scope**: une lecture de production reste attachée au projet, à la tentative, au dépôt, au chemin et au commit. Une réponse tardive ou un changement de bilan ne réaffiche pas le corps précédent. Une réponse qui a reçu une réponse déjà dépendante conserve ces identifiants, y compris après la sortie du tour d'origine de la fenêtre. Les cartes de bilan commencent au niveau du nom de l'intervention.
- **preuves**: 12 tests, provider_contacted NO. Corps simulé `CORPS-VALIDATION` au commit `9a7c2d1e4b80`. Bilan suivant `res-006` au commit `ab12cd34ef56`. Carte alignée sur le titre, delta 0 CSS px. Build visuel `.next-e2e` `El55w0bUG_Roe020mEZMT`.
- **reserves**: Nora LIVE non appelée. Corps GitHub réel non ouvert. Les tours historiques sans `mobilizedAttemptIds` ne reçoivent pas de filiation reconstruite. CI NOT RUN — BY MANDATE. NO RELEASE.
- **rollback**: conserver le runtime `blJO5cMXqVEPS3HLDeQkI` avant remplacement. Rollbacks antérieurs inchangés.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-01-ML5-L3-C4-WORKSPACE-ERGONOMICS

- **date_local**: 2026-12-01 (Europe/Paris)
- **lane**: DEV only — hauteur utile, registre dépliable, consultation des pièces, dépendances indirectes
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `28dbc7b6251936b4bf393667037f2d50746c8ab0`
- **commit**: `fix(next): complete workspace ergonomics and evidence access`. Le SHA résultant est consigné dans le handoff.
- **schema_revision**: inchangé, `031`. Aucune migration.
- **scope**: les panneaux de résultats prennent la hauteur disponible, avec la même marge basse de 16 CSS px que l'exécution. Le registre des bilans se déplie par intervention. Les pièces détenues se consultent par les lecteurs existants, au commit enregistré. Une réponse qui a reçu une source de réalisation dans son contexte ou dans un acquis sélectionné est masquée après révocation.
- **mesures**: viewport 1680×970, 1680×1200 et 1280×900. Marge basse des résultats 16 CSS px, hauteur 718 / 948 / 648. Exécution de référence, marge 16, hauteur 718. Build visuel `.next-e2e` `MQQwPq3wElHqK--m_iqHm`.
- **reserves**: la hauteur 688 px des maquettes n'est plus la cible. Pas de conformité pixel globale. Nora LIVE non appelée. CI NOT RUN — BY MANDATE. NO RELEASE.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-01-ML5-L3-C4-FINALIZATION

- **date_local**: 2026-12-01 (Europe/Paris)
- **lane**: DEV only — finalisation de la convergence fonctionnelle et UX
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `f7b7d5ce02a037be3962e5e0b976f2ac3b9e9ae7`
- **commit**: `fix(next): complete realization workspace UX convergence`. Le SHA résultant est consigné dans le handoff.
- **schema_revision**: inchangé, `031`. Aucune migration.
- **scope**: une réponse liée à un dossier dont l'accès est révoqué est masquée entièrement, y compris si elle reformule la source. Le registre traduit les jetons d'exécution. Les onglets occupent la largeur du dossier. L'historique conservé se consulte sans requalification. Le handoff détenu s'affiche sans lien fictif. Le retour Nora du harness reprend le panneau de contexte produit.
- **mesures**: viewport 1680×970, DPR 1, Inter. Rail 246, liste 437×688, dossier 903×688, écart 18, delta 0 CSS px. Onglets en grille sur 859 px. Contexte 12.09 présent. Build visuel `.next-e2e` `S3VsJWX-2MRP-kQZ1MiZ0`. Rollback du runtime `64Dkn-5GRdiXEMwlr1atx` conservé.
- **reserves**: pas de conformité pixel globale. DM Sans des maquettes non repris. Nora LIVE non appelée. CI NOT RUN — BY MANDATE. NO RELEASE.
- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED

## delivery_id: DELIV-2026-12-01-ML5-L3-C4-UX-CONVERGENCE

- **date_local**: 2026-12-01 (Europe/Paris)
- **lane**: DEV only — convergence fonctionnelle et UX des résultats
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `ce58bbdf506bc22e16f75829ad30d1cb4e705d57`
- **commit**: `feat(next): converge realization results and continuity UX`. Le SHA résultant est consigné dans le handoff.
- **schema_revision**: inchangé, `031`. Aucune migration.
- **scope**: les trois protections résiduelles C3 restent en place. Les sept références v0.19 partagent les composants produit. Le registre des bilans est groupé par intervention. La synthèse, les critères, les livrables, Git, les écarts, le retour Nora et le suivi utilisent les mêmes projections.
- **mesures**: viewport 1680×970, DPR 1, Inter, rail 246, bandeau 1434×70, liste 437×688, dossier 903×688, écart 18. Écart mesuré 0 CSS px sur ces rectangles. Build visuel isolé `.next-e2e` `wcAqBmZ3HRN3o4dQJy0ny`. Le runtime DEV précédent `YYy1MGYLWHtuS_rb5-myr` est conservé jusqu'à la publication.
- **reserves**: comparaison pixel régionale non globale, données Horizon limitées au harness, qualification métier des dossiers réels, Nora LIVE non appelée, CI non exécutée. NO RELEASE.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED

## delivery_id: DELIV-2026-12-01-ML5-L3-C3-FINALIZATION

- **date_local**: 2026-12-01 (Europe/Paris)
- **lane**: DEV only — finalisation de la continuité de projet
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `e6207efee7a243bc12fa471e44824c6ce00ad909`
- **commit**: `fix(next): complete evidence-backed project continuity`. Le SHA résultant est consigné dans le handoff.
- **schema_revision**: inchangé, `031`. Aucune migration.
- **scope**: identité canonique du tour, snapshot et droits relus avant mutation, lecteurs du dossier raccordés au tour, capitalisation d'un acquis corroboré avec provenance.
- **reserves**: pertinence cognitive LIVE, choix d'outil par Nora LIVE, conversation métier longue, qualification métier des acquis, révocation réelle chez le fournisseur, finition graphique. Quatre échecs de triple restitution non rejoués et non impactés. CI non exécutée. NO RELEASE.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED

## delivery_id: DELIV-2026-12-01-ML5-L3-C3-PROJECT-CONTINUITY

- **date_local**: 2026-12-01 (Europe/Paris)
- **lane**: DEV only — retour Nora et continuité du projet
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `b905021dd136591a64d5025ab64b8e980eb1fa53`
- **commit**: `feat(next): continue projects from qualified realization results`. Le SHA résultant est consigné dans le handoff.
- **schema_revision**: inchangé, `031`. Aucune migration.
- **scope**: contrôle d'accès avant restitution d'un avis déjà enregistré, suppression de l'écriture de qualification redondante, résolution serveur du dossier sélectionné, tour unique, capitalisation dans les acquis existants, contrat correctif filié.
- **reserves**: pertinence cognitive LIVE, conversation métier longue, qualification métier de la capitalisation, finition graphique. CI non exécutée. NO RELEASE.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED
- **handoff_c2b_regularise**: `dc9325beec56cde4f8af810db88c3f44429343a1`. Cette publication complète le contenu du pack. Elle n'accepte pas C2B.

## delivery_id: DELIV-2026-12-01-ML5-L3-C2B-FINALIZATION

- **date_local**: 2026-12-01 (Europe/Paris)
- **lane**: DEV only — raccordement de l'analyse et démarrage protégé
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `13fe295374112d1e3b94a66e1f952fdb69806e9e`
- **commit**: `fix(next): integrate realization analysis and secure startup`. Le SHA résultant est consigné dans le handoff.
- **schema_revision**: inchangé, `031`. Aucune migration.
- **scope**: lecture Git au commit de collecte, conducteur commun aux deux parcours, validation exacte des sources, attachement protégé, lecture de continuité sous le droit courant, suspension de la reprise historique au démarrage DEV.
- **reserves**: pertinence cognitive LIVE, réalisation métier réelle, révocation réelle chez le fournisseur, interactions longues, résilience fournisseur. CI non exécutée. NO RELEASE.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED

## delivery_id: DELIV-2026-12-01-ML5-L3-C2B-NORA-ANALYSIS

- **date_local**: 2026-12-01 (Europe/Paris)
- **lane**: DEV only — analyse cognitive Nora et restitution métier
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `49b5c2f552b77294d8d9fb9ae636eaf9dacccf1d`
- **commit**: `feat(next): analyze realization evidence with Nora`. Le SHA résultant est consigné dans le handoff.
- **schema_revision**: inchangé, `031`. Aucune migration.
- **scope**: observations internes retirées de la consultation, preuve nouvelle intégrée seulement si elle est lue, outils de lecture du contrat, du rapport SDK, du handoff et des productions, avis structuré rattaché au snapshot, quatre onglets alimentés par le même dossier.
- **reserves**: pertinence cognitive LIVE, analyse d'une réalisation métier réelle, révocation réelle chez le fournisseur, finition graphique. CI non exécutée. NO RELEASE.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED

## delivery_id: DELIV-2026-12-01-ML5-L3-C2A-FINALIZATION

- **date_local**: 2026-12-01 (Europe/Paris)
- **lane**: DEV only — finalisation ciblée C2A
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `116c7d5a447c4459810899d75d6d182b1448f78a`
- **commit**: `fix(next): finalize qualification inputs and snapshot integrity`. Le SHA résultant est consigné dans le handoff.
- **schema_revision**: inchangé, `031`. Aucune migration.
- **scope**: entrées communes retenues, avis historique séparé de l'avis courant, refus des origines indéterminées, faits SDK/Git distincts du manifeste, empreinte des observations sous verrou.
- **reserves**: révocation réelle chez le fournisseur, comparaison Git exhaustive, analyse Nora. CI non exécutée. NO RELEASE.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED

## delivery_id: DELIV-2026-12-01-ML5-L3-C2A-STUDIO-QUALIFICATION

- **date_local**: 2026-12-01 (Europe/Paris)
- **lane**: DEV only — C2A, consolidation et qualification Studio
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `d0ccb66e7ca782538b5bbba9e650bf71b9cd85f4`
- **commit**: `feat(next): unify realization evidence and Studio qualification`. Le SHA résultant est consigné dans le handoff.
- **schema_revision**: inchangé, `031`. Aucune migration.
- **scope**: dossier commun aux trois restitutions, lecteurs de preuves soumis au droit courant, qualification initiale et post-collecte sur les mêmes règles, requalification compare-and-set, historique de l'avis. C2B non implémenté.
- **reserves**: pertinence cognitive Nora, révocation réelle chez le fournisseur, comparaison Git bornée. CI non exécutée. NO RELEASE.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED

## delivery_id: DELIV-2026-12-01-ML5-L3-C2-QUALIFICATION-ANALYSIS

- **date_local**: 2026-12-01 (Europe/Paris)
- **lane**: DEV only — cycle 2, qualification et analyse cognitive
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `cc8a429b04c8934249a7bb979bad9890f16f0ad2`
- **commit**: `feat(next): qualify realization evidence and contextualize Nora analysis`. Le SHA résultant est consigné dans le handoff.
- **schema_revision**: inchangé, `031`. Aucune migration.
- **scope**: corrections CR-C1-01 à CR-C1-04, qualification sur le dossier autorisé, contradiction bloquante, attachement Nora refusé s'il ne correspond plus au snapshot, substitution cognitive distincte d'un avis LIVE.
- **reserves**: pertinence cognitive LIVE non prouvée. Comparaison Git bornée. CI non exécutée. NO RELEASE.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED

## delivery_id: DELIV-2026-12-01-ML5-L3-C1-REALIZATION-DOSSIER

- **date_local**: 2026-12-01 (Europe/Paris)
- **lane**: DEV only — cycle 1, consolidation du dossier de réalisation
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `519a9bfcb39ebf90cdb4d55b6bd9446da1485957`
- **commit**: `feat(next): consolidate realization dossier and evidence access`. Le SHA résultant est consigné dans le handoff, pas dans ce journal.
- **schema_revision**: inchangé, `031`. Aucune migration. Aucune nouvelle table.
- **runtime**: le runtime DEV est actualisé après publication. La corrélation SHA/build figure dans le handoff.
- **scope**: projection du dossier sur les restitutions existantes, sans qualification D8 fictive. Liste, compteur et consultation partagent la même disponibilité.
- **reserves**: qualification D8 et analyse Nora restent au cycle 2. Comparaison Git bornée. CI non exécutée. NO RELEASE.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED

## delivery_id: DELIV-2026-12-01-ML5-LOT2-PUBLISHED

- **date_local**: 2026-12-01 (Europe/Paris)
- **lane**: DEV
- **constat**: le candidat `519a9bfcb39ebf90cdb4d55b6bd9446da1485957` a été publié et accepté en DEV avec les réserves documentées du lot 2. Les preuves historiques ci-dessous ne sont pas réécrites.
- **classe**: NO RELEASE

## delivery_id: DELIV-2026-12-01-ML5-LOT2-AUTHORITY

- **date_local**: 2026-12-01 (Europe/Paris)
- **lane**: DEV only — finalisation CR-C5-05, candidat local
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `cb21d99305d398a19487d3af53bb83ec62efabf4`
- **commit**: `fix(next): enforce realization authority and complete qualification`. Le SHA résultant est consigné dans le handoff de ce delivery, pas dans ce journal.
- **schema_revision**: inchangé, `031`. Aucune migration. SDK 1.4.2 inchangé.
- **runtime**: PostgreSQL de test et provider Cursor SCRIPTED. DEV `127.0.0.1:3100` et RECETTE `127.0.0.1:3200` non touchés.
- **scope**: CR-C5-05a dépôt local, CR-C5-05b mandat et révisions sous la transaction, y compris l'ordre concurrent avec `reviseDocument`, CR-C5-05c claim clos sur refus, CR-C5-05d trois compteurs. Les travaux UX des cycles A, B et C et le candidat d'entrée restent inclus.
- **reserves**: atomicité PostgreSQL/SDK non promise. SHA Git distant hors transaction. Publication DEV en attente d'un GO Morris. DETERMINISTIC PROVEN n'est pas READY FOR REAL. Lot 2 ouvert. NO RELEASE.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED

## delivery_id: DELIV-2026-12-01-ML5-LOT2-QUALIFICATION

- **date_local**: 2026-12-01 (Europe/Paris)
- **lane**: DEV only — qualification technique du lot 2
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `cb21d99305d398a19487d3af53bb83ec62efabf4`
- **commit**: non publié. Message préparé : `fix(next): enforce realization authority and complete qualification`. Le GO de ce cycle couvre la préparation, pas le push produit.
- **schema_revision**: inchangé, `031`. Aucune migration. SDK 1.4.2 inchangé.
- **runtime**: qualification isolée sur `127.0.0.1:3110`, build `.next-e2e`, base fermée, provider scripté. Publication DEV seulement si le GO de commit est satisfait. RECETTE inchangée.
- **scope**: relecture d'autorité sous le verrou de réalisation au point d'engagement, fixtures de restitution alignées sur les neuf états, consultation du rapport liée à la même condition que la ligne. 12.17 et les fondations conservées.
- **reserves**: atomicité PostgreSQL/SDK non promise. Résolution distante d'un SHA Git hors transaction. Qualification LIVE/REAL non reprise. Lot 2 ouvert jusqu'à la décision Morris. ux004 hors surface. NO RELEASE.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED

## delivery_id: DELIV-2026-12-01-ML5-REALIZATION-JOURNEY

- **date_local**: 2026-12-01 (Europe/Paris)
- **lane**: DEV only — parcours de réalisation du lot 2
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `cc9cc9205338a26d98ce76115986834043a0cb08`
- **commit**: `fix(next): complete realization followup experience` — SHA exact consigné dans le Review Pack
- **schema_revision**: inchangé, `031`. Aucune migration. SDK 1.4.2 inchangé.
- **runtime**: qualification isolée sur `127.0.0.1:3110`, build `.next-e2e`, base fermée, mode scripté. DEV actualisé ensuite sur `127.0.0.1:3100`. RECETTE inchangée.
- **scope**: une surface de suivi pour les neuf états, restrictions de mandat lues sur le contrat, diagnostics d'observation conservés dans la trace, accès Suivi depuis le registre, rapport en lecture seule. 12.17 conservée.
- **reserves**: revue visuelle Morris ouverte. CR-C5-05 ouverte. Lot 2 non clos. ux004 hors surface. NO RELEASE.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED

## delivery_id: DELIV-2026-12-01-ML5-REALIZATION-FOLLOWUP

- **date_local**: 2026-12-01 (Europe/Paris)
- **lane**: DEV only — finalisation de l'écran 12.17
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `63ee33fcca1349894501edb82e57fe359b163a58`
- **commit**: `fix(next): finalize realization followup experience` — SHA exact consigné dans le Review Pack
- **schema_revision**: inchangé, `031`. Aucune migration. SDK 1.4.2 inchangé.
- **runtime**: qualification isolée sur `127.0.0.1:3110`, build `.next-e2e`, base fermée, mode scripté. DEV actualisé ensuite sur `127.0.0.1:3100`. RECETTE inchangée.
- **scope**: hiérarchie du panneau gauche, restriction de mandat distinguée des diagnostics, activité menée par la fin observée, colonne de statut fixe, actions basses recomposées, retour au registre maintenu visible. Shell, rail et police inchangés.
- **reserves**: revue visuelle Morris ouverte. Les huit autres états ne sont pas requalifiés. CR-C5-05 ouverte. Lot 2 non clos. NO RELEASE.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED

## delivery_id: DELIV-2026-12-01-ML5-SHARED-VISUAL-FOUNDATIONS

- **date_local**: 2026-12-01 (Europe/Paris)
- **lane**: DEV only — fondations graphiques partagées
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `0e9179b7a26c6ecda6a2b252ccd250a6c8db9178`
- **commit**: `fix(next): stabilize shared visual foundations` — SHA exact consigné dans le Review Pack
- **schema_revision**: inchangé, `031`. Aucune migration. SDK 1.4.2 inchangé.
- **runtime**: qualification isolée sur `127.0.0.1:3110`, build `.next-e2e`, base fermée. DEV actualisé ensuite sur `127.0.0.1:3100` depuis ce commit. RECETTE inchangée.
- **scope**: Inter 4.1 locale, shell partagé, largeur desktop 246 CSS px des quatre variantes (décision Morris D3), contrôle de duplication des captures. Les cartes de 12.17, 12.04e et 12.21 restent hors de ce delivery.
- **reserves**: fidélité interne de 12.17 ouverte pour le cycle B. CR-C5-05 ouverte. Lot 2 non clos. NO RELEASE.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED

## delivery_id: DELIV-2026-12-01-ML5-COMPONENT-LEVEL

- **date_local**: 2026-12-01 (Europe/Paris)
- **lane**: DEV only — transposition des composants de 12.17
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `5fc99e378e3723be84c28820f88fb8a960a74211`
- **commit**: SHA exact consigné dans le Review Pack
- **schema_revision**: inchangé, `031`. Aucune migration. SDK 1.4.2 inchangé.
- **runtime**: qualification sur `127.0.0.1:3110` uniquement avec `STUDIO_VISUAL_REFERENCE=1`, `STUDIO_E2E=1` et `STUDIO_LANE=DEV`. Le démarrage ne reprend pas les superviseurs LIVE et ne lit pas le magasin de credentials Cursor. DEV nominal reste `127.0.0.1:3100`. RECETTE inchangée.
- **scope**: badge, cartes Situation, Mandat et À retenir, restriction orange, boutons alignés à gauche, observation de fin limitée au fait terminal, accès courant distingué de la collecte. La police Inter n'est pas chargée : le navigateur retombe sur la police système. Le shell partagé n'est pas modifié.
- **reserves**: fidélité 12.17 partielle. 12.04e, 12.21 et les variantes ne sont pas généralisés. CR-C5-05 ouverte. Lot 2 non clos. Décision Morris requise pour embarquer le fichier Inter.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED

## delivery_id: DELIV-2026-12-01-ML5-VISUAL-REFERENCE

- **date_local**: 2026-12-01 (Europe/Paris)
- **lane**: DEV only — qualification visuelle reproductible
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `fc9867dd0e9d813f35683d4fe940fe6238be9ce3`
- **commit**: `fix(next): establish reproducible visual reference convergence` — SHA exact consigné dans le Review Pack
- **schema_revision**: inchangé, `031`. Aucune migration. SDK 1.4.2 inchangé.
- **runtime**: le dispositif écoute `127.0.0.1:3110` uniquement lorsque `STUDIO_VISUAL_REFERENCE=1` et que la lane n'est pas RECETTE. Il utilise un build `.next-e2e`, une base fermée et aucun credential fournisseur. DEV Morris reste `127.0.0.1:3100`. RECETTE inchangée.
- **scope**: la frame 12.17 est rendue par `RealizationFollowup` et `ProjectChrome` avec une fixture synthétique dont les textes sortent de la projection produit. Les panneaux, l'activité 191 px et les trois groupes de statut sont mesurés à 2 CSS px près. 12.04e et 12.21 ne sont pas généralisés dans ce cycle.
- **reserves**: shell partagé non modifié. Actions produit supplémentaires conservées. CR-C5-05 ouverte. Lot 2 non clos.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED

## delivery_id: DELIV-2026-12-01-ML5-REALIZATION-OVERLAY

- **date_local**: 2026-12-01 (Europe/Paris)
- **lane**: DEV only — convergence visuelle par calque
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `9d1bfe4cdfa7d7bff9d6670bf750b26376705fd1`
- **commit**: `fix(next): complete overlay-verified realization UI` — SHA exact consigné dans le Review Pack
- **schema_revision**: inchangé, `031`. Aucune migration. SDK 1.4.2 inchangé.
- **runtime**: DEV `127.0.0.1:3100`. RECETTE inchangée.
- **scope**: activité bornée à 191 px avec scroll interne, restitutions alignées, commandes hors du flux défilant, couleurs d'état, registre en quatre blocs, lecture Markdown bornée au rapport.
- **reserves**: Pixel Diff entre maquette fictive et données réelles. Revue Morris ouverte. CR-C5-05 hors verrou de claim non restructuré. Lot 2 non clos.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED

## delivery_id: DELIV-2026-12-01-ML5-REALIZATION-FIGMA-TRANSPOSITION

- **date_local**: 2026-12-01 (Europe/Paris)
- **lane**: DEV only — transposition mesurée du parcours de réalisation
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `f8ea24d5f77965c0dcb8c9e244265b69a7a46776`
- **commit**: `fix(next): complete measured realization UX convergence` — SHA exact consigné dans le Review Pack
- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration. SDK `@cursor/sdk` 1.4.2 inchangé.
- **runtime**: DEV `127.0.0.1:3100`, build consigné dans le Review Pack. Aucun nouvel engagement SDK. RECETTE inchangée.
- **scope**: la composition de 12.17 est transposée sur la surface unique. L'en-tête et le panneau partagent la même projection. La fin du run n'utilise plus un échec antérieur à la reprise. Le registre, le rapport et les productions suivent les frames 12.04e et 12.21.
- **reserves**: la revue visuelle Morris reste à faire. La comparaison F2 est bornée aux rectangles mesurés. Le lot 2 n'est pas clos. LOT 3 et LOT 4 ne sont pas ouverts.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée · NOT ADOPTED

## delivery_id: DELIV-2026-11-30-ML5-REALIZATION-UX-CORRECTION

- **date_local**: 2026-11-30 (Europe/Paris)
- **lane**: DEV only — correction de la convergence du parcours de réalisation
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `d9449d0d4a075a599fa7de9d51237a7943dc8190`
- **commit**: `fix(next): complete realization journey UX convergence` — SHA exact consigné dans le Review Pack
- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration. SDK `@cursor/sdk` 1.4.2 inchangé.
- **runtime**: DEV `127.0.0.1:3100`, build consigné dans le Review Pack. Aucun nouvel engagement SDK. RECETTE inchangée.
- **scope**: un seul en-tête contextuel. Le registre résume la tentative et ouvre le suivi. Le suivi aligne les panneaux, structure la chronologie, sépare les trois restitutions et calcule la durée sur les horodatages du run. Le Oui depuis Travail ouvre la tentative exacte. Le claim vérifie le bail et la génération avant l'appel fournisseur.
- **reserves**: la revue visuelle Morris reste à faire. Huit états restent couverts de façon déterministe. La durée n'est affichée que si la fin du run est horodatée. Le lot 2 n'est pas clos. LOT 3 et LOT 4 ne sont pas ouverts.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée · NOT ADOPTED

## delivery_id: DELIV-2026-11-30-ML5-REALIZATION-UX

- **date_local**: 2026-11-30 (Europe/Paris)
- **lane**: DEV only — convergence du parcours de suivi d'une réalisation
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `5c7b48f864bf5ed63322d507278b360e10f55321`
- **commit**: `feat(next): converge the governed realization journey` — SHA exact consigné dans le Review Pack
- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration. SDK `@cursor/sdk` 1.4.2 inchangé.
- **runtime**: DEV `127.0.0.1:3100`, build consigné dans le Review Pack. Aucun nouvel engagement SDK. RECETTE inchangée.
- **scope**: une vue de suivi unique projette les neuf situations depuis les faits persistés. Le Oui ouvre cette vue sur la tentative exacte. Le registre y donne accès. Le rapport original reste consultable. La reprise pré-effet respecte le STOP et le claim avant l'appel fournisseur.
- **reserves**: la revue visuelle Morris sur DEV reste à faire. La comparaison graphique F2 n'est pas déclarée. Le lot 2 n'est pas clos. LOT 3 et LOT 4 ne sont pas ouverts.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée · NOT ADOPTED

## delivery_id: DELIV-2026-11-30-ML5-C5-RESTITUTION-RECOVERY

- **date_local**: 2026-11-30 (Europe/Paris)
- **lane**: DEV only — interprétation et collecte des restitutions déjà publiées
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `5860d622a68cfac142a57fb80a5bc4d7727c8c30`
- **commit**: `fix(next): collect an already published realization` — SHA exact consigné dans le Review Pack
- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration. SDK `@cursor/sdk` 1.4.2 inchangé.
- **runtime**: DEV `127.0.0.1:3100`, build consigné dans le Review Pack. GitHub REAL en lecture. Aucun nouvel engagement SDK. RECETTE inchangée.
- **scope**: le rapport original reste immuable. Une interprétation accepte le JSON v1 natif, le Markdown à un seul bloc, les variantes `schema`/`version`, les listes structurées et l'URL GitHub du dépôt autorisé. Le manifeste est lu au SHA de travail, puis au commit du handoff seulement s'il y est absent. La collecte ne crée ni agent ni envoi.
- **reserves**: `commitProviderCall` sur la reprise pré-effet n'a pas retrouvé sa barrière transactionnelle. Cette dette reste à solder avant l'acceptation du lot 2. La convergence UX/UI est un cycle distinct. Le lot 2 n'est pas clos.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée · NOT ADOPTED

## delivery_id: DELIV-2026-11-30-ML5-C5-PRE-EFFECT-RECOVERY

- **date_local**: 2026-11-30 (Europe/Paris)
- **lane**: DEV only — reprise après refus pré-effet, puis réarmement de la même qualification
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `77c2841c2a0e4755cdbdd413a2d8818aa7b18938`
- **commit**: `fix(next): resume a realization refused before any provider effect` — SHA exact consigné dans le Review Pack
- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration. SDK `@cursor/sdk` 1.4.2 inchangé.
- **runtime**: DEV `127.0.0.1:3100`, build consigné dans le Review Pack. RECETTE inchangée.
- **scope**: un refus attesté avant création d'agent peut être repris explicitement sur la même tentative. Un effet possible, un run identifié ou une autorité invalide ne sont pas renvoyés. La persistance interne du contrat est un fait Studio. L'événement historique déjà marqué SUBSTITUTE n'est pas réécrit.
- **reserves**: la reprise réelle reste l'acte du Pilote. L'idempotence après perte d'ACK, l'annulation réelle et la reprise après crash ne sont pas requalifiées. Le périmètre GitHub accepté par Morris demeure.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée · NOT ADOPTED

## delivery_id: DELIV-2026-11-30-ML5-C5-AUTHORIZATION-CONTINUITY

- **date_local**: 2026-11-30 (Europe/Paris)
- **lane**: DEV only — continuité d'autorisation, puis reprise du runtime de qualification
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `e7fb0c3c2d9bc56a91f29fc7d8fc9feeca3a897f`
- **commit**: `fix(next): resume a prepared realization decision` — SHA exact consigné dans le Review Pack
- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration. SDK `@cursor/sdk` 1.4.2 inchangé.
- **runtime**: DEV `127.0.0.1:3100`, build consigné dans le Review Pack. RECETTE inchangée.
- **scope**: une tentative PREPARED redevient décidable depuis Travail et Exécution, sans seconde préparation. La fermeture du dialogue ne libère pas cette tentative.
- **reserves**: le Oui réel reste celui du Pilote. Idempotence d'ACK perdu, annulation réelle, reprise après crash et confinement général ne sont pas requalifiés.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée · NOT ADOPTED

## delivery_id: DELIV-2026-11-30-ML5-C5-INTEGRATED-GATE

- **date_local**: 2026-11-30 (Europe/Paris)
- **lane**: DEV only — raccordements R01 à R05, aucun effet LIVE
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `abc7b8dc5e98813bd7c518fc8b4b3b06dd76549e`
- **commit**: `fix(next): supervise and bound the closed live qualification path` — SHA exact consigné dans le Review Pack
- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration. SDK `@cursor/sdk` 1.4.2 inchangé.
- **runtime**: DEV `127.0.0.1:3100`, build consigné dans le Review Pack. Cursor et GitHub SCRIPTED. Gate réel fermé. RECETTE inchangée.
- **scope**: superviseur après ACK non terminal, STOP différé sur le run identifié, collecte après STOP, provenance distincte, une seule tentative gelée
- **reserves**: l'identité GitHub de publication de l'agent n'est pas bornée à Chantiers360. Le compte machine `mcleland147` reste plus large. Aucun GO LIVE consommé. Morris a accepté l'absence de protection de branche ; ce n'est pas le motif de blocage.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée · NOT ADOPTED

## delivery_id: DELIV-2026-11-30-ML5-C5-LIVE-GATE-PREPARATION

- **date_local**: 2026-11-30 (Europe/Paris)
- **lane**: DEV only — raccordement du chemin réel, gate fermé, aucun effet LIVE
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `7febd238ac93df115e8bc9ec8ba797626ef174f6`
- **commit**: `fix(next): bind the live path to a closed qualification gate` — SHA exact consigné dans le Review Pack
- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration. SDK `@cursor/sdk` 1.4.2 inchangé.
- **runtime**: DEV `127.0.0.1:3100`, build consigné dans le Review Pack. Cursor et GitHub SCRIPTED. Gate réel fermé. RECETTE inchangée.
- **scope**: réponses HTTP sécurisées, format inspecté figé, chemin LIVE raccordé derrière un gate conjoint, bac à sable Chantiers360 observé sans mutation
- **reserves**: droits GitHub de l'identité Cursor non observés. `main` n'est pas protégée. Le confinement de l'agent n'est pas démontré. Aucun GO LIVE consommé.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée · NOT ADOPTED

## delivery_id: DELIV-2026-11-30-ML5-C5-PHASE1-PRELIVE-GATE

- **date_local**: 2026-11-30 (Europe/Paris)
- **lane**: DEV only — préparation technique C5 phase 1, sans effet LIVE
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `6eb19a5255d18641a29b440b8678be07e07e8ac1`
- **commit**: `fix(next): close pre-live access, correlation and stop gaps` — SHA exact consigné dans le Review Pack
- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration. SDK `@cursor/sdk` 1.4.2 inchangé.
- **runtime**: DEV `127.0.0.1:3100`, build consigné dans le Review Pack. Cursor et GitHub SCRIPTED par surcharge de processus. RECETTE inchangée.
- **scope**: accès commun à la restitution Git, protection des contenus persistés, corrélation stricte, format figé par contrat, empreinte de transmission obligatoire, STOP pendant la prise en charge SCRIPTED, cartographie du chemin réel encore fermé
- **reserves**: droits Cursor, protection des branches, confinement, idempotence réelle et plafond de message non prouvés. C5 phase 2 non autorisée. Lot 1 non accepté.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée · NOT ADOPTED

## delivery_id: DELIV-2026-11-30-ML5-C4-PRELIVE-SAFEGUARDS

- **date_local**: 2026-11-30 (Europe/Paris)
- **lane**: DEV only — finalisation technique intégrée C4 et préconditions C5, sans effet LIVE
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `8f2560b9b2f1d6105c163d28c07e245e1e6a5117`
- **commit**: `fix(next): close restitution safety and pre-live safeguards` — SHA exact consigné dans le Review Pack
- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration. SDK `@cursor/sdk` 1.4.2 inchangé.
- **runtime**: DEV `127.0.0.1:3100`, build consigné dans le Review Pack. Cursor et GitHub SCRIPTED par surcharge de processus. RECETTE inchangée.
- **scope**: transmission intégrale obligatoire, mandat Git sans autorisation de mutation, restriction des contenus sensibles, consultation sous les droits courants, corrélation d'identité, STOP différé, observation unknown, rétention room zéro, reprise de collecte, format commun, consultation des productions, rapport SCRIPTED gouverné
- **reserves**: protection des branches, droits d'écriture Cursor, confinement et idempotence réelle non prouvés. C5 LIVE/REAL non autorisé. Lot 1 non accepté.
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée · NOT ADOPTED

## delivery_id: DELIV-2026-11-30-ML5-C4-TRIPLE-RESTITUTION

- **date_local**: 2026-11-30 (Europe/Paris)
- **lane**: DEV only — C4, triple restitution et consultation
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `a33f9d4e70eaff026e951b1bd24c3f79cd1b6df3`
- **commit**: `feat(next): collect the three Cursor restitutions without a new send` — SHA exact consigné dans le Review Pack
- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration.
- **runtime**: DEV `127.0.0.1:3100`, build consigné dans le Review Pack. Cursor et GitHub SCRIPTED. RECETTE inchangée.
- **scope**: rapport SDK original, Review Handoff Git, productions au workSha, reprise de collecte sans dispatch, sans D8 ni Nora
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée

## delivery_id: DELIV-2026-11-29-ML5-REALIZATION-LANGUAGE-UX-DEV

- **date_local**: 2026-11-29 (Europe/Paris)
- **lane**: DEV only — finalisation UX et langage métier du cycle 3
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `de3f7d32070331891c999fc0179824966e0eccf3`
- **commit**: `fix(next): complete realization experience and business language` — SHA exact consigné dans le Review Pack
- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration.
- **runtime**: DEV `127.0.0.1:3100`, build `0PA57cbSYK-39OIEIJBMm`. Cursor SCRIPTED par surcharge de processus. Racine `/tmp/sfia-next-contract-qualification-ws`. `.env.local` non modifié. RECETTE inchangée.
- **scope**: arborescence intervention, contrat logique et version ; visionneuse des données canoniques ; reprise d'une préparation dont la qualification a changé, sans décision humaine fictive ; libellés métier du parcours
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée

## delivery_id: DELIV-2026-11-29-ML5-CONTRACT-INSPECTION-UX-DEV

- **date_local**: 2026-11-29 (Europe/Paris)
- **lane**: DEV only — cycle 3, inspection du contrat et navigation
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `0c3f144dee3bfb91bd556aee34275f2743e5c10f`
- **commit**: `feat(next): integrate governed realization contract experience` — SHA exact consigné dans le Review Pack après publication
- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration.
- **runtime**: DEV `127.0.0.1:3100`, build `EPAvkLkLw77H9RdhzhQ0k`, processus servi au moment de la qualification navigateur. Cursor SCRIPTED par surcharge de processus. Racine de qualification `/tmp/sfia-next-contract-qualification-ws`. `.env.local` non modifié. RECETTE inchangée.
- **scope**: la préparation mémorise la référence de qualification inspectée ; l'autorisation et le claim la relisent ; un changement de qualification sans nouvelle empreinte refuse l'acte et n'enregistre pas Oui ; Travail ouvre la version demandée dans Exécution ; une version historique n'a pas d'exécution ; les compteurs et l'arborescence portent sur les interventions, contrats et versions
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée

## delivery_id: DELIV-2026-11-29-ML5-CONTRACT-AUTHORITY-REQUALIFICATION-DEV

- **date_local**: 2026-11-29 (Europe/Paris)
- **lane**: DEV only — régularisation finale de la confirmation et de l'autorité
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `3a017c870a8ff3d8d6f774c9856cd03ac09c6214`
- **commit**: `fix(next): bind contract requalification and guard effect authority` — SHA exact consigné dans le Review Pack après publication
- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration.
- **scope**: la confirmation vise un contrat, une version et une empreinte, à la révision qui la produit ; une confirmation héritée ne qualifie pas une révision plus récente ; le contrôle après claim relit la qualification courante ; un refus avant appel fournisseur n'est pas un effet ; `new_mission` ne reprend pas l'intervention déjà résolue
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée

## delivery_id: DELIV-2026-11-29-ML5-CONTRACT-QUALIFICATION-INTEGRITY-DEV

- **date_local**: 2026-11-29 (Europe/Paris)
- **lane**: DEV only — consolidation de la qualification et de l'intégrité du contrat
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `93fb3cfb7471abf4d12d1b6d64855b5dff984bfd`
- **commit**: `fix(next): complete realization contract qualification and integrity` — SHA exact consigné dans le Review Pack après publication
- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration.
- **scope**: la mission canonique est celle de la réalisation ; READY refuse un contenu non établi ; une révision cognitive ultérieure n'est pas une requalification à elle seule ; un mandat ancien ne repart pas ; Studio crée les identités des missions distinctes ; la projection reprend les champs persistés
- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée

## delivery_id: DELIV-2026-11-29-ML5-NORA-CONTRACT-PRODUCTION-DEV

- **date_local**: 2026-11-29 (Europe/Paris)
- **lane**: DEV only — production contractuelle Nora, consolidation et qualification
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `3a9fa5cc4be6e148add91f0b80f97a82f8292718`
- **commit**: `feat(next): produce and qualify contextual realization contracts` — SHA exact consigné dans le Review Pack après publication
- **schema_revision**: inchangé, constante déclarative `031_realization_continuity_operations`. Aucune migration. RECETTE non migrée.
- **scope**: la production structurée porte la mission, ses exclusions, son résultat et son rattachement ; Studio vérifie les identités ; une requalification du même contenu ne change ni la version ni la révision d'origine ; un mandat jamais envoyé et devenu historique n'empêche plus la clôture ; un dossier présent n'est pas déclaré conforme
- **classe**: NO RELEASE · version technique `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée
- **reserves**: la transmission SDK du contrat intégral reste au lot 2 ; la visionneuse reste au cycle 3 ; D8 n'est pas reconstruit

## delivery_id: DELIV-2026-11-29-ML5-REALIZATION-AUTHORITY-GUARDS-DEV

- **date_local**: 2026-11-29 (Europe/Paris)
- **lane**: DEV only — régularisation finale des gardes d'autorité et de continuité
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `ebbed5139ef08f80cb187212843044a545a6f40d`
- **commit**: `fix(next): finalize realization authority and continuity guards` — SHA exact consigné dans le Review Pack après publication
- **schema_revision**: inchangé, constante déclarative `031_realization_continuity_operations`. Aucune migration. RECETTE non migrée.
- **scope**: une intervention clôturée ne reçoit plus d'effet ; la version courante est relue sous verrou ; Oui et Non sont sérialisés ; un contenu identique ne change pas le rattachement ; un mandat jamais envoyé ne bloque pas la version courante
- **classe**: NO RELEASE · version technique `0.0.0-dev` · LIVE NOT RUN · CI NOT RUN — BY MANDATE · RECETTE non déployée
- **reserves**: `originDossier = VERIFIED` constate un dossier présent, pas une conformité D8 ; le processus DEV n'est pas redémarré ; le cycle 2 n'est pas engagé

## delivery_id: DELIV-2026-11-29-ML5-REALIZATION-CONTINUITY-CORRECTIVE-DEV

- **date_local**: 2026-11-29 (Europe/Paris)
- **lane**: DEV only — consolidation corrective du socle contractuel
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `0c2c50a014c7cdc46a33494f382990a62dab8ea7`
- **commit**: `fix(next): enforce realization contract continuity and authority` — SHA exact consigné dans le Review Pack après publication
- **schema_revision**: migration additive `031_realization_continuity_operations` ; constante déclarative alignée sur ce nom. Elle n'observe pas une base. Le schéma appliqué en DEV et e2e est 031. RECETTE reste non migrée.
- **scope**: qualification READY sur le chemin serveur réel, rejeu tardif sans version parasite, filiation corrective exacte, clôture par décision du Pilote, verrou de réalisation partagé avec la réservation d'effet
- **classe**: NO RELEASE · version technique `0.0.0-dev` · LIVE NOT RUN · CI NOT RUN — BY MANDATE · RECETTE non déployée
- **reserves**: la qualification sémantique des nouvelles demandes reste au cycle 2 ; le service conversationnel ne reçoit pas encore de référence d'origine structurée, donc un contrat déjà réalisé bloque au lieu d'être deviné

## delivery_id: DELIV-2026-11-29-ML5-REALIZATION-CONTRACT-CONTINUITY-DEV

- **date_local**: 2026-11-29 (Europe/Paris)
- **lane**: DEV only — identité d'intervention, continuité et versionnement des contrats de réalisation
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `61976b98be2dfdfb92e9639e2fb10c51caa3276f`
- **commit**: `feat(next): establish realization intervention and contract continuity` — SHA exact consigné dans le Review Pack après publication
- **schema_revision**: migration additive `030_realization_interventions` ; la constante runtime `schemaRevision` reste `028_pilot_portfolio_organization`
- **scope**: cycle 1 du lot 1, livraison 2. Intervention durable, rattachement des nouvelles versions, rejeu par opération, conflit sur prédécesseur obsolète, contrat correctif distinct, interdiction d'autoriser une version historique. Les 68 contrats DEV existants restent sans intervention inventée.
- **classe**: NO RELEASE · version technique `0.0.0-dev` · LIVE NOT RUN · CI NOT RUN — BY MANDATE · RECETTE non déployée
- **reserves**: production contractuelle Nora du cycle 2 non engagée ; requalification cognitive à contenu inchangé non élargie ; constante de schéma runtime non alignée sur 030

## delivery_id: DELIV-2026-11-29-ML5-ASSESSMENT-NULL-BOUNDARY-DEV

- **date_local**: 2026-11-29 (Europe/Paris)
- **lane**: DEV only — omission d'une appréciation de préparation nulle ou hors enum
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `8b0dfb5cbd4b069d944d62146cc70793e3342355`
- **commit**: `fix(studio-next): omit an unusable preparation assessment`
- **schema_revision**: inchangé, `029`
- **scope**: T08 ter, champ preparationAssessment, règle invalid_value ; le schéma strict du SDK exige null, Studio l'omet sans inventer de libellé
- **classe**: NO RELEASE · version technique `0.0.0-dev` · LIVE NOT RUN · CI NOT RUN · RECETTE non déployée
- **reserves**: la valeur exacte émise sur T08 ter reste rédigée ; anomalie 04 ouverte jusqu'à preuve utilisateur

## delivery_id: DELIV-2026-11-29-ML5-COGNITIVE-RESOURCE-CONTACT-DEV

- **date_local**: 2026-11-29 (Europe/Paris)
- **lane**: DEV only — ressources cumulées après échec de segment, certitude du contact fournisseur
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `7e67875a88cf732e41ffdf67ccaa4af4e3bd4535`
- **commit**: `fix(studio-next): keep engaged resources and provider-contact certainty`
- **schema_revision**: inchangé, `029`
- **scope**: persistance des ressources après échec rattaché ; contact YES réservé à une tentative COMMITTED ; diagnostic d'allocation non implémenté
- **classe**: NO RELEASE · version technique `0.0.0-dev` · LIVE NOT RUN · CI NOT RUN · push borné de revue
- **reserves**: anomalie 04 non close en LIVE ; allocation Luna non modifiée ; F2 non mesuré

## delivery_id: DELIV-2026-11-29-ML5-COGNITIVE-OUTPUT-FAILURE-DEV

- **date_local**: 2026-11-29 (Europe/Paris)
- **lane**: DEV only — correctif de robustesse après l'anomalie 04 AtelierFlux
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `785253fd7003b95af631248da6bdff6279b2e541`
- **commit**: `fix(studio-next): harden cognitive output failure recovery`
- **schema_revision**: inchangé, `029`
- **scope**: rejet de sortie structurée, absence de travail parasite, état terminal honnête, observation FinOps d'une émission échouée
- **classe**: NO RELEASE · version technique `0.0.0-dev` · LIVE NOT RUN · CI NOT RUN · push produit non inclus
- **reserves**: l'incident LIVE n'est pas déclaré résolu ; le champ historique d'AtelierFlux reste non prouvé ; F2 non mesuré ; anomalie 05 ouverte

## delivery_id: DELIV-2026-11-28-ML5-SPACE-DELETION-RESIDUAL-DEV

- **date_local**: 2026-11-28 (Europe/Paris)
- **lane**: DEV only — correctif résiduel d'intégrité de la suppression définitive
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `ca6f47a17427218f6b01effdda570cdd78e8d901`
- **commit**: `fix(studio-next): close deletion integrity gaps`
- **schema_revision**: inchangé, `029`
- **scope**: référence inverse d'un travail sans projet ; observation d'un autre Pilote ou sans propriétaire ; preuve d'attente réelle sous verrou
- **classe**: NO RELEASE · compatible évolutive · LIVE NOT RUN · CI NOT RUN · push produit non inclus
- **reserves**: F2 non mesuré ; les réserves des mandats 1 à 5 sont transportées

## delivery_id: DELIV-2026-11-28-ML5-SPACE-DELETION-CORRECTIVE-DEV

- **date_local**: 2026-11-28 (Europe/Paris)
- **lane**: DEV only — complément de la suppression définitive, sans veto métier
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `081d39d0d221bf0a027b3351d41f672fdc9e7236`
- **commit**: `fix(studio-next): simplify and secure permanent space deletion`
- **schema_revision**: inchangé, `029`
- **scope**: retrait des refus liés à l'activité ou à une restriction ; contrôles d'exclusivité après verrouillage ; conservation des références extérieures
- **classe**: NO RELEASE · compatible évolutive · LIVE NOT RUN · CI NOT RUN · push produit non inclus
- **reserves**: F2 non mesuré ; un appel externe déjà engagé n'est pas annulé ; les réserves des mandats 1 à 5 sont transportées

## delivery_id: DELIV-2026-11-28-ML5-SPACE-DELETION-DEV

- **date_local**: 2026-11-28 (Europe/Paris)
- **lane**: DEV only — suppression définitive d'un projet ou d'une préparation autonome
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `8acc05b7db41a4db3bd5fceff4c238b0cb89ccbd`
- **commit**: `feat(studio-next): support permanent space deletion`
- **schema_revision**: inchangé, `029`
- **scope**: effacement transactionnel des données exclusivement propres à l'espace ; confirmation unique dans le portefeuille ; l'archivage personnel reste réversible
- **classe**: NO RELEASE · compatible évolutive · LIVE NOT RUN · CI NOT RUN · push produit non inclus
- **reserves**: F2 non mesuré ; une qualification déjà terminée ne bloque pas ; les réserves des mandats 1 à 5 sont transportées

## delivery_id: DELIV-2026-11-28-ML5-FINOPS-PROJECTION-DEV

- **date_local**: 2026-11-28 (Europe/Paris)
- **lane**: DEV only — fiabilité des projections de consommation
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `fff5ebd9db873c186b71469c4d6957f18831c3cb`
- **commit**: `fix(studio-next): harden consumption attribution and projections`
- **schema_revision**: inchangé, `029`
- **scope**: cycle de vie borné des claims de rattachement ; liste des travaux alignée sur les observations facturables ; réponses de filtre périmées ignorées ; erreur de liste distincte d'une liste vide
- **classe**: NO RELEASE · compatible corrective · LIVE NOT RUN · CI NOT RUN · push produit non inclus
- **reserves**: FIN-REC-01 et FIN-REC-02 ouverts ; F2 non mesuré ; grâce mémoire de 500 ms, pas un registre durable ; réserves des mandats 1 à 4 transportées

## delivery_id: DELIV-2026-11-28-ML5-SHARED-COMPOSER-DEV

- **date_local**: 2026-11-28 (Europe/Paris)
- **lane**: DEV only — compositeur unique Travail et sas
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `87a25c5eed65a1b30c6f608dcccb57f0c5992eff`
- **commit**: `refactor(studio-next): unify Nora conversation composer`
- **schema_revision**: inchangé, `029`
- **scope**: un seul rendu de compositeur ; le sas abandonne sa branche visuelle ; clavier de Travail pour les deux surfaces
- **classe**: NO RELEASE · compatible corrective · LIVE NOT RUN · CI NOT RUN · push produit non inclus
- **reserves**: F2 non mesuré sur un rectangle Figma apparié ; R-M3-DOC-TITLE cause de refus remappée, non corrigée

## delivery_id: DELIV-2026-11-28-ML5-PROJECT-SURFACES-DEV

- **date_local**: 2026-11-28 (Europe/Paris)
- **lane**: DEV only — restitution des surfaces projet, documents et connaissance
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `5b9fcfd0ed5b1037a7b4224da24a84aeebed9502`
- **commit**: `fix(next): restate recent work, purposes, and document identity`
- **schema_revision**: inchangé, `029`
- **scope**: récents consultés, points ouverts, finalité affichée, titre documentaire distinct du numéro de révision
- **classe**: NO RELEASE · compatible corrective · LIVE NOT RUN · CI NOT RUN · F2 non mesuré
- **reserves**: réserves des mandats 1 et 2 transportées ; R-M2-PF34-REREAD non clos ; F2 non mesuré ; focus fin d'une preuve limité au bilan de la tentative

## delivery_id: DELIV-2026-11-28-ML5-NAMING-INTEGRITY-DEV

- **date_local**: 2026-11-28 (Europe/Paris)
- **lane**: DEV only — complément de provenance, de réconciliation et de concurrence du nommage
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `7bd37c0e85ccd940ac54d44202f47526c8c94879`
- **commit**: `fix(next): prove the preparation title and the rename`
- **schema_revision**: inchangé, `029_preparation_title_and_project_name`
- **scope**: preuve durable du titre, suggestion non bloquante, réconciliation du renommage, courses de noms, qualification SAS06 sans modification
- **classe**: NO RELEASE · compatible corrective · LIVE NOT RUN · CI NOT RUN · F2 non mesuré
- **reserves**: réserves du mandat 1 transportées ; F2 non mesuré ; déduplication limitée à la dernière intention

## delivery_id: DELIV-2026-11-28-ML5-PREPARATION-NAMING-DEV

- **date_local**: 2026-11-28 (Europe/Paris)
- **lane**: DEV only — titre de préparation et continuité vers le projet
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `aa04daba2d7591d8d28da1dc04901de142e274a3`
- **commit**: `feat(next): name a preparation without deciding the project`
- **schema_revision**: `029_preparation_title_and_project_name`, additive, après `028`
- **scope**: premier titre issu de la qualification existante, renommage manuel de la préparation et du projet, projections du portefeuille, création explicite inchangée
- **classe**: NO RELEASE · évolution additive · LIVE NOT RUN · CI NOT RUN · F2 non mesuré

## delivery_id: DELIV-2026-11-28-ML5-PORTFOLIO-FINISH-DEV

- **date_local**: 2026-11-28 (Europe/Paris)
- **lane**: DEV only — finitions résiduelles du portefeuille personnel
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `df5d83be04100e41b03808800144a576552def73`
- **commit**: `fix(next): separate the portfolio library and prove each reread`
- **schema_revision**: inchangé, `028_pilot_portfolio_organization`
- **scope**: écart de 12 px sous la barre, séparateur de menu, confrontation des valeurs relues, navigation clavier du menu
- **classe**: NO RELEASE · compatible corrective · LIVE NOT RUN · CI NOT RUN · F2 non mesuré

## delivery_id: DELIV-2026-11-28-ML5-PORTFOLIO-UX-RESIDUAL-DEV

- **date_local**: 2026-11-28 (Europe/Paris)
- **lane**: DEV only — dernier correctif ciblé du complément B
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `d79fd252684b0be76b61ab607cc88d00b7fb7232`
- **commit**: `fix(next): finish the portfolio proportions, grid, and reread`
- **schema_revision**: inchangé, `028_pilot_portfolio_organization`
- **scope**: barre pleine largeur, proportions 160/180/60/12, tuiles, menus, relecture JSON
- **classe**: NO RELEASE · compatible corrective · LIVE NOT RUN · CI NOT RUN · F2 non mesuré

## delivery_id: DELIV-2026-11-28-ML5-PORTFOLIO-UX-FINAL-DEV

- **date_local**: 2026-11-28 (Europe/Paris)
- **lane**: DEV only — finalisation intégrale du complément B
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `26698494ceed32af53d71b3e2e2248bab903de73`
- **commit**: `fix(next): finish the personal portfolio composition and reconciliation`
- **schema_revision**: inchangé, `028_pilot_portfolio_organization`
- **scope**: composition nominale page 14, menu à sept actions, lecture ciblée d'un espace, conflit 409
- **classe**: NO RELEASE · compatible corrective · LIVE NOT RUN · CI NOT RUN · F2 non mesuré

## delivery_id: DELIV-2026-11-28-ML5-PORTFOLIO-UX-DEV

- **date_local**: 2026-11-28 (Europe/Paris)
- **lane**: DEV only — complément B, transposition du portefeuille personnel
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `1eedfba8ea09163a1ba780fbeb16563034895379`
- **commit**: `feat(next): present the personal portfolio from the studio composition`
- **schema_revision**: inchangé, `028_pilot_portfolio_organization`
- **scope**: composition page 14, navigation personnelle mobile, états sincères, réconciliation d'une mutation incertaine
- **classe**: NO RELEASE · évolution compatible · LIVE NOT RUN · CI NOT RUN · F2 non mesuré

## delivery_id: DELIV-2026-11-28-ML5-PORTFOLIO-GUARANTEES-DEV

- **date_local**: 2026-11-28 (Europe/Paris)
- **lane**: DEV only — finalisation ciblée du complément A
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `561b7277703aeea46f15f1b642efb4d8f57ed285`
- **commit**: `fix(next): close the remaining personal portfolio guarantees`
- **schema_revision**: inchangé, `028_pilot_portfolio_organization`
- **scope**: linéarisation D1/D2, résultat incertain, horodatage monotone, cohérence de lecture et version d'ordre
- **classe**: NO RELEASE · compatible corrective · LIVE NOT RUN · CI NOT RUN · complément B non engagé

## delivery_id: DELIV-2026-11-28-ML5-PORTFOLIO-RELIABILITY-DEV

- **date_local**: 2026-11-28 (Europe/Paris)
- **lane**: DEV only — complément A du mandat 1, fiabilisation D1
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `c0be75b23ce0c2b738b5a6b32efc9ac4494cea5e`
- **commit**: `fix(next): make personal portfolio reads and writes reliable`
- **schema_revision**: inchangé, `028_pilot_portfolio_organization`
- **scope**: projection SQL bornée, verrou d'écriture par Pilote, ordre gardé, signal d'ouverture dédupliqué, synchronisation du rail
- **classe**: NO RELEASE · compatible corrective · LIVE NOT RUN · CI NOT RUN · complément B non engagé

## delivery_id: DELIV-2026-11-28-ML5-PORTFOLIO-DEV

- **date_local**: 2026-11-28 (Europe/Paris)
- **lane**: DEV only — mandat 1, portefeuille personnel et navigation
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `d215a5272025b2d1c7aa8391dd14f6442ea512fe`
- **commit**: `feat(next): add personal portfolio and navigation`
- **schema_revision**: `028_pilot_portfolio_organization` — additive, after 027 on E2E then DEV
- **scope**: tableau de bord, reprise, trois vues, recherche, tri, favoris, archive personnelle, signal d'ouverture
- **classe**: NO RELEASE · compatible additive · LIVE NOT RUN · CI NOT RUN

## delivery_id: DELIV-2026-11-28-ML5-DICTATION-GA-DEV

- **date_local**: 2026-11-28 (Europe/Paris)
- **lane**: DEV only — lot 6, correction du transport de dictée
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `9e2f9911e0ba18f77ddbe3b6431b4e4ebe6eaf1b`
- **commit**: `fix(next): restore realtime composer dictation`
- **schema_revision**: unchanged
- **scope**: header Beta retiré, erreurs fournisseur discriminantes, fermeture de socket au timeout et après rupture. LIVE non exécuté.
- **classe**: NO RELEASE · compatible corrective · LIVE NOT RUN · CI NOT RUN

## delivery_id: DELIV-2026-11-28-ML5-FINOPS-ATTRIBUTION-DEV

- **date_local**: 2026-11-28 (Europe/Paris)
- **lane**: DEV only — lot 5, fiabilisation ciblée du FinOps
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `9bc9f3462f1e0eb91122bb6060efc23a08b71a7a`
- **commit**: `fix(next): improve FinOps work attribution`
- **schema_revision**: unchanged
- **scope**: rattachement du probe consommé par mise à jour de l'observation existante ; compteurs et ratio honnêtes lorsqu'une observation n'est pas attribuée ; libellés de coût, de couverture et de modèle demandé
- **classe**: NO RELEASE · compatible corrective · LIVE NOT RUN · CI NOT RUN · pas de backfill historique

## delivery_id: DELIV-2026-11-28-ML5-NORA-ACTIVITY-INTEGRITY-DEV

- **date_local**: 2026-11-28 (Europe/Paris)
- **lane**: DEV only — complément lot 4, intégrité de l'activité
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `7c2cd338ab9c6932c491fb8baf5c4e6390d757b8`
- **commit**: `fix(next): preserve complete Nora activity history`
- **schema_revision**: unchanged
- **scope**: détail complet et compteurs sur l'ensemble, corrélation des annonces répétées, lecture terminale bornée, historique relisable, confirmations non perdues en silence, objectif distinct des opérations
- **classe**: NO RELEASE · compatible corrective · LIVE NOT RUN · CI NOT RUN

## delivery_id: DELIV-2026-11-28-ML5-NORA-ACTIVITY-DEV

- **date_local**: 2026-11-28 (Europe/Paris)
- **lane**: DEV only — lot 4 activité et restitution Nora
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `017487581c317f957ef7a96ff2f3d95450fcf9ab`
- **commit**: `fix(next): contextualize Nora activity and restitution`
- **schema_revision**: unchanged (no migration, no new activity store)
- **scope**: objectif métier quand une qualification structurée existe ; état de groupe corrélé par opération ; confirmations Journal hors du corps conversationnel ; historique du tour exact ; lecture d'activité bornée au projet
- **classe**: NO RELEASE · compatible corrective · LIVRAISON 1 NOT ACCEPTED · LIVE NOT RUN · CI NOT RUN

## delivery_id: DELIV-2026-11-27-ML5-INTEGRATED-CONTINUITY-RELIABILITY-DEV

### E5 — Finalisation + publication candidat + mise à disposition RECETTE (2026-11-27 Cycle 11)

- **cycle**: R5 / ML5 · Cycle 11 Déploiement/release · Critical · **NO RELEASE**
- **GO**: suivi ML5 v0.18 §25–26 · commit doc `09f66cf0` · blob `59ce363b`
- **corrections finales bloquantes**:
  - droits récents fail-closed (Nora / Git / exécution / résultat / bilan / preuve) + revalidation clic (`page.tsx`, `project-recent-items.ts`, `project-recent-consultation.ts`, `CursorRealizationSurface.tsx`)
  - preuve individuelle `kind:attemptId:resourceKey`
  - D4 reprise : `attempted` uniquement si capitalisation réellement tentée (`service.ts`)
  - dictée : `session.updated` → `modelApplied` ou `UNVERIFIED` (pas d'invention)
- **validations proportionnées**: unit ciblés 33 PASS · PG dictation+E2 17 PASS · lint EXIT 0 · `npm run build` EXIT 0 · `git diff --check` clean · tsc tests préexistants hors delta
- **PG historiques**: ~22 FAIL préexistants réconciliés — réserve `R-E5-PG-HIST` non bloquante (voir `evidence/ml5-e5-20261127/pg-historical-failures-reconciliation.md`)
- **Gate A**: TECHNICAL CANDIDATE GATE — PASS
- **publication**: branche `sfia/next-ml5-integrated-delivery-20261123` · message `fix(next): finalize integrated ML5 corrective candidate for recette` · **sans CI** (workflows `push` → `main` only) · sans PR · main inchangé
- **RECETTE**: build immuable depuis SHA publié · cutover :3200 · ancien `e8e6e069` / `rpEczSp61evIZ7d6fnIWR` conservé · schéma 027 · MaintiPlan préservé · **aucun LIVE** pendant smoke
- **classe**: NO RELEASE · LIVRAISON 1 NOT ACCEPTED · T09 NOT SENT · NOT ADOPTED

### E5 — Qualification intégrée et exit technique (2026-11-27T22:23 Europe/Paris)

- **cycle**: R5 / ML5 · Ensemble E5 · Cycle 9 QA/validation · Critical
- **PUBLISHED INPUT SNAPSHOT**: `a3305a42b3fd0f24b2a16bca825fc14eb37e84e6` / tree `72405ed…`
- **LOCAL QUALIFIED CANDIDATE**: delta local non publié — sha256 `e41e2a5a84f94de21928df2ba4bb1eb47730d636b33dad8e8ec05b037f2c1d17`
- **BUILD_ID DEV qualify**: `y06_YWoJEwb4zZZwRW26H` (digest `8380c0cd…`)
- **ENV-01**: DEV :3100/:5433 OK · RECETTE :3200 préservée · aucun LIVE OpenAI
- **corrections locales**:
  - E2: recovery `knowledgeEffects` read-path (`service.ts`)
  - E3: droits panneau récents (`projectLoadState==="ready"`) + identité consultation attempt ; rail `padding-bottom: 4.5rem` (hit-test 1280×720 PASS)
  - E4: readiness `session.updated` only ; pre-ready PROVIDER_ERROR reject ; completed-before-committed finalize (no hang)
- **validations**: unit 1531 PASS · lint EXIT 0 · qualify:build EXIT 0 · dictation PG 8 PASS · E2 NR 13 PASS · browser E5 3 PASS + 5 prior qualify PASS
- **17 MP**: remain OPEN RECETTE (construction/DET traced ; no fictitious RECETTE close)
- **classe**: NO RELEASE · RECETTE DEPLOYMENT CANDIDATE PENDING GO · no project commit/push
- **verdict Cursor**: READY WITH RESERVES — gate Morris (publication projet / mise à disposition RECETTE / LIVE)

- **date_local**: 2026-11-27 (Europe/Paris)
- **lane**: DEV only — macro-lot correctif intégré (17 MP + continuité Morris)
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_base**: `58ca9486003805f74e69a0842f2c0792a7184437`
- **tree/diff**: worktree dirty (construction in progress) — NOT identical to HEAD commit
- **schema_revision**: unchanged (no migration)
- **build_DEV**: `next dev` :3100 (Turbopack) — not an immutable release build
- **portée**: axes A–D — allocation Option C env-gated ; multi-intent command keys ; context efficiency ; work terminalisation ; FinOps projections ; parentSubjectId capitalisation ; shared composer + prep dictation ; panneau droit Repères ; rail settings ; restitution naturelle ; typographie ; spinner
- **tests**: 88+ focused unit PASS (policy, FinOps, terminal, composer, dictation session, MP-09 keys/bindings, recent items, restitution, A.4)
- **browser_DEV**: sas — Paramètres menu + mic « Dicter un message » visibles (auto-session)
- **réserves**: LIVE OpenAI non autorisé (allocation réelle, dictée Realtime, autonomie hiérarchie naturelle, réutilisation cognitive LIVE) ; UX panneau → E3 ; transport audio → E4 ; RECETTE inchangée ; NO project commit
- **classe**: NO RELEASE
- **E2_périmètre** (2026-11-27, Ensemble 2 — garanties cognitives résiduelles A.1–A.7):
  - A.1: stamp `policyVersion` = politique active ; RECETTE admit versionné (`qualified` / `qualified-v0.x`) + reason codes ; `modelApplied=UNVERIFIED` persisté (pas de copie silencieuse du demandé)
  - A.2: SEM-02 lexical métier primary écarté (inspection) ; guidance dependsOn inter-capacité
  - A.3: dependsOn hors D5/D6 → fail-closed ; ownership mid-loop → SKIPPED explicites restants
  - A.4: resume `selectRelevantKnowledgeContext` + `projectId` ; hybrid `derivedUsed=false` instruit (FLAG_OFF / BACKEND=pg fixture) ; oracle file-index corrigé
  - A.5: `workDisposition=CONTINUE` → OPEN / interrupt CONTINUE
  - A.6/A.7: attribution projet multi-obs sans first-of-many ; labels modèle demandé vs appliqué ; `hasObservations`/`hasData` billable-only
  - tests ciblés: **91 PASS** (mp09, A.5 terminal, FinOps projection, cognitive-resources, hybrid index, A.6 attribution, e1 B.7/B.8, hybrid guarantees)
  - schéma: **027 inchangé** ; build DEV non figé ; NO RELEASE ; LIVE/RECETTE non mutés
  - preuves reportées: calibration réelle ; T08 comparatif ; allocation adaptative naturelle ; coût facturé fournisseur ; DOM :3100
- **E2_complément_reliquats** (2026-11-27, E2-REL-01…06 — même livraison, pas de nouvelle DELIV):
  - E2-REL-01: admission RECETTE **versionnée uniquement** (`qualified-v0.1`/`qualified-v0.2`) ; bare `qualified` → REJECTED + reason codes
  - E2-REL-02: D4 early capitalisation → `crossCapOutcomeByIntentId` ; dependsOn D4→D5/D6 vérifiable ; C02 replay multi-intent `pilotageEffects[]` ; CONTINUE ≠ AWAIT_PILOT (checkpoint cause CONTINUE)
  - E2-REL-03: hybrid PG path DET (`e2-hybrid-pg-path.pg.test.ts` PASS) ; FP open_point aligné collectAdmissible ; efficience A.4 préservée (omit marker)
  - E2-REL-04: cartographie OBS → pack (événements d3.* / FinOps / D4) ; E3 propriétaire présentation
  - E2-REL-05: SQL attribution sans OR contaminateur ; `effectiveFinOpsProjectId` / `ForWork` ; billable = CORRELATION_ONLY only
  - E2-REL-06: delivery-history + registre synchronisés ; verdict Cursor ≠ ChatGPT
  - tests ciblés complément: **89+ PASS** unit/PG (cognitive-resources, mp09, FinOps, A.4/A.5/A.6, e2-hybrid-pg, mp09-multi-pilotage)
  - schéma: **027 inchangé** ; LIVE/RECETTE non mutés ; NO RELEASE
  - verdict Cursor (complément): READY WITH RESERVES — gate Morris avant E3 ; ChatGPT revue indépendante requise
- **E2_sécurisation_finale** (2026-11-27, E2-FINAL-01…03 — même livraison, pas de nouvelle DELIV):
  - E2-FINAL-01: corrélation capitalisation par `intentId` ; `crossCapOutcomeFromCapitalisations` (pas d'emprunt inter-intentions ; PRIMARY acquis/open_point) ; D4 early séquentiel + dependsOn propres ; `normalizeKnowledgeRecordKind(FACT→ACQUIS)` ; intentId sur résultats D4 manquants
  - E2-FINAL-02: `extractDurablePilotageIntentIds` depuis stash `semanticQualification` (indépendant de `pilotageEffects`) ; `unknownPilotageEffectRecord` ; lookup/replay sans inventer de succès
  - E2-FINAL-03: `isFinOpsWorkAttributionConflict` + `loadAttributionConflictWorkIds` **avant** filtre projet ; travail NULL+obs A+B exclu des filtres A/B ; global conserve
  - tests ciblés FINAL: **16 PASS** (`e2-final-orchestration-c02` unit 11 + PG 3 ; FinOps PG 2) ; régression affectée **59 PASS** lot (FinOps projection, semantic, e1 B7/B8, FINAL)
  - schéma: **027 inchangé** ; LIVE/RECETTE non mutés ; NO RELEASE ; E3 non engagé
  - verdict Cursor (finale): READY WITH RESERVES — sortie construction E2 proposée ; gate Morris ; ChatGPT relit handoff distant
- **E2_revue_intégration** (2026-11-27, E2-INT — même livraison, pas de nouvelle DELIV):
  - Conducteur : D4 early **transitif** + **vagues batch** (préserve SUBJECT parent/enfant) ; branche remaining D4 confirmée locale (déjà présente) ; proposalKind→crossCap (subject-only ≠ APPLIED)
  - C02 : union stash∪projection ; projection partielle complétée intention par intention (UNKNOWN si manquant)
  - FinOps : conflit **sans** fenêtre temporelle ; liste travaux cohérente ; tokens exacts 110/0/316
  - Base tests : vitest → `sfia_next_e2e` @ :5433 (isolation vérifiée)
  - tests : **20 PASS** FINAL/INT (unit 12 + orch PG 5 + FinOps PG 3) ; lot affecté rejoué
  - schéma **027** ; LIVE/RECETTE non mutés ; NO RELEASE ; E3 non engagé
  - verdict Cursor (intégration): READY WITH RESERVES — sortie construction E2 proposée sous gate Morris
- **E1_périmètre** (2026-11-27, ensemble Continuité cognitive B.1–B.8 uniquement):
  - même tour parent+enfant (`subject-proposal-batch` + `precreateBatchSubjects`);
  - reparent/rename via capitalisation SUBJECT existant;
  - PROPOSE_TRAJECTORY USER_MESSAGE sans body objective (gate durable);
  - compteurs décisions applicables (supersede uniquement si successeur APPLICABLE);
  - `openPointShortTitle` pour E3; B.7 PREFERRED + omit marker;
  - suite E1 focalisée: **52 PASS** (unit+PG B.1–B.8) puis **58 PASS** rapportés handoff `d08fc94e`
- **E1_complément_reliquats** (2026-11-27, E1-REL-01…09 — même livraison, pas de nouvelle DELIV):
  - E1-REL-01: merge/split/detach raccordés via `subjectOrganization` → propriétaires D4;
  - E1-REL-02: refus subjectId invalide/étranger ; conflit id/titre ; fence rename/merge/split/reparent ; rename fail non masqué;
  - E1-REL-04: `openPointTitle` → `provenance.canonicalTitle` + shortTitle projection;
  - E1-REL-05: `forecastSteps` durable → ClassifiedCommand → PG ; RETAIN supersède PROPOSED (RETAIN_VIS);
  - E1-REL-03/06/07/08: raccordements vérifiés ; preuves naturelles → registre recette ; DOM :3100 HTTP 500 tooling;
  - E1-REL-09: as-built + registre + delivery-history synchronisés;
  - tests complément: `e1-reliquats-integrity.pg.test.ts` **5 PASS** + non-régression B.5/B.6 (**10 PASS**) + B.7/B.8 PG (**3 PASS**) + units E1/projection;
  - état testé: DETERMINISTIC PROVEN ciblé ; LIVE/navigateur NON PROUVÉS ; RECETTE préservée
- **E1_final_safeguards** (2026-11-27, 3 contrôles — même livraison):
  - merge: réparent enfants ACTIVE + refus cycle ancêtre→descendant ;
  - forecast USER_MESSAGE: refuse body.forecastJson ; mutate ignore body hors chemins directs ;
  - tests: `e1-final-safeguards.pg.test.ts` **5 PASS** + non-régression reliquats/ensemble/ml2-corrective (**38 PASS** lot) ;
  - Review Pack régularisé (RETAIN + fichiers delta)
- **E2_option_B_conduite_uniforme** (2026-11-27 — même livraison, pas de nouvelle DELIV):
  - Snapshot Option B **publié** : `3fe91745` / tree `94680265` (GO ponctuel publication ; CI non déclenchée ; main `997897fd` inchangé)
  - Base avant publication : `53b9d452` / tree `18e8fd99`
  - ARCH-01…05 : D3 unique ; séquencement dépendances+résultats ; réutilisation acquis E1/E2 ; pas de nouvel orchestrateur/persistance
  - Remplace early/remaining D4 + boucle D5/D6 séparée par conduite unifiée `qualified-effect-conduction` + boucle D3
  - Préserve batches D4, autorité, C02, hors-périmètre documentaire/D2/D7
- **E2_option_B_reconciliation_§18.2** (2026-11-27 — même livraison ; **delta local non publié** sans nouveau GO):
  - `knowledgeEffects[]` durable sur TurnResult ; motifs NOT_EXECUTED ; pas de mutation fictive
  - Fraîcheur : rewrite intent→subj_* cross-wave + gate `STALE_OR_UNRESOLVED_REF` ; pas d'appel IA systématique
  - Fallback capitalisation parallèle retiré ; SC3 parent/enfant renforcé
  - tests post-réconciliation : planner unit **7 PASS** ; unified PG SC1–SC3+fresh **4 PASS** ; FINAL/C02 **5** ; MP09 PG **1** ; E1 continuity **1** ; B5/B6 **16** ; MP09 unit **12**
  - schéma **027** ; LIVE/RECETTE non mutés ; NO RELEASE ; E3 non engagé
  - verdict Cursor : READY WITH RESERVES — sortie construction E2 proposée sous gate Morris
- **E2_residual_read_replay + E3_workspace_UX** (2026-11-27 — GO Morris construction intégrée ; **un seul snapshot DEV**):
  - E2 résiduel : `knowledgeEffects` sur lookup/replay COMPLETE·UNKNOWN·FAILED, unknownPayload post-autorité, `listTurnProjections` ; SC2 lookup durable sans mutation
  - E3 D.1–D.6 : typo 12.5px/1.65 conservée (contrat tokens) ; restitution connaissance sans `semanticIntentId` primaire ; panneau récents = consultation réussie + révision exacte + icônes ; points ouverts → Journal `openPointsOnly` + sujet ; rail pied Paramètres déjà présent (F1 rail projet 246 px Figma `700:40` / `1334:70`)
  - Figma lu : `700:39`, `1405:610`, `1334:70` (session `c5075664…`) — pas de modification Figma
  - schéma **027** ; LIVE/RECETTE non mutés ; CI non déclenchée (push branche DEV ≠ main) ; NO RELEASE ; E4/E5 non engagés
  - verdict Cursor construction : E2 / E3 distincts dans le Review Pack — gate Morris
- **statut**: E2 résiduel + E3 UX intégrés sous GO — candidat DEV à publier ; ChatGPT revue ; Morris arbitre sorties E2/E3 ; Livraison 1 NOT ACCEPTED; NO RELEASE
- **E4_audio_composer + reliquats_E2/E3** (2026-11-27 — GO Morris construction intégrée finale avant E5 ; **un seul snapshot DEV**):
  - E4 C.1–C.5 : `NoraSharedComposer` mutualisé (IME/growth/dictation-lock/send) ; brouillons prep/projet isolés ; transport fixture + erreurs MP-06 DET explicites ; onde réelle post-écoute ; cleanup/annulation/partial
  - E2 §21.1 : ownership mid-wave conserve effets confirmés ; exception propriétaire `attempted=true`+UNKNOWN ; pending D4 post D5/D6 explicite ; reconcile terminal via `reconcileKnowledgeEffectsFromDurableInfo`
  - E3 §21.2 : consultations multitypes (exécution/résultat/bilan via deep-link + `onPilotConsulted`) ; Git commit immuable ; points ouverts focalisés ; rail 1280×720 sans chevauchement peint (nav scroll / foot pin) ; restitution sans plafond silencieux
  - Validations : unit dictation/composer/recent ; SC2 PG 4 PASS ; PW dictation C01–C03+harness 4 PASS ; rail capture PASS ; BUILD `NfeXL_KgIuqKGCdf0k4gh`
  - schéma **027** ; LIVE/RECETTE non mutés ; CI non déclenchée ; artefact `.tmp-sfia-review/chatgpt-review.md` retiré du suivi Git ; NO RELEASE ; E5 non engagé
  - verdicts Cursor construction distincts E2/E3/E4 dans Review Pack — gate Morris

## delivery_id: DELIV-2026-11-27-ML5-RECETTE-OPERATIONAL-ACTIVATION

- **date_utc**: 2026-11-27T10:00Z
- **lane**: RECETTE — activation opérationnelle A1–A6 (pas de construction)
- **branche DEV docs**: `sfia/next-ml5-integrated-delivery-20261123`
- **SHA candidat inchangé**: `e8e6e069` · BUILD `rpEczSp61evIZ7d6fnIWR` · digest `18e014c1…`
- **A2**: rotation mot de passe rôle `sfia_next_recette_ml4` · ancien rejeté SCRAM · DEV :5433 inchangé
- **A3**: flags LIVE — dictation/live · judgment · embeddings pg+search · vision · cognitive 120/1M/2M
- **A4**: index borné RoomBooking `proj_7514cdde` (4) + Pilotage360 `proj_04441200` (6) · 341 tokens · 2 HTTP
- **A5**: Admin collect OFF · **A6**: WEB LIVE OFF
- **classe**: NO RELEASE · pas de recompilation · pas de migration
- **statut proposé**: RECETTE OPERATIONAL ACTIVATION COMPLETE — INTEGRATED CONVERGENCE CAPABILITIES AVAILABLE — MORRIS FUNCTIONAL QUALIFICATION READY — USER ACCEPTANCE PENDING

## delivery_id: DELIV-2026-11-27-ML5-RECETTE-CUTOVER-INTEGRATED-CONVERGENCE

- **date_utc**: 2026-11-27T09:35Z
- **lane**: RECETTE cutover — candidat figé
- **branche DEV**: `sfia/next-ml5-integrated-delivery-20261123`
- **SHA candidat**: `e8e6e069` (après réserves audio A/B)
- **BUILD**: `rpEczSp61evIZ7d6fnIWR`
- **digest**: `18e014c1…`
- **ancien runtime**: `a150926c` / `6kswoj2a2VHXCLsFYcoim`
- **schéma**: 021 → **027** (022–027 après preuve isolée)
- **données**: counts conservés (31/824/123)
- **OpenAI**: empreintes RECETTE≠DEV préservées
- **LaunchAgent**: retarget `ml4d-ux004` → worktree e8e6e069
- **classe**: NO RELEASE · pas de LIVE campagne
- **statut proposé**: RECETTE CUTOVER COMPLETE — CANDIDATE FROZEN — AVAILABLE WITH EXPLICIT RESTRICTIONS — MORRIS FUNCTIONAL QUALIFICATION PENDING

## delivery_id: DELIV-2026-11-27-OPENAI-STUDIO-CONVERGENCE-DICTATION-NOMINAL-PATH-FINAL

- **date_utc**: 2026-11-27T09:00Z
- **lane**: DEV — dictation nominal path final corrective (A/B/C)
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_entrée**: `f0c905e7`
- **classe**: NO RELEASE
- **A**: finalize waits `commitsAwaitingAck` + item completions · empty final commit skipped · timeout → partial
- **B**: `admitDictationProviderEmission` (lane guard / fixture fail-closed) · capability API · mic gated `dictationEnabled===true` · FinOps `EFFECT_SUBSTITUTED`
- **C**: Playwright C01/C02/C03 on `/projects/{id}?surface=travail` (NoraConversation product path) — 3/3 PASS
- **BUILD_ID**: `dRmFP_CKHNL8g6MOXuA1q`
- **digest**: `0a64a2616950c13f5da39aa9212a0abd69d0c8b781ebcceeadc7b2101356b23c`
- **pid**: 77616 · flags restored OFF after qualify · effectMode LIVE ≠ OpenAI LIVE
- **tests**: 28 unit/pg dictation PASS · C01–C03 PASS · harness retained as non-nominal
- **LIVE audio**: NOT EXECUTED
- **statut proposé**: MACRO-LOTS 1–3 — INTEGRATED CONVERGENCE CONSTRUCTION COMPLETE — DICTATION NOMINAL PATH TECHNICALLY PROVEN — FUNCTIONAL RECETTE QUALIFICATION PENDING — MORRIS EXIT ACCEPTANCE PROPOSED

## delivery_id: DELIV-2026-11-27-OPENAI-STUDIO-CONVERGENCE-INTEGRATED-DICTATION-CORRECTIVE

- **date_utc**: 2026-11-27T08:35Z
- **lane**: DEV — targeted integration fix & construction exit
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_entrée**: `9c2afa5e`
- **classe**: NO RELEASE
- **A**: client/server seq 0-based (first fragment accepted) + regression
- **B**: progressive item maps · auto-commit PCM · finalize waits awaiting/provisional
- **C**: cancel during finalize stays terminal
- **D**: FinOps status mapping cancelled/failed · fixture transport DEV/test · no RECETTE hard ban
- **E**: real `ComposerDictationControl` harness + Playwright · Figma Δ0 on mic/cancel/stop
- **F**: ML2 PG concurrency T13 PASS on e2e DB (+027 applied to e2e only)
- **BUILD_ID**: `qhiWVOF0bQHF60ftGW_tF`
- **digest**: `3f846bedfcf6856d6c6f6660b6bd6234ccf56a518b621992cc3a9cb700801bed`
- **pid**: 33860 · workspace projet · effectMode LIVE ≠ OpenAI LIVE
- **tests**: 11 session + 8 integrated API + 2 ML2 concurrency + 1 Playwright qualify
- **LIVE audio**: NOT EXECUTED · flags restored OFF
- **statut proposé**: superseded by DICTATION-NOMINAL-PATH-FINAL

## delivery_id: DELIV-2026-11-27-OPENAI-STUDIO-CONVERGENCE-INTEGRATED-EXIT

- **date_utc**: 2026-11-27T08:15Z
- **lane**: DEV — finalisation intégrée ML1–ML3 construction exit
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_entrée**: `87ce2c51`
- **classe**: NO RELEASE
- **A1–A6**: ownership `assertOwnedProject` · GC 5s · `languages:["fr"]` · session.updated gate · seq audio · FinOps PCM · cancel races
- **B Figma**: morph in-place 05.18/05.21 · fixture `/dev/dictation-visual/*` · FIGMA TO RUNTIME ALIGNED (rectangles stables)
- **C ML2**: behavioral guarantees + journal identity · sourceKind · queryVector reuse
- **BUILD_ID**: `GzJ4dM0QxarVz9dpovqQz`
- **digest**: `c5fd99c8480b9b184f148ece2a77fc5058daba53d7b183d49f36f61cff758f0b`
- **pid**: 2016 · workspace `/Users/morris/Projects/sfia-wt-next-ml5-20261123` · effectMode LIVE ≠ OpenAI LIVE
- **schema**: 027 DEV · RECETTE :5434 protected
- **flags**: SEARCH/JUDGMENT/VISION/DICTATION OFF by default · WEB LIVE OFF
- **LIVE audio**: NOT EXECUTED
- **statut**: superseded by INTEGRATED-DICTATION-CORRECTIVE (seq defect + integrated path)

## delivery_id: DELIV-2026-11-27-OPENAI-STUDIO-CONVERGENCE-ML3-AUDIO-AND-ML2-RESIDUAL

- **date_utc**: 2026-11-27T08:45Z
- **lane**: DEV — Macro-lot 3 dictation + ML2 residual gaps
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_entrée**: `66650834`
- **transport**: Studio-controlled Realtime transcription WS + SSE
- **model**: gpt-live-transcribe
- **ML2 residuals**: rights/fp · journal identity · queryVector reuse · FinOps emission attemptIds
- **LIVE audio**: plan prepared — NOT EXECUTED
- **BUILD_ID**: `getLIoygkylG4wh_cfvdf`
- **digest**: `84b6d8e400eaeb4b86f2b4b24b155369a8a9b54e25bb24c09e0674b4f5ec9250`
- **flag**: SFIA_COMPOSER_DICTATION default OFF
- **RECETTE**: protected · WEB OFF · superseded by INTEGRATED-EXIT delivery

# SFIA Studio Next — Delivery history

Append-only logical journal of Cursor product deliveries.
**Product STABLE: NOT AVAILABLE.** Entries may be `NO RELEASE`.

## delivery_id: DELIV-2026-11-27-OPENAI-STUDIO-CONVERGENCE-ML1-ML2-HANDOFF-REGULARIZATION

- **date_utc**: 2026-11-27T07:05Z
- **lane**: DEV — Handoff FULL regularization (code + BUILD)
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD**: `14cfa4e2`
- **BUILD_ID**: `kZ2BQGAn9NHhPNqh4kZnT`
- **corrections**: CONCUR-01 advisory lock · FINOPS-KEY-01 attemptId UUID
- **motif**: REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING
- **statut**: FULL pack republished · no LIVE · RECETTE protected

## delivery_id: DELIV-2026-11-27-OPENAI-STUDIO-CONVERGENCE-ML1-ML2-CONSOLIDATION-FOLLOWUP

- **date_utc**: 2026-11-27T07:56Z
- **lane**: DEV — follow-up P0/P1 from completeness + incident analyses
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_entrée**: `8a6eef97`
- **corrections**: JOURNAL-PG-01 · FRONTIER-MEAS-01 · FINOPS-ML2-01
- **tests**: journal-hybrid + frontier + judgment units PASS
- **statut**: consolidation engineering gaps closed · RECETTE backlog unchanged · no LIVE

## delivery_id: DELIV-2026-11-27-OPENAI-STUDIO-CONVERGENCE-ML1-ML2-CONSOLIDATION

- **date_utc**: 2026-11-27T07:55Z
- **lane**: DEV — ML1/ML2 product completeness & engineering qualification
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_entrée**: `9321bcf7`
- **focus**: cartographie complétude · lifecycle index upsert produit · context hybrid supplement · FinOps idempotency · distinction protections produit vs campagne · backlog RECETTE · **pas de LIVE**
- **corrections**: LIFECYCLE-01 · CONTEXT-01 · FINOPS-IDEM-01
- **tests**: lifecycle upsert unit + droits/wiring/frontier PASS
- **RECETTE**: protected · WEB OFF · flags OFF · Macro-lot 3 NOT STARTED
- **statut**: **MACRO-LOT 2 — IMPLEMENTATION COMPLETE — ENGINEERING QUALIFICATION COMPLETE — FUNCTIONAL RECETTE QUALIFICATION PENDING — MORRIS EXIT ACCEPTANCE PROPOSED**

## delivery_id: DELIV-2026-11-27-OPENAI-STUDIO-CONVERGENCE-ML2-FINAL-LIVE-NORA

- **date_utc**: 2026-11-27T06:16Z
- **lane**: DEV — Macro-lot 2 FINAL LIVE Nora qualification (Morris GO ≤18 HTTP / ≤38k tokens)
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_entrée**: `ae435d41`
- **campaign**: `ml2-i2-docintel-20261127` — no renew · WEB OFF
- **delta**: HTTP **+7**/18 (99→106) **WITHIN** · tokens **+82417**/38000 **EXCEEDED** · STOP (embeddings family 12/12 exhausted)
- **parcours**: hybrid rightsRevalidated · Nora D4 search+read (2 docs CONSULTED) · work `cgw_5ce99393…` · note `doc_30e2913e…` 3 revs · restitution COMPLETE **not** achieved
- **flags**: returned OFF · BACKEND=pg durable
- **RECETTE**: protected · NO RELEASE · NOT ADOPTED · Macro-lot 3 not started
- **statut**: **MACRO-LOT 2 — PRODUCT QUALIFICATION COMPLETE WITH RESERVES — LIVE NORA PARTIAL — MORRIS EXIT ACCEPTANCE PROPOSED**

## delivery_id: DELIV-2026-11-27-OPENAI-STUDIO-CONVERGENCE-ML2-PRODUCT-QUALIFICATION

- **date_utc**: 2026-11-27T06:05Z
- **lane**: DEV — Macro-lot 2 final product qualification (integrated functional)
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_entrée**: `bca4a4e5`
- **focus**: Frontier familyHttp clone reconcile · hybrid fingerprint revalidation · Playwright smoke unblock · PG/API parcours (journal/hybrid/work/doc/versions) · LIVE checkpoint ≤18 **no emit**
- **Frontier**: SoT 99 HTTP ; familles 14/8/24/29/12 (somme 87 = Δ+9 Gate B) — alias metrics fixed
- **Parcours**: `cgw_4dc5ec02…` · `doc_51e6a868…` 2 revs · hybrid rightsRevalidated · foreign deny — LIVE Nora loop **awaits GO**
- **Playwright**: smoke 2/2 (1.2s) — full suite opt-in `QUALIFY_BROWSER_SUITE=all`
- **BUILD_ID**: `nzwWNOfltBjOBpaSmv5_q` · digest `37fc26536b425f5e798eee6be1445be1ae598bb732fe7e47cc4a041a5572513f` · pid 77388 :3100
- **flags**: feature OFF · `SFIA_DERIVED_EMBEDDING_BACKEND=pg` durable
- **RECETTE**: protected · WEB OFF · NO RELEASE · NOT ADOPTED
- **statut**: **MACRO-LOT 2 — PRODUCT QUALIFICATION INTEGRATED DEV PROVEN — LIVE NORA LOOP AWAITS GO — MORRIS EXIT ACCEPTANCE PROPOSED**

## delivery_id: DELIV-2026-11-27-OPENAI-STUDIO-CONVERGENCE-ML2-FINAL-PRODUCT

- **date_utc**: 2026-11-27T05:50Z
- **lane**: DEV — Macro-lot 2 final product delivery (GO A+B)
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_entrée**: `f372616e`
- **Gate A**: 027 APPLIED DEV · backup+restore probe · PG sole derived ops · chunks 14
- **Gate B**: LIVE delta **9**/30 · 90→99 HTTP · Nora+D4 tools COMPLETE · foreign deny · vision OK
- **BUILD_ID**: `qvIWhDeJwvskHV5DSrfE8` · digest `4a08741ce51450cee8270d689f6523a908212b4f87eb611604fb0348390ffcf1` · pid 58000 :3100
- **flags**: feature OFF · `SFIA_DERIVED_EMBEDDING_BACKEND=pg` durable
- **RECETTE**: protected · WEB OFF · NO RELEASE · NOT ADOPTED
- **statut**: **MACRO-LOT 2 — PRODUCT-WIDE CAPABILITIES IMPLEMENTED AND BEHAVIOR PROVEN — MORRIS EXIT ACCEPTANCE PROPOSED**

## delivery_id: DELIV-2026-11-27-OPENAI-STUDIO-CONVERGENCE-ML2-FINAL-CHECKPOINT

- **date_utc**: 2026-11-27T05:35Z
- **lane**: DEV — Macro-lot 2 final product delivery (pre-GO A/B)
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_entrée**: `8b75249a`
- **focus**: rights revalidation · admissible-only rebuild · bounded-judgment harden · Frontier generic protect · FinOps audit · 027 SQL final · checkpoint A+B
- **gates**: migration 027 APPLY **pending** · LIVE remainder **pending** — no intermediate handoff
- **tests**: 46 targeted PASS (frontier+derived+wiring+judgment+rights)
- **campaign**: `ml2-i2-docintel-20261127` HTTP 90/236 · Nora ~38/40 — no new LIVE
- **statut**: **STOP — MORRIS CHECKPOINT A+B REQUIRED** (superseded by FINAL-PRODUCT after GO)

## delivery_id: DELIV-2026-11-27-OPENAI-STUDIO-CONVERGENCE-ML2-PRODUCT-WIDE-INTEGRATION

- **date_utc**: 2026-11-27T05:25Z
- **lane**: DEV — Macro-lot 2 product-wide integration
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_baseline**: `e784232b` · prior HEAD `56572cf8` + dirty delivery worktree committed this delivery
- **focus**: cartographie consommateurs · hybrid search D4/Journal · Decisions D8 · Vision Git PDF · Frontier LIVE protect · migration 027 candidate (not applied)
- **campaign**: `ml2-i2-docintel-20261127` remainder HTTP 90/236 · Nora ~38/40 — no new LIVE emission
- **flags**: OFF by default
- **RECETTE**: protected · WEB OFF · NO RELEASE · NOT ADOPTED
- **statut**: **MACRO-LOT 2 — PRODUCT-WIDE INTEGRATION QUALIFIED — MORRIS EXIT ACCEPTANCE PROPOSED** (with explicit reserves) — superseded by final-checkpoint entry for apply/LIVE gates

## delivery_id: DELIV-2026-11-27-OPENAI-STUDIO-CONVERGENCE-ML1-TARGETED-EXIT

- **date_utc**: 2026-11-27T03:15Z
- **lane**: DEV — Macro-lot 1 Targeted Exit Completion (Cycle 8)
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_entrée**: `d72ffeb1351020dc0c780aa6ca2698a4ae5af96e`
- **focus**: Frontier cumulative envelopes · FinOps real cloisonné · UX 13.03 visual checkpoint
- **frontier**: qualifyRenew removed · native-bound escape refused · restart restore · 10/10 substituted
- **finops**: independent SQL oracle Studio **1.3046599200** PARTIAL vs provider **3.7127983200** LIVE · org:unspecified → not COMPARABLE · financial habilitation fail-closed
- **ux**: GO G-FINOPS-UX Morris · transpose `Comparaison des coûts` · browser PG/API/DOM PROVEN
- **d3**: V1 kept · V2–V4 deferred
- **BUILD_ID**: `gBK_bNHmcAc2_20h5VGPd` · DEV :3100 · digest `dfeef73455073700bdee8af2e6662772874cdc4034c2f2eb867d689ef27f545e`
- **RECETTE**: pid 89199 :3200 intacte · PG :5434
- **push projet**: NON · NO RELEASE · NOT ADOPTED
- **statut**: **MACRO-LOT 1 — TARGETED EXIT COMPLETION PROVEN — MORRIS EXIT ACCEPTANCE PROPOSED**

## delivery_id: DELIV-2026-11-27-OPENAI-STUDIO-CONVERGENCE-ML1-LIVE-QUALIFICATION

- **date_utc**: 2026-11-27T02:45Z
- **lane**: DEV — Macro-lot 1 Intervention 2 integrated LIVE qualification
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **focus**: Admin LIVE borné · FinOps COMPARABLE · tracing LOCAL · WEB A3 opt2 · D3 V1 comparative · campagne Nora intégrée
- **BUILD_ID**: `3WGrMVrEU7z1yoSrUW8l7` · digest `d14121112552e87af48d2d91c059e19f465aa96d5beab4d3d1276c879f51769a`
- **DEV**: `127.0.0.1:3100` · RECETTE pid 89199 intacte
- **migration**: `026` ops collector + PASSWORD NULL (DEV)
- **campaign**: `.tmp-sfia-review/i2-integrated-live/` · MDN Fetch WEB PARTIAL
- **web_live**: rolled back OFF after campaign · push projet NON · NO RELEASE · NOT ADOPTED
- **reserves**: UX 13.03 visual Morris · org scope unspecified · native V2–V4 off
- **statut**: **MACRO-LOT 1 — LIVE QUALIFICATION COMPLETED WITH EXPLICIT RESERVES — MORRIS ACCEPTANCE REQUIRED**

## delivery_id: DELIV-2026-11-27-OPENAI-STUDIO-CONVERGENCE-ML1-INTEGRATED-COMPLETION

- **date_utc**: 2026-11-27T01:50Z
- **lane**: DEV — Macro-lot 1 integrated foundation completion (Intervention 1)
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_initial**: `348cf6bd1f55c2f84ebcc079b7e8c10acb276d47`
- **web_tree_initial**: `54863eda3c7311e51d36237d59d3b7c078baad0a`
- **focus**: PG credential remédiation · provenance canon · FinOps service-path · real SDK tracing · D3 continuity owner data · A3/gates dossier · Figma RO UX · campagne substituée
- **migration**: `025_provider_admin_security_and_canon.sql` additive · 024 passwords stripped
- **tests**: unit FinOps/D3/tracing PASS · Admin/FinOps PG 7 PASS · frontier/continuity/admin 63 PASS · integrated campaign 2 PASS
- **gates_dossier**: `construction/convergence-openai-studio/dossier-gates-morris-consolide-ml1-20261127.md`
- **web_live**: OFF · push projet NON · NO RELEASE · NOT ADOPTED
- **statut**: **MACRO-LOT 1 — INTEGRATED FOUNDATION COMPLETED — READY FOR CONSOLIDATED MORRIS GATES** (LIVE non exécuté)

## delivery_id: DELIV-2026-11-26-OPENAI-STUDIO-CONVERGENCE-ML1-ADMIN-FINOPS-QUAL

- **date_utc**: 2026-11-26T21:45Z
- **lane**: DEV — Admin & FinOps qualification
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_initial**: `106c6392c39ff1741eea729fe594ae8d12cdc9d3`
- **focus**: snapshot integrity ; provenance TEST/LIVE ; PG roles exercised ; envelope ; periodEqual COMPARABLE ; restore proof ; Admin LIVE dossier (not executed)
- **migration**: `024_provider_admin_snapshot_provenance.sql` additive
- **BUILD_ID**: `8eXiN6NO94261FxSLnuuj` · digest `2d613f2ddf83fc0747236ecd1a7822ddeb707ced89f43e1a046ca8d04ea3506c`
- **DEV**: `127.0.0.1:3100` pid 11160 · RECETTE pid 89199 intacte
- **tests**: 21 PASS (unit 13 · PG snapshots 2 · Admin/FinOps qual 6) · restore probe 44 tables
- **gates**: G-ADMIN-SECRET proposable si readiness ; G-ADMIN-LIVE fermé ; G-FINOPS-UX fermé
- **web_live**: OFF · push projet NON · NO RELEASE · NOT ADOPTED
- **procedure**: `construction/convergence-openai-studio/procedure-admin-live-qualification-candidate.md`
- **statut**: **ADMIN COLLECTOR — READY FOR SECURE PROVISIONING AND BOUNDED LIVE QUALIFICATION** (technique DEV ; LIVE non exécuté)

## delivery_id: DELIV-2026-11-26-OPENAI-STUDIO-CONVERGENCE-ML1-OPERATIONAL

- **date_utc**: 2026-11-26T20:30Z
- **lane**: DEV — Macro-lot 1 operational completion + additive PG migration
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_initial**: `a095171e00db281d741010f2d04918e8c79af25c`
- **web_tree_initial**: `188c998ccb722d0a6810c97abf00a1475ad7fc1d`
- **migration**: `023_provider_admin_usage_snapshots.sql` · PG 16.16 · backup `.tmp-sfia-review/pg-backup/sfia_next_dev_pre_023.dump`
- **BUILD_ID**: `cUOHTek8qSni3vSYXOTWZ` · digest `fd6c132cc425721b992e915998f0d97f1f9639539b82e8f832ef01a2ab3c7e92`
- **DEV**: `127.0.0.1:3100` qualify-next-start · RECETTE pid 89199 intacte
- **focus**: Admin LIVE/TEST split ; collecteur→PG→FinOps ; FinOps scope evidence ; frontier PARTIAL ; D3 continuity bind ; real SDK tracing oracle
- **tests**: 44 targeted PASS (admin 11 · frontier 23 · tracing 5+3 · PG 2)
- **gates_ouverts_restants**: G-ADMIN-SECRET · G-ADMIN-LIVE · G-FINOPS-UX · G-WEB-PUBLIC/A3 · G-TRACING-LOCAL · G-NATIVE-CONTINUITY · G-PROVIDER-LIVE-QUALIFICATION
- **gate_levé**: G-PROVIDER-SNAPSHOT-MIGRATION (DEV only)
- **web_live**: OFF · push projet NON · NO RELEASE · NOT ADOPTED
- **as_built**: `construction/convergence-openai-studio/as-built-macro-lot-1-20261126.md`
- **statut**: **MACRO-LOT 1 — OPERATIONAL DEV FOUNDATION PROVEN — GOVERNED LIVE QUALIFICATION GATES REMAIN**

## delivery_id: DELIV-2026-11-26-OPENAI-STUDIO-CONVERGENCE-ML1-CORRECTIVE

- **date_utc**: 2026-11-26T20:30Z (approx)
- **lane**: DEV — Macro-lot 1 corrective intégrée
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_initial**: `5794584a4dfae97dd78c5493946d9251b7847d65`
- **focus**: parsing Admin buckets→results ; transport isolé ; décimal FinOps ; tracing ALS + oracle réseau ; continuité raccordée OFF ; dossier A3
- **gates**: G-ADMIN-* · G-PROVIDER-SNAPSHOT-MIGRATION · G-FINOPS-UX · G-WEB-PUBLIC/A3 · G-TRACING-LOCAL · G-NATIVE-CONTINUITY
- **web_live**: OFF · RECETTE intacte · push projet NON
- **release**: NO RELEASE · NOT ADOPTED
- **statut**: **MACRO-LOT 1 — TECHNICAL READINESS ESTABLISHED — GOVERNED QUALIFICATION GATES REMAIN**

## delivery_id: DELIV-2026-11-26-OPENAI-STUDIO-CONVERGENCE-ML1

- **date_utc**: 2026-11-26T20:00Z (approx)
- **lane**: DEV — Macro-lot 1 socle fournisseur natif et observabilité
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_initial_GO**: `ae4aff22b023fea00be5ae1ec98c903d5fbbf145`
- **candidat_code_preserved**: `c574d262` · web tip pré-lot `5a1289fc`
- **contrats**: raccordés @ `1e2e188d` (blobs cadrage/fonctionnel/technique exacts)
- **focus**: tracing local filtré ; tool_usage.num_requests ; collecteur Admin (transport substitué) ; continuité native OFF ; WEB OFF
- **gates_ouverts**: Admin LIVE · migration PG snapshots · G-WEB-PUBLIC · UX Figma p.13 · push projet
- **web_live**: OFF · G-WEB-MIXED fermé · RECETTE intacte
- **release**: NO RELEASE · NOT ADOPTED · ML5 OPEN · R5 IN PROGRESS · livraison 2 non engagée
- **as_built**: `construction/convergence-openai-studio/as-built-macro-lot-1-20261126.md`
- **statut**: **MACRO-LOT 1 — READY FOR INDEPENDENT REVIEW** (avec blockers gouvernés Admin/migration/WEB/UX) — *supersédé par corrective*

## delivery_id: DELIV-2026-11-26-ML5-CONVERGENCE-QUALIFICATION

- **date_utc**: 2026-11-26T17:55Z
- **lane**: DEV — qualification de convergence P1–P4 + G-LIVE-API Chantiers360
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_initial**: `f27e01025f920db3fa61a4bb66cc05085981ca95`
- **HEAD_code**: `f77a42e434dd1af883b9b43ecc73e022f4757b94`
- **BUILD_ID**: `XGqFqt2I6aCNTZLjirvtW`
- **focus**: borne entrée estimate≠ceiling ; latch restart campagne ; FinOps sans double-count HTTP ; Agents SDK tool-loop ; investigation LIVE réelle ; FinOps API/UI ; dossier hosted WEB
- **G-LIVE-API**: PASS critères individuels — projet `proj_fdd9b064…` / prep `prep_85f051f7…` / Git `mcleland147/chantiers360` · tools=2 · note technique produite · ledger `/tmp/sfia-ml5-g-live-api-convergence-20261126/`
- **G-WEB-PUBLIC**: FERMÉ — dossier `ml5-g-web-public-hosted-bound-arbitration-20261126.md`
- **web_live**: OFF · G-WEB-MIXED fermé · RECETTE intacte
- **release**: NO RELEASE · NOT ADOPTED · ML5 OPEN · R5 IN PROGRESS · G-RECETTE non consommé · livraison 2 non engagée
- **statut**: **ML5 CONVERGENCE QUALIFIED WITH EXPLICIT CAPABILITY RESERVES — RECETTE SCOPE DECISION REQUIRED**


## delivery_id: DELIV-2026-11-26-ML5-FOUNDATION-CONFORMANCE-LIVE

- **date_utc**: 2026-11-26T16:30Z (approx)
- **lane**: DEV — conformité intégrée A–F + G-LIVE-API bornée (WEB OFF)
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **HEAD_initial**: `b69451e3f473fe4c742fe7375e5c250cb386a9e4`
- **HEAD_final**: `4bfc1c1ed0861a1d8f5f4405ccb8cee487b8984d`
- **tree**: `23f32fec5d5203455eb6fad013d4046f499d36d4`
- **web_tree**: `24d8f65820c5ea6956085c9d56bd7ecddbeb3389`
- **merge_base_main**: `997897fd7cf914771e7d08e8030dc7123fab7d25`
- **BUILD_ID_final**: `emfz_yP5MBF9GxQRrnJGP` (candidat démarré DEV :3100)
- **BUILD_ID_reconcile**: antérieurs rapportés `lWULvFGVIPoO-2VwA9M49` / `X94NdR5lxD655tzAciId3` = artefacts de cycles précédents ; digests intermédiaires de rebuild (`VnAjL3vk2kg9w-3rf3Tx3`, `gW4y8KKgEMsamzP5D5-ED`, `5paFsZ-vuB2y9MYEIoQjh`) non candidats finaux
- **focus**: ALS fail-closed ; enveloppes opposables ; SDK réel+retry ; restitution ; FinOps HTTP↔attempt_id ; D6 WEB sans bypass identité ; PDF workProjectId ; campagne process-level G-LIVE-API
- **tests**: vitest `ml5-*` **381** PASS ; production build EXIT 0
- **G-LIVE-API**: LIVE-01..04 EXERCISED — 25 observations PG · ~130813 in / 3655 out · ~USD 0.041 · ledger `/tmp/sfia-ml5-g-live-api-20261126/`
- **G-WEB-PUBLIC**: **NON CONSOMMÉ** — BLOCKED `HOSTED_SEARCH_PER_RESPONSE_ASSUMED_1` (borne hosted non garantie multi-search moteur)
- **LIVE-06 Git PDF**: **BLOCKED CORPUS MISSING** (fixtures locales ≠ corpus Git projet autorisé)
- **web_live**: **0 / disabled** fin de cycle · G-WEB-MIXED fermé · RECETTE :3200 non mutée (`a150926c`)
- **release**: **NO RELEASE** · **NOT ADOPTED** · ML5 OPEN · R5 IN PROGRESS · G-RECETTE non consommé · livraison 2 non engagée
- **statut**: **ML5 COGNITIVE FOUNDATION CONFORMANCE AND LIVE BEHAVIOR VERIFIED — INTEGRATED CANDIDATE READY FOR MORRIS REVIEW** (réserves B: G-WEB-PUBLIC hosted ; Git PDF text corpus)


## delivery_id: DELIV-2026-11-26-ML5-DOC-WEB-INTEGRATED-QUALIFICATION

- **date_utc**: 2026-11-26
- **lane**: DEV — finalisation résiduelle WEB/PDF + qualification documentaire LIVE + G-WEB-PUBLIC bornée
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **base_head**: `912ef30b40f2447a925f4182bc4961560eca810e` (arbre dirty post-corrections — rebuild cutover non fait)
- **focus**: Progressive PDF sans `pdfBase64` cognitif ; sessions WEB TTL ; egress lookup `options.all` ; IT-06 conserve V2 ; RB-27–31 Git REAL ; WEB LIVE public puis OFF
- **web_live**: **0 / disabled** en fin de cycle — G-WEB-PUBLIC consommé (search+open HTML/PDF) · G-WEB-MIXED fermé
- **documentary**: RB `cgw_912cf02a…` · Git PDF blocked scanné · IT-06 `doc_65200758` V2 `drev_1d9fed9c` / V1 intacte · FinOps ~USD 0.55 cumul travaux documentaires observés
- **web_public**: projet `proj_1d58b9a2…` · works `cgw_c07e5b0a…` / `cgw_c1f67b96…` / `cgw_cb316320…` · fix `web-egress-guard` · ledger `.tmp-sfia-review/web-public-qual-live-20261126/`
- **artefacts**: `ml5-qual-corpus-inventory-20261126.md` · `ml5-recette-manifest-candidate-20261126.md` · dossier WEB actualisé
- **release**: **NO RELEASE** · **NOT ADOPTED** · ML5 OPEN · R5 IN PROGRESS · G-RECETTE non consommé · livraison 2 non engagée
- **statut**: **ML5 DOCUMENTARY AND PUBLIC WEB LIVE QUALIFICATION COMPLETED — INTEGRATED ACCEPTANCE REVIEW REQUIRED** (réserves : Git PDF text corpus ; WEB-05 confrontation ; arbre dirty)

## delivery_id: DELIV-2026-11-26-ML5-WEB-PDF-FINALISATION

- **date_utc**: 2026-11-26
- **lane**: DEV construction — WEB déterministe + PDF transverse + qualification documentaire LIVE bornée (pas de cutover RECETTE)
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **base**: `a0ee7564efc52b0b42909c61056b61508d06a577`
- **focus**: Politique **v0.2** explicite (Luna Low expérimental DEV) ; FinOps UNVERIFIED→requested PARTIAL ; `pdfjs-dist` extract+viewer ; Git/WEB PDF ; progressive HTML ; dossier G-WEB-PUBLIC
- **web_live**: **0 / disabled** — G-WEB-PUBLIC READY FOR MORRIS DECISION (dossier) · G-WEB-MIXED non consommé
- **pdf**: capacité transverse runtime ; D4 sans nouvel import ; fixture `tests/fixtures/ml5-sample.pdf` (pas seule frontière Git LIVE)
- **build_dev**: `.next/BUILD_ID=bP8batKL2XqD6iDGGw_Iy` (obs runtime peut encore porter un BUILD_ID env distinct — documenter les deux)
- **LIVE documentary**: work `cgw_f3a959ec…` · IT06 `cgw_b3222991…` · 20 Responses · ~210k in / ~10.5k out · ~0.130 USD · Terra M/H + Sol M PDF compare · WEB LIVE OFF
- **artefacts**: `ml5-web-gate-public-dossier-20261126.md` · `ml5-pdf-capability-choice-20261126.md` · `ml5-pdf-d4-compatibility-20261126.md` · ledger `.tmp-sfia-review/documentary-qual-live-20261126/`
- **release**: **NO RELEASE** · **NOT ADOPTED** · ML5 OPEN · R5 IN PROGRESS · livraison 2 non engagée
- **statut**: **ML5 WEB AND TRANSVERSE PDF FUNCTIONAL COMPLETION — DOCUMENTARY QUALIFICATION REVIEW REQUIRED**

## delivery_id: DELIV-2026-11-26-ML5-FINAL-CONSOLIDATION-LIVE-CALIBRATION

- **date_utc**: 2026-11-26
- **lane**: DEV construction + G-RECETTE-SECRET (config OpenAI only) + G-LIVE-API (DEV calibration)
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **base_candidate**: `722368d5564ba0d2818f09f5dabbe78c9dfb1409`
- **focus**: Isolation OpenAI DEV/RECETTE; FinOps residual; effort API découplé des budgets; outil `consult_cognitive_guidance`; calibration LIVE Luna/Terra/Sol
- **isolation**: DEV_FP `ab6bbec84ba272ed` ≠ REC_FP `f27d814e9c682020`; RECETTE EXPECTED/FORBIDDEN bound; candidat RECETTE figé `a150926c` préservé
- **calibration**: 19 Responses adapter + Phase D product (2 tours, même workId); ~141k in / ~8.5k out; coût estimé ~0.13 USD Standard court; efforts medium/high transmis sans collapse
- **recommendation**: Terra Medium candidat initial opérationnel (qualité suffisante sur corpus); Luna Low/Medium pour usages simples démontrés; Sol Medium référence / cas discriminants — **décision Morris requise avant admission opérationnelle**
- **gates_consumed**: Construction DEV; G-RECETTE-SECRET; G-LIVE-API
- **gates_pending**: G-WEB-*; G-RECETTE cutover candidat; politique cognitive validée Morris; F2 visuelle
- **release**: NO RELEASE / NOT ADOPTED / R5 IN PROGRESS / ML5 OPEN / WEB LIVE BLOCKED

## delivery_id: DELIV-2026-11-26-ML5-CONTINUATION-PRE-CALIBRATION

- **date_utc**: 2026-11-26
- **lane**: DEV corrections; RECETTE isolation intervention prepared (not applied)
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **focus**: OpenAI lane guard; FinOps per-request/aggregate; allocation guidance blurb; UX FinOps axes/timeline; residual-abcd test alignment
- **gates_pending**: G-LIVE-API, G-WEB-*, G-RECETTE, RECETTE secret GO
- **release**: NO RELEASE / NOT ADOPTED

## delivery_id: DELIV-2026-11-26-ML5-INTEGRATED-COGNITIVE-WEB-FINOPS-DEV

- **date_utc**: 2026-11-26
- **lane**: DEV only (RECETTE not cut over; G-RECETTE not consumed)
- **candidate_sha**: `9678b8b31ae8296469e51f4b10b1ec4189defb45`
- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
- **migration**: `022_provider_usage_observations.sql` applied on DEV :5433 after backup `/tmp/sfia_next_dev_pre_022_20261126T111343.sql`
- **capabilities**: catalogue Luna/Terra/Sol + admission; référentiel 51; tarifs versionnés; ledger FinOps; API/UI page 13; WEB Option B provenance; D3 model from admitted policy
- **tests**: vitest unit suites E02/E03/E04/E05/E06 + C15/C16/C24/WEB — PASS (deterministic)
- **gates_pending**: G-LIVE-API (calibration), G-WEB-PUBLIC, G-WEB-MIXED, G-RECETTE
- **reserves**: Luna/Terra not operationally admitted pre-calibration; OpenAI key fingerprint shared DEV/RECETTE; Figma F2 browser not fully measured; compact guidance not yet injected every turn
- **release**: NO RELEASE / NOT ADOPTED / R5 IN PROGRESS / ML5 OPEN

## delivery_id: DELIV-2026-11-26-ML5-TYPO-12PX-SAFE-MD-RECETTE-CUTOVER

| Field | Value |
| --- | --- |
| Date | 2026-11-26 (Europe/Paris) |
| Macro-lot | ML5 R5 — ajustement typographique final fil conversationnel (12 px effectif SafeMarkdown) |
| Type | INC Critical · cutover RECETTE · **NO RELEASE** · **NO PR/MERGE/STABLE** |
| Base candidat | `1633c86b` → **`8db4074cc17f2c4e22ac9cd7eeed3018828fdda4`** |
| Web tree | `0d2c1053d2eeaa6be457084e16e2f27284af6633` |
| Cause | `SafeMarkdown` appliquait Tailwind `text-sm` (~14 px) qui écrasait `.fig-msg-body` 12 px |
| Contenu | Surcharge ciblée `.fig-msg-body .safe-md` + p/li/td/th/a/strong/em à 12 px ; code/pre 11 px ; titres rem inchangés ; visionneuse non touchée |
| Worktree RECETTE | `/Users/morris/Projects/sfia-workspace-next-ml5-recette-build-8db4074cc17f` |
| BUILD_ID | `IiUs8iS6i7UR-1y3wwC6W` (HTML comment `IiUs8iS6i7UR_1y3wwC6W`) · digest `8638954b71008270f58066906c02ac9bc0e85ec26046974f472a8ed407cfbd8b` |
| URL | `http://127.0.0.1:3200` · PG `:5434` |
| Preuves | CSS build contient font-size:12px sur `.fig-msg-body` et sélecteurs SafeMarkdown ; login 200 · portfolio 401 · auto-session 403 · counts Δ=0 · WEB LIVE 0 · DEV `qWUDds50AUSup8n2GqNTC` préservé |
| Données | projects=31 conversations=210 messages=824 documents=123 revisions=195 pilots=170 cog_works=24 ckpts=167 activity=252 preparations=210 (**Δ=0**) |
| Sauvegarde | `/Users/morris/Projects/sfia-recette-backups/ml5-20261126T073552Z-pre-8db4074c-from-1633c86b.sql.gz` · sha256 `b2412125b693d360ca5fe13177ca820c156086d8ea045ef512fe9250773adca1` |
| Rollback | worktree `…-1633c86b0330` · build `g91mwyAgMId3zEUm7CcLq` · plist bak `…pre-typo12-cutover-1633c86b.bak` |
| Push produit | **NONE** |
| Verdict | **ML5 TYPO 12PX SAFE-MD — RECETTE CUTOVER VERIFIED — READY FOR MORRIS VISUAL UAT** |

## delivery_id: DELIV-2026-11-26-ML5-RESIDUAL-UX-RECETTE-CUTOVER

| Field | Value |
| --- | --- |
| Date | 2026-11-26 (Europe/Paris) |
| Macro-lot | ML5 R5 — mise à disposition RECETTE des finitions UX résiduelles |
| Type | INC Critical · cutover RECETTE · **NO RELEASE** · **NO PR/MERGE/STABLE** |
| Branche source | `sfia/next-ml5-integrated-delivery-20261123` |
| Candidate SHA **servi** | `1633c86b0330265436a1d73a7762de6562867bac` |
| Tree / web tree | `85c53fd4110da42e69df49625d3e3b5a773de624` / `e972dc0437033c4e463ac8f51519285927b1f45c` |
| Worktree RECETTE | `/Users/morris/Projects/sfia-workspace-next-ml5-recette-build-1633c86b0330` |
| BUILD_ID RECETTE | `g91mwyAgMId3zEUm7CcLq` · digest `1a4da02684294f08a528bb32281362a6fa925099a9a890213fd5201572a5e43a` |
| URL | `http://127.0.0.1:3200` · PG `:5434` · base `sfia_next_recette_ml4` |
| Cognition effective | OPERATIONAL_PROVISIONAL · **2M / 1M / 120** |
| WEB LIVE | **BLOQUÉ** (0/0/0) |
| Contenu | Bascule technique du candidat DEV finitions UX (IT-01/02/04/05 + comparateur) ; **aucun correctif nouveau** ; smoke technique uniquement |
| Preuves | login 200 · portfolio 401 · auto-session 403 · BUILD HTML `g91mwyAgMId3zEUm7CcLq` · counts Δ=0 · DEV préservé `:3100`/`qWUDds50AUSup8n2GqNTC` · StockTrack V1 titre + 2 révisions |
| Données AVANT/APRÈS | projects=31 documents=123 revisions=195 conversations=210 messages=822 pilots=170 cog_works=23 ckpts=165 activity=248 preparations=210 (**Δ=0**) |
| Sauvegarde | `/Users/morris/Projects/sfia-recette-backups/ml5-20261126T071803Z-pre-1633c86b-from-70cf3e4a.sql.gz` · sha256 `855fd76f48b46fee8464600169e0b56734f31ae86e0502d0244e0d52e5f78de2` |
| Rollback code | worktree `…-70cf3e4aa09a` · build `m5QcOrvjUz8vVAidDKxOZ` · plist bak `…20261126T072011Z.pre-ux-cutover-70cf3e4aa09a.bak` · start `start-recette-ml5-m5QcOrvjUz8vVAidDKxOZ.sh` |
| DEV | **préservé** `:3100` / `:5433` · build `qWUDds50AUSup8n2GqNTC` · tip local `1633c86b` |
| Push produit | **NONE** |
| Réserves UAT Morris | typo densité ; activité LIVE/historique ; tableaux naturels Nora ; comparateur lisibilité ; animation SAS utilisateur ; normalisation URL sources → lot WEB |
| Concordance | Build RECETTE depuis SHA figé `1633c86b` (web tree `e972dc04…`) ; BUILD_ID distinct du DEV `qWUDds50AUSup8n2GqNTC` |
| Verdict | **ML5 RESIDUAL UX REFINEMENTS — RECETTE CUTOVER VERIFIED — READY FOR MORRIS UAT** |

## delivery_id: DELIV-2026-11-26-ML5-RESIDUAL-UX-REFINEMENTS-DEV

| Field | Value |
| --- | --- |
| Date | 2026-11-26 (Europe/Paris) |
| Macro-lot | ML5 R5 — finitions UX résiduelles (IT-01/02/04/05 + comparateur) · clôture présentation livraison 1 |
| Type | INC Standard · **NO RELEASE** · **RECETTE UNCHANGED** |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| Contenu | Typo fil 12px ; activité sans headline redondant ; sources uniques vs consultations ; compare +N/−M lignes ; tableaux min-width ; comparateur Markdown + sens de lecture ; SAS non-régression |
| Preuves | activity-labels 9 PASS ; Playwright UX-TYPO+UX-SAS PASS · body 12px · headline 15px · group 12px · td nowrap |
| DEV build | `qWUDds50AUSup8n2GqNTC` · `:3100` |
| RECETTE | **inchangée** · `70cf3e4a` / `m5QcOrvjUz8vVAidDKxOZ` · `:3200` |
| Push produit | **NONE** |
| Verdict | **ML5 RESIDUAL UX REFINEMENTS — DEV DELIVERY VERIFIED — DOCUMENTARY BEHAVIOR PRESERVED — RECETTE UNCHANGED — READY FOR TARGETED USER REVIEW** |

## delivery_id: DELIV-2026-11-26-ML5-DOCUMENTARY-BOUNDARY-RECETTE-CUTOVER

| Field | Value |
| --- | --- |
| Date | 2026-11-26 (Europe/Paris) |
| Macro-lot | ML5 R5 — mise à disposition RECETTE du correctif frontière documentaire |
| Type | INC Critical · cutover RECETTE · **NO RELEASE** · **NO PR/MERGE/STABLE** |
| Branche source | `sfia/next-ml5-integrated-delivery-20261123` |
| Candidate SHA **servi** | `70cf3e4aa09a8bc35be5bd967b6b016ecb2b779a` |
| Tree / web tree | `87598f3b9d9615d7976d21e2393fa6adfd666722` / `9169c0c0a17ee6555e43dc4b14810b2d2e7ec2c1` |
| Worktree RECETTE | `/Users/morris/Projects/sfia-workspace-next-ml5-recette-build-70cf3e4aa09a` |
| BUILD_ID RECETTE | `m5QcOrvjUz8vVAidDKxOZ` · digest `4cbf3c8da39a34e15d59da93d76b5d6bd10987f54ef36c0c36a485f43afe3de7` |
| URL | `http://127.0.0.1:3200` · PG `:5434` · base `sfia_next_recette_ml4` |
| Cognition effective | OPERATIONAL_PROVISIONAL · **2M / 1M / 120** |
| WEB LIVE | **BLOQUÉ** (0/0/0) |
| Contenu | Bascule technique du candidat DEV frontière production documentaire + visionneuse + activité LIVE ; **aucun correctif nouveau** ; smoke technique uniquement |
| Preuves | login 200 · portfolio 401 · auto-session 403 · BUILD HTML `m5QcOrvjUz8vVAidDKxOZ` · counts Δ=0 · DEV préservé `:3100`/`bRStInNJBp4q4p6qIzcK3` |
| Données AVANT/APRÈS | projects=31 documents=123 revisions=194 conversations=210 messages=818 pilots=170 cog_works=22 ckpts=163 activity=240 preparations=210 (**Δ=0**) |
| Sauvegarde | `/Users/morris/Projects/sfia-recette-backups/ml5-20261126T055559Z-pre-70cf3e4a-from-e012401f.sql.gz` · sha256 `c76d8187691189f6ffca1215f82e1c9d016e04be33a9f233393c99622b5acced` |
| Rollback code | worktree `…-e012401f6af4` · build `KotrF7y02wbZN79HDsjAb` · plist bak `…20261126T055700Z.pre-boundary-cutover-e012401f6af4.bak` · start `start-recette-ml5-KotrF7y02wbZN79HDsjAb.sh` |
| DEV | **préservé** `:3100` / `:5433` · build `bRStInNJBp4q4p6qIzcK3` · tip local `70cf3e4a` |
| Push produit | **NONE** |
| Réserves UAT Morris | hors-périmètre documentaire ; V2 après conservation ; V1 historique ; candidat sans focus ; activité LIVE lisibilité/historique ; animation SAS ; IT-01 ouverte ; IT-06 à accepter en UAT ; limites DEV qualif / échecs préexistants |
| Concordance | Build DEV qualifié `bRStInNJBp4q4p6qIzcK3` réalisé **avant** commit final ; sources produit testées = fichiers du commit `70cf3e4a` (web tree `9169c0c0…`) ; RECETTE reconstruite **exclusivement** depuis ce SHA figé |
| Verdict | **ML5 DOCUMENTARY CORRECTIVE CANDIDATE — RECETTE AVAILABLE WITH EXPLICIT RESERVES — READY FOR MORRIS UAT** |

## delivery_id: DELIV-2026-11-26-ML5-DOCUMENTARY-PRODUCTION-BOUNDARY-DEV

| Field | Value |
| --- | --- |
| Date | 2026-11-26 (Europe/Paris) |
| Macro-lot | ML5 R5 — frontière production documentaire + visionneuse + activité LIVE · **DEV only** |
| Type | INC Critical · correctif intégré · **NO RELEASE** · **NO RECETTE CUTOVER** |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD doc baseline | `42b8ee2e5542f0221d30dac92db3ab774b1fb349` |
| Merge-base origin/main | `997897fd7cf914771e7d08e8030dc7123fab7d25` |
| Runtime DEV testé | `http://127.0.0.1:3100` · PG `:5433` / `sfia_next_dev` · BUILD_ID `bRStInNJBp4q4p6qIzcK3` |
| Contenu | (A) `resolveDocumentaryProductionBoundary` — pas d'APPEND V1→REVISE ; (B) visionneuse candidat cohérent sans focus préalable ; (C) contrat Nora SUPERSEDE + compare honnête ; (D) activité LIVE sans niveaux N1 redondants ; (E) qualification navigateur DEV |
| Preuves | unit boundary 5 + viewer 2 + activity-labels ; PG LIVE create→revise→conserve PASS (~85s) ; Playwright DOC-BOUNDARY+DOC-VIEWER PASS (~2.3m) ; SAS-ANIM transformChanged+reducedHonored PASS |
| Browser project | `proj_9e5c4aae-e9cb-4a81-bec9-5eb42bbe603a` / BoundTrack mwx4d3bw-rbzzq · viewerHasLieu=true · orientBlurbCount=0 |
| PG LIVE ids | doc `doc_72c2caee-…` · V1 `drev_d99808d2-…` · pending `pdoc_aa01e6d7-…` sha `a6847041…` · V2 `drev_bbace1d1-…` |
| RECETTE | **inchangée** · SHA `e012401f6af438df2168f3efb069bbabd03e80c0` · BUILD `KotrF7y02wbZN79HDsjAb` · `:3200` / `:5434` |
| Push produit | **NONE** |
| Handoff L3 | `docs(review-handoff): verify documentary production boundaries and browser behavior in DEV` |
| Verdict | **DOCUMENTARY PRODUCTION AND VIEWER — CORRECTIVE DELIVERY VERIFIED IN DEV — BROWSER AND LIVE BEHAVIOR PROVEN — RECETTE UNCHANGED — READY FOR CHATGPT REVIEW — MORRIS RECETTE GO REQUIRED** |

## delivery_id: DELIV-2026-11-25-ML5-NORA-DOCUMENTARY-AUTONOMY-RECETTE

| Field | Value |
| --- | --- |
| Date | 2026-11-25 (Europe/Paris) |
| Macro-lot | ML5 — Nora documentary autonomy + LIVE/UX IT-01…05 · cutover RECETTE |
| Type | INC Critical · correctif intégré · **NO RELEASE** |
| Branche source | `sfia/next-ml5-integrated-delivery-20261123` |
| Candidate SHA **servi** | `e012401f6af438df2168f3efb069bbabd03e80c0` |
| Tree / web tree | `fd5492926a6a9b892eaac7d9e2b6f48c76ed6d29` / `d88b9aa38c8256e835fa13c3734ab7e650e07fb9` |
| Worktree RECETTE | `/Users/morris/Projects/sfia-workspace-next-ml5-recette-build-e012401f6af4` |
| BUILD_ID RECETTE | `KotrF7y02wbZN79HDsjAb` · digest `74a4459ec1eaead042c8dbd02b8487b7cb468397c45963c86c39f2dc875eb374` |
| URL | `http://127.0.0.1:3200` · PG `:5434` · base `sfia_next_recette_ml4` |
| Cognition effective | OPERATIONAL_PROVISIONAL · **2M / 1M / 120** |
| WEB LIVE | **BLOQUÉ** (0/0/0) |
| Contenu | (1) scellage documentProposal complet — suppression reconstruction fragmentaire/section ; (2) `compare_document_proposal` ; (3) conserve exacte candidat inspecté ; (4) activité LIVE sans reformulation prompt ; (5) UX IT-02/04/05 |
| Preuves | unit autonomy 8 + fence/document/activity ; PG seal/stale/idempotent 3 PASS ; LIVE create→revise→pending→conserve V2===candidat (~106s) ; build RECETTE propre |
| Données AVANT/APRÈS | projects=30 documents=122 revisions=193 conversations=209 messages=809 (**Δ=0**) |
| Sauvegarde | `/Users/morris/Projects/sfia-recette-backups/ml5-20261125T205938Z-pre-e012401f6af4` · dump sha256 `f54582eead905328b504ce7121224b5768cf240e3ee773940f2c5dbc77df6bba` |
| Rollback code | worktree `…-b21df867acd4` · build `gzqaaKhie0CqcfpgrvMMp` · plist bak `…pre-autonomy-cutover-e012401f6af4.bak` |
| DEV | **préservé** `:3100` / `:5433` · build `Z7oT_rRySTn2jBXgDHVB1` · tip `e012401f` |
| Push produit | **NONE** |
| Réserves | DET conversational CREATE/REVISE fixtures préexistants SEMANTIC_NONE (conductor probe) — hors gate seal ; LIVE UX captures navigateur non rejouées ce cycle ; IT-06 couvert par seal+LIVE |
| Verdict | **NORA DOCUMENTARY AUTONOMY — INTEGRATED CORRECTIVE DELIVERY VERIFIED — RECETTE AVAILABLE WITH EXPLICIT RESERVES — READY FOR MORRIS UAT** |

## delivery_id: DELIV-2026-11-25-ML5-NORA-CAPABILITY-INTERACTIONS-FINALIZE-RECETTE

| Field | Value |
| --- | --- |
| Date | 2026-11-25 (Europe/Paris) |
| Macro-lot | ML5 — Finalisation interactions Nora/Studio (3 écarts) + cutover RECETTE |
| Type | INC Critical · correctif + mise à disposition · **NO RELEASE** |
| Branche source | `sfia/next-ml5-integrated-delivery-20261123` |
| Base tip | `85930fdac46d47e1a0550f7bd4c29bf460bd4cbf` |
| Candidate SHA **servi** | `b21df867acd4f63934612ef6dee77e78ecf3b863` |
| Tree / web tree | `2fefa9a41e38624c55cb1be6ca1ebfd944bcc92a` / `eea7b17bceb55b7ce1e31c742c84819e75696d36` |
| Worktree RECETTE | `/Users/morris/Projects/sfia-workspace-next-ml5-recette-build-b21df867acd4` |
| BUILD_ID RECETTE | `gzqaaKhie0CqcfpgrvMMp` · digest `af8c516356774e017dceb85530d5a0c97490269d173fd978c916a2f9495c5f83` |
| URL | `http://127.0.0.1:3200` · PG `:5434` · base `sfia_next_recette_ml4` |
| Cognition effective | OPERATIONAL_PROVISIONAL · **2M / 1M / 120** |
| WEB LIVE | **BLOQUÉ** (0/0/0) |
| Contenu | (1) voie documentaire canonique unique + revise fragmentaire ; (2) suppression fallback CF→DELIVERY + catalogue CKI ; (3) activité LIVE contextualisée, pagination réelle, états honnêtes |
| Preuves | unit `ml5-fragment-revise` + suite ciblée 50 PASS ; build RECETTE propre ; post-cutover login 200 · `/api/portfolio` 401 · counts inchangés |
| Données AVANT/APRÈS | projects=29 documents=121 revisions=192 conversations=208 messages=794 cognitive_works=17 (**Δ=0**) |
| Sauvegarde | `/Users/morris/Projects/sfia-recette-backups/ml5-20261125T190405Z-pre-b21df867acd4` · dump sha256 `acf8a4ca5fdd8bf35c673cc0712c061e02ffb40113bb6f83608a3b94a896225c` |
| Rollback code | worktree `…-ca0b114c6f73` · build `RkthxGW_bZUygxYbwP9Hq` · plist bak `…pre-finalize-cutover-b21df867acd4.bak` |
| DEV | **préservé** `:3100` / `:5433` · build `z1tZ-LIvlI5-w4b_Jvlai` · tip aligné |
| Push produit | **NONE** |
| Réserves | inspection CREATE sans second store ; titres d'activité dépendent des productions D3 disponibles ; pas de campagne LIVE cognitive exhaustive ce cycle |
| Verdict | **NORA CAPABILITY INTERACTIONS — RECETTE AVAILABLE WITH RESERVES — READY FOR MORRIS UAT** |

## delivery_id: DELIV-2026-11-25-ML5-NORA-COGNITIVE-COMPLETION-RECETTE-CUTOVER

| Field | Value |
| --- | --- |
| Date | 2026-11-25 (Europe/Paris) |
| Macro-lot | ML5 — Nora cognitive completion · **Cycle 11 cutover RECETTE** |
| Type | RUN Critical · mise à disposition · **NO RELEASE** |
| Branche source | `sfia/next-ml5-integrated-delivery-20261123` |
| Candidate SHA **servi** | `ca0b114c6f7336ba0073d03f8d391fe05182bf86` |
| Tree / web tree | `b555377d…` / `99dd2c6b…` |
| Identité | Divergence `7b93ddc4` (delivery-history @86be) vs `99dd2c6b` (tip) = **métadonnées + script LIVE helper** uniquement ; runtime applicatif inchangé hors docs/script |
| Worktree RECETTE | `/Users/morris/Projects/sfia-workspace-next-ml5-recette-build-ca0b114c6f73` |
| BUILD_ID RECETTE | `RkthxGW_bZUygxYbwP9Hq` · digest `890007559f60f0b1ed73142dcf93758db5d24ec9ac5dd5bf7210d44ba10ae1ed` |
| URL | `http://127.0.0.1:3200` · PID `48039` · PG `:5434` |
| Cognition effective | OPERATIONAL_PROVISIONAL · gpt-6.2-sol · **2M / 1M / 120** (remplace 200k/24) |
| WEB LIVE | **BLOQUÉ** (0/0/0) |
| Données | counts inchangés projects=28 conversations=207 messages=773 documents=119 revisions=190 cog_works=10 ckpts=104 |
| Sauvegarde | `/Users/morris/Projects/sfia-recette-backups/ml5-20261125T145816Z-pre-ca0b114c` · dump sha256 `3c49b53c…` |
| Rollback | worktree `…-2a024b1c8d71` · build `3RyhswMcKrNv8woukVXsT` · plist bak pré-cutover |
| DEV | **préservé** `:3100` / `:5433` · build `AWs47BqI-EoJvkDkE4Lzi` |
| Push produit | **NONE** |
| Verdict | **NORA COGNITIVE COMPLETION — RECETTE CUTOVER VERIFIED — READY FOR MORRIS UAT** |

## delivery_id: DELIV-2026-11-25-ML5-NORA-COGNITIVE-COMPLETION

| Field | Value |
| --- | --- |
| Date | 2026-11-25 (Europe/Paris) |
| Macro-lot | ML5 — Nora cognitive completion (A/B/C/D ciblés) |
| Type | INC Critical · correctif interne · **NO RELEASE** |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| Parent / tip de base | `d58d42802e50d64c97cdfc9e66bc769c74e0c0fa` |
| Candidate SHA | `86be16899b93f962be3a50efa70d968637ea09d6` (+ docs delivery-history) |
| Candidate tree | `6a6a2564d0f30e86152cc47681f8763fa6871431` |
| Web tree | `7b93ddc4fb2e5ce9eee8bd82b3274a6b79ab1e0b` |
| Build DEV | `AWs47BqI-EoJvkDkE4Lzi` · digest `a9b52e9ed0bd6e48a9307996a466aa56db197d8928178a6410b76bc90e370b51` |
| Lane | DEV `127.0.0.1:3100` / PG `:5433` · PID `31104` |
| RECETTE | **inchangé** `2a024b1c8d713ded6260d2a6427448a29f98a646` / build `3RyhswMcKrNv8woukVXsT` · PID `58642` · worktree `…/sfia-workspace-next-ml5-recette-build-2a024b1c8d71` |
| Contenu | A qualification sémantique (`investigationMode`/`investigationSufficiency`, plus de seed lexical 50/exhausti) ; B identité canonique + PARTIAL/DENIED ; C dédup conclusions + parent par pertinence ; D terminaison / restitution utilisable / 1M reeval stratégique |
| Preuves | unit `ml5-cognitive-completion-abcd.test.ts` (+ envelope/c18) ; LIVE court 5 fichiers Chantiers360 `cgw_71a26db3…` 5/5 TARGETED COMPLETE (~50k tok) ; note D4 depuis acquis `cgw_37e09f04…` parent lié · 0 relecture · `doc_363cea7d…` |
| Compatibilité | Calibration 2M/1M/120 inchangée · pas de multi-modèles · pas de campagne 50 sources |
| Rollback | tip précédent `d58d4280` / app `b34defd0` |
| Push projet | **NONE** |
| Verdict | **NORA COGNITIVE COMPLETION — TARGETED CORRECTIONS VERIFIED — READY FOR CHATGPT REVIEW** (≠ 50 COMPLETE ≠ ML5 CLOSED ≠ STABLE) |

## delivery_id: DELIV-2026-11-25-ML5-NORA-RECETTE-READINESS

| Field | Value |
| --- | --- |
| Date | 2026-11-25 (Europe/Paris) |
| Macro-lot | ML5 — Nora recette readiness (T1/T2/T3) |
| Type | INC Critical · régularisation pré-recette · **NO RELEASE** |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| Parent HEAD | `3a56eb9d38661586dab79d9c999eef078476b5ac` |
| Candidate SHA | `2a024b1c8d713ded6260d2a6427448a29f98a646` |
| Candidate tree | `031f13043423c0e93d0b94af9fb27e852e262e74` |
| Web tree | `f57bb8eed98af19f4ea6d0a33d6de431084f635d` |
| Build DEV | `prUUuYxFrKalrxiMsKoc4` · digest `44d00186941598b86c4102ab37291b1c006760a36bf194a1afa8ace2a7849d0f` |
| RECETTE | **inchangé** `7f48daa2` / `_ZDI1cWa1hscluvBhaiA4` |
| Contenu | T1 admission sémantique B1 (pas lexical); T2 conserve-only nominal PG; T3 rebuild identité |
| Push projet | **NONE** |
| Verdict | **READY FOR RECETTE CUTOVER REVIEW** |

## delivery_id: DELIV-2026-11-25-ML5-NORA-RESIDUAL-ABCD

| Field | Value |
| --- | --- |
| Date | 2026-11-25 (Europe/Paris) |
| Macro-lot | ML5 — Nora residual functional corrections (A/B/C/D) |
| Type | INC Critical · ciblé · **NO RELEASE** |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| Parent HEAD | `961ebdbd9361c746a43fa36ea0ee224acb720fc2` |
| Candidate SHA | `9672ec8723939a1d2bc5cf7c5f43696420ace6a5` |
| Candidate tree | `98ec6199a66618fe507e41d1684e2998b0c25228` |
| Web tree | `24d6fde7114eb0b28741c0135645917b97dc0803` |
| Build DEV | `oLyRjFCDc4Y7JSvbzZkFo` |
| RECETTE | **inchangé** `7f48daa2` / `_ZDI1cWa1hscluvBhaiA4` |
| Contenu | A continuation/restitution/scale; B pilot-public-query générique; C URL pilot-only + assertPublicHttpsUrl; D conserve-only sans regen |
| Push projet | **NONE** |
| Verdict | **RESIDUAL FUNCTIONAL CORRECTIONS COMPLETE — READY FOR REVIEW** |

## delivery_id: DELIV-2026-11-25-ML5-NORA-FUNCTIONAL-COMPLETION

| Field | Value |
| --- | --- |
| Date | 2026-11-25 (Europe/Paris) |
| Macro-lot | ML5 — Nora functional completion (livraison 1 complément) |
| Type | INC Critical · six lots L1–L6 · **NO RELEASE** |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| Parent HEAD | `5309dfaa5682cbdc92e9d6d354fd9c6c61d580f0` |
| Candidate SHA | `d0372b856af17793820817a78aa21739cddbdfd8` |
| Candidate tree | `14dbf2066bd991359f0cf6c09ee12af7c4cd4da4` |
| Web tree | `b5b8dc474c3d70f708039ad56798b253a5c1bed0` |
| Build DEV | `oLyRjFCDc4Y7JSvbzZkFo` · digest `5c7c5a812df4d3baddfc64d32414560ac9b64c1fed80729a1cd59176f44bae66` |
| RECETTE | **inchangé** `7f48daa2` / `_ZDI1cWa1hscluvBhaiA4` |
| Contenu | L1 états/identité/contexte activité; L2 NoraLiveActivity; L3 envelope tokens; L4 B1 catalog+pilot URL; L5 viewer/prepare gate; L6 optimistic id |
| Push projet | **NONE** |
| Verdict | **FUNCTIONAL COMPLETION READY FOR REVIEW** · READY WITH RESERVES |

## delivery_id: DELIV-2026-11-25-ML5-NORA-COGNITIVE-EXPERIENCE

| Field | Value |
| --- | --- |
| Date | 2026-11-25 (Europe/Paris) |
| Macro-lot | ML5 — Nora cognition et expérience de travail (livraison 1) |
| Type | INC Critical · delivery intégré · **NO RELEASE** |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| Parent HEAD | `34c614d988827db798024ac9d0a874927b8bacdf` |
| Candidate SHA | `d98e61133da18a51144b9dea732292584fc28aba` |
| Candidate tree | `d6b21a7856810cfa6747896d5c4617f62c4e48da` |
| Build DEV candidat | `zXUhtTemfQ4rO8vXc_3Nz` · digest `a56c77f4b98ac1e3885d24e86bb7e1275a12a5a3c61be43b7ed115fde8edfa38` |
| RECETTE runtime | **inchangé** `7f48daa2` / `_ZDI1cWa1hscluvBhaiA4` — bascule après GO Morris |
| Contenu | Activité LIVE transverse sas+travail ; UI Figma 12.01/12.10 ; labels métier ; composeur optimiste ; WEB≠GIT viewer ; strip fence fil ; envelope tokens cache ; personnalité ; guide recette |
| Push projet | **NONE** |
| Verdict candidat | **NORA COGNITIVE EXPERIENCE — DELIVERY READY FOR USER ACCEPTANCE TESTING** · READY WITH RESERVES |

## delivery_id: DELIV-2026-11-24-ML5-OPERATIONAL-RECETTE-PARITY

| Field | Value |
| --- | --- |
| Date | 2026-11-24 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 8 consolidation opérationnelle RECETTE (politique Nora + capacités + Cursor LIVE) |
| Type | RUN · correctif intégré · cutover RECETTE · **NO RELEASE** |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| Parent HEAD | `807713cb89163b711db33f1f0e28bd9b99dbbc4d` |
| Candidate SHA | `7f48daa28f00f390c34c58951ee5ceeb311f4d40` |
| Candidate tree | `7b8683951dbbe8a2bb6a72b5a0e39fd29b2d7e7e` |
| Build RECETTE | `_ZDI1cWa1hscluvBhaiA4` · digest `ed59106d8706fb8267620682c0fd0abd2636cab06b4e649a18d23ff64bf8514f` |
| Policy version | `ml5-cog-policy-v3-recette-operational-provisional` |
| Contenu | `OPERATIONAL_PROVISIONAL` autorisé DEV+RECETTE ; catalogue WEB public RECETTE ; confinement Cursor refuse racines produit ; probe LIVE sans dispatch ; cutover `:3200` |
| Ancienne RECETTE | `8410906d` / BUILD `e0XwSWvjujz-xaHfXsrQK` / TEST_BOUNDARY + Cursor FAKE |
| Push projet | **NONE** |
| Verdict candidat | **RECETTE OPERATIONAL PARITY — READY FOR MORRIS UAT** · served `http://127.0.0.1:3200` |

## delivery_id: DELIV-2026-11-24-ML5-CYCLE11-RECETTE-CANDIDATE

| Field | Value |
| --- | --- |
| Date | 2026-11-24 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 11 Déploiement / mise à disposition RECETTE (NO RELEASE) |
| Type | RUN · consolidation C1–C24 · cutover RECETTE · **NO RELEASE** |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD pré-consolidation | `6cf33e9923796974b9ee540a9c6ff27110342950` |
| Candidate SHA | d4b89c906411e554f467a9eebe8f8c8e891c8e08 |
| Candidate tree | f8d5a66391451dfac008af234557d41657f0de79 |
| Ancienne RECETTE | SOURCE `10128bdb6bb1020a0fd8d4976b91879bff26c3b3` · BUILD `2uHrYBsQUvf6aii40hMpj` |
| Build RECETTE | `e0XwSWvjujz-xaHfXsrQK` · digest `a219cff93b7dfecff44abe85211e0db53a4608ea4f28ea6f44b260376df8c111` |
| Contenu | Commit local consolidé ML5 ; worktree RECETTE indépendant ; migrations additives 019–021 ; auth normale (pas auto-session) ; UAT-01…10 capitalisées ouvertes |
| Push projet | **NONE** |
| Verdict candidat | **RECETTE AVAILABLE — MORRIS UAT REQUIRED** · served `http://127.0.0.1:3200` · previous `10128bdb`/`2uHrYBsQUvf6aii40hMpj` backed up |

## delivery_id: DELIV-2026-11-24-ML5-CYCLE24-PRODUCT-UX-FIDELITY

| Field | Value |
| --- | --- |
| Date | 2026-11-24 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 24 reprise approfondie Figma-to-code page 12 (fidélité produit réel) |
| Type | CONSTRUCTION DEV · **NO RELEASE** · INC Critical · §6.6 UX/UI |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY C1–C24, aucun commit produit) |
| Build testé | `aXcIQCDMIigpelfT-Jvr5` · contentDigest `84f42bb7f8eb8285696f6d7495cd7e255e764fb0551bdd18b6298170911f2cb7` |
| Contenu | Reprise compositionnelle (pas widgets isolés) : ContractViewer 2×2 + 6 volets ; Exécution liste/détail sans bilan empilé ; Résultats bilans/dossier permanent + 4 onglets thématiques ; ProjectChrome heroes 12.04/12.08/12.09 ; panneau CONTEXTE JOINT ; deep-link `?attempt=` ; publication sans GitRepositories empilé |
| Preuves | Playwright routes produit `:3100` projet `proj_c08249f9-…` ; captures AFTER sous `.sfia-evidence/figma-page12-product-after/` ; comparatifs Figma\|Studio sous `figma-page12-product-compare/` ; continuity unit 7/7 ; `execution-bilan-stacked.txt` PASS |
| Push projet | **NONE** (handoff L3 mono-fichier autorisé) |
| Verdict candidat | **FIGMA TO RUNTIME PARTIAL — DELIVERY REQUIRED** (F2 rectangle ≠ 0 px partout ; densité contenu / icônes rail) · composition structurelle page 12 **alignée** · **READY FOR REVIEW** · pas ML5 CLOSED / pas GO RECETTE |

## delivery_id: DELIV-2026-11-24-ML5-CYCLE24-CONTINUITY-UX-CONVERGENCE

| Field | Value |
| --- | --- |
| Date | 2026-11-24 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 24 correctif continuité R2 + convergence UX page 12 + readiness qualification Morris |
| Type | CONSTRUCTION DEV · **NO RELEASE** · INC Critical |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY C1–C24) |
| Build testé | `KMN8QlvhIkUKTYDCTui_7` (digest `7edea656…`) ; build intermédiaire `ou99IxxSA5an5yI1umd5B` |
| Contenu | Cause racine R2 : question déterminante « joindre dossier D8 » empoisonnait READY après overwrite du brouillon bilan ; correctif chip dossier retirable (12.09) + consolidation `mergeQuestions` ; plafonds qualify 800k/48 **révoqués** (défauts 200k/24) ; Figma page 12 L0–L2 + PNG hashés ; tabs SYNTHÈSE/… ; 3 appréciations ; split bilans/dossier ; fixtures `/dev/ml5-page12-visual/*` |
| Preuves | vitest `ml5-c24-dossier-attachment-continuity` 7/7 ; labels onglets ; inventaire Figma 14 frames ; pas de campagne LIVE exhaustive |
| Push projet | **NONE** (handoff L3 mono-fichier autorisé) |
| Verdict candidat | **R2 CORRECTION: PROVEN (unit)** · **FIGMA PAGE 12: PARTIAL — DELIVERY REQUIRED (F2 runtime)** · **DEV USER QUALIFICATION READINESS: READY WITH RESERVES** — pas ML5 CLOSED / pas GO RECETTE |

## delivery_id: DELIV-2026-11-24-ML5-CYCLE24-INTEGRATED-OPERATIONAL

| Field | Value |
| --- | --- |
| Date | 2026-11-24 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 24 convergence opérationnelle intégrée (1 projet / 2 réalisations) |
| Type | CONSTRUCTION DEV · **NO RELEASE** · INC Critical |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY C1–C24) |
| Build testé | `wh16LAR_5NCCh-Q_7FF2t` (digest `00f5c6f8…`) ; antérieurs `5Yoo0gEG…`, `TQGWa9Ig…`, `rHdeFBfa…` |
| Contenu | qualify owned PID + contentDigest + sessionFingerprint ; D6 authorize→dispatch same-request ; resume AUTHORIZED ; avis Nora resume si pipeline COMPLETE ; READY admet travail OPEN ; budget cognitif qualify 800k ; scénario directeur BROWSER |
| Preuves R1 | Multiples COMPLETED LIVE + handoff RECEIVED + D8 PARTIAL + avis Nora (ex. `efx_f9127c71…`, `efx_a0400dcf…`, `efx_46a0462c…`) ; bilan BROWSER |
| Écart R2 | Seconde réalisation READY non closée sur même projet (investigation OPEN / questions déterminantes / budget) — continuité R2 non démontrée E2E |
| Push projet | **NONE** |
| Verdict candidat | **DEV: BEHAVIOR PROVEN** · **ML5 LOT 3: NOT READY** (réserve bloquante: 2e réalisation naturelle) — isolation D8 exec disabled inchangée |

## delivery_id: DELIV-2026-11-24-ML5-CYCLE24-DEV-QUALIFY-CONVERGENCE

| Field | Value |
| --- | --- |
| Date | 2026-11-24 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 24 stabilisation mode qualification DEV + finalisation opérationnelle |
| Type | CONSTRUCTION DEV · **NO RELEASE** · INC Critical |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY C1–C24) |
| Contenu | `npm run qualify` (check/build/start/stop/browser) ; Playwright LIVE `playwright.qualify.config.ts` vs E2E FAKE :3101 ; HMAC D8 durable `.sfia-evidence/` ; fencing atomique handoff/D8/Nora avis ; lease absent refusé ; boot resume collect + Nora différé ; WEB catalog élargi + intent sémantique |
| Build | `k4mH0Ja1tniQZx4umDAM1` |
| Preuves | qualify:check OK ; BROWSER Q0+Q1 LIVE (liveBadge + assistant) ; M1 LIVE+registry ; M2 Cursor LIVE COMPLETE PARTIAL LIVE_D3 ; M3 continuité LIVE recallsVerdict ; restart qualify stop→start /login 200 ; fencing PG + HMAC durable unit |
| Push projet | **NONE** |
| Verdict candidat | **DEV QUALIFICATION MODE: PROVEN** · **ML5 LOT 3: READY WITH RESERVES** — réserves : isolation OS D8 non disponible (exec disabled) ; WEB open page partiel ; Figma F2 non re-qualifié ; STOP/browser-close LIVE non exhaustifs |

## delivery_id: DELIV-2026-11-24-ML5-CYCLE24-OPERATIONAL-REPRISE

| Field | Value |
| --- | --- |
| Date | 2026-11-24 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 24 reprise opérationnelle (même cycle, pas C25) |
| Type | CONSTRUCTION DEV · **NO RELEASE** · INC Critical |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY) |
| Contenu | P0A disable isolated exec default; P0B Studio HMAC authority (workspace forge non-certifying); P0C LIVE Nora criterion assessments; P0D fence before handoff/D8 insert; P0E gitRequired vs N/A; P0F restitutionNoraKind; boot resume sans Nora LIVE storm; Next build `0veM5eBUecko8RAocdAaT` |
| Preuves | unit reprise P0; M1 Nora LIVE+WEB registry; M2 Cursor LIVE efx_94c1230d COMPLETE PARTIAL + D8_COGNITIVE_CRITERIA_LIVE + NORA LIVE_D3; BROWSER IDE TOOLING GAP |
| Push projet | **NONE** |
| Verdict candidat | **NOT READY** — P0 frontière D8/fencing avancés et missions 1–2 LIVE observées; M3/M4/BROWSER/Figma incomplets |

## delivery_id: DELIV-2026-11-24-ML5-CYCLE24-OPERATIONAL-CONVERGENCE

| Field | Value |
| --- | --- |
| Date | 2026-11-24 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 24 lot 3 convergence opérationnelle LIVE/REAL |
| Type | CONSTRUCTION DEV · **NO RELEASE** · INC Critical |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY — C1–C24 non poussés) |
| Contenu | P0 D8: suppression `new Function` / STUDIO_BOUNDED non certifiant ; `studio-isolated-verify` (subprocess scrubbed + static tokens) ; preuves liées au critère ; contribution cognitive D8 (heuristic, no upgrade) ; fencing lease-not-expired sur `persistPipelineOwned` ; registre WEB produit (catalog DEV) ; métriques usage Agents SDK (`state.usage`) ; bilan ouverture sans POST silencieux |
| Preuves | unit C24 safety/registry/usage/cognitive ; PG fencing lease A→B ; NR C20–C24 54 tests ; smoke `c24-mission-smoke` ; LIVE Nora gpt-6.2-sol usage `input=5971 output=137 requests=1` |
| Push projet | **NONE** |
| Verdict candidat | **READY WITH RESERVES** — P0 D8 exécution + faux positifs + fencing fermés ; réserves : missions 1–4 E2E BROWSER LIVE/REAL non rejouées intégralement ; Figma F2 non re-qualifié ; WEB LIVE positif fournisseur via parcours Pilote partiel (registry alimenté, probe Nora sans outil WEB) |

## delivery_id: DELIV-2026-11-24-ML5-CYCLE23-INTEGRATED-CONVERGENCE

| Field | Value |
| --- | --- |
| Date | 2026-11-24 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 23 lot 3 convergence fonctionnelle + qualification intégrée |
| Type | CONSTRUCTION DEV · **NO RELEASE** · INC Critical |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY — C1–C23 non poussés) |
| Contenu | GPT-6.2 Sol ; effort adaptatif par profil ; D8 Studio verification (agent exit≠preuve) ; binding rapport field-exact ; fencing Nora CAS ; turnPublicTopics wired ; bilan structuré Figma ; D9 local observe |
| Preuves | unit policy/D8/WEB ; PG D8+CAS ; LIVE `efx_7118c5f9…` CONFORMING+STUDIO_VERIFY+Nora gpt-6.2 ; build `0IfMNnVNQMjcrQ0Z7wppl` |
| Push projet | **NONE** |
| Verdict candidat | **READY WITH RESERVES** — P0 D8/model fermés ; réserves BROWSER/F2, WEB LIVE positif, T-05 restart, parcours naturel non-seedé PARTIAL |

## delivery_id: DELIV-2026-11-24-ML5-CYCLE22-EVIDENCE-LIVE-RESTITUTION

| Field | Value |
| --- | --- |
| Date | 2026-11-24 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 22 finalisation restitution probante + qualification LIVE intégrée |
| Type | CONSTRUCTION DEV · **NO RELEASE** · INC Critical |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY — C1–C22 non poussés) |
| Contenu | WEB provenance EXPLICIT_AUTHORIZED_EXACT \| REGISTERED_PUBLIC_COMPOSITION only ; collecte rapport attempt-bound + confined FS (préférence workspace sur prose SDK) ; CAS restitution owner/version/lease ; D8 evidence workspace → CONFORMING sans injection ; consolidation mergeMode ; avis runNoraCognitiveTurn ; instrumentation boot resume |
| Preuves | Unit WEB/report/consolidation ; PG restitution+CAS+D8 CONFORMING+contradiction ; LIVE director Cursor SDK ; evidence-replay CONFORMING sur workspace LIVE ; build `xDm9gI5jk9N2qEGkFUqN_` |
| Push projet | **NONE** |
| Verdict candidat | **READY WITH RESERVES** — frontiers P0 + D8 product path + LIVE chain ; réserves : BROWSER activité long-run PARTIAL ; WEB LIVE fournisseur non rejoué ; D9/Git REAL non exercés |

## delivery_id: DELIV-2026-11-24-ML5-CYCLE21-AUTONOMOUS-REALIZATION-RESTITUTION

| Field | Value |
| --- | --- |
| Date | 2026-11-24 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 21 lot de convergence 2 (réalisation et restitution autonomes) |
| Type | CONSTRUCTION DEV · **NO RELEASE** · INC Critical |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY — C1–C21 non poussés) |
| Contenu | WEB provenance serveur (publicTopic / exact allowlist) ; consolidation production (supersession finale) ; restitution autonome terminal→handoff→D8→avis ; D8 critère-à-preuve (CONFORMING possible) ; reprise superviseurs au boot auto-session ; activité investigation engagée |
| Preuves | Unit WEB authorize + D8 CONFORMING/PARTIAL ; PG restitution sans POST manuel ; PG dispatch filiation ; tsc ; next build `5mVBWTsOfnWwNfLerv0Ke` ; smoke DEV :3100 |
| Push projet | **NONE** |
| Verdict candidat | **READY WITH RESERVES** — chaîne autonome SCRIPTED démontrée ; réserves : WEB LIVE fournisseur+BROWSER activité long-run ; Nora avis cognitif LIVE sous `SFIA_AUTONOMOUS_NORA_AVIS=1` ; D9/Git REAL non exercés (mission locale) ; confinement WEB ≠ qualification WEB complète |

## delivery_id: DELIV-2026-11-24-ML5-CYCLE20-LOT1-EXIT-QUALIFICATION

| Field | Value |
| --- | --- |
| Date | 2026-11-24 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 20 qualification de sortie lot convergence 1 |
| Type | CONSTRUCTION DEV · **NO RELEASE** · INC Critical |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY — C1–C20 non poussés) |
| Contenu | Corrections P0 bloquantes uniquement : lease/CAS concurrency ; D4 dependency currency + re-assert post-claim ; WEB discovery URL + confidential sanitize ; ambiguity clarify ; production consolidée → D4 |
| Preuves | I1 PG heartbeat≠reconcile ; I2 `Dépendance D4 supersédée` ; I3 unit open denied sans egress ; I5 clarify sans nouveau work ; I6 production.mdLen = D4 revision length |
| Push projet | **NONE** |
| Verdict candidat | **READY WITH RESERVES** — lot 1 exit proposé ; réserves non bloquantes bornées |

## delivery_id: DELIV-2026-11-24-ML5-CYCLE19-RESIDUAL-INVARIANTS

| Field | Value |
| --- | --- |
| Date | 2026-11-24 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 19 fermeture invariants résiduels + qualification finale lot convergence 1 |
| Type | CONSTRUCTION DEV · **NO RELEASE** · INC Critical |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY — C1–C19 non poussés) |
| Contenu | I1 révisions immuables (pas de mutate-in-place checkpoint) ; I2 applicabilité mandat aux points d'effet ; I3 sanitize/egress WEB ; I4 reconcile mid-RUNNING + PROCESS_OR_LEASE_INTERRUPT ; I5 rattachement `cognitiveWorkRelation`/`proposedCognitiveWorkId` ; I6 conservation production multi-tours |
| Preuves discriminantes | I1 checkpoints INVESTIGATION_SAVE distincts ; I2 READY r5 puis prepare/authorize 409 « mandat non applicable » ; I4 fence+kill RUNNING → interrupt → même workId ; I5 CONTINUE+INDEPENDENT sans inject ; I6 DOCUMENT 4762→12241→34553 chars, 3 part ids stables |
| Build | `next build` PASS · BUILD_ID `1pvGV0NLFRLhOqgw3Mxn_` ; tsc PASS ; vitest C19+WEB+C18 27 PASS ; smoke DEV :3100 PASS |
| Push projet | **NONE** |
| Verdict candidat | **READY WITH RESERVES** — lot 1 invariants I1–I6 démontrés ; réserves non bloquantes : WEB LIVE fournisseur+contexte privé non rejoué ce cycle (DETERMINISTIC/SCRIPTED capitalisés) ; interrupt mid-production I6 non capturé (couvert via I4 + conservation multi-tours) |

## delivery_id: DELIV-2026-11-24-ML5-CYCLE18-COGNITIVE-OUTPUT-CONTRACT

| Field | Value |
| --- | --- |
| Date | 2026-11-24 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 18 finalisation contrat de sortie cognitive (lot convergence 1) |
| Type | CONSTRUCTION DEV · **NO RELEASE** · INC Critical |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY — C1–C18 non poussés) |
| Contenu | Contrat de sortie structuré (qualification + outil `submit_cursor_contract_production`) ; suppression heuristiques A–F C17 ; bridge DRAFT sans collision checkpoint ; READY filiation exacte ; P1–P4 DEV LIVE rejoués |
| Corrections racines | A lexical critères ; B prose>800 ; C auto-ANSWER ; D remainingWork≠criteria ; E policy profileHint ; F fin indépendante de contractReady |
| Preuves LIVE | P1 LIVE Agents SDK ; P2 même workId sans inject + indep + reprise post-restart ; P3 DRAFT + instruction 40994 (>24k) + 15 critères ; P4 READY+refus D6 CANCELLED |
| Build | `npm run build` PASS (état DIRTY testé) ; vitest C18/C15/C16/investigation 24 PASS ; tsc PASS |
| Push projet | **NONE** |
| Verdict candidat | **READY WITH RESERVES** — lot 1 démontré DEV LIVE ; réserves : AWAIT_PILOT→OPEN non systématique ; invalidation matérielle d’un mandat READY via nouveau contrat distinct (pas mutation in-place) ; WEB redirect volontairement non suivi (blocage honnête) |

## delivery_id: DELIV-2026-11-24-ML5-CYCLE17-VERTICAL-COGNITIVE-CONVERGENCE

| Field | Value |
| --- | --- |
| Date | 2026-11-24 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 17 convergence fonctionnelle verticale (lot convergence 1) |
| Type | CONSTRUCTION DEV · **NO RELEASE** · INC Critical |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY — C1–C17 non poussés) |
| Contenu | Parcours P1–P4 LIVE ; forceNew corrigé ; merge investigation riche ; SEGMENT≠BUDGET global ; filiation READY migration 021 ; production basis ; D4 document LIVE ; contrat DRAFT→READY→refus D6 LIVE |
| Migration DEV | `021_cognitive_contract_filiation.sql` additive sur DEV |
| Preuves LIVE | P1-A PASS ; P1-B PARTIAL ; P2 continuité PASS ; P3 document D4 PASS ; P4 DRAFT+READY+refus PASS ; invalidation matérielle / restart serveur / instruction ≥24k non clos |
| Tests | investigation 8 PASS ; C16 integration 5 PASS ; PG ownership 5 PASS ; tsc PASS ; build Next PASS (cycle) |
| Push projet | **NONE** |
| Verdict | **NOT READY** — lot 1 non sorti (réserves P1-B/P2-C/P3 long/P4 invalidation) ; convergence fonctionnelle partielle DEV LIVE démontrée |

## delivery_id: DELIV-2026-11-24-ML5-CYCLE16-INTEGRATED-CONDUCTOR

| Field | Value |
| --- | --- |
| Date | 2026-11-24 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 16 finalisation fonctionnelle + qualification intégrée du conducteur |
| Type | CONSTRUCTION DEV · **NO RELEASE** · INC Critical |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY — C1–C16 non poussés) |
| Contenu | Raccordement produit `runNoraCognitiveTurn` → conducteur D3 ; claim/lease/fencing ; READY positif + requalification ; DRAFT incomplet sans slice(0,8) ; WEB DNS+connect pinned+timeout lecture ; multi-entrées service/intent/D8 |
| Tests | units C16 5 PASS ; C15 5 PASS ; PG ownership C16 5 PASS ; PG C15 2 PASS |
| Push projet | **NONE** |
| Verdict | **READY WITH RESERVES** — raccordement + P0 ownership/READY/WEB démontrés DETERMINISTIC/INTEGRATION ; LIVE E2E product path encore PARTIAL (Next offline au moment des preuves) |

## delivery_id: DELIV-2026-11-24-ML5-CYCLE15-COGNITIVE-CONDUCTOR

| Field | Value |
| --- | --- |
| Date | 2026-11-24 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 15 conducteur cognitif Nora (lot convergence 1) |
| Type | CONSTRUCTION DEV · **NO RELEASE** |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY — C3–C15 non poussés) |
| Contenu | Persistance D3 `cognitive_works` ; conducteur multi-segments ; READY positif ; journal non monotone ; contrat sans plafonds 24k/8 ; WEB egress DNS+stream |
| Migration DEV | `020_cognitive_work.sql` sur `sfia_next_dev` + `sfia_next_e2e` |
| Tests | units C15 + investigation/bridge ; PG cognitive work 2 PASS |
| Push projet | **NONE** |
| Verdict | **READY WITH RESERVES** — infrastructure + invariants discriminants ; LIVE intégré lot 1 encore PARTIAL |

## delivery_id: DELIV-2026-11-24-ML5-CYCLE14-COGNITIVE-CONVERGENCE

| Field | Value |
| --- | --- |
| Date | 2026-11-24 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 14 conduite cognitive Nora + WEB LIVE + contrats |
| Type | CONSTRUCTION DEV · **NO RELEASE** |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY — C3–C14 non poussés) |
| Contenu | Suppression routage lexical TECH_INTENT ; profil sans longueur ; capability `d7.prepare_cursor_contract` ; WEB LIVE isolé + fetch + parse navigation ; critères métier contrat |
| WEB LIVE | Isolation outbound query-only **PASS** ; search LIVE items **DISCOVERED** (MDN) ; open MDN **PAGE_OPENED** + citation ; hosted tool détaché de Nora privée |
| Scénarios | S2 négation sans contrat ; S5 contrat DRAFT instruction ≥6k ; S4 WEB LIVE ; S8 dispatch sans READY → 400 ; units C14 **31 PASS** |
| Push projet | **NONE** |
| Verdict | **ML5 NORA COGNITIVE CONVERGENCE PROVEN — FUNCTIONAL COMPLETION IN PROGRESS** |

## delivery_id: DELIV-2026-11-23-ML5-CYCLE13-RESILIENCE-CANDIDATE

| Field | Value |
| --- | --- |
| Date | 2026-11-23 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 13 confinement D8 + supervision durable + STOP LIVE + candidat |
| Type | CONSTRUCTION DEV · **NO RELEASE** |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY — C3–C13 non poussés) |
| Contenu | `d8-path-confine` + journal D8 ; `cursor-live-supervisor` ; STOP LIVE ; handoff honesty ; inventaire candidat |
| STOP LIVE | `efx_03b99d0f…` agent `agent-c6b4acd1…` run `run-1a115791…` — BEFORE_STOP OK ; `LIVE_CANCEL_OBSERVED` ; terminal `cancelled` ; AFTER_STOP absent |
| Long-run T-05 | `efx_53198bd9…` agent `agent-b339a662…` run `run-7159ad8b…` — browser closed 90s → COMPLETED finished ; identities stable ; double-dispatch idempotent |
| D8 security | unit confine 12 PASS ; PG real reader 8 PASS (symlink/traversal/pilot/project) |
| Push projet | **NONE** — `PROJECT CANDIDATE READY FOR MORRIS GIT REVIEW` |
| Verdict | **ML5 DEV LIVE RESILIENCE PROVEN — QUALIFICATION IN PROGRESS** |

## delivery_id: DELIV-2026-11-23-ML5-CYCLE12-LIVE-RESILIENCE

| Field | Value |
| --- | --- |
| Date | 2026-11-23 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 12 LIVE resilience + D8 evidence + candidat |
| Type | CONSTRUCTION DEV · **NO RELEASE** |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY — C3–C12 non poussés) |
| Contenu | LIVE_WAIT=0 ACK-first; observeLiveCursorRun+apiKey; DROP_ACK fault T-04; D8 evidence tools Nora; STOP SCRIPTED; inventaire candidat |
| Scénario LIVE | `ml5-c12-live-20261123` — `efx_6ef408be…` agent `agent-f1b001a0…` run `run-66b05967…` COMPLETED; RESULT_C12.txt OK |
| Incident T-04 | DROP_ACK → AMBIGUOUS + priorSend + refus second dispatch (**PASS**) |
| Nora D8 | `NORA_D8_TOOLS_OBSERVED` (11 tool calls) |
| Push projet | **NONE** — `PROJECT CANDIDATE PREPARED — PUSH REQUIRES MORRIS GO` |
| Verdict | **ML5 DEV LIVE PARTIAL — GOVERNED RESILIENCE GAPS** |

## delivery_id: DELIV-2026-11-23-ML5-CYCLE11-DEV-LIVE

| Field | Value |
| --- | --- |
| Date | 2026-11-23 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 11 activation DEV LIVE Nora + Cursor SDK |
| Type | CONSTRUCTION DEV · **NO RELEASE** |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY — C3–C11 non poussés) |
| Contenu | FileCredentialStore + model `composer-2.5` ; observeLiveCursorRun ; attachNoraCognitive→generateNoraReply ; openBilan sans requalify silencieux ; env LIVE DEV |
| Scénario | `ml5-c11-live-20261123` — project `proj_c08249f9…` — Oui `efx_306b2b49…` — agent `agent-29c4c0f4…` — run `run-51c77f21…` — handoff `rhf_90ccccb6…` — témoin DEMO_C11.txt |
| Frontier | **END-TO-END DEV LIVE** — Nora LIVE + Cursor SDK LIVE + D8 + Nora COGNITIVE ; B09/GitHub REAL/MCP N/A |
| Tests | Journey C11 **10 PASS / 0 FAIL / 3 N/A** ; unit ciblés 11 PASS ; D8 verdict PARTIAL (honnête) |
| Inventaire | **1 / 97 / 1** (B09 NOT_IMPL) — conformité LIVE améliorée, présence inchangée |
| Push projet | **NONE** |
| Verdict | **ML5 END-TO-END DEV LIVE PROVEN — QUALIFICATION IN PROGRESS** |

## delivery_id: DELIV-2026-11-23-ML5-CYCLE10-UX-D8-QUAL

| Field | Value |
| --- | --- |
| Date | 2026-11-23 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 10 convergence UX, D6, D8 et qualification visuelle |
| Type | CONSTRUCTION DEV · **NO RELEASE** |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY — C3–C10 non poussés) |
| Contenu | CSS contrat/D6/D8 ; Travail 50/50 + D6 ; `confirmed` boolean strict ; bilan requalify après handoff ; pièce nouvelle G15 ; viewport 1680×970 |
| Scénario | `ml5-c10-mono-20261123` — project `proj_d54a9443…` — Oui `efx_d4617b21…` — handoff `rhf_cc411abd…` |
| Tests | Unit ML5 **73 PASS** ; Playwright C10 **15 PASS / 0 FAIL** ; F2 **0 PASS / NOT PROVEN** |
| Inventaire | **1 / 97 / 1** (B09 NOT_IMPL) |
| Push projet | **NONE** |
| Verdict | **ML5 INTEGRATED — QUALIFICATION IN PROGRESS** |

## delivery_id: DELIV-2026-11-23-ML5-CYCLE9-E2E-MONO-ATTEMPT

| Field | Value |
| --- | --- |
| Date | 2026-11-23 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 9 démonstration fonctionnelle intégrée mono-tentative |
| Type | CONSTRUCTION DEV · **NO RELEASE** |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY — C3–C9 non poussés) |
| Contenu | D6 Non authentifié (CANCELLED+decisionId) ; D6 Oui+fingerprint ; SCRIPTED_PHASED RUNNING→reconcile COMPLETED ; bilan D8 4 onglets ; retour Nora brouillon ; 14 captures + manifeste mono-tentative |
| Scénario | `ml5-c9-mono-20261123` — project `proj_a4525a4a…` — attempt Oui `efx_1e86bf8c…` — refus `efx_b70c69ef…` |
| Frontier | SCRIPTED / DEV — ≠ Nora LIVE, ≠ Cursor SDK LIVE, ≠ WEB LIVE |
| Tests | Unit C9 phased 3 PASS ; unit ML5 ciblés 15+ PASS ; Playwright E2E 15 PASS / 1 PARTIAL (handoff re-ingéré) ; F2 global NOT PROVEN |
| Inventaire | **1 / 97 / 1** (B09 NOT_IMPL) — conformité BROWSER améliorée, présence inchangée |
| Push projet | **NONE** |
| Verdict | **ML5 INTEGRATED — QUALIFICATION IN PROGRESS** |

## delivery_id: DELIV-2026-11-23-ML5-CYCLE8-INVARIANTS-INTEGRATED

| Field | Value |
| --- | --- |
| Date | 2026-11-23 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 8 fermeture invariants + parcours intégré |
| Type | CONSTRUCTION DEV · **NO RELEASE** |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY) |
| Contenu | A1 origin/ls-remote/REMOTE_VERIFIED ; A2 listen probe ; A3 MCP fail-closed UNKNOWN ; B1 proof exact + no handoff fallback ; G07 PNG magic ; BROWSER intégré SCRIPTED |
| Tests | Unit+PG ML5 **79 PASS** ; tsc PASS ; Playwright C8 ; F2 global NOT PROVEN |
| Inventaire | **1 / 97 / 1** (B09 NOT_IMPL) — conformité ≠ présence |
| Push projet | **NONE** |
| Verdict | **ML5 PARTIAL — GOVERNED GAPS** |

## delivery_id: DELIV-2026-11-23-ML5-CYCLE7-INTEGRATED-CONVERGENCE

| Field | Value |
| --- | --- |
| Date | 2026-11-23 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 7 convergence fonctionnelle, sécurisation, qualification |
| Type | CONSTRUCTION DEV · **NO RELEASE** |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD entrée | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY) |
| Checkpoint | R-003 @ `5a4e4405` · handoff C6 `b5466dd7` |
| Contenu | CP-01 observeWorkspaceGitFacts ; CP-02 STUDIO_DEV_BIND ; CP-03 proof-ref + qualify-in-TX ; G07 evidence-captures ; B04 citations ; E12 MCP check ; Playwright runtime PNG ; fixture SCRIPTED BROWSER |
| Tests | Unit+PG ML5 **75 PASS** ; tsc PASS ; Playwright 4 captures ; F2 global **NOT PROVEN** |
| Inventaire | **1 / 97 / 1** (B09 reste NOT_IMPL) |
| Push projet | **NONE** |
| Verdict | **ML5 PARTIAL — GOVERNED GAPS** |

## delivery_id: DELIV-2026-11-23-ML5-CYCLE6-GIT-A-DEV-BROWSER

| Field | Value |
| --- | --- |
| Date | 2026-11-23 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 6 Git Cursor option A + DEV auto-session + fermeture |
| Type | CONSTRUCTION DEV · **NO RELEASE** |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD entrée | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY) |
| Décision | `1e6929c543a88606488094be2f5dfe7fc34a0cb9` — DÉC-ML5-GIT A + DÉC-ML5-DEV |
| Lane | DEV `sfia_next_dev` :5433 — mig **019** ; RECETTE/STABLE inchangées |
| Contenu | Auto-session Pilote DEV fail-closed ; Git option A preflight/observe/bare harness (Studio non publisher) ; G15 FOR UPDATE + PG concurrent ; activityFlushQueue await ; A04 corrective intent ; next.config serverExternalPackages `@cursor/sdk` ; BROWSER Travail/Exécution/Résultats/sas |
| Tests | Unit+PG ciblés **34 PASS** ; tsc PASS ; BROWSER snapshots OK ; F2 PNG **NOT PROVEN** (capture timeout) ; LIVE/REAL **NOT** |
| Inventaire | **1 / 92 / 6** (was 1/81/17) |
| Push projet | **NONE** |
| Verdict | **ML5 PARTIAL — GOVERNED GAPS** |

## delivery_id: DELIV-2026-11-23-ML5-CYCLE5-INTEGRATED-COMPLETION

| Field | Value |
| --- | --- |
| Date | 2026-11-23 (Europe/Paris) |
| Macro-lot | ML5 — Cycle 5 finalisation fonctionnelle intégrée |
| Type | CONSTRUCTION DEV · **NO RELEASE** |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD entrée | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY) |
| Lane | DEV `sfia_next_dev` :5433 — mig **019** history_json |
| Contenu | Travail ContractViewer 50/50 ; activité poll RUNNING ; mid-turn OBSERVED ; B1 assertPublicHttpsUrl+confront ; G15 requalify ; Cursor poll/reconcile UI ; preparedContract sur TurnResult |
| Tests | Unit ciblés **22 PASS** ; PG dispatch **9 PASS** ; tsc PASS ; BROWSER/F2/LIVE **NOT PROVEN** |
| Push projet | **NONE** |
| Verdict | **ML5 PARTIAL — GOVERNED GAPS** |

## delivery_id: DELIV-2026-11-23-ML5-FUNCTIONAL-COMPLETION

| Field | Value |
| --- | --- |
| Date | 2026-11-23 (Europe/Paris) |
| Macro-lot | ML5 — Complétude fonctionnelle, sécurisation et stabilisation |
| Type | CONSTRUCTION DEV · **NO RELEASE** |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD entrée | `6cf33e9923796974b9ee540a9c6ff27110342950` (DIRTY — cycles 3+4 non commités) |
| Base | `0f1d37c3b055371c84c1f30e9bebe3d0efee41b2` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-20261123` |
| Lane | DEV `sfia_next_dev` :5433 — RECETTE/STABLE inchangées |
| Contenu | Inventaire Impl **1/74/24** (réconcilié explore) ; sendIntent pre-SDK ; tool-source-journal ; READY prepId persisté ; B1 public-web-search-frontier SCRIPTED ; activité OBSERVED sources ; DETERMINISTIC_SYNTHESIS ≠ NORA_COGNITIVE ; D8 critères sans preuve lexicale |
| Tests | Unit ML5 **53 PASS** ; PG dispatch **9 PASS** ; tsc PASS ; BROWSER/F2/LIVE/REAL **NOT PROVEN** |
| Push projet / PR / merge | **NONE** |
| STABLE | NOT AVAILABLE |
| Verdict | **ML5 PARTIAL — GOVERNED GAPS** |

## delivery_id: DELIV-2026-11-23-ML5-CONVERGENCE-CONFORMITY

| Field | Value |
| --- | --- |
| Date | 2026-11-23 (Europe/Paris) |
| Macro-lot | ML5 — Convergence fonctionnelle et conformité intégrée |
| Type | CONSTRUCTION DEV · **NO RELEASE** |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD entrée | `6cf33e9923796974b9ee540a9c6ff27110342950` |
| Base | `0f1d37c3b055371c84c1f30e9bebe3d0efee41b2` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-20261123` |
| Lane | DEV only (`sfia_next_dev` :5433) — RECETTE/STABLE inchangées |
| Contenu | CF-03 anti-duplicat ACK-lost ; CF-02 READY serveur ; provenance handoff ; Nora→contrat DRAFT bridge ; surfaces `execution`/`publication` ; onglets D8 Figma ; analyse cognitive Nora (dossier) ; docs acceptation/registre |
| Tests | Unit ML5 **25 PASS** (fichiers ciblés) ; PG dispatch **8 PASS** incl. T-04 ACK-lost ; tsc PASS ; BROWSER/F2/LIVE/REAL **NOT PROVEN** |
| Push projet / PR / merge | **NONE** |
| STABLE | NOT AVAILABLE |
| Verdict | **ML5 PARTIAL — GOVERNED GAPS** |

## delivery_id: DELIV-2026-11-23-ML5-INTEGRATION-CONSOLIDATION

| Field | Value |
| --- | --- |
| Date | 2026-11-23 (Europe/Paris) |
| Macro-lot | ML5 — Sécurisation et convergence du parcours gouverné |
| Type | CONSTRUCTION DEV · **NO RELEASE** |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| HEAD entrée | `69aeb329ee387a7cf8331fc6173fcf0f09bd92b8` |
| Base | `0f1d37c3b055371c84c1f30e9bebe3d0efee41b2` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-20261123` |
| Lane | DEV — migrations `017`+`018` sur `sfia_next_dev` et `sfia_next_e2e` ; RECETTE inchangée |
| Contenu | P0-01 CAS dispatch ; P0-02 workspace confinement ; P0-03 B1 detached until isolation proven ; P1 reversibility/READY/handoff provenance ; parcours `CursorRealizationSurface` ; activité C1 producer ; Figma L1 metadata |
| Tests | Unit ML5 **29 PASS** ; PG dispatch **7 PASS** ; tsc PASS ; BROWSER/F2/LIVE **NOT PROVEN** |
| Push projet / PR / merge | **NONE** |
| STABLE | NOT AVAILABLE |
| Verdict | **ML5 PARTIAL — GOVERNED GAPS** (parcours raccordé DEV ; P0 adressés ; F2/LIVE ouverts) |

## delivery_id: DELIV-2026-11-23-ML5-INTEGRATED-DELIVERY-SLICE

| Field | Value |
| --- | --- |
| Date | 2026-11-23 (Europe/Paris) |
| Macro-lot | ML5 — Cognition transverse + réalisation Cursor |
| Type | CONSTRUCTION DEV · **NO RELEASE** |
| Branche | `sfia/next-ml5-integrated-delivery-20261123` |
| Base | `0f1d37c3b055371c84c1f30e9bebe3d0efee41b2` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-20261123` |
| Lane | DEV only — migration `017` sur `sfia_next_dev` ; RECETTE non touchée |
| Contenu | Contrats techniques, tentatives `CURSOR_EXECUTION`, SDK SCRIPTED/LIVE adapter, handoff D8, activité C1, web sanitize/B1 gated, UI ContractViewer/Bilan, L0 Figma page 12 |
| Tests | Vitest unit ML5 **17 PASS** (DETERMINISTIC) |
| Preuves manquantes | LIVE SDK, LIVE web non-exfil, BROWSER F2 page 12, REAL GitHub, parcours UI câblé projet |
| Push projet / PR / merge | **NONE** (mandat) |
| STABLE | NOT AVAILABLE |
| Verdict | **ML5 PARTIAL — GOVERNED GAPS** |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-GIT-POSTMERGE-CI

| Field | Value |
| --- | --- |
| Date | 2026-11-22 (Europe/Paris) |
| Macro-lot | E08 — intégration Git vérifiée |
| Type | Sortie post-merge factuelle · **NO RELEASE** |
| GO | Morris : merge autorisé distinctement, HEAD `f11de65f98c3a0429e45c9f2c3935633840aec12` avec réserves et correctif runtime post-RECETTE |
| PR | [#690](https://github.com/mcleland147/sfia-workspace/pull/690) MERGED |
| Main avant | `a12f89a15c454319c06f49fcc5e8effa9f3f1a75` |
| Main après / merge | `8620b08bfe86fdf92af0c02756ee980f60964490` (parents : `a12f89a15…` et `f11de65f…`) |
| Tree intégré | `8786e7d39d2653fdad78d65e41c062b4b09b6e2e` |
| CI PR | [#45036729361](https://github.com/mcleland147/sfia-workspace/actions/runs/45036729361) **SUCCESS** |
| CI post-merge | [#45039130531](https://github.com/mcleland147/sfia-workspace/actions/runs/45039130531) **SUCCESS** sur SHA de merge exact |
| Revue | `sfia/review-handoff@84309eb719280d1551e84f1f531ccc442b2c4c88` · blob `53fa6bf2c7621dbba00bcb021eecfc6dc2e6ca5b` |
| RECETTE | SOURCE `10128bdb6bb1020a0fd8d4976b91879bff26c3b3` / BUILD `2uHrYBsQUvf6aii40hMpj` **inchangés** |
| Runtime post-RECETTE | Correctif deep-link `documentId` dans `page.tsx` intégré après UAT ; CI PASS, nouveau build RECETTE non accepté |
| Réserves | MERGE REAL / Nora LIVE merge NOT PROVEN, WRITE-07, PREVIEW PARTIAL, audit D6/D7/D8 REAL partiel, règles GitHub incomplètement observées, R6 non effectué |
| Gates | Gate C OPEN ; NO RELEASE ; STABLE NOT AVAILABLE ; E08 NOT ADOPTED |
| Verdict | **E08 MERGED — POST-MERGE CI VERIFIED — WITH DOCUMENTED RESERVES** |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-CI-STABILIZATION-PR690

| Field | Value |
| --- | --- |
| Date | 2026-11-22 (Europe/Paris) |
| Macro-lot | Ensemble 08 — stabilisation CI PR #690 |
| Type | CORRECTIF · STANDARD · **NO RELEASE** |
| Fixes | (A) E2E git-surface preview avant detach · (B) race deep-link `documentId` vs `load()` URL normalize |
| Runtime | `page.tsx` — `pendingDocumentOpenIdRef` + préservation documentId à la normalisation |
| Tests | ensemble08-git-surface · g4-b1-b4-correctifs |
| Preuves locales | Playwright **109 PASS / 5 SKIPPED** · RECETTE inchangée |
| RECETTE | **INCHANGÉE** `10128bdb` / `2uHrYBsQ` — runtime correctif **postérieur** au build accepté |
| Push | PR #690 only |
| Merge | **NONE** |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-DOC-ALIGN-D2-PR-PUBLICATION

| Field | Value |
| --- | --- |
| Date | 2026-11-22 (Europe/Paris) |
| Macro-lot | Ensemble 08 — alignement documentaire D2 + push + création PR (cycle 7) |
| Type | EVOL · CRITICAL · **NO RELEASE** |
| GO Morris | Alignement des 3 docs approuvés · sync refs · commit · push branche · PR unique vers `main` · L3 ; **pas** merge / post-merge / STABLE / release |
| Source docs | `docs/next-ensemble08-consolidation-20261122` @ `1479b3d31354f495398bca008a2b511131eb9662` |
| Blobs | A `5d52aa62…` · B `32e3de32…` · C `bd06957b…` |
| Code | **INCHANGÉ** — `web/` `77c89ed84546b3bfb0356164416c04eac26ed229` = SOURCE `10128bdb` |
| RECETTE | **INCHANGÉE** `10128bdb` / `2uHrYBsQUvf6aii40hMpj` · ml4d-ux004 |
| Merge PR | **NONE** ce cycle |
| Verdict cible | `E08 PR OPEN — READY FOR CI AND CHATGPT REVIEW — WITH DOCUMENTED RESERVES` |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-PR-READINESS-DOC-CONSOLIDATION

| Field | Value |
| --- | --- |
| Date | 2026-11-22 ≈ 13:34 CET (Europe/Paris) |
| Macro-lot | Ensemble 08 — consolidation documentaire + PR readiness (cycle 13) |
| Type | EVOL · CRITICAL · **NO RELEASE** |
| Base code recettée | SOURCE `10128bdb` · TREE `be778f1b` · BUILD `2uHrYBsQUvf6aii40hMpj` |
| Travail | Intégration PV exact depuis `docs/next-git-recette-20261122` · sections d'exécution datées sur contrats · sync as-built / provenance · **aucun changement `web/`** |
| Addenda ChatGPT (statut **à cette date**) | AWAITING Morris D2 — non intégrés comme normatifs |
| Correction ultérieure | Voir `DELIV-2026-11-22-ENSEMBLE08-DOC-ALIGN-D2-PR-PUBLICATION` — D2 obtenu ; blobs canoniques `1479b3d…` |
| RECETTE | **INCHANGÉE** `10128bdb` / `2uHrYBsQUvf6aii40hMpj` · ml4d-ux004 |
| Push projet / PR / merge | **NONE** (à cette date) |
| Verdict cible | `READY FOR PR WITH RESERVES — MORRIS GATE REQUIRED` (D2 addenda + GO push/PR) |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-DOCUMENTARY-REAL-MERGE-RECETTE-CUTOVER

| Field | Value |
| --- | --- |
| Date | 2026-11-22 (Europe/Paris) |
| Macro-lot | Ensemble 08 — cutover RECETTE candidat merge documentaire corrigé |
| Type | EVOL · CRITICAL · **NO RELEASE** |
| SOURCE | `10128bdb6bb1020a0fd8d4976b91879bff26c3b3` |
| TREE | `be778f1bf461f15acf94bfed6879d43fa6256a0d` |
| BUILD | `2uHrYBsQUvf6aii40hMpj` |
| Service | `com.sfia.studio.next.recette.ml4d-ux004` · `http://127.0.0.1:3200` |
| Prior preview | `98118de0` / `_U3Z92BCd0K_-hiMvgTP9` (préservé hors service) |
| Handoff | `sfia/review-handoff@f30451d2dac193d6fc610194594f80e8616754c2` |
| MERGE REAL | **NOT PROVEN** |
| Verdict | `RECETTE AVAILABLE — E08 DOCUMENTARY REAL MERGE BUILD SERVED — MORRIS UAT REQUIRED` |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-DOCUMENTARY-REAL-MERGE-CORRECTED

| Field | Value |
| --- | --- |
| Date | 2026-11-22 ≈ 13:02 CET (Europe/Paris) |
| Macro-lot | Ensemble 08 — correction revue merge documentaire REAL (DEV) |
| Type | EVOL · CRITICAL · **NO RELEASE** |
| Base candidat | `a087051a` / `7274dcc0` |
| Fix | fail-closed mode UNKNOWN · reconcile provenance · D8 headSha source préservé · SCRIPTED cible seule |
| Preuves | PG documentary-merge-corrections **8/8** · conversation-merge-security **5/5** · unit contract/sha/authority/preview · tsc PASS |
| RECETTE | **INCHANGÉE** `98118de0` / `_U3Z92BCd0K_-hiMvgTP9` |
| Mutation GitHub REAL | **NONE** — **NOT PROVEN** |
| Push projet | **NONE** |
| Verdict | **READY FOR CHATGPT REVIEW — E08 DOCUMENTARY REAL MERGE CORRECTED** |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-DOCUMENTARY-REAL-MERGE

| Field | Value |
| --- | --- |
| Date | 2026-11-22 ≈ 12:53 CET (Europe/Paris) |
| Macro-lot | Ensemble 08 — fusion documentaire GitHub REAL gouvernée via Nora (DEV) |
| Type | EVOL · CRITICAL · **NO RELEASE** |
| AS-IS | Chaîne Nora→D6→D7→D9 merge déjà présente ; gaps reconcile `headSha`, pas de `effectProviderMode` merge, éligibilité GitHub insuffisante, SCRIPTED réutilisait HEAD |
| Fix | `MergePlan.effectProviderMode` · reconcile merge_commit_sha + ML4-REC-01 · eligibility clean · SCRIPTED merge SHA distinct · vue MERGE corrélée |
| Preuves | unit documentary-merge-contract + merge-sha + authority · PG conversation-merge-security · git-collaboration B3/T20 slice · tsc PASS |
| RECETTE | **INCHANGÉE** `98118de0` / `_U3Z92BCd0K_-hiMvgTP9` · ml4d-ux004 |
| Mutation GitHub REAL | **NONE** — merge REAL **NOT PROVEN** |
| Push projet | **NONE** |
| Verdict | **DEVELOPMENT COMPLETE WITH RESERVES — REAL MERGE NOT YET PROVEN** |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-GIT-UNIVERSAL-PREVIEW-FALLBACK

| Field | Value |
| --- | --- |
| Date | 2026-11-22 ≈ 12:16 CET (Europe/Paris) |
| Macro-lot | Ensemble 08 — visionneuse Git : aperçu indisponible universel (Figma 11.17) |
| Type | EVOL · STANDARD · **NO RELEASE** |
| Principe | Rendu selon capacité effective — **pas** liste fermée de suffixes |
| AS-IS | binary/too_large → throw 415/413 sans provenance UI |
| Fix | `readGitFile` retourne `preview` + `openUrl` ; UI `GitPreviewUnavailable` ; erreurs Git distinctes |
| Preuves | unit git-preview **7** + suites git ciblées PASS · tsc PASS · e2e PREVIEW UI PASS · captures DEV |
| RECETTE | **INCHANGÉE** `24a8fa9e` / `qCQGWLYYGb0ZCA4BLfzBi` |
| Cutover | **NONE** — GO Morris distinct |
| Push projet / mutation GitHub | **NONE** |
| Verdict | **READY FOR CHATGPT REVIEW — E08 GIT UNIVERSAL PREVIEW FALLBACK** |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-WRITE-MANDATE-CUTOVER

| Field | Value |
| --- | --- |
| Date | 2026-11-22 ≈ 11:32 CET (Europe/Paris) |
| Macro-lot | Ensemble 08 — cutover RECETTE correctif mandat WRITE (branche explicite) |
| Type | MISE À DISPOSITION · CRITICAL · **NO RELEASE** |
| SOURCE_SHA | `24a8fa9e7ad6cc2fa961496a915f13cea542d4a8` |
| TREE | `ece43cdb8c008b855c381d50f112f8b86e5a2207` |
| BUILD_ID | `qCQGWLYYGb0ZCA4BLfzBi` |
| Avant | `@7115e932` / `OwQrOGhC9rwk_Dtj31OcM` |
| Après | HTTP `<!--qCQGWLYYGb0ZCA4BLfzBi-->` · ml4d-ux004 |
| Backup | `ml4d-e08-pre-mandate-cutover-20261122T103212Z-from-7115e932.sql.gz` + restore PASS |
| Rollback | prêt vers `7115e932` / `OwQrOGhC9rwk_Dtj31OcM` (non exercé) |
| DB | préservée · métriques stables · PR#19/#20 intactes |
| Rebuild | **NONE** |
| Push projet | **NONE** |
| Verdict | **RECETTE AVAILABLE — E08 WRITE MANDATE CORRECTIVE SERVED — MORRIS UAT REQUIRED** |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-WRITE-MANDATE-BRANCH

| Field | Value |
| --- | --- |
| Date | 2026-11-22 ≈ 11:30 CET (Europe/Paris) |
| Macro-lot | Ensemble 08 — correctif mandat publication : branche explicite |
| Type | INC / QA · CRITICAL · **NO RELEASE** |
| Cause | `preparePublication` substituait toujours un hash correlation ; regex « Branche à créer » incomplète |
| Fix | `resolvePublicationBranchName` + wiring mission/D6 guards |
| Incident | CampusFlow R12 · `efx_d8f8e550…` · PR#20 (historique inchangé) |
| Preuves | unit **848/848** · PG accept01 **11/11** · tsc PASS |
| RECETTE | cutover **EXECUTED** — voir DELIV-…-WRITE-MANDATE-CUTOVER |
| Cutover | **EXECUTED** |
| Push projet / mutation GitHub | **NONE** |
| STABLE | NOT AVAILABLE |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-CORRECTIVE-CUTOVER

| Field | Value |
| --- | --- |
| Date | 2026-11-22 ≈ 10:06 CET (Europe/Paris) |
| Macro-lot | Ensemble 08 — cutover RECETTE build correctif Git READ |
| Type | MISE À DISPOSITION · CRITICAL · **NO RELEASE** |
| SOURCE_SHA | `7115e932dad8628af13cd5dcbf1fefc3a227c81e` |
| TREE | `bdfd5648f9dbc2ba49dda2863e6957c606d4cec6` |
| BUILD_ID | `OwQrOGhC9rwk_Dtj31OcM` |
| Avant | `@79188f6c` / `hLsmHa3uFYP0PgRtj49Bh` |
| Après | HTTP `<!--OwQrOGhC9rwk_Dtj31OcM-->` · ml4d-ux004 |
| Backup | `ml4d-e08-pre-corrective-cutover-20261122T090524Z-from-79188f6c.sql.gz` + restore PASS |
| DB | préservée · métriques stables · PR#19 intact |
| Rebuild | **NONE** |
| Push projet | **NONE** |
| Verdict | **RECETTE AVAILABLE — E08 CORRECTIVE BUILD SERVED — MORRIS UAT REQUIRED** |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-GIT-READ-HARDENING-CORRECTIVE

| Field | Value |
| --- | --- |
| Date | 2026-11-22 ≈ 09:50 CET (Europe/Paris) |
| Macro-lot | Ensemble 08 — correctif revue ChatGPT (handoff `84b524de`) |
| Type | INC / QA · CRITICAL · **NO RELEASE** |
| Écart A | Budget partagé : un objet `createSharedToolBudget` (D4+history calls · Git calls · chars) |
| Écart B | `compareCommitsRemote` : SHA head vérifié si `commits[]` vide |
| Écart C | `fetchCommitStatusRemote` : dual 403 → ACCESS_DENIED pour `withReadToken` |
| Preuves | unit **840/840** · corrective **16/16** · PG accept01 **11/11** · tsc PASS |
| RECETTE | cutover **EXECUTED** — voir DELIV-…-CORRECTIVE-CUTOVER |
| Cutover | **EXECUTED** |
| Push projet | **NONE** |
| STABLE | NOT AVAILABLE |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-GIT-READ-HARDENING

| Field | Value |
| --- | --- |
| Date | 2026-11-22 ≈ 09:35 CET (Europe/Paris) |
| Macro-lot | Ensemble 08 — fiabilisation Git READ (réserves UAT) |
| Type | INC / EVOL / QA · CRITICAL · **NO RELEASE** |
| R-READ-03 | Budget Git séparé (`maxGitToolCalls`) — cause TEST_BOUNDARY partagé |
| R-READ-02 | `read_git_commit` + `compare_git_refs` |
| R-READ-01 | `read_git_commit_status` ; protections/rulesets **DENIED** explicite |
| Preuves | unit **824/824** · PG accept01 **11/11** · tsc PASS |
| RECETTE | **INCHANGÉE** `79188f6c` / `hLsmHa3uFYP0PgRtj49Bh` |
| Cutover | **NONE** — candidat local à figer ; GO cutover ultérieur |
| Push projet | **NONE** |
| STABLE | NOT AVAILABLE |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-GIT-AUDIT-CUTOVER

| Field | Value |
| --- | --- |
| Date | 2026-11-22 ≈ 08:38 CET (Europe/Paris) |
| Macro-lot | Ensemble 08 — cutover RECETTE audit capacités GitHub |
| Type | MISE À DISPOSITION · CRITICAL · **NO RELEASE** |
| SOURCE_SHA | `79188f6cf334be5c81f485b8cb1c4f1ae95644dc` |
| TREE | `a550283d37ff461323ea02757350de24b772133e` |
| BUILD_ID | `hLsmHa3uFYP0PgRtj49Bh` |
| Avant | `@c67a6ba8` / `tEiDqhhGWNipSWO_86ZoG` |
| Après | HTTP `<!--hLsmHa3uFYP0PgRtj49Bh-->` · ml4d-ux004 |
| Backup | `ml4d-e08-pre-gitaudit-cutover-20261122T073809Z-from-c67a6ba8.sql.gz` + restore PASS |
| DB | préservée · métriques stables · PR#19 intact |
| Push projet | **NONE** |
| Verdict | **RECETTE AVAILABLE — MORRIS UAT REQUIRED** |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-GIT-CAPABILITY-AUDIT

| Field | Value |
| --- | --- |
| Date | 2026-11-22 ≈ 08:30 CET (Europe/Paris) |
| Macro-lot | Ensemble 08 — audit exhaustif + fiabilisation capacités GitHub |
| Type | INC / EVOL / QA · CRITICAL · **NO RELEASE** |
| Gaps P0 | list/find PR ; fichiers PR ; permissions sources ; token parity READ PR |
| Fix | `list_git_pull_requests` · `list_git_pull_request_files` · permissions · `withReadToken` |
| Preuves | unit policy/tools/scripted · gh REAL READ PR#19 · matrice A–G |
| REAL WRITE / merge | **NOT** (gates ouverts) |
| Cutover | **EXECUTED** — voir DELIV-…-GIT-AUDIT-CUTOVER |
| Push projet | **NONE** |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-GIT-UAT-PR-READ

| Field | Value |
| --- | --- |
| Date | 2026-11-22 ≈ 08:15 CET (Europe/Paris) |
| Macro-lot | Ensemble 08 — GIT-UAT-01 PR READ + bandeau tour |
| Type | INC / QA · CRITICAL · **NO RELEASE** |
| Cause A | `TOOL_NOT_EXPOSED` — D9 `getPullRequest` non outillé Nora |
| Cause B | UI `activity=error` sur turn `UNKNOWN` (qual UNAVAILABLE) avec copy « tentative/réconciliez » |
| Fix | `read_git_pull_request` + allowlist + banner copy |
| Preuves | unit policy/tools/banner/scripted PR read · tsc · REAL READ oracle PR#19 (gh) |
| Cutover | **NOT EXECUTED** — CANDIDATE FROZEN · RECETTE GO REQUIRED |
| Push projet | **NONE** |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-GIT-CHAIN-CUTOVER

| Field | Value |
| --- | --- |
| Date | 2026-11-22 ≈ 07:45 CET (Europe/Paris) |
| SOURCE_SHA | `c67a6ba8bde5c4d818a23fe96d2822a22c050121` |
| TREE | `f54c0aff60af9e47f2f4a181a9d1dcfa75519a95` |
| BUILD_ID | `tEiDqhhGWNipSWO_86ZoG` |
| Avant | `@0b5d6c74` / `RSccgxDslwxMhjjTtFo4Z` |
| Après | HTTP `<!--tEiDqhhGWNipSWO_86ZoG-->` · ml4d-ux004 |
| DB | préservée · attempt PR#19 intact |
| Backup | `ml4d-e08-pre-chain-cutover-20261122T064246Z-from-0b5d6c74.sql.gz` + restore PASS |
| Push projet | **NONE** |
| Verdict | **RECETTE AVAILABLE — MORRIS UAT REQUIRED** |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-GIT-CHAIN-FIABILISATION

| Field | Value |
| --- | --- |
| Date | 2026-11-22 ≈ 07:45 CET (Europe/Paris) |
| Macro-lot | Ensemble 08 — fiabilisation chaîne Git Nora↔Studio↔GitHub |
| Type | INC / EVOL / QA · CRITICAL · **NO RELEASE** |
| Oracle | PR #19 chantiers360 · attempt `efx_cf6763da…` · mission `turn-67d643cc…` |
| Cause | restitution COMPLETED sparse ; follow-up sans faits D8 ; READ main mal contextualisé |
| Fix | hydrate view depuis D7/D8 · terminalFacts path/SHA/PR/liens · snippets owner · toolScope resume |
| Preuves | unit restitution+view · PG accept01 enrichi · REAL READ PR#19/blob/main-404 |
| REAL E2E mutation | **NOT** (aucune nouvelle mutation Cursor) |
| Push projet | **NONE** |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-UAT-GIT-PUB-01-CUTOVER

| Field | Value |
| --- | --- |
| Date | 2026-11-22 ≈ 07:11 CET (Europe/Paris) |
| Macro-lot | Ensemble 08 — UAT-GIT-PUB-01 cutover RECETTE |
| Type | EVOL / MISE À DISPOSITION · CRITICAL · **NO RELEASE** |
| SOURCE_SHA | `0b5d6c74b65171efa3ccda55d8478030afac6d9b` |
| TREE | `bf3a60b3b928803292120364fcbdda5833c9e667` |
| BUILD_ID | `RSccgxDslwxMhjjTtFo4Z` |
| Avant | `@f1907aad` / `zKGLfPHM1TMilec4qglJv` |
| Après | servi HTTP `<!--RSccgxDslwxMhjjTtFo4Z-->` · service `ml4d-ux004` |
| DB | préservée · `projects=26 messages=649 documents=117` |
| Backup | `ml4d-e08-pre-pub01-cutover-20261122T061040Z-from-f1907aad.sql.gz` + restore proof PASS |
| WRITE REAL | ON documentary · allowlist `mcleland147/chantiers360` · **E2E REAL NOT PROVEN** |
| Push projet | **NONE** |
| Verdict | **RECETTE AVAILABLE — MORRIS UAT REQUIRED** (PUB-01..05) |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-UAT-GIT-PUB-01

| Field | Value |
| --- | --- |
| Date | 2026-11-22 ≈ 07:10 CET (Europe/Paris) |
| Macro-lot | Ensemble 08 — UAT-GIT-PUB-01 publication conversationnelle |
| Type | INC / EVOL · CRITICAL · **NO RELEASE** |
| Cause | `MISSION_NOT_RESUMED` / S05 self-block sur clarification → `NOT_ATTEMPTED` (zéro `effect_attempts`) ; root `.md` → `MARKDOWN_OUTSIDE_DOCUMENTARY_ZONE` |
| Fix | `isPublicationPathClarificationResume` + skip S05 self-block · `DOCUMENTARY_ROOT` · D6 `missionClientIntentKey` ≠ turn key |
| Diagnostic | cause racine continuité S05 + path policy ; `DISPATCH_NOT_TRIGGERED` = conséquence |
| Preuves | unit clarification+path-policy · PG accept01 (11) SCRIPTED COMPLETED · PW E08 Nora 2/2 |
| SOURCE_SHA | `0b5d6c74b65171efa3ccda55d8478030afac6d9b` (fix `e78dae5e` + tests) |
| TREE | `bf3a60b3b928803292120364fcbdda5833c9e667` |
| BUILD_ID | `RSccgxDslwxMhjjTtFo4Z` |
| REAL E2E | **NOT PROVEN** — UAT Morris sur RECETTE |
| Push projet | **NONE** |


## delivery_id: DELIV-2026-11-22-ENSEMBLE08-FINALISATION-RECETTE-CUTOVER

| Field | Value |
| --- | --- |
| Date | 2026-11-22 ≈ 06:12 CET (Europe/Paris) |
| Macro-lot | Ensemble 08 — FINALISATION cutover RECETTE |
| Type | EVOL / MISE À DISPOSITION · CRITICAL · **NO RELEASE** |
| SOURCE_SHA | `f1907aad98f75c7d39e4c21ccbd8043ab048ce09` |
| TREE | `1e93363b50f07e95dcd3a9cccb01c7ca4ad96729` |
| BUILD_ID | `zKGLfPHM1TMilec4qglJv` |
| Avant | `@9f346391` / `F85QQBTLa8nq5zKYxMKKZ` |
| Après | servi HTTP `<!--zKGLfPHM1TMilec4qglJv-->` · service `ml4d-ux004` |
| DB | préservée · inventaire projects=26 messages=641 · Equip'Campus présent |
| Backup | `ml4d-e08-pre-final-cutover-20261122T051131Z-from-9f346391.sql.gz` + restore proof PASS |
| WRITE REAL | OFF · NOT PROVEN |
| Push projet | **NONE** |
| Verdict | **RECETTE AVAILABLE — MORRIS UAT REQUIRED** |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-FINALISATION-UX-REAL-RECETTE

| Field | Value |
| --- | --- |
| Date | 2026-11-22 ≈ 06:10 CET (Europe/Paris) |
| Macro-lot | Ensemble 08 — FINALISATION 11.06 G5 + GitHub REAL WRITE policy + RECETTE |
| Type | EVOL / QA / RECETTE · CRITICAL · **NO RELEASE** |
| UX | panneaux 610px · y≈293 · banner 44 · F2 ≤2 — `finalisation-11.06-g5-matrix.md` |
| REAL | `GITHUB_APP_WRITE_ALLOWED_REPOS` ⊂ READ ; gate documentary+WRITE ; mutations OFF RECETTE |
| REAL WRITE mutation | **NOT PROVEN** — STOP sandbox/GO |
| Preuves | unit 806 · PG 538 · PW 11.06 3/3 · tsc PASS |
| Push projet | **NONE** |
| Verdict | voir manifeste section D + Review Pack (cutover si gates OK) |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-POST-UAT-02-INTEGRATIONS-UX

| Field | Value |
| --- | --- |
| Date | 2026-11-22 ≈ 05:50 CET (Europe/Paris) |
| Macro-lot | Ensemble 08 — POST-UAT 02 Intégrations UX 11.06 |
| Type | EVOL / UI CONFORMANCE · STANDARD · **NO RELEASE** |
| Figma | `itgvCulInEnFY6DvgIegvP` node `1095:339` · PNG SHA256 `d50412ed…` |
| Blast | IntegrationsPanel · tokens 11.06 · StudioShell nav active · tests · evidence |
| D6–D9 / OAuth / WRITE | **NO CHANGE** |
| RECETTE | **préservée** `@9f346391` / `F85QQBTLa8nq5zKYxMKKZ` — aucun cutover |
| Preuves | unit 4 PASS · Playwright 3 PASS · F2 rail/contenu/panneaux/boutons ≤2px · styles bandeau |
| Push projet | **NONE** |
| Verdict | **DELIVERY READY — G5 PROVEN** (11.06 rectangles stables ; UAT Morris distinct) |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-POST-UAT-01-RECETTE-CUTOVER

| Field | Value |
| --- | --- |
| Date | 2026-11-22 ≈ 04:50 CET (Europe/Paris) |
| Macro-lot | Ensemble 08 — POST-UAT 01 cutover RECETTE |
| Type | EVOL / MISE À DISPOSITION · CRITICAL · **NO RELEASE** |
| GO Morris | SHA `9f346391…` · TREE `364c9073…` · BUILD `F85QQBTLa8nq5zKYxMKKZ` |
| Avant | `@98185598` / `1xEbvCdTAX6ht262w4oKF` |
| Après | servi HTTP `<!--F85QQBTLa8nq5zKYxMKKZ-->` · service `ml4d-ux004` |
| DB | `sfia_next_recette_ml4` préservée · inventaire identique · Equip'Campus présent |
| Backup | `ml4d-e08-pre-postuat-cutover-20261122T035016Z-from-98185598.sql.gz` + restore proof PASS |
| Push projet | **NONE** |
| Verdict | **RECETTE AVAILABLE — MORRIS UAT REQUIRED** |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-POST-UAT-01-FREEZE-LOCAL

| Field | Value |
| --- | --- |
| Date | 2026-11-22 ≈ 04:33 CET (Europe/Paris) |
| Macro-lot | Ensemble 08 — POST-UAT 01 freeze local candidat |
| Type | EVOL / QA / FREEZE CANDIDAT · CRITICAL · **NO RELEASE** |
| Branche | `feat/next-ensemble08-git-publications-nora` |
| Base | `origin/main` `a12f89a15c454319c06f49fcc5e8effa9f3f1a75` |
| Parent | `29066442a7fa51b106d9fe45b5c1b05da7f13004` |
| SOURCE_SHA | `9f34639110ce2315a2bf8dc0786197bb8f5ea3b1` |
| TREE | `364c907342772f5430cf855d269cecc458f0546c` |
| BUILD_ID | `F85QQBTLa8nq5zKYxMKKZ` |
| Artefact | `…/sfia-workspace-next-ml4d-ensemble08-postuat-build-9f346391/…/web/.next` |
| GO Morris | Commit local + build détaché autorisés ; push/PR/cutover **NON** (à ce stade) |
| Réserves fermées | A contenu D4↔SCRIPTED · B D7 COMPLETED + D8 · C build détaché |
| Push projet | **NONE** |
| Cutover | traité ensuite — voir `…-RECETTE-CUTOVER` |
| Verdict | **CANDIDATE FROZEN — RECETTE GO REQUIRED** (historique freeze) |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-POST-UAT-01-CLOTURE

| Field | Value |
| --- | --- |
| Date | 2026-11-22 (Europe/Paris) |
| Macro-lot | Ensemble 08 — POST-UAT 01 clôture écarts publication Nora |
| Type | INC / EVOL · CRITICAL · **NO RELEASE** |
| Branche | `feat/next-ensemble08-git-publications-nora` |
| Base | `origin/main` `a12f89a1` · HEAD `29066442` + worktree dirty |
| RECETTE | **FROZEN** `@98185598` / BUILD `1xEbvCdTAX6ht262w4oKF` — **aucune mutation** |
| P0 | réconciliation `objectRef`/`documentHint` (conflit → AMBIGUOUS, zéro effet) |
| P1 | `NOT_ATTEMPTED` si intention sans effet ; reprise COMPLETED = restitution métier |
| Preuves | PG WRITE OFF zéro mutation · PG SCRIPTED E2E · Playwright Nora DEV (voir pack) |
| Push projet | **NONE** |
| Cutover | **NOT EXECUTED** |
| Verdict | DELIVERY READY WITH RESERVES (A/B/C traitées au freeze) |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-POST-UAT-01-CONVERGENCE

| Field | Value |
| --- | --- |
| Date | 2026-11-22 (Europe/Paris) |
| Macro-lot | Ensemble 08 — POST-UAT 01 convergence finale (doc/rév · Nora · UX) |
| Type | INC / EVOL · CRITICAL · **NO RELEASE** |
| Branche | `feat/next-ensemble08-git-publications-nora` |
| Base | `origin/main` `a12f89a1` · HEAD `29066442` + worktree dirty |
| RECETTE | **FROZEN** `@98185598` / BUILD `1xEbvCdTAX6ht262w4oKF` — **aucune mutation** |
| P0 | explicite > focus/same-turn ; `confirmPublicationDocumentWithD4` avant D7 |
| P1 | restitution Nora mono-état (pas de narratif contradictoire) |
| P2 | Infos a11y/focus ; Intégrations 11.06 structure |
| Tests | unit PASS · PG `publication-target-post-uat` + accept01 PASS · Playwright DEV (voir pack) |
| Push projet | **NONE** |
| Cutover | **NOT EXECUTED** |
| Verdict | (voir Review Pack final) |

## delivery_id: DELIV-2026-11-22-ENSEMBLE08-POST-UAT-01

| Field | Value |
| --- | --- |
| Date | 2026-11-22 (Europe/Paris) |
| Macro-lot | Ensemble 08 — correctif post-UAT 01 (publication Nora + UX) |
| Type | INC / EVOL · CRITICAL · **NO RELEASE** |
| Branche | `feat/next-ensemble08-git-publications-nora` |
| Base | `origin/main` `a12f89a1` |
| RECETTE | **FROZEN** `@98185598` / BUILD `1xEbvCdTAX6ht262w4oKF` — **aucune mutation** |
| Diagnostic UAT | Classe **A/B** (+ **C** si path exécuté) : intention reconnue, hedge LLM, **zéro** `effect_attempt` 2026-11-22 ; gate historique `documentEffectForAck.status===AVAILABLE` bloquait publish-existing |
| Correctifs | publish-existing + WRITE-off restitution Nora ; chrome hero unique ; microcopy ; Infos popover ; Intégrations 11.06 structure |
| Tests | unit restitution/target + tsc PASS ; PG/Playwright LIVE **non** déclarés équivalents SCRIPTED |
| Push projet | **NONE** |
| Cutover RECETTE | **NOT EXECUTED** — GO Morris SHA-specific requis |
| Verdict | **DELIVERY READY WITH RESERVES** (G5 Figma runtime + WRITE sandbox hors mandat) |

## delivery_id: DELIV-2026-11-21-ENSEMBLE08-RECETTE-CUTOVER

| Field | Value |
| --- | --- |
| Date | 2026-11-21 ≈ 21:02 CET |
| Macro-lot | Ensemble 08 — cutover RECETTE existante E07 |
| Type | EVOL / MISE À DISPOSITION · CRITICAL · **NO RELEASE** |
| GO Morris | SHA `98185598` · BUILD `1xEbvCdTAX6ht262w4oKF` |
| Avant | E07 `@5ad8fa57` / `BtZP6qDx5oAw8jwPQSEhc` |
| Après | E08 servi HTTP `<!--1xEbvCdTAX6ht262w4oKF-->` · service `ml4d-ux004` |
| DB | `sfia_next_recette_ml4` préservée · projects 26 inchangé · +sessions/messages smoke |
| Backup | immédiat + restore proof isolée PASS |
| Playwright SCRIPTED on RECETTE | 3 FAIL (attendu LIVE/REAL) |
| Smoke API/surfaces | PASS (Pilot A test login) |
| G5 | NOT PROVEN — Morris UAT |
| Push projet | **NONE** |
| Verdict | **RECETTE AVAILABLE — MORRIS UAT REQUIRED** |

## delivery_id: DELIV-2026-11-21-ENSEMBLE08-CANDIDATE-FREEZE-RECETTE-PREP

| Field | Value |
| --- | --- |
| Date | 2026-11-21 (Europe/Paris) |
| Macro-lot | Ensemble 08 — freeze candidat + préparation évolution RECETTE E07 |
| Type | EVOL / CRITICAL · **NO RELEASE** |
| Base | `origin/main` `a12f89a1` · branche `feat/next-ensemble08-git-publications-nora` |
| Prior handoff | `19bd0099` |
| Candidate SHA | `010d59ddc9201a1a3afcf58083da3df91f97a30f` |
| TREE | `1c70839facb7fbc799980c585ce8bfba51cdb5d6` |
| BUILD_ID | `1xEbvCdTAX6ht262w4oKF` |
| Build worktree | `sfia-workspace-next-ml4d-ensemble08-recette-build-98185598` |
| RECETTE runtime observé | E07 `@5ad8fa57` · BUILD `BtZP6qDx5oAw8jwPQSEhc` · port 3200 · DB `sfia_next_recette_ml4` préservée |
| Backup PG | `ml4d-e07-pre-e08-cutover-20261121T193852Z-from-5ad8fa57.sql.gz` |
| Cutover | **NOT EXECUTED** — GO SHA-specific requis |
| Matrice A/B/S | Totaux corrigés 12 / 17 / 10 / 2 (=41) |
| Push projet | **NONE** |
| Verdict | **CANDIDATE FROZEN — RECETTE GO REQUIRED** |

## delivery_id: DELIV-2026-11-21-ENSEMBLE08-TECHNICAL-EXIT-RECETTE-PREFLIGHT

| Field | Value |
| --- | --- |
| Date | 2026-11-21 (Europe/Paris) |
| Macro-lot | Ensemble 08 — finalisation technique et préparation RECETTE |
| Type | EVOL CORRECTIF / CRITICAL · **NO RELEASE** |
| Base | `origin/main` `a12f89a1` · branche `feat/next-ensemble08-git-publications-nora` |
| HEAD | `a12f89a1` (worktree dirty — candidate SHA **NOT AVAILABLE**) |
| Prior handoff | `6492013e` |
| E08-S03 | Fermé : `incompleteCoverage`/`matchedCount` au niveau fournisseur (REAL+SCRIPTED) ; plus de complete=true après troncature silencieuse |
| Matrice A/B/S | 41/41 qualifiés (`matrice-couverture-acceptation-a-b-s.md`) |
| ENV-01 | Préflight only (`env01-recette-preflight.md`) — pas de déploiement |
| Tests | `git-refs-coverage-s03` 19 PASS · tsc PASS · suites E08 ciblées (voir pack) |
| Nora LIVE | **NOT PROVEN** |
| GitHub REAL WRITE/MERGE | **NOT PROVEN** / hors mandat |
| G5 | **NOT PROVEN** — différé RECETTE Morris |
| Revue / handoff | Review Pack FULL + L3 publish-in-cycle |
| Push projet | **NONE** |
| Verdict candidat | **DELIVERY READY WITH RESERVES** |

## delivery_id: DELIV-2026-11-21-ENSEMBLE08-EXIT-QUALIFICATION

| Field | Value |
| --- | --- |
| Date | 2026-11-21 |
| Macro-lot | Ensemble 08 — sortie conformité résiduelle et preuves |
| Type | EVOL CORRECTIF / CRITICAL · **NO RELEASE** |
| Base | `origin/main` `a12f89a1` · branche `feat/next-ensemble08-git-publications-nora` |
| Prior handoff | `08927c38` |
| E08-S01 | conditions ouvertes → CONDITION_OPEN, zéro effet |
| E08-S02 | routage via qual durable ; plus de gate verb-list obligatoire |
| E08-S03 | recherche branche `refPrefix` + résolution exacte |
| E08-S04 | `prStatusKind` / label historique honnête |
| E08-S05 | Review Pack = contenu final exact (empreintes) |
| G5 | à qualifier runtime / sinon NOT PROVEN |
| Push projet | **NONE** |

## delivery_id: DELIV-2026-11-21-ENSEMBLE08-FINAL-CONVERGENCE

| Field | Value |
| --- | --- |
| Date | 2026-11-21 |
| Macro-lot | Ensemble 08 — convergence finale (Nora/merge, Git contracts, UX Figma, preuves) |
| Type | EVOL / CRITICAL · **NO RELEASE** |
| Base | `origin/main` `a12f89a1` · branche `feat/next-ensemble08-git-publications-nora` |
| Prior handoff | `37c0dc81` |
| A1–A3 | qualification merge durable `d7.merge_publication` · cible dépôt+PR · contradiction same-PR fail-closed |
| B1–B5 | `normalizeGitReadPath` · refs `incompleteCoverage` · binaire non rendu · projection MERGE via tentative distincte |
| C1–C3 | publications 30/70 · détails agrandis · confirmation déconnexion 11.07 |
| Tests | unit merge/path/pubs PASS · PG merge-security **3/3 PASS** · tsc PASS |
| G5 Figma runtime | **NOT PROVEN** (pas de captures navigateur F2 ce cycle) |
| GitHub REAL mutation | **NOT PROVEN** / hors mandat |
| Push projet | **NONE** |
| Verdict candidat | **DELIVERY READY WITH RESERVES** |

## delivery_id: DELIV-2026-11-21-ENSEMBLE08-MERGE-AUTHORITY-SECURITY

| Field | Value |
| --- | --- |
| Date | 2026-11-21 |
| Macro-lot | Ensemble 08 — correctif CRITICAL sécurisation merge conversationnel |
| Type | CORRECTIVE / CRITICAL · **NO RELEASE** |
| Base | `origin/main` `a12f89a1` · branche `feat/next-ensemble08-git-publications-nora` |
| Prior handoff | `eebaeeda` |
| P0-M01 | négation/hypothèse → aucun prepare/authorize/dispatch |
| P0-M02 | PR explicite liée à publication documentaire exacte (pas latest) |
| P0-M03 | HumanDecision merge + conversationalProvenance liée au plan |
| Tests | unit merge guards PASS · PG conversation-merge-security **3/3 PASS** |
| REAL mutation | **NOT PROVEN** / hors mandat |
| Push projet | **NONE** |
| Verdict candidat | **DELIVERY READY WITH RESERVES** |

## delivery_id: DELIV-2026-11-21-ENSEMBLE08-CORRECTIVE-P0P1-G5-REAL

| Field | Value |
| --- | --- |
| Date | 2026-11-21 |
| Macro-lot | Ensemble 08 — cycle correctif intégré (P0/P1, Nora merge, Figma L2, Playwright, REAL allowlist) |
| Type | CORRECTIVE / CRITICAL · **NO RELEASE** · Gate C OPEN |
| Base | `origin/main` `a12f89a1` · branche `feat/next-ensemble08-git-publications-nora` (local only) |
| Prior handoff | `74528b81` (FULL §7.2) — pack mono-cycle réinitialisé puis republier |
| P0 | branch hint « du/de » · merge SHA ≠ HEAD · provenance USER persistée |
| P1 | stale async · attach explicite · truncation >200 AMBIGUOUS · pubs D8 non-live |
| Nora | refuse → no PREPARED · `admitConversationalMergeMandate` |
| REAL multi-repo | allowlist `GITHUB_APP_ALLOWED_REPOS` (owner-bound, no allow-all) |
| Figma | L2 11.03 metadata · G5 runtime **NOT PROVEN** |
| Tests | unit **743 PASS** · mission-continuity PG **10 PASS** · git-collaboration PG **93 PASS** · Playwright E08 surface **2 PASS SCRIPTED** · tsc/build PASS |
| REAL mutation | **NOT PROVEN** (pas de GO sandbox) |
| Push projet | **NONE** |
| Verdict candidat | **DELIVERY READY WITH RESERVES** |

## delivery_id: DELIV-2026-11-21-ENSEMBLE08-GIT-PUBLICATIONS-NORA

| Field | Value |
| --- | --- |
| Date | 2026-11-21 |
| Macro-lot | Ensemble 08 — Dépôts Git, publications, conduite Nora |
| Type | EVOL / Delivery CRITICAL · **NO RELEASE** · Gate C OPEN |
| Base | `origin/main` `a12f89a1` (annoncé `1dd1a8ec` +2 : Journal nav PR #689) |
| Branche | `feat/next-ensemble08-git-publications-nora` (local only — **no project push**) |
| Capacité A | tree API · publications projection · `GitRepositoriesSurface` · multi-liens |
| Capacité B | mandat conversationnel D6 → `authorizePublication` · `list_git_directory` Nora |
| Merge REAL | code path documentary + SHA (non exercé END-TO-END REAL ce cycle) |
| Figma | L0/L1 + PNG SHA page 11 · G5 runtime **NOT PROVEN** |
| Tests | unit 725 PASS · mission-continuity PG 10 PASS · git-collaboration filtré 24 PASS · build PASS |
| Push projet | **NONE** |
| Verdict candidat | **DELIVERY READY WITH RESERVES** — supersédé par cycle correctif ci-dessus |

## delivery_id: DELIV-2026-11-21-ENSEMBLE07-PR687-SAS06-RESPONSIVE-CI

| Field | Value |
| --- | --- |
| Date | 2026-11-21 |
| Macro-lot | Ensemble 07 — remédiation CI PR #687 · SAS06 responsive |
| Type | CORRECTIVE / QA / CI / GIT · **NO RELEASE** · Gate C OPEN |
| Parent tip avant correctif | `8b256c72…` (run CI `44902434109` **CANCELLED** Morris — non FAIL fonctionnel) |
| Cause | CTA « Accéder » hors viewport @1280×720 ; `min(124px,8vh)` dérivait aussi le padding desktop (−46px @970h) |
| Correctif | `clamp(16px, calc(100vh − 726px − 24px), 124px)` + carte 702×726 avec `maxHeight` ; overlay/card scrollables |
| Preuves locales | `sas06-responsive-viewports` 2 PASS · `g4-b1-b4` PASS · `ensemble04-cp01-cp02` PASS · tsc PASS |
| F2 desktop | padTop 124 · card 702×726 · tol ≤2 @1680×970 |
| Push | branche `sfia/next-ensemble07-git-integration` · PR #687 |
| RECETTE / UX 11/11 | **non mutés** · UAT `5ad8fa57` reste ancêtre |
| Follow-up | d2-ack sans popup ACK-lost · PilotagePanel E2E-only (`NEXT_PUBLIC_STUDIO_E2E`) · ml3/journal/CR-02 prouvés localement |
| CI final | run `44908228223` · HEAD `957737c3` · Playwright + Required Gate **SUCCESS** |
| Verdict | **ENSEMBLE 07 — PR #687 CI GREEN — SAS06 RESPONSIVE VERIFIED — DOCUMENTATION ALIGNED — READY FOR INDEPENDENT MERGE REVIEW** |

## delivery_id: DELIV-2026-11-21-ENSEMBLE07-ACQUIS-PANELS-50-50

| Field | Value |
| --- | --- |
| Date | 2026-11-21 |
| Macro-lot | Ensemble 07 — correctif final UX Acquis / À clarifier 50/50 + RECETTE |
| Type | CORRECTIVE / UX / QA / RECETTE · **NO RELEASE** · Gate C OPEN |
| Parent | `09a935bc…` / tree `5809a0bb…` |
| Propriétaire | `TrajectoryBoard` row `trajectory-cycle-knowledge-row` — `minmax(0,640fr) minmax(0,646fr)` + gap 24 · `min-w-0` · wrap |
| F2 | 09.02 / 09.09 · acquis≈639 / clarifier≈645 / gap 24 · tol≤2 · preuves `.tmp-sfia-review/ensemble07-acquis-panels-fix/` |
| UAT Morris | Acceptation 21/11 avec réserve unique ; réserve **techniquement levée** après F2 + RECETTE |
| Push projet | **NONE** |
| Verdict | **ENSEMBLE 07 — MORRIS UAT ACCEPTED — FINAL UX RESERVE TECHNICALLY CLEARED — RECETTE UPDATED — READY FOR GIT INTEGRATION REVIEW** |

## delivery_id: DELIV-2026-11-21-ENSEMBLE07-FIGMA-PAGE10-EXPERIMENT

| Field | Value |
| --- | --- |
| Date | 2026-11-21 |
| Macro-lot | Ensemble 07 — Page 10 Figma expérimentation → Runtime → RECETTE |
| Type | EVOL / UX / QA / DEPLOY · **NO RELEASE** · Gate C OPEN |
| Parent | `ce03f5a7…` / tree `bd9077d5…` |
| Methodo | v1.1 `@ a4516496` blob `3efe8807` (docs branch, non mergée main) |
| Figma | Page 10 `1069:100` · 11 frames · shell instance `1073:2` |
| Preuves | `.tmp-sfia-review/ensemble07-page10-experiment/` |
| F2 critiques | **40/40 PASS** (Δ0) · 09.10 analyzing **exercé** (HOLD DEV) |
| UX | Acquis/À clarifier toujours présents · suite envisagée = forecast · markers SVG |
| Tests | unit 34 PASS · PG E07 15 PASS · tsc PASS · build PASS |
| RECETTE | bascule LaunchAgent `ml4d-ux004` (voir handoff) |
| Push projet | **NONE** |
| Verdict | **ENSEMBLE 07 — FIGMA PAGE 10 / RUNTIME ALIGNED — 11/11 VERIFIED — RECETTE DEPLOYED — MORRIS UAT REQUIRED** |

## delivery_id: DELIV-2026-11-21-ENSEMBLE07-FIGMA-RUNTIME-UX-CYCLE8-FINAL

| Field | Value |
| --- | --- |
| Date | 2026-11-21 |
| Macro-lot | Ensemble 07 — Cycle 8 final Figma→Runtime + deploy RECETTE |
| Type | EVOL / UX / CORRECTIVE / DELIVERY / DEPLOY · **NO RELEASE** · Gate C OPEN |
| Parent | `c500df9c…` / tree `3794e344…` |
| Layout | shell `data-project-figma-layout` · header 70 · hero Figma native · y panels **287** |
| CKI | editorial corpus + display objectif métier (pas instruction OPEN) |
| SAS06 | modal 702×726 + SVG natifs `public/figma/sas06/` |
| F2 | 13/13 examinés · panneaux critiques 09.01/05/06/11 w/h/y ≤2 px |
| Tests | unit 31 PASS · PG E07 15 PASS · tsc PASS · build PASS |
| RECETTE | bascule LaunchAgent `ml4d-ux004` vers candidat final (voir handoff) |
| Push projet | **NONE** |
| Verdict | **ENSEMBLE 07 — FIGMA/RUNTIME QUALIFIED — CORRECTED CANDIDATE DEPLOYED TO RECETTE — TECHNICAL SMOKE PASS — MORRIS FINAL UAT REQUIRED** |

## delivery_id: DELIV-2026-11-21-ENSEMBLE07-FIGMA-RUNTIME-UX-CYCLE8

| Field | Value |
| --- | --- |
| Date | 2026-11-21 |
| Macro-lot | Ensemble 07 — Cycle 8 convergence UX Figma → Runtime (intermédiaire) |
| Type | EVOL / UX / CORRECTIVE · **NO RELEASE** · Gate C OPEN |
| Parent gel | `c500df9c…` / tree `3794e344…` (arbre local modifié) |
| Verdict | **FIGMA TO RUNTIME PARTIAL** — supersédé par FINAL |

## delivery_id: DELIV-2026-11-21-ENSEMBLE07-LOCAL-GIT-FREEZE-CORRECTIVE

| Field | Value |
| --- | --- |
| Date | 2026-11-21 |
| Macro-lot | Ensemble 07 — gel Git local du correctif continuité (post-QA concurrence) |
| Type | INC / gel candidat DEV · **NO RELEASE** · Gate C OPEN |
| Parent | `6ecdb987ee867a04ff816b699eb8870ac200db0a` (RECETTE figée immuable) |
| Branche | `sfia/next-ensemble07-projet-trajectoire-delivery` |
| QA-FINAL-01 | Course GET A/B : barrières + marqueurs ; rail URL effect appelle `refreshDurablePilotage` |
| Tests gel | tsc PASS · unit **706** · PG **525** · browser continuity **7** · parcours-af **7 PASS / 2 SKIP** · build PASS |
| LIVE / RECETTE | NOT RUN / non mutée (`:3200` HTTP 200 RO) |
| Push projet | **NONE** |
| Verdict | **ENSEMBLE 07 — LOCAL GIT CANDIDATE FROZEN — MORRIS RECETTE GATE REQUIRED** |

## delivery_id: DELIV-2026-11-21-ENSEMBLE07-FINAL-QA-CONSOLIDATION

| Field | Value |
| --- | --- |
| Date | 2026-11-21 |
| Macro-lot | Ensemble 07 — consolidation QA finale avant gel Git |
| Type | INC / QA corrective · **NO RELEASE** · Gate C OPEN |
| QA-01 | Guard `shouldApplyDurableRefresh` **avant** setState ; Playwright race stale GET |
| QA-02 | CKI UI strict (`trajectory-cki-id` / absent) ; matrice Trajectoire n'occulte plus le parcours si ACTIVE |
| QA-03 | Second OPEN corrélé au tour assistant (messageId ↔ turnProjection.pilotageEffect) |
| CONFLICT/UNKNOWN | UNIT DETERMINISTIC ; BROWSER NOT RUN (déclaré) |
| Tests | unit 706 PASS · PG 525 PASS · browser continuity 7 PASS · parcours-af 7/2 · build PASS |
| Verdict | **ENSEMBLE 07 — DEV FINAL QA QUALIFIED WITH RESERVES — MORRIS ARBITRATION REQUIRED** |

## delivery_id: DELIV-2026-11-21-ENSEMBLE07-BROWSER-CONTINUITY-QUALIFICATION

| Field | Value |
| --- | --- |
| Date | 2026-11-21 |
| Macro-lot | Ensemble 07 — qualification navigateur du correctif continuité pilotage |
| Type | INC / QA incrément · **NO RELEASE** · Gate C OPEN |
| Worktree | même arbre DEV local non commité · parent RECETTE `6ecdb987` |
| Preuves | BROWSER-01…06 Playwright `:3101` / `sfia_next_e2e` · fixture `cycleType=cadrage` · captures `.tmp-sfia-review/ensemble07-browser-evidence/` |
| Correctifs QA | `listTurnProjections` expose `pilotageEffect` · `refreshDurablePilotage` recharge projection complète |
| Tests | unit 702 PASS · PG 525 PASS · tsc PASS · browser continuity 6 PASS · LIVE NOT RUN |
| RECETTE | non mutée |
| Verdict | **ENSEMBLE 07 — DEV BROWSER QUALIFIED WITH RESERVES — MORRIS ARBITRATION REQUIRED** |

## delivery_id: DELIV-2026-11-21-ENSEMBLE07-GOVERNED-PILOTAGE-CONTINUITY-CORRECTIVE

| Field | Value |
| --- | --- |
| Date | 2026-11-21 |
| Macro-lot | Ensemble 07 — continuité du pilotage gouverné (correctif post-UAT Equip'Campus) |
| Type | INC / correctif fonctionnel intégré · **NO RELEASE** · Gate C OPEN |
| Worktree | `sfia-wt-ensemble07-projet-trajectoire-20261120` · branche `sfia/next-ensemble07-projet-trajectoire-delivery` · HEAD parent figé RECETTE `6ecdb987` (arbre DEV non commité) |
| IN | UAT-10 normalize cycleType · UAT-11 restitution post-effet · UAT-08/09 catalogue Nora · UAT-02 filtre messages techniques · UAT-12 sync surfaces · UAT-06 taxonomie concernée |
| OUT | Figma polish · mutation RECETTE · push projet · LIVE fournisseur · migration DB |
| Tests | unit 702 PASS · PG 525 PASS · tsc PASS · OPEN `cadrage`→CADRAGE PG PROVEN · LIVE NOT RUN — GATE REQUIRED |
| RECETTE | inchangée (`:3200` / BUILD `armX_D1HJzN6q-4MuDpYv` / SHA `6ecdb987`) |
| Verdict | **ENSEMBLE 07 — DEV CORRECTIVE QUALIFIED WITH GOVERNED RESERVES — MORRIS ARBITRATION REQUIRED** |


## delivery_id: DELIV-2026-11-20-ENSEMBLE07-FUNCTIONAL-STABILIZATION-CANDIDATE

| Field | Value |
| --- | --- |
| Date | 2026-11-20 |
| Macro-lot | Ensemble 07 — stabilisation fonctionnelle/technique avant RECETTE |
| Type | EVOL corrective · **NO RELEASE** · Gate C OPEN |
| P0 | P0-01 fence D5 in-TX · P0-02 resume assistantContent · P0-04 legacy expected flag (016) · P0-05 ensure-before-continue |
| FIX | FIX-04 fingerprint · FIX-07 validateStructuredForecast · FIX-08 RETAIN resolve PROPOSED · FIX-11 docs SAVING |
| Tests | PG 15 PASS · unit E07 10 PASS · tsc PASS · ml3 smoke PASS · E2E browser NOT RUN this cycle |
| UX | **GELÉ** — revue visuelle Morris en RECETTE (hors mandat) |
| Réserves | LIVE Nora NOT PROVEN · GO browser E2E NOT PROVEN · FIX-03 pas de worker autonome · full suite E2E/build NOT RUN |
| Verdict | **DEV STABILIZED WITH GOVERNED RESERVES — MORRIS ARBITRATION REQUIRED** |


## delivery_id: DELIV-2026-11-20-ENSEMBLE07-HIGH-FIDELITY-CANDIDATE

| Field | Value |
| --- | --- |
| Date | 2026-11-20 |
| Macro-lot | Ensemble 07 — haute fidélité + P0 fencing TOCTOU |
| Type | EVOL corrective · **NO RELEASE** · Gate C OPEN |
| P0 | FIX-01 fencing write-point · FIX-02 message identity · FIX-05 missing-op lock · SAS modal capture |
| Tests | PG 12 PASS · unit 7 PASS |
| UX | FIGMA TO RUNTIME PARTIAL · modal SAS capturée |
| Réserves | LIVE Nora NOT PROVEN · GO convers. browser NOT PROVEN · FIX-03 worker non introduit |
| Verdict | READY WITH GOVERNED RESERVES / FIGMA TO RUNTIME PARTIAL |


## delivery_id: DELIV-2026-11-20-ENSEMBLE07-FINAL-CONVERGENCE-CANDIDATE

| Field | Value |
| --- | --- |
| Date | 2026-11-20 |
| Macro-lot | Ensemble 07 — Projet/Trajectoire convergence finale (3e passe) |
| Type | EVOL corrective · **NO RELEASE** · Gate C OPEN |
| Worktree | `sfia-wt-ensemble07-projet-trajectoire-20261120` · branche `sfia/next-ensemble07-projet-trajectoire-delivery` @ `e36fd8b` (non poussée) |
| P0 | COR-01 reopen/missing-op · COR-03 publish order · COR-04 effect fencing · SAS timers 400/900 retirés |
| Preuves | Figma 13/13 refs MCP · runtime captures distinctes 13 états · PG 10 PASS · unit E07 7 PASS |
| Réserves | LIVE Nora NOT PROVEN · GO conversationnel browser NOT PROVEN · UX PARTIAL · SAS popup live capture incomplete |
| Verdict | **READY WITH GOVERNED RESERVES** / **FIGMA TO RUNTIME PARTIAL** |
| Gates non acquis | Gate C, UAT Morris, STABLE, release, push projet |


## delivery_id: DELIV-2026-11-20-ENSEMBLE06-POST-MERGE-CI-VERIFIED

| Field | Value |
| --- | --- |
| Date | 2026-11-20 |
| Macro-lot | Ensemble 06 — Journal V4 + Bibliothèque Documents ; clôture de l'intégration Git |
| Type | Synchronisation documentaire factuelle post-merge · **NO RELEASE** |
| Autorité | Morris : UAT Journal (19/11), UAT Documents et Ensemble 06 (20/11), GO MERGE PR #683, puis GO de synchronisation documentaire |
| PR et merge | [#683](https://github.com/mcleland147/sfia-workspace/pull/683) **MERGED** par merge commit `f3ee3c5e6f1d1f480e8944567bde763c2ad79c0f` sur `main` |
| Parents vérifiés | `d3d199adb782462b93467934f5f1e8a0c98fb492` + `121a2e38081b2ab2b8f42308d35d664dea4e495a` |
| Code UAT et intégrité | `7a13d7deec488bf62881eec11b5658c45c02c5b0` ; `web/src` tree `4e5e87f5af6e16dbacc6f2218c811b6deabe411b` **préservé sur main** |
| CI pré-merge | [Next CI #44722295427](https://github.com/mcleland147/sfia-workspace/actions/runs/44722295427) PASS sur `121a2e38…` : 680 unitaires, 510 PostgreSQL, 83 Playwright FAKE PASS / 3 SKIPPED |
| CI post-merge | [Next CI #44727223721](https://github.com/mcleland147/sfia-workspace/actions/runs/44727223721) **SUCCESS** sur `f3ee3c5e…` (Build/Validate + Required Gate PASS) |
| Review Pack | [Cycle 14 FULL immuable](https://github.com/mcleland147/sfia-workspace/blob/a87e0efd918bb3aef0bd7b38dffc22f558982a6a/sfia-review-handoff/ensemble-06-cycle14-ci-pg-chatgpt-review-FULL.md) ; historique L3 vérifié |
| RECETTE | `http://127.0.0.1:3200` / BUILD `t4pjnrn3wGVHZEjhiw6yH` ; **non promue**, état runtime actuel non inspecté ici |
| Réserves maintenues | DOC-TECH-15/16 ; Journal R-01…R-11 ; J-C13 Option B ; Sas KNOWN GAP ; F2 et Nora LIVE/REAL non exhaustifs |
| Verdict | **GIT INTEGRATION COMPLETE / POST-MERGE CI VERIFIED / UAT MORRIS ACCEPTED WITH GOVERNED RESERVES** |
| Gates non acquis | Gate C, R6, STABLE, release, ADOPTED ; aucun changement produit ou migration dans cette mise à jour documentaire |


## delivery_id: DELIV-2026-11-20-ENSEMBLE06-UAT-GIT-CONSOLIDATION

| Field | Value |
| --- | --- |
| Date | 2026-11-20 |
| Macro-lot | Ensemble 06 — consolidation Git après UAT Morris |
| Type | Cycle 13 Critical · Git Integration / Doc · **NO RELEASE** |
| GO Morris | UAT ACCEPTED WITH GOVERNED RESERVES · commit/push branche · Draft PR · **MERGE INTERDIT** |
| Code recetté | `7a13d7deec488bf62881eec11b5658c45c02c5b0` · tree `2bb984969be6597b76baddb7a3c724ef8dcf22fa` · web `e61a98f4…` |
| Tip pré-docs | `aa568cfab37bec1922b2a6886c621dc7d9d37088` · BUILD `t4pjnrn3wGVHZEjhiw6yH` |
| Base main | `d3d199adb782462b93467934f5f1e8a0c98fb492` |
| Docs | PV UAT blob `e08c7b6c…` · PV Journal `dbc1ba8e…` · contrats/matrices blobs exacts · tip Roadmap 20/11 · as-built combiné |
| Tree web | **inchangé** vs code recetté (doc-only consolidation) |
| RECETTE | `http://127.0.0.1:3200` préservée |
| Réserves | DOC-TECH-15/16 · Journal R-01…R-11 · Sas KNOWN GAP · LIVE/REAL non globale |
| Verdict | voir PR Draft + Review Pack Cycle 13 |

## delivery_id: DELIV-2026-11-20-ENSEMBLE06-JOURNAL-DOCS-RECETTE

| Field | Value |
| --- | --- |
| Date | 2026-11-20 ~01:30 CET |
| Macro-lot | Ensemble 06 — intégration Bibliothèque Documents dans RECETTE Journal V4 |
| Type | Cycle 08 Delivery / Intégration / Mise en recette · **NO RELEASE** · **NO PRODUCT PUSH** |
| GO Morris | Continuité Ensemble 06 · même RECETTE `:3200` · Journal V4 accepté + Documents |
| Base Journal | `5f6e2f3860993acd35d176f60e6a7f0ca69d3a3d` |
| Source Documents | WT dirty sur `6516c7b56ec61bd72943ae0d26e625bf21139d4e` (+ P0/F1–F5) |
| Candidate branch | `sfia/next-ensemble06-journal-docs-recette-20261120` (local only) |
| HEAD | `7a13d7deec488bf62881eec11b5658c45c02c5b0` · tree `2bb984969be6597b76baddb7a3c724ef8dcf22fa` · BUILD `yZFSZj_l8dncTBQcWdP4c` |
| Merge | 3-way Journal∩Documents · TAKE_DOCS hors conflit · TravailViewer/NoraConversation fixes intégration |
| DB | `sfia_next_recette_ml4` @:5434 · **aucune migration structurante** · 014 déjà appliquée |
| Backup | `.tmp-sfia-review/recette-backup-20261120T001915Z/` · rollback code → `5f6e2f38` |
| Tests | tsc · unit docs+journal · PG docs+journal · e2e docs 08/nora/p0 · e2e journal-v4-parcours |
| Verdict Cursor | voir manifeste + Review Pack |


## delivery_id: DELIV-2026-11-19-LIVE-PROSE-SOFT-TARGET-2000

| Field | Value |
| --- | --- |
| Date | 2026-11-19 ~19:50 CET |
| Macro-lot | Ensemble 05+06 — anti-UNKNOWN schéma LIVE prose |
| Type | Cycle 8 Delivery · Critical · **NO RELEASE** · **NO PRODUCT PUSH** |
| GO Morris | Soft target (= anciens max) + hard max 2000 sur prose secondaire · cutover RECETTE `:3200` |
| Fix | `LIVE_PROSE_HARD_MAX` · instructions Nora cibles · IDs/labels UI inchangés |
| HEAD | `d3950948` · tree `926c3822` · BUILD `2HWeuv_daXJXjd5PstRO` |
| Parent | notes-2000 `98225104` / BUILD `b48Kw86lEVMh4Ph_sVyZ` |
| Counters | projects=24 · messages=610 · conversations=197 · knowledge_subjects=6 **COUNTERS_OK** |
| Rollback | `ROLLBACK-TO-98225104.sh` + dump `ml4d-e06-journal-20261119-pre-d3950948` |
| Verdict Cursor | cutover PASS |

## delivery_id: DELIV-2026-11-19-NORA-NOTES-2000-UNKNOWN

| Field | Value |
| --- | --- |
| Date | 2026-11-19 ~19:35 CET |
| Macro-lot | Ensemble 05+06 — correctif UNKNOWN schema (notes) |
| Type | Cycle 8 Delivery · Critical · **NO RELEASE** · **NO PRODUCT PUSH** |
| GO Morris | Forensic DEV + fix + cutover RECETTE `:3200` |
| Cause | LIVE Zod `intents.0.parameters.notes` Too big ≤400 sur formalisation décision CampusNova |
| Fix | `notes` max 400→2000 · instruction Nora notes courtes · diag `cause_chain` |
| HEAD | `98225104` · tree `00f6edb1` · BUILD `b48Kw86lEVMh4Ph_sVyZ` |
| Parent | consolidation `02e24e42` / BUILD `7yhVJFP0_Bm4cYc62Bo7` |
| Counters | projects=24 · messages=610 · conversations=197 · knowledge_subjects=6 **COUNTERS_OK** |
| Rollback | `ROLLBACK-TO-02e24e42.sh` + dump `ml4d-e06-journal-20261119-pre-98225104` |
| Verdict Cursor | cutover PASS · UAT Morris = retester prompt décision CampusNova |

## delivery_id: DELIV-2026-11-19-JOURNAL-CONSOLIDATION-V4

| Field | Value |
| --- | --- |
| Date | 2026-11-19 ~19:15 CET |
| Macro-lot | Ensemble 06 — Journal V4 dernier correctif consolidation |
| Type | Cycle 8 Delivery Correctif · Critical · **NO RELEASE** · **NO PRODUCT PUSH** |
| GO Morris | Synthèse absente sur sujet existant · densité acquis/synthèse/ouverts · CTA agrandi · sources · focusLock |
| Cause | `writeSubjectSummary` seulement sur intent SUBJECT — ACQUIS seuls n'ouvraient pas de révision |
| Scope | composeSubjectSummaryFromCurrentKnowledge · journal-editorial (client-safe) · bullets + overflow · aside sources · focus suppress sticky · non-stream Nora (héritage) |
| CampusNova | aucune mutation SQL / backfill — synthèse se met à jour à la prochaine capitalisation significative |
| Docs | as-built E06 descriptif · matrice v0.7 lecture seule |
| Verdict Cursor | voir cutover + Review Pack |

## delivery_id: DELIV-2026-11-19-JOURNAL-LIVING-MEMORY-V4

| Field | Value |
| --- | --- |
| Date | 2026-11-19 ~18:00 CET |
| Macro-lot | Ensemble 06 — Journal V4 mémoire vivante / provenance / nav / contradictions |
| Type | Cycle 8 Delivery Correctif · Critical · **NO RELEASE** · **NO PRODUCT PUSH** |
| GO Morris | Correctif RECETTE CampusNova (synthèse, acquis, sources, ancrage, contradictions) |
| Parent | `6457bc8e` pending TURN_IN_PROGRESS |
| Scope | synthèse révisable sur sujet existant · supersession acquis · provenance Pilote+Nora · SourceChip Figma · deep-link Journal→Travail prioritaire · heuristique contradictions |
| CampusNova | aucune mutation SQL / backfill / LIVE auto — correctif sur nouvelles contributions + projection |
| Docs | as-built E06 descriptif · matrice v0.7 lecture seule |
| Verdict Cursor | voir cutover + Review Pack |

## delivery_id: DELIV-2026-11-19-PENDING-TURN-IN-PROGRESS

| Field | Value |
| --- | --- |
| Date | 2026-11-19 ~17:20 CET |
| Macro-lot | Ensemble 05+06 — correctif reconcile pending |
| Type | Cycle 8 Delivery · Critical · **NO RELEASE** |
| GO Morris | Ne plus mémoriser clé orpheline sur TURN_IN_PROGRESS ; recover depuis fil ; cutover RECETTE |
| Parent | `758d2267` knowledgeStatement 5000 |
| Verdict Cursor | voir cutover |

## delivery_id: DELIV-2026-11-19-KNOWLEDGE-STATEMENT-5000

| Field | Value |
| --- | --- |
| Date | 2026-11-19 ~17:10 CET |
| Macro-lot | Ensemble 05+06 — correctif UNKNOWN schema |
| Type | Cycle 8 Delivery · Critical · **NO RELEASE** · **NO PRODUCT PUSH** |
| GO Morris | Plafond `knowledgeStatement` 500→5000 + cutover RECETTE `:3200` |
| Cause | DEV LIVE: `intents.N.parameters.knowledgeStatement` Too big ≤500 |
| Parent | `d3017338` gel E05 / Journal quality |
| Verdict Cursor | voir cutover |

## delivery_id: DELIV-2026-11-19-E05-FREEZE-JOURNAL-QUALITY

| Field | Value |
| --- | --- |
| Date | 2026-11-19 ~16:40 CET |
| Macro-lot | Ensemble 05+06 — gel grammaire visuelle + qualité Journal + UNKNOWN forensic |
| Type | Cycle 8 Delivery · Critical · **NO RELEASE** · **NO PRODUCT PUSH** |
| GO Morris | Bypass E05 (code préservé) · restitution texte · synthèse/acquis/refs/hauteurs · cutover RECETTE `:3200` |
| Parent | capitalisation `4c49f717` / tree `73efb65d` ; RECETTE BUILD `XOSTMrVvPzbd42ylsUL6Q` |
| Scope | `E05_VISUAL_COMPOSITION_FROZEN` · omit LIVE visual schema · D4 summary wiring · editorial compact · provenance excerpts · focus retry · hierarchy CSS |
| UNKNOWN | PROUVÉ schema/output invalid type stream_drain ; token overflow NON PROUVÉ |
| Docs | as-built E05/E06 descriptifs · matrice v0.7 lecture seule |
| Verdict Cursor | voir Review Pack |


## delivery_id: DELIV-2026-11-19-JOURNAL-D3-D4-CAPITALISATION

| Field | Value |
| --- | --- |
| Date | 2026-11-19 ~14:45 CET |
| Macro-lot | Ensemble 06 — restauration capitalisation Nora → D4 |
| Type | Cycle 8 Delivery · Critical · **NO RELEASE** · **NO PRODUCT PUSH** |
| GO Morris | Correctif conduction D3 + tests fake + cutover RECETTE `:3200` |
| Parent | gel UX `3fc8af5f` / HEAD docs `b9a0c9c3` ; diagnostic handoff `3fac39c1` |
| Scope | QUALIFICATION_INSTRUCTIONS mémoire · REQUEST_EFFECT borné · OBS knowledge_proposals · tests unit/PG |
| Docs | matrice v0.7 lecture seule · as-built mis à jour |
| Verdict Cursor | voir Review Pack |


## delivery_id: DELIV-2026-11-19-JOURNAL-V4-FINAL-RECETTE

| Field | Value |
| --- | --- |
| Date | 2026-11-19 ~13:30 CET |
| Macro-lot | R5 / ML4D / Ensemble 06 — Journal V4 final UX + RECETTE |
| Type | Cycle 8 Delivery · Critical · **NO RELEASE** · **NO PRODUCT PUSH** |
| GO Morris | Correctif libellés/liserés/empty + cutover RECETTE `:3200` |
| Parent | `6c658f91` pixel cycle ; RECETTE préflight à vérifier (dérive ML3 observée sur :3200) |
| Scope | COPY Figma exact · C09 liserés · C10 empty · oracles · cutover même LaunchAgent |
| Docs | matrice v0.7 §18 lecture seule |
| Verdict Cursor | voir Review Pack |


## delivery_id: DELIV-2026-11-19-JOURNAL-V4-PIXEL

| Field | Value |
| --- | --- |
| Date | 2026-11-19 ~13:00 CET |
| Macro-lot | R5 / ML4D / Ensemble 06 — Journal V4 pixel-perfect corrective |
| Type | Cycle 8 Delivery · Critical · **NO RELEASE** · **NO PRODUCT PUSH** · **NO RECETTE CUTOVER** |
| GO Morris | 11 états NON RÉCEPTIONNÉS — finition géométrie/liserés/compositions |
| Parent | local `0eb3157b` (RECETTE toujours `d5bf7eb7`) |
| Scope | 40/60 height · liserés Figma · parent≠autonome · agrandi article+aside · search/open-points · D6 status |
| Docs | matrice v0.7 §18 `f0d2d033` |
| Verdict Cursor | voir Review Pack (comparaison 11 frames + réserves) |


## delivery_id: DELIV-2026-11-19-JOURNAL-V4-FIGMA-UX

| Field | Value |
| --- | --- |
| Date | 2026-11-19 ~12:15 CET |
| Macro-lot | R5 / ML4D / Ensemble 06 — Journal V4 Figma UX corrective |
| Type | Cycle 8 Delivery · Critical · **NO RELEASE** · **NO PRODUCT PUSH** · **NO RECETTE CUTOVER** |
| GO Morris | NON CONFORME UX Figma → correctif obligatoire ; cutover RECETTE hors mandat |
| Parent | local `d5bf7eb7` (build RECETTE toujours servi) |
| Scope | ProjectJournal V4 shell · tokens · Chrome breadcrumb-only · deep-link race · 11 captures |
| Figma | 11 frames `itgvCulInEnFY6DvgIegvP` page 828:2 lus via MCP |
| Provenance CampusFlow | Classification A — titre D4 fragment conversationnel, pas de fuite |
| Verdict Cursor | `FIGMA TO RUNTIME ALIGNED — READY FOR MORRIS VISUAL REVIEW` (réserves pixel / J-C14) |


## delivery_id: DELIV-2026-11-19-JOURNAL-V4-RECETTE

| Field | Value |
| --- | --- |
| Date | 2026-11-19 ~11:33 CET |
| Macro-lot | R5 / ML4D / Ensemble 06 — Journal V4 qualification + RECETTE |
| Type | Cycle 8 Delivery · Critical · **NO RELEASE** · **NO PRODUCT PUSH** |
| GO Morris | Qualification technique + mise à disposition sur RECETTE existante |
| Candidate | `d5bf7eb762a21cc309744bb703926e2c0bc844ed` · tree `f5c05cb94f5137d06a26107b7003ab1bf073f923` · BUILD `PV12SV9VToVGK-ReSxTqk` |
| Parent RECETTE | `5c94c867…` / `IEINNuPl0bHWJOWkh0ZhG` |
| Scope | QA DEV · migration 014 additive RECETTE · cutover même `:3200` / LaunchAgent · smoke · manifeste |
| DB | `sfia_next_recette_ml4` · 014 applied · counts 23/560 preserved |
| Rollback | `ROLLBACK-TO-5c94c867.sh` + dump `ml4d-e06-journal-20261119-pre-d5bf7eb7` |
| Manifeste | `construction/ensemble-06-journal-recette-manifest.md` |
| Verdict Cursor | `RECETTE TECHNICALLY AVAILABLE — READY FOR MORRIS USER ACCEPTANCE` |


## delivery_id: DELIV-2026-11-19-JOURNAL-V4-LIVE-PARTIAL

| Field | Value |
| --- | --- |
| Date | 2026-11-19 ~11:05 CET |
| Macro-lot | R5 / ML4D / Ensemble 06 — Journal V4 cycle 4 §5 + LIVE |
| Type | Cycle 8 Delivery · Critical · **NO RELEASE** · **NO PRODUCT PUSH** |
| GO Morris | Complétude §5 + LIVE 20 tours CampusFlow (arrêt opérateur après E01) |
| Parent | local `a122bf27` |
| Scope | J-C08/11/13/14/07/05/16 oracles · viewerOpenRef J-C14 · LIVE E01 REAL BOUNDARY PARTIAL |
| QA | tsc/lint/build PASS · UNIT+PG Journal PASS · Playwright seeded 2/2 · ML3 PG 49 PASS · LIVE 1/20 puis STOP |
| Visual | **VISUAL REVIEW PENDING MORRIS — RECETTE** |
| Verdict Cursor | `READY FOR MORRIS REVIEW WITH RESERVES — §5 DETERMINISTIC + LIVE E01 ONLY` |


## delivery_id: DELIV-2026-11-19-JOURNAL-V4-E06-CORRECTIVE

| Field | Value |
| --- | --- |
| Date | 2026-11-19 ~10:10 CET |
| Macro-lot | R5 / ML4D / Ensemble 06 — Journal V4 cycle 3 E06-01..06 |
| Type | Cycle 8 Delivery · Critical · **NO RELEASE** · **NO PRODUCT PUSH** |
| GO Morris | Corrections ciblées + BROWSER données non vides DEV |
| Parent | local `782c93ec` |
| Scope | E06-05 scope · E06-03 UNVERIFIED Git · E06-04 chrono message · seed BROWSER · resolve source réelle · migrate 014 |
| QA | tsc/lint/build PASS · unit+PG Journal PASS · Playwright seeded PASS · LIVE/REAL NOT RUN |
| Visual | **VISUAL REVIEW PENDING MORRIS — RECETTE** |
| Verdict Cursor | `READY FOR MORRIS REVIEW WITH RESERVES — E06 CORRECTIVES LOCAL` |


## delivery_id: DELIV-2026-11-19-JOURNAL-V4-COMPLETION

| Field | Value |
| --- | --- |
| Date | 2026-11-19 ~09:40 CET |
| Macro-lot | R5 / ML4D / Ensemble 06 — Journal V4 completion |
| Type | Cycle 8 Delivery · Critical · **NO RELEASE** · **NO PRODUCT PUSH** |
| GO Morris | Complétude J-C04/06/13/14 + PARTIAL + BROWSER DEV |
| Candidate local | `sfia/next-journal-delivery-20261119` (post-78c3c3b0) |
| Scope | Réactivation D3/D4 · sources/contradictions · message/doc deep-link · UI search reason · PG+BROWSER |
| QA | tsc PASS · lint PASS · unit 4/4 · PG 10/10 · Playwright journal-v4 1/1 |
| Lane | DEV/e2e `:5433` / `:3101` — RECETTE intacte (014 absente) |
| Preuves | `.tmp-sfia-review/journal-v4-captures/` (local, non commit) |
| Verdict Cursor | `READY FOR MORRIS REVIEW WITH RESERVES — JOURNAL V4 COMPLETION LOCAL` |


## delivery_id: DELIV-2026-11-18-UX01-07-RECETTE

| Field | Value |
| --- | --- |
| Date | 2026-11-18 ~18:30 CET |
| Macro-lot | R5 / ML4D / Ensemble 05 — UX-01…07 + relivraison RECETTE |
| Type | Cycle 8 Delivery · Cycle 9 QA · Critical · **NO RELEASE** · **NO PRODUCT PUSH** |
| GO Morris | Correctifs UX-01…07 + build + cutover RECETTE même cycle |
| Parent RECETTE | `90c3e59f` / `5C3be3-ils1iOmH3qXo4d` |
| Candidate | `bd3854ac50520f3ce5e46ec773b67ec3ae5cc70b` · tree `c39e45e6…` · build `qw3FaPD1B4KBrRab3LyKL` |
| Scope | Icon/title · matrix caption · ordinals · graph icons · parallel ELK · synthesis icons/padding · card flow |
| QA | Vitest UX+ELK+UAT03+C2 **PASS** · smoke RECETTE PASS · isolation 404 · DB `23\|117\|556\|4` |
| Rollback | `ROLLBACK-TO-90c3e59f.sh` + backup `ml4d-e05-ux0107-*` |
| Preuves | `docs/evidence/.../ensemble05-ux01-07-recette-20261118/` |
| Verdict Cursor | `ENSEMBLE 05 UX CORRECTIVES DEPLOYED — RECETTE READY FOR MORRIS RETEST` |


## delivery_id: DELIV-2026-11-18-UAT03-FIX-RECETTE

| Field | Value |
| --- | --- |
| Date | 2026-11-18 ~17:40 CET |
| Macro-lot | R5 / ML4D / Ensemble 05 — UAT-03 correctif + redéploiement RECETTE |
| Type | Cycle 8 Delivery · Cycle 9 QA · Critical · **NO RELEASE** · **NO PRODUCT PUSH** |
| GO Morris | Correctif detail 5000 + obs durable + build + cutover RECETTE même cycle |
| Parent RECETTE | `ba1e55ece782eb9f2bbfad9336ed346de1acf037` / `_eeb9Jy2hV242myk86VTu` |
| Fix | `sequence.steps[].detail` max **5000** · parse `MAX_SEQUENCE_STEP_DETAIL` · instruction D3 SEQUENCE |
| Obs | classification schema/output · zod_issue_path · error_kind · ephemeral DEV-only |
| QA | Vitest bornes+obs **20 PASS** · `next build` OK · smoke RECETTE PASS · isolation B→A 404 |
| Candidate | `90c3e59f4a355b463ea047cc45486906bde15680` · tree `1c7fa402…` · build `5C3be3-ils1iOmH3qXo4d` |
| RECETTE | LaunchAgent basculé · WT `…-ensemble05-recette-build-90c3e59f` · port **3200** |
| DB | counts `23\|117\|544\|4` préservés · **aucune migration** |
| Rollback | `ROLLBACK-TO-ba1e55ec.sh` + backup `ml4d-e05-uat03-fix-20261118-173348` |
| Preuves | `docs/evidence/.../ensemble05-uat03-fix-recette-20261118/` |
| Statut UAT-03 | `FIX DEPLOYED — MORRIS USER RETEST PENDING` |
| Verdict Cursor | `UAT-03 FIX DEPLOYED — RECETTE READY FOR MORRIS RETEST` |


## delivery_id: DELIV-2026-11-18-UAT03-ROOTCAUSE-LIVE

| Field | Value |
| --- | --- |
| Date | 2026-11-18 ~17:10 CET |
| Macro-lot | R5 / ML4D / Ensemble 05 — UAT-03 root cause |
| Type | Cycle 9 QA + Cycle 8 obs · Critical · **NO RELEASE** · **NO RECETTE DEPLOY** · **NO PRODUCT PUSH** |
| GO Morris | Investigation LIVE + observabilité durable, sans plafond arbitraire |
| Cause | `sequence.steps[].detail` max(400) violé → Agents `ModelBehaviorError` en `stream_drain` |
| Preuve | EXP-02 path Zod ; EXP-04 COMPLETE après contrainte détails courts ; EXP-03 contrôle comparison |
| LIVE | 4 essais DEV · est. **€3,40 TTC** fallback |
| Obs | classification `Invalid output type` · zod_issue_path · error_kind · ephemeral DEV |
| RECETTE | **inchangée** `ba1e55ec` / `_eeb9Jy2hV242myk86VTu` |
| Preuves | `docs/evidence/.../ensemble05-uat03-rootcause-live-20261118/` |
| Verdict Cursor | `UAT-03 ROOT CAUSE PROVEN — CORRECTIVE PLAN READY` |


## delivery_id: DELIV-2026-11-18-ENSEMBLE05-RECETTE-CANDIDATE

| Field | Value |
| --- | --- |
| Date | 2026-11-18 ~16:20 CET |
| Macro-lot | R5 / ML4D / Ensemble 05 — Mise à disposition RECETTE |
| Type | Cycle 8 Delivery · Cycle 9 QA préflight · Critical · **NO RELEASE** · **NO PRODUCT PUSH** · **NO LIVE auto** |
| GO Morris | Ensemble 05 accepté avec réserves — GO intégration/build/cutover RECETTE existante |
| Previous RECETTE | SHA `e224d6278a050bcfbd369c4008d94af504f81d44` · build `MKmBUvdIXyydv_DpUTGZi` |
| Candidate branch | `sfia/next-ml4d-ensemble05-composition-recette-candidate` (local) |
| Candidate SHA | `ba1e55ece782eb9f2bbfad9336ed346de1acf037` · tree `f94e8ecc` |
| Build | `_eeb9Jy2hV242myk86VTu` · WT `…-ensemble05-recette-build-ba1e55ec` · port **3200** |
| Config | `~/.config/sfia-studio-next/recette/.env.local` préservé · FORCE/SIM vidés · fingerprint `8f6dd4c82b61eef6` |
| DB | `sfia_next_recette_ml4` @:5434 · counts 23\|117\|534 inchangés · **aucune migration** |
| QA | Vitest 73 PASS · `next build` OK · smoke login/portfolio/projet/composition PASS |
| Rollback | `ROLLBACK-TO-e224d627.sh` + backup `ml4d-e05-composition-20261118-161805` |
| Preuves | `docs/evidence/.../ensemble05-recette-delivery-20261118/` |
| Fake/Real | LIVE auto **NOT RUN** · composition persistée **BROWSER PROVEN** en RECETTE |
| Verdict Cursor | `RECETTE DEPLOYED — READY FOR MORRIS USER ACCEPTANCE` |


## delivery_id: DELIV-2026-11-18-ENSEMBLE05-FINAL-CONSOLIDATION

| Field | Value |
| --- | --- |
| Date | 2026-11-18 ~15:45 CET |
| Macro-lot | R5 / ML4D / Ensemble 05 — Consolidation finale + réception Morris |
| Type | Cycle 8 Delivery · Cycle 9 QA · Critical · **NO RELEASE** · **NO PRODUCT PUSH** · **NO LIVE** |
| Branche locale | `sfia/next-ml4d-composition-adaptative` @ tip parent `a783f014` (+ WT dirty) |
| Audit LIVE | L03/L04 **Cas B** (pas de VC) ; L07 **Cas D** (parallel fidèle) |
| Correctifs | prompt D3 comparison/relations ; admission substance + hint normalize ; discriminants UNIT |
| QA | Vitest discriminants+admission+C2+SIM **PASS** ; Level-B SIM e2e **PASS** ; maturation baseline **PASS** |
| LIVE | **aucun nouvel appel** |
| Preuves | `docs/evidence/.../ensemble05-final-consolidation-20261118/` |
| Verdict Cursor | `READY FOR MORRIS ENSEMBLE 05 RECEPTION REVIEW` |


## delivery_id: DELIV-2026-11-18-NORA-LIVE-BOUNDED-COMPOSITION-PROVEN

| Field | Value |
| --- | --- |
| Date | 2026-11-18 ~15:25 CET |
| Macro-lot | R5 / ML4D / Ensemble 05 — Qualification LIVE bornée composition Nora |
| Type | Cycle 9 QA · Critical · **NO RELEASE** · **NO PRODUCT PUSH** |
| Branche locale | `sfia/next-ml4d-composition-adaptative` @ tip parent `a783f014` (+ WT dirty) |
| GO Morris | LIVE ≤12 tours · plafond **€25 TTC** (levée STOP `cb407251`) |
| Exécution | **12/12** `openai-agents-sdk-live · COMPLETE` · 0 retry · 0 fixture/SIM |
| Composition | Spontanée L05–L09 ; prose L01–L04/L10–L12 ; L10 refus inventé |
| Persist | Reload 12 assistants · fragment match |
| Coût est. | **€10,20 TTC** / €25 (fallback conservateur gpt-6.1-sol $2/$10) |
| Outillage | `live-web-server.sh` · `playwright.live.config.ts` · `ensemble05-live-bounded.spec.ts` |
| Preuves | `docs/evidence/.../live-bounded-campaign-20261118/` |
| Fake/Real | LIVE **PROVEN** · Level-B antérieur PROVEN |
| Verdict Cursor | `LIVE COMPOSITION BEHAVIOR PROVEN — BOUNDED SCOPE` |


## delivery_id: DELIV-2026-11-18-NORA-LIVE-BOUNDED-BUDGET-STOP

| Field | Value |
| --- | --- |
| Date | 2026-11-18 ~15:00 CET |
| Macro-lot | R5 / ML4D / Ensemble 05 — Qualification LIVE bornée composition Nora |
| Type | Cycle 9 QA + Cycle 8 correctif préflight · Critical · **NO RELEASE** · **NO PRODUCT PUSH** · **LIVE NOT RUN** |
| Branche locale | `sfia/next-ml4d-composition-adaptative` @ tip parent `a783f014` (+ WT dirty) |
| GO Morris | LIVE ≤12 tours DEV autorisé — **plafond monétaire absent** |
| Préflight PASS | ENV-01 DEV ; C2 `exactShownElsewhere` exact-identity ; SIM unknown fail-closed ; corpus L01–L12 préenregistré |
| QA | Vitest C2+SIM **21 PASS** (cibles) |
| Preuves | `docs/evidence/.../live-bounded-campaign-20261118/` |
| Fake/Real | LIVE **NOT RUN** · Level-B antérieur **PROVEN** |
| Verdict Cursor | `STOP — MORRIS LIVE BUDGET LIMIT REQUIRED` (proposition plafond **€25 TTC**) |


## delivery_id: DELIV-2026-11-18-NORA-E2E-CHAIN-LEVEL-B

| Field | Value |
| --- | --- |
| Date | 2026-11-18 ~14:40 CET |
| Macro-lot | R5 / ML4D / Ensemble 05 — Qualification intégrée Nora→Composition→Persistance |
| Type | Cycle 8 Delivery · Critical · EVOL · **NO RELEASE** · **NO PRODUCT PUSH** · **LIVE NOT RUN** |
| Branche locale | `sfia/next-ml4d-composition-adaptative` @ tip parent `a783f014` (+ WT dirty) |
| Level-B | `STUDIO_NORA_SIMULATED_PROVIDER` — corpus S1–S11 natural prompts ; validate + real D3 path |
| Corrections | Timeline Figma 02 ; matrice 04 Effort/Risque/Délai ; C2 residual exact-identity ; cons complets |
| QA | Vitest Level-B+C2 PASS ; Playwright sim Level-B **PASS** ; R01–R06 / T02 / C2-08 **PASS** |
| Preuves | `docs/evidence/.../level-b-e2e-chain-20261118/` + SHA ; protocole LIVE draft |
| Fake/Real | ADAPTER+BROWSER FAKE **PROVEN** · LIVE **NOT RUN** · HISTORICAL PG **NOT RUN** |
| Verdict Cursor | `DEV END-TO-END CHAIN VERIFIED — READY FOR BOUNDED LIVE DECISION` |


## delivery_id: DELIV-2026-11-18-FIGMA-01-06-VISUAL-CONVERGENCE

| Field | Value |
| --- | --- |
| Date | 2026-11-18 ~14:00 CET |
| Macro-lot | R5 / ML4D / Ensemble 05 — Convergence visuelle Figma 01–06 |
| Type | Cycle 8 Delivery · Critical · EVOL/CORRECTIVE · **NO RELEASE** · **NO PRODUCT PUSH** |
| Branche locale | `sfia/next-ml4d-composition-adaptative` @ tip parent `a783f014` (+ WT dirty) |
| GO Morris | Convergence visuelle intégrée Figma 01–06 — GO confirmé |
| Construction | `EditorialSynthesis` v3 ; `EditorialSequence` ; cartes option ; matrice rows ; tokens 01–06 |
| Fixtures | `E05_R01`…`E05_R06` (FIXTURE/DEMONSTRATION) |
| Admission | cards×3 ; matrix critères/5+ ; stacked×2 narrow ; horizontal n≤4 width≥580 ; vertical n≥5 |
| QA | Vitest composition 63 PASS (cibles) ; Playwright R01–R06 **PASS** ; T02 **PASS** ; C2-08 **PASS** |
| Preuves | `docs/evidence/.../figma-01-06-convergence-20261118/` + SHA-256 |
| ELK 07–09 | Conservé (`elkjs@0.10.2`) — non régression T02/G07–G09 |
| Fake/Real | BROWSER FAKE + VISUAL REVIEW **PROVEN** · LIVE **NOT RUN** |
| Verdict Cursor | `READY FOR CHATGPT VISUAL REVIEW — FIGMA 01-06 CONVERGENCE CANDIDATE` |


## delivery_id: DELIV-2026-11-18-COMPOSITION-COMPLETE-ELK-PRODUCT

| Field | Value |
| --- | --- |
| Date | 2026-11-18 ~13:15 CET |
| Macro-lot | R5 / ML4D / Ensemble 05 — Livraison intégrale composition graphique Nora |
| Type | Cycle 8 Delivery · Critical · EVOL · **NO RELEASE** · **NO PRODUCT PUSH** |
| Branche locale | `sfia/next-ml4d-composition-adaptative` @ tip parent `a783f014` (+ WT dirty) |
| GO Morris | ELKjs produit **autorisé** — lève STOP architecture précédent |
| ELK produit | **`elkjs@0.10.2`** (EPL-2.0) installé ; import bundlé Next ; mesure DOM → layout → paint |
| G09 | Swimlane composer (3 voies verticales + sync + suite) ; largeur cible <720px |
| Fix critique | `preferListFallback` ne bake plus `nodes>10` au parse (sinon G09→list) |
| Remplacement | Artisan Graphs retiré du chemin principal ; probe C2-08 isolé |
| QA | Vitest composition **83 PASS** (cibles) ; Playwright **T02 PASS** ; **C2-08 PASS** |
| Preuves | `runtime-figma07/08/09-*-elk-1440.png` + manifeste SHA-256 + inventaire Figma |
| Fake/Real | BROWSER FAKE **PROVEN** · HISTORICAL PG **NOT RUN** · LIVE **NOT RUN** |
| Verdict Cursor | `READY FOR CHATGPT REVIEW — COMPLETE IMPLEMENTATION CANDIDATE` (réserves visuelles artistiques / Gate C Morris) |


## delivery_id: DELIV-2026-11-18-COMPOSITION-GRAPHICAL-ENGINE-REPLACEMENT

| Field | Value |
| --- | --- |
| Date | 2026-11-18 ~12:25 CET |
| Macro-lot | R5 / ML4D / Ensemble 05 — Remplacement architectural couche graphique |
| Type | Cycle 8 Delivery · Critical · EVOL · **NO RELEASE** · **NO PRODUCT PUSH** |
| Branche locale | `sfia/next-ml4d-composition-adaptative` @ tip parent `a783f014` (+ WT) |
| Benchmark | Isolé `scripts/layout-engine-benchmark` — G07/G08/G09 artisan vs ELK vs RF+ELK |
| Recommandation | **Solution A : HTML/SVG + ELKjs** (CANDIDATE) — RF non requis pour layout |
| Gate | **STOP — MORRIS ARCHITECTURE DECISION REQUIRED** (ajout `elkjs` produit) |
| Production | `DirectedRelationBoard` + `EditorialSynthesis` ; artisan Graphs **retiré** du chemin principal |
| ELK produit | **NOT INSTALLED** (`package.json` inchangé) |
| Fake/Real | UNIT PROVEN · BROWSER à rejouer · LIVE NOT RUN |
| Verdict | `STOP — MORRIS ARCHITECTURE DECISION REQUIRED` |


## delivery_id: DELIV-2026-11-18-COMPOSITION-W3-W4-GRAPHICAL

| Field | Value |
| --- | --- |
| Date | 2026-11-18 ~11:45 CET |
| Macro-lot | R5 / ML4D / Ensemble 05 — Finalisation W3/W4 grammaire graphique Nora |
| Type | Cycle 8 Delivery · Critical · EVOL/CORRECTIVE · **NO RELEASE** · **NO PRODUCT PUSH** |
| Branche locale | `sfia/next-ml4d-composition-adaptative` @ tip parent `a783f014` (+ WT) |
| C2-08 | Exception React **post-mount** réelle → `BlockErrorBoundary` navigateur ; capture `c2-08-browser-error-recovery-1440.png` · **BROWSER PROVEN** |
| W3 | `NoraCompositionGraphs` : arbre + parallèle SVG mesuré ; synthèse éditoriale par tons ; tokens parcours renforcés ; deps inchangés (mesurés) |
| W4 | Vitest composition 72+ PASS (cibles) ; T02 PASS ; C2-08 Playwright PASS ; manifeste Figma/runtime 01–09 |
| Layout | HTML/SVG mesuré **retenu** ; ELK/RF non ajoutés |
| Fake/Real | UNIT+BROWSER FAKE **PROVEN** · HISTORICAL PG REPLAY **NOT RUN** · LIVE **NOT RUN** |
| Verdict | `READY WITH RESERVES` (fidélité Figma PARTIAL 01–09 ; réception Morris) |


## delivery_id: DELIV-2026-11-18-COMPOSITION-C2-INTEGRITY-W3

| Field | Value |
| --- | --- |
| Date | 2026-11-18 ~11:25 CET |
| Macro-lot | R5 / ML4D — C2 intégrité sémantique + W1/W3 sombre adaptatif |
| Type | Cycle 8 Delivery · Critical · EVOL/CORRECTIVE · **NO RELEASE** · **NO PRODUCT PUSH** |
| Branche locale | `sfia/next-ml4d-composition-adaptative` @ tip parent `a783f014` (+ WT) |
| C2 | Suppression heuristique 70% tokens ; exact-identity only ; tests adverses négations/chiffres/statuts ; ErrorBoundary réel |
| W1 | Contrat exécutable thème sombre Studio (Figma 01–09 hiérarchie) |
| W3 | Markers SVG uniques ; polish cards/tree/parallel sur tokens sombres |
| W4 | Vitest 138 PASS ; T02 à rejouer ; PG historique NOT RUN ; VISUAL NOT COMPLETED |
| Fake/Real | UNIT+BROWSER FAKE **PROVEN** · LIVE **NOT RUN** |
| Verdict | `READY WITH RESERVES` |


## delivery_id: DELIV-2026-11-18-COMPOSITION-C2-W1-FINALIZATION

| Field | Value |
| --- | --- |
| Date | 2026-11-18 ~11:00 CET |
| Macro-lot | R5 / ML4D — Finalisation C2 + W1 contrat Figma (Ensemble 05) |
| Type | Cycle 8 Delivery · Critical · EVOL/CORRECTIVE · **NO RELEASE** · **NO PRODUCT PUSH** |
| Branche locale | `sfia/next-ml4d-composition-adaptative` @ tip parent `a783f014` (+ WT) |
| C2 | `visibleTextAlternativeComplement` + `SubstanceComplement` visible (pas sr-only) ; oracles C2-01…10 |
| W1 | Paquet Morris Page 06 frames 01–09 ; **FIGMA CONTRACT READY — MORRIS VISUAL VALIDATION REQUIRED** |
| W3 | Pas de transposition pixel ; familles existantes préservées |
| W4 | Vitest 122 PASS ; T02 PASS (+ assert C2 DOM) ; PG DEV up sans payloads historiques |
| W5 | Corpus réception préparé ; LIVE NOT RUN |
| Fake/Real | UNIT+BROWSER FAKE **PROVEN** · HISTORICAL PG REPLAY **NOT RUN** · LIVE **NOT RUN** |
| Verdict | `READY WITH RESERVES` / gate artistique Morris |


## delivery_id: DELIV-2026-11-18-COMPOSITION-VISUAL-GRAMMAR-DIFFS-COMPLETE

| Field | Value |
| --- | --- |
| Date | 2026-11-18 ~10:30 CET |
| Macro-lot | R5 / ML4D — Complétude Review Pack diffs C1–C4 |
| Type | Cycle Delivery · Critical · DOC/CORRECTIVE · **NO RELEASE** · **NO PRODUCT PUSH** |
| Branche locale | `sfia/next-ml4d-composition-adaptative` @ tip parent `a783f014` (+ WT) |
| Motif | Handoff `42d3299b` publié mais contenu incomplet (admission vide, NoraComposition hash-only, CSS tronqué, C2 peu traçable) |
| Contenu | Diffs intégraux `admission.ts`, `NoraComposition.tsx`, `tokens.css`, `NoraConversation.tsx` + chaîne C2 |
| Code produit | **Aucun changement** vs tip WT C1–C4 |
| Fake/Real | FAKE prior **PROVEN** · LIVE/REAL **NOT RUN** |
| Verdict | `READY WITH RESERVES` (technique inchangé ; revue exhaustive désormais possible) |


## delivery_id: DELIV-2026-11-18-COMPOSITION-VISUAL-GRAMMAR-C1C4

| Field | Value |
| --- | --- |
| Date | 2026-11-18 ~10:20 CET |
| Macro-lot | R5 / ML4D — Convergence finale grammaire visuelle conversationnelle |
| Type | Cycle 8 Delivery · Critical · EVOL/CORRECTIVE · **NO RELEASE** · **NO PRODUCT PUSH** |
| Branche locale | `sfia/next-ml4d-composition-adaptative` @ tip parent `a783f014` (+ WT) |
| C1 | Fallback exhaustif en français naturel — plus de `relation=` / `Disposition:` / enums wire |
| C2 | Strategy A graphic → `bodyPolicy=substitute` (anti-redondance prose+visuel) |
| C4 | Dépendances : connecteurs SVG mesurés (ResizeObserver) + liste humaine |
| A1–A7 | Non-régression : 112 Vitest PASS ; T02 PASS |
| A3 PG | **HISTORICAL PG REPLAY — NOT RUN** (5433 DOWN) |
| Figma | Contrat §6.6 extrait frames 03/04/07/08/09 ; **VISUAL REVIEW NOT COMPLETED** |
| Fake/Real | FAKE/BROWSER **PROVEN** · LIVE/REAL **NOT RUN** |
| Verdict | `READY WITH RESERVES` |


## delivery_id: DELIV-2026-11-18-COMPOSITION-STRATEGY-A-V06-A7

| Field | Value |
| --- | --- |
| Date | 2026-11-18 ~09:25 CET |
| Macro-lot | R5 / ML4D — Intégrité canonique A7 + textAlternative A2 (matrice 06 V0.6) |
| Type | Cycle 8 Delivery · Critical · CORRECTIVE/QA · **NO RELEASE** · **NO PRODUCT PUSH** |
| Branche locale | `sfia/next-ml4d-composition-adaptative` @ tip parent `a783f014` (+ WT) |
| A7 P0 | Canonical declared unusable → refuse (`CANONICAL_COMPOSITION_INVALID` / `_EMPTY`) ; narrative-only + legacy soft-drop préservés |
| A2 | `mergeTextAlternative` — plus d'heuristique préfixe 80 ; suffixe complémentaire conservé |
| A3 | Compat fixtures OK ; **HISTORICAL PG REPLAY — NOT RUN** (PG DEV 5433 down) |
| A5–A6 | T02 PASS ; VISUAL REVIEW NOT COMPLETED (handoff MD) |
| Preuves | Vitest 109 PASS ciblés ; T02 1 PASS ; A4 fail-closed conservé |
| Fake/Real | FAKE A7 **PROVEN** · LIVE/REAL **NOT RUN** |
| Verdict | `READY WITH RESERVES` |


## delivery_id: DELIV-2026-11-18-COMPOSITION-STRATEGY-A-V05-A4

| Field | Value |
| --- | --- |
| Date | 2026-11-18 ~09:00 CET |
| Macro-lot | R5 / ML4D — Strategy A sécurisation finale (matrice 06 V0.5) |
| Type | Cycle 8 Delivery · Critical · CORRECTIVE/EVOL/QA · **NO RELEASE** · **NO PRODUCT PUSH** |
| Branche locale | `sfia/next-ml4d-composition-adaptative` @ tip parent `a783f014` (+ WT) |
| A4 P0 | `fixtureReply` fail → UNKNOWN/UNAVAILABLE/`providerContacted:NO` (parity LIVE) |
| A1 | exact oracles 11999 / 12000 / 12001 ; no silent slice |
| A2 | familles text/comparison/sequence/relations/synthesis + choices/refs ownership |
| A3 | e05 / projection-v1 / canonical-v1 autorités préservées (fixtures) |
| A5–A6 | T02 PASS ; Vitest 94 PASS ciblés ; VISUAL handoff PNG channel incomplete |
| Fake/Real | FAKE fixture A4 **PROVEN** · LIVE/REAL **NOT RUN** |
| Verdict | `READY WITH RESERVES` |


## delivery_id: DELIV-2026-11-18-COMPOSITION-STRATEGY-A-CORRECTIVE

| Field | Value |
| --- | --- |
| Date | 2026-11-18 ~08:40 CET |
| Macro-lot | Strategy A integrated corrective A1–A6 (matrice 06 V0.4) |
| Type | Cycle 8 Delivery · Critical · CORRECTIVE · **NO RELEASE** · **NO PRODUCT PUSH** |
| Branche locale | `sfia/next-ml4d-composition-adaptative` @ tip parent `a783f014` (+ WT) |
| A1 | derive overflow → `CANONICAL_REPLY_OVERFLOW` (no silent slice) |
| A2 | exhaustive relations/synthesis/sequence fields (kind, detail, lane, relation) |
| A3 | WRITE `conversational-composition-canonical-v1` ; READ e05+projection-v1+canonical ; projection-v1 ≠ canonical |
| A4 | fixtureReply + LIVE → same `validateNoraTurnQualification` ; AgentSchema WRITE-only |
| A5 | sync → directed « sync vers » (no false reciprocity) |
| Preuves | Vitest 75 PASS (A1–A4 + composition) ; T02 PASS |
| Verdict | (voir Review Pack Full corrective A) |


## delivery_id: DELIV-2026-11-18-COMPOSITION-STRATEGY-A-CANONICAL

| Field | Value |
| --- | --- |
| Date | 2026-11-18 ~08:10 CET |
| Macro-lot | Transition Strategy A — sections sémantiques canoniques + achèvement UX |
| Type | Cycle 8 Delivery · Critical · EVOL · **NO RELEASE** · **NO DEPLOY** · **NO PRODUCT PUSH** |
| Branche locale | `sfia/next-ml4d-composition-adaptative` @ tip parent `a783f014` (+ working tree) |
| Architecture | `visualComposition` projection-v1 = autorité ; `replyDraft` dérivé ; e05 = legacy_projection |
| P0 | derive-text ; contentAuthority ; validateNoraTurnQualification derive ; tree single-parent |
| P1 | parallel toutes arêtes ; identity admission path |
| Preuves | Vitest Strategy A + fidelity + admission 29 PASS ; Playwright T02 PASS |
| Verdict | (voir Review Pack Full Strategy A) |


## delivery_id: DELIV-2026-11-18-COMPOSITION-F1F5-CORRECTIVE

| Field | Value |
| --- | --- |
| Date | 2026-11-18 ~03:55 CET |
| Macro-lot | F1–F5 Integrated Corrective (fidélité / topologie / relations / schéma / BROWSER) |
| Type | Cycle Delivery · Critical · RUN correctif dans EVOL · **NO RELEASE** · **NO DEPLOY** · **NO PRODUCT PUSH** |
| Branche locale | `sfia/next-ml4d-composition-adaptative` @ tip parent `a783f014` (+ working tree) |
| F1 | Claims substance ⊆ replyDraft ; narrative substitute gate ; préférence contradictoire |
| F2 | topology.ts — tree/deps/parallel ; cycles/multi-root → list |
| F3 | deps layers + arêtes dirigées ; tree/parallel CSS |
| F4 | Agent WRITE `conversational-composition-projection-v1` only ; dual READ e05 |
| F5 | T02 + fixtures tree/parallel + captures `f5-runtime-*.png` |
| Preuves | Vitest fidelity+admission 24 PASS ; Playwright T02 PASS ; matrice `f-matrix-fidelity-topology.md` |
| Verdict | READY WITH RESERVES (voir Review Pack Full F1–F5) |


## delivery_id: DELIV-2026-11-18-COMPOSITION-CONVERGENCE

| Field | Value |
| --- | --- |
| Date | 2026-11-18 ~03:18 CET |
| Macro-lot | Convergence composition conversationnelle (doc 06 C-01–C-22) |
| Type | Cycle Delivery · Critical · EVOL · **NO RELEASE** · **NO DEPLOY** · **NO PRODUCT PUSH** |
| Branche locale | `sfia/next-ml4d-composition-adaptative` @ tip parent `a783f014` (+ working tree) |
| P0 C-04 | Graphiques : jamais substitute ; complement seulement si ancres replyDraft ; sinon markdown_only |
| P1 C-05/14 | Schema write `conversational-composition-projection-v1` ; dual-read e05 ; MAX_ALTS=12 |
| P1 C-10/11/12 | layoutHint + RelationsDirectedView CSS (deps/tree/parallel) ; ELK non introduit |
| Preuves | Vitest composition 65 PASS (admission+fidelity+E05+schema) ; tsc 32/0 touched ; T02 PASS |
| Verdict | (voir Review Pack Full convergence) |


## delivery_id: DELIV-2026-11-18-COMPOSITION-ADAPTATIVE-CORRECTIVE

| Field | Value |
| --- | --- |
| Date | 2026-11-18 ~02:25 CET |
| Macro-lot | Correction intégrée composition conversationnelle (réponse STOP ChatGPT) |
| Type | Cycle Delivery · Critical · RUN correctif dans EVOL · **NO RELEASE** · **NO DEPLOY** · **NO PRODUCT PUSH** |
| Branche locale | `sfia/next-ml4d-composition-adaptative` @ tip parent `a783f014` (+ working tree) |
| Corrections | A matrice+détails ; B relations list only (SVG différé) ; C repli exhaustif ; D bodyPolicy substitute/complement ; E capacité wire honnête ; F ACK PREEXISTING PROVEN |
| Preuves | Vitest 57 PASS ; tsc 32 préexistantes / 0 touched ; T02 PASS + captures corrective ; ACK FAIL identique sur tip clean `a783f014` |
| Verdict | supersédé par cycle convergence |


## delivery_id: DELIV-2026-11-18-COMPOSITION-ADAPTATIVE-V1

| Field | Value |
| --- | --- |
| Date | 2026-11-18 ~01:22 CET |
| Macro-lot | Remplacement mécanisme graphique expérimental E05 → composition conversationnelle adaptative |
| Type | Cycle Delivery · Critical · EVOL · **NO RELEASE** · **NO DEPLOY** · **NO PRODUCT PUSH** |
| Branche locale | `sfia/next-ml4d-composition-adaptative` @ tip parent `a783f014` (+ working tree) |
| Architecture | Strategy B V1 — `replyDraft` canonique ; wire `e05-visual-composition-v1` conservé ; admission `conversational-composition-v1` ; renderer `NoraComposition` |
| Scope | admission/variantes CV-* ; `NoraComposition` + CSS container queries ; alias `NoraVisualComposition` ; wire `NoraConversation` ; tests unit ; preuves Figma Page 06 ; matrice CV-T |
| Non-scope | Migration DB ; Strategy A sections sémantiques ; elkjs/RF/ECharts ; push produit ; RECETTE/STABLE ; LIVE OpenAI |
| Preuves | Vitest admission+E05+schema+projection 54 PASS ; Playwright ensemble05 5 PASS / 2 FAIL (C2/ACK hors renderer) ; T02 composition PASS |
| Verdict | `READY WITH RESERVES` — supersédé par STOP ChatGPT puis correctif |


## delivery_id: DELIV-2026-11-17-ML4D-R05-COGNITIVE-RECOVERY

| Field | Value |
| --- | --- |
| Date | 2026-11-17 ~20:35 CET |
| Macro-lot | ML4D Ensemble 05 — R05 reprise cognitive UNKNOWN + OBS |
| Type | Cycle 8 Delivery · Critical · RUN/INC corrective · **PATCH CANDIDATE** · deploy RECETTE conditionnel |
| Parent tip | `208aaa40` |
| Cause | Diagnostic `R05 PROVIDER FAILURE IDENTIFIED — RECOVERY UX GAP CONFIRMED` (`de481265`) — reconcile loop on cognitive UNKNOWN without D7 |
| Scope | `shouldClearThreadPending` UNKNOWN/INTERRUPTED sans métier ; GET durable `turns/by-key` ; reconcile/hydrate UX ; OBS `extractProviderErrorDiagnostics` ; tests unit/PG/e2e ; plan retest Arnaud |
| Non-scope | Correction exception fournisseur ; LIVE OpenAI ; migration ; push produit ; STABLE ; clôture E05 |
| Preuves | Vitest R05 unit 36 PASS ; PG ml2-turn-command 4 PASS ; Playwright R05 2 PASS ; lint 0 error touched ; tsc 32 baseline / 0 touched src ; `next build` PASS |
| Push produit | **AUCUN** (commit local autorisé) |
| Verdict | (complété après gate RECETTE dans le Review Pack) |


## delivery_id: DELIV-2026-11-17-ML4D-NORA-LIVE-STRICT-SCHEMA-AUDIT

| Field | Value |
| --- | --- |
| Date | 2026-11-17 ~19:05 CET |
| Macro-lot | ML4D Ensemble 05 — audit compatibilité schéma structuré Nora LIVE |
| Type | Cycle 8 Delivery · Standard · RUN/corrective QA · **NO RELEASE** · **NO DEPLOY** · **NO PRODUCT PUSH** |
| Candidat | `3f7863ba` (parent `34a5e102`) — tip prolongé par oracles de non-régression |
| Constat | Convertisseur Agents SDK `@openai/agents@0.21.0` → `strict:false` ; `zodTextFormat` refuse D3 (`.optional()` sans `.nullable()`) ; `criteria[].values` = `z.record` → `additionalProperties:{type:string}` incompatible strict ; aucun `{}` vide restant |
| Scope | Tests schéma D3 complets (`nora-live-output-schema.test.ts`) ; journal ; **aucune** modification produit D3/UI |
| Non-scope | Hardening strict complet ; appel REAL ; déploiement RECETTE ; push produit |
| Preuves | Vitest schema/E05/adapter/OBS/sem 66 PASS ; PG intégration 484 PASS ; tsc 32 préexistantes / 0 touched src ; build PASS `n6nJl-Rx4-9s9yxwslhIJ` |
| RECETTE | inchangée `:3200` / `34a5e102` / `xKkQienCXTPYIqkFElAuE` |
| Verdict | `NORA LIVE STRICT SCHEMA GAP — MORRIS DECISION REQUIRED` |


## delivery_id: DELIV-2026-11-17-ML4D-NORA-LIVE-OUTPUT-SCHEMA-PATCH

| Field | Value |
| --- | --- |
| Date | 2026-11-17 ~18:40 CET |
| Macro-lot | ML4D Ensemble 05 — diagnostic + correctif DEV Nora LIVE |
| Type | Cycle 8 Delivery · Standard · RUN/corrective · **PATCH CANDIDATE** · **NO RELEASE** · **NO DEPLOY** |
| Parent tip | `34a5e102` |
| Cause | `visualComposition: z.unknown()` → JSON Schema `{}` sous `outputType` strict → rejet fournisseur (`PROVIDER_ERROR` / UNKNOWN) |
| Scope | `VisualCompositionAgentOutputSchema` ; branchement enveloppe D3 ; OBS `error_category` ; tests schéma |
| Non-scope | Appel REAL ; déploiement RECETTE ; push produit ; grammaire visuelle runtime ; migration |
| Preuves | Vitest schema+adapter+E05 30 PASS ; REAL LIVE NOT EXECUTED |
| RECETTE | inchangée `:3200` / `34a5e102` / `xKkQienCXTPYIqkFElAuE` |
| Push produit | **AUCUN** (commit local autorisé) |
| Verdict | `NORA LIVE DEV FIX VERIFIED — RECETTE DEPLOY GO REQUIRED` |


## delivery_id: DELIV-2026-11-17-ML4D-ENSEMBLE-05-RECETTE-CANDIDATE-FREEZE

| Field | Value |
| --- | --- |
| Date | 2026-11-17 ~17:00 CET |
| Macro-lot | ML4D Ensemble 05 — finitions UX + gel candidat + préparation RECETTE |
| Type | Cycle 8 Delivery · CRITICAL · EVOL/corrective/prep · **NO RELEASE** · **NO DEPLOY** |
| Parent tip | `cb638613` |
| Scope | V01 Markdown sûr ; V02 deps lisibles ; V03 refs dédupliquées ; tests ; build ; commit local gel ; manifeste ; rollback inventorié |
| Non-scope | Déploiement `:3200` ; push produit ; PR/merge ; migration ; LIVE proof |
| Preuves | Vitest 32 PASS ; Playwright E05 7 PASS ; BUILD `jYz7jUBt1ewRBNp6HbCgs` |
| RECETTE | inchangée `:3200` / `cb638613` / `slh3bItXudDCIEaR2WYho` |
| Push produit | **AUCUN** (commit local autorisé) |
| Verdict | `E05 RECETTE CANDIDATE FROZEN — PREPARATION VERIFIED — MORRIS DEPLOY GO REQUIRED` |


## delivery_id: DELIV-2026-11-17-ML4D-ENSEMBLE-05-VISUAL-COMPOSITION-CORRECTIVE-P1AB

| Field | Value |
| --- | --- |
| Date | 2026-11-17 ~16:40 CET |
| Macro-lot | ML4D Ensemble 05 — correctif fidélité + provenance + ancres |
| Type | Cycle 8 Delivery · CRITICAL · EVOL/Corrective · **NO RELEASE** |
| Base tip | `cb638613` (candidat DEV dirty préservé) |
| Scope | P1-A fail-closed completeness ; P1-B resolveProvenanceReference ; ancres first-claim + residuals ; F01–F08 / P01–P08 |
| Non-scope | Commit/push produit ; RECETTE ; migration ; nouvelle lib ; LIVE |
| Preuves | Vitest 31 PASS ; Playwright E05 7 PASS ; LIVE NOT EXECUTED |
| RECETTE | préservée `:3200` / `cb638613` / `slh3bItXudDCIEaR2WYho` |
| Push produit | **AUCUN** |
| Verdict | `E05 VISUAL COMPOSITION CORRECTIVE — DEV VERIFIED — MORRIS REVIEW REQUIRED` |


## delivery_id: DELIV-2026-11-17-ML4D-ENSEMBLE-05-VISUAL-COMPOSITION-CONSOLIDATION

| Field | Value |
| --- | --- |
| Date | 2026-11-17 ~16:15 CET |
| Macro-lot | ML4D Ensemble 05 — consolidation grammaire visuelle + restitution conversationnelle |
| Type | Cycle 8 Delivery · CRITICAL · EVOL consolidation post-RECETTE · **NO RELEASE** |
| Base tip | `cb638613` (worktree DEV non commité — T02/T05 préservés puis consolidés) |
| Scope | Composition ordonnée sans doublon Markdown ; icônes/rôles sémantiques ; provenance consultable vs descriptive ; ancres choices/refs ; fixtures S1–S8 ; tests DOM order ; captures |
| Non-scope | Commit/push produit ; PR/merge ; déploiement RECETTE ; migration ; lib graphique externe ; LIVE form-choice proof |
| Preuves | Vitest 17 PASS ; Playwright E05 7 PASS ; captures runtime-s* ; LIVE NOT EXECUTED |
| RECETTE | préservée `:3200` / `cb638613` / BUILD `slh3bItXudDCIEaR2WYho` |
| Push produit | **AUCUN** |
| Verdict | `E05 VISUAL COMPOSITION CONSOLIDATED — DEV VERIFIED — MORRIS REVIEW REQUIRED` |


## delivery_id: DELIV-2026-11-17-ML4D-ENSEMBLE-05-VISUAL-GRAMMAR-T02-T05

| Field | Value |
| --- | --- |
| Date | 2026-11-17 ~15:40 CET |
| Macro-lot | ML4D Ensemble 05 — grammaire visuelle native + visionneuse agrandie (même macro-lot) |
| Type | Cycle 8 Delivery · CRITICAL · EVOL/correctif UAT · **NO RELEASE** |
| Base tip | `cb638613` (candidat E05 déployé RECETTE — **inchangé ce cycle**) |
| Scope | Contrat composition visuelle ; primitives A/B/C/D ; intégration D3→projection→UI ; T05 layout |
| Non-scope | Commit/push produit ; déploiement RECETTE ; migration ; lib graphique externe ; Figma certifié |
| Preuves | Vitest visual+projection PASS ; Playwright E05 7 PASS ; captures DEV |
| RECETTE | préservée `:3200` / `cb638613` / BUILD `slh3bItXudDCIEaR2WYho` |
| Push produit | **AUCUN** |
| Verdict cible | `E05 VISUAL GRAMMAR CANDIDATE — IMPLEMENTED AND DEV VERIFIED — MORRIS REVIEW REQUIRED` |


## delivery_id: DELIV-2026-11-17-ML4D-ENSEMBLE-05-TRAVAIL-NORA-DRAFT-RECONCILE

| Field | Value |
| --- | --- |
| Date | 2026-11-17 ~13:40 CET |
| Macro-lot | ML4D Ensemble 05 — correctif brouillon/reconcile + rollback prep (même macro-lot) |
| Type | Cycle 8 Delivery · CRITICAL · EVOL correctif final · **NO RELEASE** |
| Parent tip | `2b0d7a78` (descendant de freeze `342f0bbb`) |
| Scope | Pending origin metadata ; reconcile never wipes choice/legacy draft ; artefact restore passif RECETTE |
| Non-scope | Déploiement RECETTE ; restore LIVE ; push produit ; Figma |
| Preuves | Vitest 25 PASS ; Playwright E05 6 PASS ; E04 3 PASS ; next build PASS |
| Manifeste | `construction/ensemble-05-recette-prep-manifest.md` |
| RECETTE | inchangée `:3200` / `3LzvYPTQc-Km7St6nF97r` + artefact `.sfia-restore-artifacts/…` |
| Push produit | **AUCUN** |
| Verdict cible | `E05 FINAL CANDIDATE — TECHNICALLY READY FOR MORRIS RECETTE DEPLOYMENT GO` |


## delivery_id: DELIV-2026-11-17-ML4D-ENSEMBLE-05-TRAVAIL-NORA-FREEZE

| Field | Value |
| --- | --- |
| Date | 2026-11-17 ~13:15 CET |
| Macro-lot | ML4D Ensemble 05 — finalisation + figement candidat (même macro-lot) |
| Type | Cycle 8 Delivery · CRITICAL · EVOL finalisation · **NO RELEASE** |
| Scope | Final A D4 live rights ; Final B reconcile obligatoire ; inventaire RECETTE existante ; commit local figé |
| Non-scope | Déploiement RECETTE ; push produit ; PR/merge ; campagne Figma F2 ; nouvelle RECETTE |
| Preuves | Vitest 22 PASS ; Playwright E05 5 PASS ; E04 3 PASS ; next build PASS |
| Manifeste | `construction/ensemble-05-recette-prep-manifest.md` |
| As-built | `construction/as-built-ensemble-05-travail-nora-20261117.md` |
| RECETTE | inventoriée inchangée `:3200` BUILD `3LzvYPTQc-Km7St6nF97r` |
| Push produit | **AUCUN** (commit local autorisé) |
| Verdict cible | `E05 CANDIDATE FROZEN — READY FOR MORRIS RECETTE DEPLOYMENT DECISION` (supersédé) |


## delivery_id: DELIV-2026-11-17-ML4D-ENSEMBLE-05-TRAVAIL-NORA-CONSOLIDATION

| Field | Value |
| --- | --- |
| Date | 2026-11-17 ~12:45 CET |
| Macro-lot | ML4D Ensemble 05 — consolidation C1–C5 (même candidat) |
| Type | Cycle 8 Delivery · CRITICAL · EVOL consolidation · **NO RELEASE** |
| Parent candidat | worktree local non commité sur `984d77a3` |
| Branch | `feat/next-ml4d-project-space-20261116` (locale) |
| Scope | C1 révision D4 exacte ; C2 ACK perdu / un seul tour ; C3 purge same-tab ; C4 preuves Figma ; C5 Git D9 borné (déterministe) |
| Non-scope | Migration ; streaming ; cutover RECETTE ; Git REAL LIVE ; F2 16/16 certifié |
| Preuves | Vitest E05 9 + rail 13 PASS ; Playwright E05 5 PASS ; E04 3 PASS ; next build PASS |
| Evidence | `web/docs/evidence/ensemble-05-travail-nora/` |
| As-built | `construction/as-built-ensemble-05-travail-nora-20261117.md` |
| RECETTE | **inchangée** `:3200` BUILD `3LzvYPTQc-Km7St6nF97r` |
| Push produit | **AUCUN** |
| Verdict cible | `E05 CONSOLIDATED CANDIDATE — READY FOR MORRIS RECETTE GO REVIEW` (supersédé par FREEZE) |


## delivery_id: DELIV-2026-11-17-ML4D-ENSEMBLE-05-TRAVAIL-NORA-CORRECTIVE

| Field | Value |
| --- | --- |
| Date | 2026-11-17 ~12:20 CET |
| Macro-lot | ML4D Ensemble 05 — correctif intégré Travail avec Nora |
| Type | Cycle 8 Delivery · CRITICAL · EVOL correctif · **NO RELEASE** |
| Parent candidat | même worktree local non commité sur `984d77a3` |
| Branch | `feat/next-ml4d-project-space-20261116` (locale) |
| Scope | P1-A continueChoices≠clarifications ; P1-B freeze UNKNOWN/ACK ; P1-C refs D4/Git ; P2-A viewer e2e obligatoire ; P2-B isolation brouillon ; P2-C matrice Figma partielle |
| Non-scope | Migration ; streaming ; cutover RECETTE ; PR/merge ; F2 certifié 16/16 |
| Preuves | Vitest 21+20 PASS ; Playwright E05 2 PASS ; E04 3 PASS (cycle précédent correctif) ; next build PASS |
| Evidence | `web/docs/evidence/ensemble-05-travail-nora/` + `figma-runtime-matrix.md` |
| As-built | `construction/as-built-ensemble-05-travail-nora-20261117.md` (mis à jour) |
| RECETTE | **inchangée** `:3200` BUILD `3LzvYPTQc-Km7St6nF97r` |
| Push produit | **AUCUN** |
| Verdict cible | `E05 CORRECTIVE CANDIDATE WITH RESERVES — NOT READY FOR RECETTE` (supersédé par consolidation) |


## delivery_id: DELIV-2026-11-17-ML4D-ENSEMBLE-05-TRAVAIL-NORA

| Field | Value |
| --- | --- |
| Date | 2026-11-17 ~12:00 CET |
| Macro-lot | ML4D Ensemble 05 — Travail avec Nora |
| Type | Cycle 8 Delivery · CRITICAL · EVOL · **NO RELEASE** |
| Parent candidat | `984d77a36695c2f59ebbc18619e54eeeb43ad94e` |
| Branch | `feat/next-ml4d-project-space-20261116` (locale) |
| Scope | CT-01..08 intégrés : scroll UX-002, projection M1 `result_json`, choix, compositeur/brouillon M3, activité V1 M2, visionneuse locale M4, shell E04 préservé |
| Non-scope | Migration (M5) ; streaming texte ; cutover RECETTE ; PR/merge ; Gate C ; ML5 |
| Preuves | Vitest E05+studio-rail PASS ; Playwright E05 PASS ; E04 nreg 3 PASS ; next build PASS |
| Evidence | `web/docs/evidence/ensemble-05-travail-nora/` |
| As-built | `construction/as-built-ensemble-05-travail-nora-20261117.md` |
| RECETTE | **inchangée** `:3200` BUILD `3LzvYPTQc-Km7St6nF97r` |
| Push produit | **AUCUN** |
| Verdict cible | `IMPLEMENTED CANDIDATE WITH RESERVES — MORRIS REVIEW REQUIRED` (revue ChatGPT : BLOCKING RESERVES — correctif suivant) |


## delivery_id: DELIV-2026-11-17-ML4D-ENSEMBLE-04-CP01-CP02

| Field | Value |
| --- | --- |
| Date | 2026-11-17 ~00:10 CET |
| Macro-lot | ML4D Ensemble 04 — correction bloquants CP01/CP02 |
| Type | RUN / correction candidat · **NO RELEASE** |
| Parent candidat | `351aea9607c5997f7343212a837dd13c0f1e4429` |
| Branch | `feat/next-ml4d-project-space-20261116` |
| Scope | Compositeur adaptable: bandeau reprise hors max-height 160px; stack scroll maîtrisé; testids nav mobile; tests CP01-A..E / CP02 |
| Non-scope | Cutover RECETTE; API/DB; Ensemble 05; redesign Figma; push projet |
| Preuves | CP01-A..E PASS; CP02 PASS; E04+T13/T16+F2+long-thread PASS; next build PASS; vitest studio-rail 13 PASS; tsc 32 parent réserve |
| RECETTE | **inchangée** `:3200` SHA `a30e75c7` / BUILD `WUqfWdCB7T2rHzDvk-Hre` |
| Push produit | **AUCUN** |
| Verdict cible | `ENSEMBLE 04 — CP01/CP02 CORRECTION CANDIDATE READY` |


## delivery_id: DELIV-2026-11-16-ML4D-ENSEMBLE-04-VERTICAL-LAYOUT

| Field | Value |
| --- | --- |
| Date | 2026-11-16 ~23:45 CET |
| Macro-lot | ML4D Ensemble 04 — composition verticale Travail |
| Type | RUN / correction bornée · **NO RELEASE** |
| Parent candidat | `a30e75c77f4eed4f14cbcb8f83bb6521d571b3c6` |
| Branch | `feat/next-ml4d-project-space-20261116` |
| Scope | Intro compacte + séparateur ; conversation/compositeur cartes distinctes ; compositeur ancré bas ; inspecteur hauteur intro→compositeur ; scroll fil propriétaire |
| Non-scope | Rail/DA déjà validés ; Ensembles 05–07 ; API/DB ; RECETTE ; amend a30e75c7 |
| Preuves | next build PASS ; Playwright E04+T13/T16+F2+long-thread+UX-004 PASS ; DOM gaps conv→comp 25, bottoms align 0, intro∥inspector 0 |
| RECETTE | **inchangée** `:3200` SHA `a30e75c7` / BUILD `WUqfWdCB7T2rHzDvk-Hre` |
| Push produit | **AUCUN** |
| Verdict cible | `ENSEMBLE 04 — VERTICAL LAYOUT CORRECTION CANDIDATE READY` |


## delivery_id: DELIV-2026-11-16-ML4D-ENSEMBLE-04-VISUAL-FIDELITY

| Field | Value |
| --- | --- |
| Date | 2026-11-16 ~22:55 CET |
| Macro-lot | ML4D Ensemble 04 — correction fidélité visuelle Figma 652:* |
| Type | RUN / correction bornée · **NO RELEASE** |
| Parent candidat RECETTE | `20fb41baa534b5a802a275b6944fc267ccaa2192` (inchangé) |
| Baseline UX-005 | `bd8e16728f3c2a726a49be4c94565a2d85fc41a9` |
| Branch | `feat/next-ml4d-project-space-20261116` |
| Scope | Rail 2 lignes + icônes + séparateurs ; suppression Retour portefeuille doublon ; proportions 968/369 ; typo/messages/compositeur flèche ; inspecteur unifié ; sticky header ; preuves DOM 1680×970 |
| Non-scope | Ensembles 05–07 ; API/DB ; amend RECETTE ; push projet ; PR/merge ; Gate C ; ML5 |
| Preuves | next build PASS ; Vitest studio-rail PASS ; Playwright E04+T13/T16+F2+nav-intent+UX-004+composer PASS ; tsc workspace FAIL=parent (32) / src 0 |
| Mesures DOM | rail 246 ; conversation 965 (~968) ; aside 368 (~369) ; send 52×35 ; name line-clamp 2 |
| RECETTE | **inchangée** `:3200` SHA `20fb41ba` / BUILD `Bdn6zx0xBoavYTjWmiO4x` / LaunchAgent `com.sfia.studio.next.recette.ml4d-ux004` |
| Push produit | **AUCUN** |
| Verdict cible | `ENSEMBLE 04 — VISUAL FIDELITY CORRECTION CANDIDATE READY` |


## delivery_id: DELIV-2026-11-16-ML4D-ENSEMBLE-04-TECHNICAL-CONSOLIDATION

| Field | Value |
| --- | --- |
| Date | 2026-11-16 ~21:55 CET |
| Macro-lot | ML4D Ensemble 04 — consolidation technique + plan RECETTE |
| Type | RUN / correction bornée · **NO RELEASE** |
| Parent candidat | `660ff4243fafb586bfa0dd9b377382952e831ca9` |
| Baseline UX-005 | `bd8e16728f3c2a726a49be4c94565a2d85fc41a9` |
| Scope | T13 500+retry ; T16 pending×nav ; preuve tsc antérieur ; ESLint/build ; plan cutover RECETTE read-only ; clarif. title Résultats/preuves |
| Non-scope | Déploiement RECETTE ; push projet ; Ensembles 05–07 ; fix fixtures ML4C tsc |
| Preuves | next build PASS ; Playwright E04+T13/T16+nreg PASS ; tsc workspace FAIL=parent (32) / E04 src 0 |
| RECETTE | observée `bd8e1672` / BUILD `bURdIMEzv8pRSJCzgsiDf` — **non modifiée** |
| Push produit | **AUCUN** |
| Verdict cible | `TECHNICAL CANDIDATE READY FOR CHATGPT REVIEW` |


## delivery_id: DELIV-2026-11-16-ML4D-ENSEMBLE-04-PROJECT-SPACE

| Field | Value |
| --- | --- |
| Date | 2026-11-16 ~21:35 CET |
| Macro-lot | ML4D Ensemble 04 — Espace projet convergence UX/UI |
| Type | Cycle Delivery · Standard · EVOL · **NO RELEASE** |
| Parent | `bd8e16728f3c2a726a49be4c94565a2d85fc41a9` (UX-005 lineage) |
| Branch | `feat/next-ml4d-project-space-20261116` |
| Scope | Rail projet 246px ; identité réelle ; surface `projet` ; Trajectoire=`pilotage` ; suppression onglets ProjectChrome ; unavailable 401/404/5xx ; Travail coque Figma |
| Non-scope | Ensembles 05/06/07 ; API/DB ; RECETTE auto ; project push/PR/merge ; Gate C ; ML5 |
| Preuves | Vitest studio-rail PASS ; Playwright Ensemble04 + nav-intent + F2 captures + UX-003/004 + ml4c composer PASS |
| Figma | 652:8 / 652:58 / 652:108 / 652:158 — evidence under `web/docs/evidence/ensemble-04-project-space/` |
| RECETTE | **non promue** — manifeste candidat à préparer pour GO Morris |
| Push produit | **AUCUN** |
| Verdict cible | `ENSEMBLE 04 — CANDIDATE READY FOR MORRIS REVIEW` |

## Contrôle post-merge — 15/11/2026 — DELIV-2026-11-15-ML4C-NAV-SURFACE-INTENT

**Complément daté :** l'entrée de livraison qui suit conserve le statut de PR readiness observé **avant** fusion ; ce constat établit la sortie d'intégration, sans modifier les preuves historiques.

| Champ | Preuve post-merge |
| --- | --- |
| GO | Merge PR #678 autorisé par Morris le 15/11/2026 |
| PR | [#678](https://github.com/mcleland147/sfia-workspace/pull/678) — MERGED le 15/11/2026 20:21:39 UTC |
| HEAD candidat | `bb21d24c3f6b096a268b9b03aa8b1841b98ee8fa` |
| Merge `main` | `2c2e88f12fad867d0b5d76233961bcb95280a2bf` ; parents `05e71a7166562211b1c8c168a40dcd35e4f8c8a3` + `bb21d24c3f6b096a268b9b03aa8b1841b98ee8fa` |
| Tree `web` | `3f34d2ad4a4340fc2fdf6f19ac0b15858441e39a` — identique au HEAD candidat |
| CI avant merge | [Next #43755913981](https://github.com/mcleland147/sfia-workspace/actions/runs/43755913981) SUCCESS ; [Studio Gate #43755913982](https://github.com/mcleland147/sfia-workspace/actions/runs/43755913982) SUCCESS |
| CI après merge | [Next #43757632632](https://github.com/mcleland147/sfia-workspace/actions/runs/43757632632) **SUCCESS** sur `main@2c2e88f1`, build, TypeScript, ESLint, Vitest/PG, Playwright BROWSER FAKE et Next Required Gate |
| Statut ML4C | **CLOSED WITH RESERVES**, Git et documentation post-merge vérifiés |
| Limites | Réserves `S05-06/08`, TTL, ENV-R09, Git REAL, Nora LIVE, D4/CKI et UX non levées ; CI FAKE ≠ preuve LIVE/REAL |
| Suite | ML4D NOT STARTED ; Gate C OPEN ; NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED |

Cette synchronisation ne modifie ni code ni RECETTE/STABLE, ne clôt pas les réserves et ne donne pas de GO ML4D.

---

## delivery_id: DELIV-2026-11-16-ML4D-SAS-NORA-R1R2-CONSOLIDATION

| Field | Value |
| --- | --- |
| Date | 2026-11-16 ~18:00 CET |
| Macro-lot | ML4D — Correctif final consolidation R1/R2 (intention durable + clarifications) |
| Type | Cycle 8 Delivery · CRITICAL · EVOL / PATCH · **NO RELEASE** |
| Parent | `6798219fdb37af1b463326dc7015901b43b04acd` |
| Scope | R1 goal≠intention après init ; R2 omission clarifications ≠ `[]` ; tests discriminants ; T1→T7 enrichi |
| Non-scope | C3/C4, RECETTE, migrations, D4 global, Figma, PR/merge/STABLE/Gate C/ML5 |
| Preuves | UNIT 419 ; PG integration PASS ; BROWSER Sas 5 (T1→T7 + R1-B/R2-C) ; next build PASS |
| RECETTE | **inchangée** `ec7405f3` / `67akzrr6bFEp4YOh7aHD7` |
| Push produit | **AUCUN** |
| Verdict cible | `READY WITH RESERVES — R1/R2 CORRECTED` |

## delivery_id: DELIV-2026-11-16-ML4D-SAS-NORA-POST-RECETTE-C1C4

| Field | Value |
| --- | --- |
| Date | 2026-11-16 ~17:00 CET |
| Macro-lot | ML4D — Correctif intégré post-recette Morris (C1–C4) |
| Type | Cycle 8 Delivery · CRITICAL · EVOL · **NO RELEASE** |
| Parent | `ec7405f323f86a0533dc507a1bfffc60ca1e5d0e` |
| Scope | projectIntention ; openQuestions replace ; présentation/hauteur ; suppression Ajuster |
| Non-scope | RECETTE, migrations, D4 global, Figma write, PR/merge/STABLE/Gate C/ML5 |
| Preuves | UNIT 405 ; PG create+patch 30 ; BROWSER T1→T7 + chat-first 6 ; build `jw9G3w66bIZxtpzFshlr6` |
| RECETTE | **inchangée** `ec7405f3` / `67akzrr6bFEp4YOh7aHD7` |
| Push produit | **AUCUN** |
| Verdict cible | `READY WITH RESERVES — SAS NORA POST-RECETTE CORRECTIONS IMPLEMENTED` |

## delivery_id: DELIV-2026-11-16-ML4D-SAS-NORA-UX-CTA-RECETTE

| Field | Value |
| --- | --- |
| Date | 2026-11-16 ~15:00 CET |
| Macro-lot | ML4D — Finalisation UX CTA D2 + mise à disposition RECETTE |
| Type | Cycle 8 Delivery · CRITICAL cutover · EVOL compatible · **NO RELEASE** |
| Parent | `e52cec0d0bd72b1731f61f60f3db54e0e9a70d1c` |
| Correctif | CTA création = D2 `canCreate` (suppression gate Nora `BASE_SUFFICIENTE`) — SAS-F-07 / AF-06 |
| Non-scope | createProjectCommand, migrations, D3/D4, Figma write, PR/merge/STABLE |
| Preuves | UNIT CTA T01–T06 ; UNIT 401 ; PG create-project 23 ; BROWSER Sas+chat-first 6 |
| Visuel Morris | **PENDING** — pas de nouvelle campagne pixel Cursor |
| Nora LIVE | **NOT PROVEN** |
| RECETTE | nouveau SHA/build (rollback `cd091385`/`E3J7wVO4MsKgl5aCTDhed`) |
| Push produit | **AUCUN** |
| Verdict cible | `RECETTE DEPLOYED — READY FOR MORRIS UX REVIEW` (ou WITH RESERVES) |

## delivery_id: DELIV-2026-11-16-ML4D-SAS-NORA-UX-FIGMA

| Field | Value |
| --- | --- |
| Date | 2026-11-16 ~14:40 CET |
| Macro-lot | ML4D — Convergence UX Figma → code Sas Nora |
| Type | Cycle 8 Delivery · EVOL visuelle · **NO RELEASE** |
| Figma | `itgvCulInEnFY6DvgIegvP` nodes 607:3/62/131/203/277 — lecture seule |
| Scope | Composition sas conversation+aperçu+composer ; tokens ; shell header/rail personnel |
| Non-scope | D2/D3/D4 services, migrations, RECETTE, Figma write, PR/merge |
| Preuves | F2 Δ0 (rail/header/composer/preview/conv) ; 5 captures runtime ; harness `/dev/sas-visual/*` |
| RECETTE | **inchangée** `cd091385` / `E3J7wVO4MsKgl5aCTDhed` |
| Push produit | **AUCUN** |
| Verdict | `FIGMA TO RUNTIME ALIGNED — READY FOR CHATGPT VISUAL REVIEW` (Morris final) |

## delivery_id: DELIV-2026-11-16-ML4D-SAS-NORA-RECETTE-CUTOVER

| Field | Value |
| --- | --- |
| Date | 2026-11-16 ~13:50 CET |
| Macro-lot | ML4D — Mise à disposition RECETTE Sas Nora |
| Type | Cycle 11 déploiement · **NO RELEASE** |
| Candidate SHA | `cd091385de10262918cf79bf8c86ad1d725cb9d1` |
| Tree web | `6f089bda818fa60e061f458fad928f3478e648b4` |
| Build RECETTE servi | `E3J7wVO4MsKgl5aCTDhed` @ `http://127.0.0.1:3200` |
| Worktree | `.../sfia-workspace-next-ml4d-sas-nora-recette-build-cd091385` |
| Schema | Migration **013 seule** appliquée (`projection_json` jsonb nullable) |
| Backup | pre-013 dump sha256 `436225aa…` + restore proof jetable PASS |
| Rollback UX-004 | `b05dacf4` / `20blGylSEta7201PgVvlw` artefacts + plist `.b05dacf4.plist.bak` conservés |
| D2 docs | `docs/...uniqueness-d2...@52012abe` validée contenu — **non mergée** |
| Push produit | **AUCUN** |
| Verdict | `RECETTE DEPLOYED WITH RESERVES — MORRIS USER REVIEW PENDING` |

## delivery_id: DELIV-2026-11-16-ML4D-SAS-NORA-GUARANTEES

| Field | Value |
| --- | --- |
| Date | 2026-11-16 ~13:10 CET (Europe/Paris) |
| Macro-lot | ML4D — Sas Nora consolidation garanties création / parcours / PATCH |
| Type | EVOL / MINOR candidate · **NO RELEASE** |
| Branch locale | `feat/next-ml4d-sas-nora-convergence-20261116` |
| Parent tip | `acb5ce65f189582fd6438e7c1d8c6acdd1027664` |
| Changes | G1 nom D2 inspecté sous verrou ; G2 E2E T1→T5 sans PATCH ; G3 writeStatus APPLIED_CURRENT/SUPERSEDED ; T3 sans REQUEST_EFFECT artificiel |
| Schema | aucune nouvelle migration (013 inchangée) |
| Compatibilité | correctif compatible candidat MINOR |
| Tests | UNIT projection/writeStatus PASS ; PG create/PATCH/intent PASS ; BROWSER multi-tours sans PATCH PASS |
| Limites | PF-CRE-14 ouvert ; Nora LIVE NOT PROVEN ; MORRIS UI PENDING ; gate 013 avant RECETTE |
| Lanes | DEV BUILD `T03qorYZpGs0odz56Nb9f` ; RECETTE `:3200` **inchangée** (`b05dacf4` / `20blGylSEta7201PgVvlw`) |
| Push Product | **AUCUN** |
| Verdict candidat | `READY WITH RESERVES — SAS NORA GUARANTEES CONSOLIDATED` |

## delivery_id: DELIV-2026-11-16-ML4D-SAS-NORA-CONVERGENCE-CORRECTED

| Field | Value |
| --- | --- |
| Date | 2026-11-16 ~12:40 CET (Europe/Paris) |
| Macro-lot | ML4D — Sas Nora correctif final (PATCH API / qualification / multi-tours) |
| Type | EVOL / MINOR candidate · **NO RELEASE** |
| Branch locale | `feat/next-ml4d-sas-nora-convergence-20261116` |
| Parent tip | `1dfc79ff824a8c947ed7c013217ff948aaba5b06` |
| Changes | PATCH CAS+HTTP ; assessment sans heuristique ; proposedProjectName ; multi-tours T1–T5 ; mission name binding accepte nom inspecté |
| Schema | aucune nouvelle migration (013 inchangée) |
| Limites | PF-CRE-14 ouvert ; Nora LIVE NOT PROVEN ; gate 013 avant RECETTE |
| Lanes | DEV `:3102` BUILD `4uaTx97JzcebLhzIfr8h-` ; RECETTE `:3200` **inchangée** (`b05dacf4` / `20blGylSEta7201PgVvlw`) |
| Push Product | **AUCUN** |
| Verdict candidat | `READY WITH RESERVES — SAS NORA CONVERGENCE CORRECTED` |

## delivery_id: DELIV-2026-11-16-ML4D-SAS-NORA-CORRECTIVE

| Field | Value |
| --- | --- |
| Date | 2026-11-16 ~12:00 CET (Europe/Paris) |
| Macro-lot | ML4D — Sas Nora correctif intégré (A concurrence nom / B correction Pilote / C maturation / D UI) |
| Type | EVOL / MINOR candidate · **NO RELEASE** |
| Branch locale | `feat/next-ml4d-sas-nora-convergence-20261116` |
| Parent tip | `596718b1029f32e48c1cb5c9a6ac586372b857c1` |
| Changes | Verrou pilote + comparaison JS ; aperçu Pilote synchronisé projection ; assessment structuré post-commit ; chrome sas sans onglets principaux |
| Schema | aucune nouvelle migration (013 inchangée) |
| Limites | PF-CRE-14 ouvert ; Nora LIVE NOT PROVEN ; gate 013 avant RECETTE |
| Lanes | DEV `:3102` BUILD `9uKvoZLw0AsjIFm46-eAC` ; RECETTE `:3200` **inchangée** (`b05dacf4` / `20blGylSEta7201PgVvlw`) |
| Push Product | **AUCUN** |
| Verdict candidat | `READY WITH RESERVES — SAS NORA CORRECTIVE INTEGRATION` |

## delivery_id: DELIV-2026-11-16-ML4D-SAS-NORA-CONVERGENCE

| Field | Value |
| --- | --- |
| Date | 2026-11-16 ~11:25 CET (Europe/Paris) |
| Macro-lot | ML4D — Sas Nora convergence (conversation → projection → création → continuité) |
| Type | EVOL / MINOR candidate compatible · **NO RELEASE** |
| Branch locale | `feat/next-ml4d-sas-nora-convergence-20261116` |
| Parent tip | `b05dacf47983ed8d914c92619ede5ffe65ce9264` (UX-004 D2 guards) |
| Contrats | docs branch `22ee5540` — contrat-convergence-fonctionnelle + technique |
| Changes | Projection D2 JSONB additive ; wire depuis qualification Nora ; aperçu vivant ; rail sas minimal ; unicité nom même Pilote (app-level) ; tests UNIT/PG ; as-built |
| Schema | `013_preparation_projection.sql` — `projection_json` jsonb nullable (réversible) |
| Contradiction | PF-CRE-14 vs unicité Morris — app-level only ; R2 non réécrit |
| Limites | Nora LIVE NOT PROVEN ; UI Morris PENDING ; pas de UNIQUE SQL (historique) ; régularisation normative ouverte |
| Lanes | DEV `:3102` ; E2E `:3101` ; RECETTE `:3200` **inchangée** (`b05dacf4` / `20blGylSEta7201PgVvlw`) |
| Push Product | **AUCUN** |
| Verdict candidat | `READY WITH RESERVES — SAS NORA INTEGRATED` |

## delivery_id: DELIV-2026-11-16-ML4D-UX004-D2-GUARDS


| Field | Value |
| --- | --- |
| Date | 2026-11-16 ~09:20 CET (Europe/Paris) |
| Macro-lot | ML4D — UX-004 D2 guards (effet honnête + single-flight) |
| Type | EVOL / PATCH candidate compatible · **NO RELEASE** |
| Branch locale | `feat/next-ml4d-ux004-portfolio-20261116` |
| Parent tip | `fb0ac5c865f1d562a3778e207e5e8729165c5c4d` |
| Causes | (A) UNCERTAIN confirmé à tort via diff d'ids portefeuille ; (B) verrous locaux shell/portefeuille non partagés |
| Changes | `runOpenPreparation` single-flight document-scoped ; UNCERTAIN sans upgrade portfolio ; messages honnêtes ; tests unit + Playwright concurrence inter-entrées |
| Schema / API | unchanged |
| Limites | Garde frontend ≠ idempotence serveur ; hors multi-onglet / multi-session |
| Lanes | DEV `:3102` ; E2E `:3101` ; RECETTE `:3200` **inchangée** (`bc878568` / `3g7UH7AXjSWhxrT20D3-w`) |
| Push Product | **AUCUN** |
| Verdict candidat | `READY FOR CHATGPT REVIEW — UX-004 D2 GUARDS` |

## delivery_id: DELIV-2026-11-16-ML4D-UX004-NAV-BREADCRUMB-CORRECTIF

| Field | Value |
| --- | --- |
| Date | 2026-11-16 ~09:00 CET (Europe/Paris) |
| Macro-lot | ML4D — UX-004 correctif borné navigation Nouveau projet + fil d'Ariane |
| Type | EVOL / PATCH candidate compatible · **NO RELEASE** |
| Branch locale | `feat/next-ml4d-ux004-portfolio-20261116` |
| Parent tip | `bc8785683c30430aa99bc76e138ba10f49c71c39` |
| Base UX-003 | `a77a3a2bf7b942038d771fdcdd2e7a6410330784` (préservé) |
| Base main | `997d4c4e8204993de7107552898c8cc08cd3b0ed` |
| Cause | Rail « Nouveau projet » → `/portfolio#nouvelle-preparation` (détour portefeuille) ; fil d'Ariane figé « Portefeuille » sur Intégrations |
| Changes | Action partagée `openPreparation` (POST D2 unique, ACK sans retry) ; rail/mobile/portefeuille même parcours ; breadcrumb route-aware (`Portefeuille` / `Intégrations`) ; tests unit + Playwright |
| Schema / API | unchanged |
| Lanes | DEV `:3102` ; E2E `:3101` ; RECETTE `:3200` **inchangée** (`bc878568` / BUILD `3g7UH7AXjSWhxrT20D3-w`) |
| Validations | tsc PASS ; lint warnings préexistants ; build PASS ; vitest open-preparation+studio-rail 16 PASS ; Playwright UX-004+UX-003 18 PASS (BROWSER FAKE) |
| Push Product | **AUCUN** |
| RECETTE | **NON MODIFIÉE** — nouveau SHA non servi ; GO distinct requis |
| Verdict candidat | `READY FOR CHATGPT REVIEW — UX-004 CORRECTIF` |

## delivery_id: DELIV-2026-11-16-ML4D-UX004-PORTFOLIO-SHELL

| Field | Value |
| --- | --- |
| Date | 2026-11-16 ~08:15 CET (Europe/Paris) |
| Macro-lot | ML4D — UX-004 convergence portefeuille et shell personnel |
| Type | EVOL / MINOR candidate UX · **NO RELEASE** |
| Branch locale | `feat/next-ml4d-ux004-portfolio-20261116` |
| Base UX-003 | `a77a3a2bf7b942038d771fdcdd2e7a6410330784` (préservé) |
| Base main | `997d4c4e8204993de7107552898c8cc08cd3b0ed` |
| Changes | Rail personnel fixe + scroll contenu indépendant ; nav unique Portefeuille / Nouveau projet ; nav mobile inférieure ; libellé Préparations ouvertes ; cartes sans id technique ; états vides/mixtes ; tests e2e/F2 ; contrat visuel UX-004 |
| Schema | unchanged |
| Lanes | DEV explicite `:3102` ( `:3100` déjà occupé par autre worktree ) ; E2E `:3101` ; RECETTE `:3200` **inchangée** (`a77a3a2` / `vYeNRRzvLN03N73wmcKkR`) ; STABLE NOT AVAILABLE |
| Validations | tsc PASS ; lint warnings préexistants ; build PASS ; vitest unit ciblés PASS ; Playwright UX-004+UX-003 19 PASS ; F2 rail 246 / topbar 66 |
| Push Product | **AUCUN** |
| RECETTE | **NON MODIFIÉE** (GO distinct requis pour nouveau SHA) |
| Verdict candidat | `READY FOR CHATGPT REVIEW — UX-004 DEV` |

## delivery_id: DELIV-2026-11-16-ML4D-UX003-UNIFIED-ENTRY-RECETTE

| Field | Value |
| --- | --- |
| Date | 2026-11-16 ~06:40 CET (Europe/Paris) |
| Macro-lot | ML4D — UX-003 corrections finales + mise à disposition RECETTE locale |
| Type | EVOL / MINOR candidate UX · **NO RELEASE** |
| Branch locale | `feat/next-ml4d-ux003-unified-entry-20261116` |
| Base | `main@997d4c4e8204993de7107552898c8cc08cd3b0ed` |
| Parent candidate | `31f23858ef5ed9cb8e6318133c3c399f39777b71` |
| Changes | Status hors panneau (anti-troncature) ; `testLoginAvailable` via `/api/auth/status` ; `/` → `/login` si non auth ; tests e2e étendus ; RECETTE figée |
| Schema | unchanged |
| Lanes | DEV + E2E `:3101` ; RECETTE `:3200` worktree/build séparé ; STABLE NOT AVAILABLE |
| Push / PR | **NON** |
| Version produit | NOT AVAILABLE |
| Status | candidate locale figé — EN ATTENTE MORRIS UX RECETTE |
| Risks | Cookie same-host réserve ENV-01 A (mitigation profils navigateur) ; session_expired simulé ; CTA F2 Δ2 px |


## delivery_id: DELIV-2026-11-16-ML4D-UX003-UNIFIED-ENTRY

| Field | Value |
| --- | --- |
| Date | 2026-11-16 ~01:30 CET (Europe/Paris) |
| Macro-lot | ML4D — UX-003 Entrée unifiée (desktop / mobile / session expirée) |
| Type | EVOL / MINOR candidate UX · **NO RELEASE** |
| Branch locale | `feat/next-ml4d-ux003-unified-entry-20261116` |
| Base | `main@997d4c4e8204993de7107552898c8cc08cd3b0ed` |
| Figma | `574:425` · `574:466` · `574:490` (file `itgvCulInEnFY6DvgIegvP`) |
| Changes | Composant `UnifiedStudioEntry` ; `/login` sans rail ; assets décor ; variante `?reason=session_expired` ; tests unit+e2e+captures |
| Schema | unchanged |
| Lanes | DEV / E2E isolés ; RECETTE non mutée ; STABLE NOT AVAILABLE |
| Push / PR | **NON** — GO Morris requis pour publication projet |
| Version produit | NOT AVAILABLE (attribution Morris) |
| Status | candidate locale — supersédé par DELIV-…-RECETTE après corrections |
| Risks | Session expirée non détectée nativement ; DEV strip hors Figma ; F2 ctaW delta 2 CSS px |


## delivery_id: DELIV-2026-11-15-ML4C-NAV-SURFACE-INTENT

| Field | Value |
| --- | --- |
| Date | 2026-11-15 ~19:40 CET (Europe/Paris) ; régularisation preuves ~20:50 CET |
| Macro-lot | ML4C — Fiabilisation navigation surface + clôture documentaire PR #678 |
| Type | PATCH correctif / NO RELEASE |
| Branch | `docs/next-ml4c-closure-20261115` |
| Base | `main@05e71a7166562211b1c8c168a40dcd35e4f8c8a3` |
| Parent tip (docs HEAD avant correctif) | `968ea252fb46732d0862e3809390b1a36e6f991b` |
| Correctif initial SHA | `1a657684f44228768365f9f2d507e2e95e9857d2` |
| Hygiene WS SHA | `69aa8b1d477fd3add7ca038815c7157b9b467f7e` |
| CI SUCCESS (correctif+WS) | run `43749279172` on `69aa8b1d` — Build + Next Required Gate + Studio Required Gate |
| Régularisation | intent scopé `projectId` ; `data-project-load-state` ; e2e concurrence post-ready + isolation A→B |
| Tree web ML4C initial | `f2427adcd31b044115f85cdc48cfb6dd157d9551` |
| Tree web @69aa8b1d | `787537cb344cc2c13dc3cd20c43e8572d52249af` |
| Tree web post-régularisation | `3f34d2ad4a4340fc2fdf6f19ac0b15858441e39a` |
| HEAD régularisation | `c2d9b24f5db474a7a40bc13edc027582b154480b` |
| Cause | Concurrent `load()` `replace(?surface=travail)` vs rail `<Link>` sans intent partagé ; intent global non isolé entre projets |
| Changes | Intent project-scoped ; load-state observable ; tests unit/e2e concurrence+isolation ; as-built addendum |
| Schema | unchanged |
| Lanes | DEV / E2E `:3101` / PG isolé ; RECETTE non mutée ; STABLE NOT AVAILABLE |
| Tests locaux (régularisation) | UNIT 369 ; PG 471 ; BUILD PASS ; Playwright 31 PASS |
| CI SUCCESS (régularisation) | run `43755023230` on `c2d9b24f` — Build + Next Required Gate ; Studio Required Gate `43755023210` |
| Status | PR readiness — gate merge Morris |
| Risks | Réserves ML4C historiques inchangées (S05-06/08, TTL, ENV-R09, Git REAL, LIVE) |


## delivery_id: DELIV-2026-11-15-ML4C-REVISE-FENCE-TITLE-PROVENANCE

| Field | Value |
| --- | --- |
| Date | 2026-11-15 ~06:25 CET (Europe/Paris) |
| Macro-lot | ML4C — Clôture réserve A : provenance titre fence (STRUCTURED vs LEGACY_UNTITLED) |
| Type | PATCH corrective Critical (NO RELEASE) |
| Branch | `fix/next-semantic-intent-convergence-20261112` |
| Parent tip | `c777358eacefa94c33b04a4d590ce9da7a8c525c` (LOCAL ONLY) |
| Prior handoff | `sfia/review-handoff@37dea98c` blob `b892e70d` |
| Lane | UNIT/PG DEV ; Playwright E2E `:3101` ; LIVE NOT RUN ; RECETTE non mutée |
| Cause | `isLegacyUntitledSectionFence` s’appuyait sur le texte sentinel seul — une fence STRUCTURED `title-b64=Document Nora` était admise à tort |
| Changes | `titleProvenance` sur extract ; exception sectionScoped uniquement si `LEGACY_UNTITLED` |
| Schema | unchanged |
| Tests | UNIT 363 ; PG 471 ; BUILD PASS ; E2E ciblés 11 PASS ; LIVE NOT RUN |
| Status | Product LOCAL ONLY ; Review Handoff L3 in-cycle |


## delivery_id: DELIV-2026-11-15-ML4C-REVISE-SOURCE-CONFLICT

| Field | Value |
| --- | --- |
| Date | 2026-11-15 ~05:05 CET (Europe/Paris) |
| Macro-lot | ML4C — Remédiation REVISE D4 `PROPOSAL_SOURCE_CONFLICT` (LIVE-03) |
| Type | PATCH corrective Critical (NO RELEASE) |
| Branch | `fix/next-semantic-intent-convergence-20261112` |
| Parent tip | `a30d47d295979b93fbb0093ca38db1d3ccd20c5c` (LOCAL ONLY) |
| Design | `c883db07` conception corrective D4 continuité |
| Prior LIVE handoff | `sfia/review-handoff@7433bdfd` blob `0b1e87c8` |
| Lane | UNIT/PG DEV ; Playwright E2E `:3101` ; LIVE DEV `:3100` borné ; RECETTE non mutée |
| Cause | CAUSE B (+ A) — fence LEGACY sans H1 → titre sentinel `Document Nora` ≠ titre document ; LF structurel seul sur le corps |
| Changes | `confrontProposalWithFence(..., { sectionScoped })` ; constante `LEGACY_UNTITLED_DOCUMENT_TITLE` ; câblage REVISE `service.ts` |
| Schema | unchanged |
| Tests | UNIT 359 ; PG 470 ; BUILD PASS ; E2E ciblés 11 PASS ; LIVE REVISE PROVEN (DELTA-15 → v2 AVAILABLE) |
| Status | Product LOCAL ONLY ; Review Handoff L3 in-cycle |


## delivery_id: DELIV-2026-11-15-ML4C-S05-BROWSER-ORACLE

| Field | Value |
| --- | --- |
| Date | 2026-11-15 ~00:05 CET (Europe/Paris) |
| Macro-lot | ML4C — Triage/remédiation oracles E2E S05 real-api (SAFE vs RISK UNKNOWN) |
| Type | PATCH test/fixture Critical (NO RELEASE) |
| Branch | `fix/next-semantic-intent-convergence-20261112` |
| Parent tip | `6c50a1446734341b43a4f110aacde21c727fb2b1` (LOCAL ONLY) |
| Design | `c883db07` / blob `da397424` |
| Prior handoff | `sfia/review-handoff@9fe6f63c` blob `7d57f65b` |
| Lane | Playwright E2E `:3101`/`sfia_next_e2e` ; UNIT/PG DEV ; RECETTE `:3200` non mutée |
| Changes | `seed_unknown_effect_risk` + oracles SAFE/RISK dans `ml4c-s05-real-api.spec.ts` ; runtime inchangé |
| Schema | unchanged |
| Tests | UNIT 351 ; PG 468 ; BUILD PASS ; real-api 8 PASS ; continuity 3 PASS ; LIVE NOT RUN |
| Status | Product LOCAL ONLY ; Review Handoff L3 in-cycle |


## delivery_id: DELIV-2026-11-14-ML4C-P3-ASSERTION-CLOSURE

| Field | Value |
| --- | --- |
| Date | 2026-11-14 ~23:30 CET (Europe/Paris) |
| Macro-lot | ML4C — Clôture écarts P3 NOT_EXECUTED vs FAILED + qualification DEV |
| Type | PATCH test/qualification Critical (NO RELEASE) |
| Branch | `fix/next-semantic-intent-convergence-20261112` |
| Parent tip | `a2d37d1f600836f353f44061687f0795cdc10377` (LOCAL ONLY) |
| Prior handoff | `sfia/review-handoff@c3ec20fb` blob `fd32dd8e` |
| Lane | DEV PG `:5433` ; Playwright E2E `:3101`/`sfia_next_e2e` ; RECETTE `:3200` non mutée |
| Changes | assertions C10 / B-iso-neg CREATE+REVISE → NOT_EXECUTED pré-effet (runtime inchangé) |
| Schema | unchanged |
| Tests | UNIT 351 ; integration 468 GREEN ; BUILD PASS ; E2E targeted PASS ; LIVE NOT RUN |
| Status | Product LOCAL ONLY ; Review Handoff L3 in-cycle |


## delivery_id: DELIV-2026-11-14-ML4C-S05-KNOWLEDGE-OWNER-EVIDENCE

| Field | Value |
| --- | --- |
| Date | 2026-11-14 ~23:05 CET (Europe/Paris) |
| Macro-lot | ML4C — Complément S05 knowledge owner evidence (acquis/open_points/subjects) |
| Type | PATCH corrective Critical complementary (NO RELEASE) |
| Branch | `fix/next-semantic-intent-convergence-20261112` |
| Parent tip | `67cfaceafbce89c6d30a150a43e57fcd1f7720ae` (LOCAL ONLY) |
| Design | `c883db07` / blob `da397424` |
| Prior handoff | `sfia/review-handoff@66b44bc2` blob `f4c70543` |
| Lane | DEV PG `:5433` ; RECETTE `:3200`/`:5434` non mutées |
| Changes | structured knowledge provenance probe ; open_points ; subject non-attribution ; K01–K10 PG |
| Schema | unchanged |
| Tests | UNIT 351 PASS ; PG knowledge+S05+D4 PASS ; BUILD PASS ; BROWSER/LIVE NOT RUN |
| Status | Product LOCAL ONLY ; Review Handoff L3 in-cycle |


## delivery_id: DELIV-2026-11-14-ML4C-S05-OWNER-EVIDENCE

| Field | Value |
| --- | --- |
| Date | 2026-11-14 ~22:30 CET (Europe/Paris) |
| Macro-lot | ML4C — Remédiation S05 R-01/R-02 (owner evidence + SAME_INTENT) |
| Type | PATCH corrective Critical complementary (NO RELEASE) |
| Branch | `fix/next-semantic-intent-convergence-20261112` |
| Parent tip | `3d0eab6f01cb8013990193cea93e8bfa5248831d` (LOCAL ONLY) |
| Design | `c883db07` / blob `da397424` |
| Prior ChatGPT | REVIEW NOT APPROVED — SAFETY GAP / REVIEW PACK INCOMPLETE |
| Lane | DEV + Vitest PG `:5433` ; RECETTE :3200/:5434 non mutées |
| Changes | `probeSiblingOwnerEffects` ; `buildTurnCorrelationKeys` ; sibling `operationId` ; S05-R* UNIT+PG |
| Schema | unchanged |
| Tests | UNIT 351 PASS ; PG S05/D4 focused PASS ; BUILD PASS ; BROWSER/LIVE NOT RUN |
| Status | Product LOCAL ONLY ; Review Handoff L3 remédiation in-cycle |


## delivery_id: DELIV-2026-11-14-ML4C-D4-S05-CONTINUITY

| Field | Value |
| --- | --- |
| Date | 2026-11-14 ~22:05 CET (Europe/Paris) |
| Macro-lot | ML4C — Fiabilité création/révision documentaire D3/D4 + continuité S05 |
| Type | PATCH corrective Critical integrated (NO RELEASE) |
| Branch | `fix/next-semantic-intent-convergence-20261112` |
| Parent tip | `d936da81ebf7d17eb78cc11da0538df000281a4a` (LOCAL ONLY) |
| Design | `c883db07` / blob `da397424` |
| Prior P0 handoff | `ce53377c` / blob `ed74c45c` |
| Lane | DEV + Vitest PG `sfia_next_e2e` ; RECETTE/STABLE non mutées |
| Changes | confront structural LF ; S05 risk policy ; ACK NOT_EXECUTED ; fence-after-ACK ; Nora sas guidance |
| Schema | unchanged |
| Tests | UNIT PASS ; PG focused PASS ; BUILD PASS ; E2E/LIVE NOT RUN |
| Status | SUPERSEDED IN PART by DELIV-2026-11-14-ML4C-S05-OWNER-EVIDENCE (R-01/R-02) ; P1/P3 retained | |



## delivery_id: DELIV-2026-11-14-ML4C-PROVENANCE-PARSE-FINAL

| Field | Value |
| --- | --- |
| Date | 2026-11-14 ~12:50 CET (Europe/Paris) |
| Macro-lot | ML4C — Fermeture fallback provenance stockée illisible + preuve 100 paires E2E |
| Type | INC Critical corrective (NO RELEASE) |
| Branch | `fix/next-semantic-intent-convergence-20261112` @ base `67bf6b0b` |
| Parent tip | `67bf6b0b49cd5da64c1e10e872b8f80f4a64efd0` |
| Prior handoff | `sfia/review-handoff@357008ea` blob `b111a972` |
| Lane | DEV + E2E `sfia_next_e2e` ; RECETTE/STABLE non mutées |
| Changes | `reconcileWithProvenanceResolution` refuse stored parse null ; E2E 200 msgs (100 pairs) |
| Schema | unchanged |
| Tests | PARSE-01…12 + FLOW-100 + non-rég ; LIVE NOT PROVEN |
| Status | Product LOCAL ONLY ; Review Handoff L3 published in-cycle |

## delivery_id: DELIV-2026-11-14-ML4C-SEALED-IDENTITY-FINAL

| Field | Value |
| --- | --- |
| Date | 2026-11-14 ~12:20 CET (Europe/Paris) |
| Macro-lot | ML4C — Fermeture identité scellée (no downgrade + field presence) + E2E HTTP same command |
| Type | INC/EVOL Critical corrective integrated (NO RELEASE) |
| Branch | `fix/next-semantic-intent-convergence-20261112` @ base `67bf6b0b` |
| Parent tip | `67bf6b0b49cd5da64c1e10e872b8f80f4a64efd0` |
| Prior handoff | `sfia/review-handoff@70f43b3f` blob `37ae086f` |
| Lane | DEV + E2E `sfia_next_e2e` ; RECETTE/STABLE non mutées |
| Changes | resolveProvenanceIdentity dual (request+stored) ; hasOwn required fields ; integrated PREPARE→GET |
| Schema | unchanged |
| Tests | DOWN/FIELD/E2E + non-rég ; LIVE NOT PROVEN |
| Status | Product LOCAL ONLY ; Review Handoff L3 published in-cycle |

## delivery_id: DELIV-2026-11-14-ML4C-SEALED-REPLAY-FINAL

| Field | Value |
| --- | --- |
| Date | 2026-11-14 ~11:40 CET (Europe/Paris) |
| Macro-lot | ML4C — Sealed replay fail-closed + historical fence tag compatibility |
| Type | INC/EVOL Critical corrective integrated (NO RELEASE) |
| Branch | `fix/next-semantic-intent-convergence-20261112` @ base `67bf6b0b` |
| Parent tip | `67bf6b0b49cd5da64c1e10e872b8f80f4a64efd0` |
| Prior handoff | `sfia/review-handoff@c06ffffa` blob `48b0911a` |
| Lane | DEV + E2E `sfia_next_e2e` ; RECETTE/STABLE non mutées |
| Changes | resolveProvenanceIdentity ; SEALED_INVALID refuse ; tag case-insensitive LEGACY ; FLOW USER replay + HTTP GET |
| Schema | unchanged |
| Tests | SEAL/COMPAT/FLOW + non-rég ; LIVE NOT PROVEN |
| Status | LOCAL ONLY product ; Review Handoff L3 published in-cycle |

## delivery_id: DELIV-2026-11-14-ML4C-DOCUMENT-INTEGRITY-FINAL

| Field | Value |
| --- | --- |
| Date | 2026-11-14 ~11:20 CET (Europe/Paris) |
| Macro-lot | ML4C — Fermeture définitive intégrité documentaire (P0-A / P0-B / P1) |
| Type | INC/EVOL Critical corrective integrated (NO RELEASE) |
| Branch | `fix/next-semantic-intent-convergence-20261112` @ base `67bf6b0b` |
| Parent tip | `67bf6b0b49cd5da64c1e10e872b8f80f4a64efd0` |
| Prior handoff | `sfia/review-handoff@3efc082a` blob `855a436c` |
| Lane | DEV + E2E `sfia_next_e2e` ; RECETTE/STABLE non mutées |
| Changes | parseFenceMeta 3-états ; SHA recalculé DB ; confrontProposalWithFence ; PREPARE→N+100 |
| Schema | unchanged |
| Tests | META/HASH/SRC/N+100 + non-régression ; LIVE NOT PROVEN |
| Status | LOCAL ONLY — Review Pack FULL + handoff L3 ; aucun push produit |

## delivery_id: DELIV-2026-11-14-ML4C-DOCUMENT-INVARIANT-CLOSURE

| Field | Value |
| --- | --- |
| Date | 2026-11-14 ~11:00 CET (Europe/Paris) |
| Macro-lot | ML4C — Fermeture invariants documentaires F-01…F-05 |
| Type | INC/EVOL Critical corrective integrated (NO RELEASE) |
| Branch | `fix/next-semantic-intent-convergence-20261112` @ base `67bf6b0b` |
| Parent tip | `67bf6b0b49cd5da64c1e10e872b8f80f4a64efd0` |
| Prior handoff | `sfia/review-handoff@c1add5cb` blob `714a86d1` |
| Lane | DEV + E2E `sfia_next_e2e` ; RECETTE/STABLE non mutées |
| Changes | F-01 identity compare ; F-02 reversible fence codec ; F-03 PREPARE durableProposal ; F-04 ASSISTANT_MESSAGE source ; F-05 binding selector + HTTP 409 ; P1 fitBudget/ambiguity/browser |
| Schema | unchanged |
| Tests | unit 289 PASS ; PG 393 PASS ; Playwright ML4C ciblé ; tsc/eslint/build PASS ; LIVE NOT PROVEN |
| Status | LOCAL ONLY — Review Pack FULL + handoff L3 ; aucun push produit |

## delivery_id: DELIV-2026-11-14-ML4C-CONTINUITE-CRITICAL-CORRECTIVE

| Field | Value |
| --- | --- |
| Date | 2026-11-14 ~10:10 CET (Europe/Paris) |
| Macro-lot | ML4C — Correctif Critical Review (C-01…C-07) continuité Nora / D4 |
| Type | INC/EVOL Critical corrective integrated (NO RELEASE) |
| Branch | `fix/next-semantic-intent-convergence-20261112` @ base `67bf6b0b` |
| Parent tip | `67bf6b0b49cd5da64c1e10e872b8f80f4a64efd0` |
| Prior handoff | `sfia/review-handoff@93e277c2` blob `510b410f` |
| Lane | DEV + E2E `sfia_next_e2e` ; RECETTE/STABLE non mutées |
| Changes | reconcile read-only ; canonicalize proposal ; prior assistant source ; correlation salt ; history walk/budget ; UX 320+ |
| Schema | unchanged |
| Tests | unit 277 PASS ; PG ML4C 29 PASS ; Playwright C-07 320+ PASS ; tsc/eslint/build PASS ; LIVE NOT PROVEN |
| Status | LOCAL ONLY — Review Pack FULL + handoff L3 ; aucun push produit |

## delivery_id: DELIV-2026-11-14-ML4C-CONTINUITE-NORA-DOCUMENTS

| Field | Value |
| --- | --- |
| Date | 2026-11-14 ~09:30 CET (Europe/Paris) |
| Macro-lot | ML4C — Continuité cognitive Nora, historique long et création/révision documentaire D4 |
| Type | EVOL Critical integrated (NO RELEASE) |
| Branch | `fix/next-semantic-intent-convergence-20261112` (local) = tip `origin/build/next-ml4c-functional-convergence@67bf6b0b` |
| Parent tip | `67bf6b0b49cd5da64c1e10e872b8f80f4a64efd0` |
| Lane | DEV `:5433` + E2E `sfia_next_e2e` ; RECETTE/STABLE non mutées |
| Changes | history-tools + SDK tools ; documentProposal ; document-command admit/seal ; CREATE atomique + REVISE fence/fingerprint ; UX composeur sticky ; as-built |
| Schema | unchanged (indexes existants utilisés) |
| Tests | unit 272 PASS ; PG history+document-command 11 PASS ; ML2 Q10 O-05 PASS ; Playwright composer PASS ; LIVE NOT PROVEN |
| Status | LOCAL ONLY — Review Pack FULL + handoff L3 ; aucun push produit |

## delivery_id: DELIV-2026-11-12-ML4C-FINAL-SCOPE-GUARDS-RECETTE

| Field | Value |
| --- | --- |
| Date | 2026-11-12 ~19:20 CET (Europe/Paris) |
| Macro-lot | ML4C R5 — gardes finales cible durable (`*` / kind D6) + freeze RECETTE |
| Type | EVOL Critical corrective + mise à disposition RECETTE (NO RELEASE) |
| Branch | `fix/next-semantic-intent-convergence-20261112` → `build/next-ml4c-functional-convergence` |
| Parent tip | `d7c28a21a9e41c5e5fb2af7415fb59e8a6cf247b` |
| Lane | DEV/E2E tests ; RECETTE figée après CI GREEN (campagne ML4C-UAT-2026-11-12) |
| Changes | `restrictionTargetMatchesHint` fail-closed vs globale ; LIFT exige hint durable ; `resolveReviseDecisionTarget` exige RECORD_DECISION ; tests G01–G05 / D01–D07 |
| Schema | unchanged |
| Tests | unit 252 PASS (248+4) ; PG 336 PASS (324+12 G/D) ; Playwright 25 PASS ; LIVE NOT RUN |
| Status | PUSH PR #676 puis freeze RECETTE si CI GREEN |

## delivery_id: DELIV-2026-11-12-ML4C-AUTHORITY-HARDENING

| Field | Value |
| --- | --- |
| Date | 2026-11-12 ~18:40 CET (Europe/Paris) |
| Macro-lot | ML4C — sécurisation frontières d’autorité R1/R2/R3 (PR #676) |
| Type | EVOL Critical corrective / SECURITY / QUALITY (NO RELEASE) |
| Branch | `fix/next-semantic-intent-convergence-20261112` → `build/next-ml4c-functional-convergence` |
| Parent tip | `9c163d621589e7ba9d7369ad5a0342a9bbde8b04` |
| Lane | DEV/E2E `sfia_next_e2e` ; RECETTE/STABLE non mutées |
| Changes | Résolveur propriétaire unique `durable-target-resolve.ts` (REVISE/LIFT) ; body HTTP = écho uniquement ; fixtures explicites (`registerExplicitFixture`) ; suppression `registerPgUtteranceFixture` ; ENV-R06A/B (NOT_VERIFIED si :5434 absent) ; tests négatifs multi-cible D6/restriction |
| Schema | unchanged |
| Tests | unit 248 PASS ; PG 324 PASS ; Playwright 25 PASS ; tsc/eslint/build PASS ; LIVE NOT RUN |
| Status | PUSH PR #676 — CI distante à observer sur nouveau SHA |

## delivery_id: DELIV-2026-11-12-ML4C-SEMANTIC-CI-PARITY

| Field | Value |
| --- | --- |
| Date | 2026-11-12 ~17:50 CET (Europe/Paris) |
| Macro-lot | ML4C — correctif non-régression sémantique + CI PG (PR #676) |
| Type | EVOL Critical corrective QA (NO RELEASE) |
| Branch | `fix/next-semantic-intent-convergence-20261112` → `build/next-ml4c-functional-convergence` |
| Parent tip | `83fd9ecef2d952c90a828d68a192e105c83be35f` |
| Lane | DEV/E2E `sfia_next_e2e` ; RECETTE/STABLE non mutées |
| Changes | Helpers fixtures typées ; adaptation 5 suites PG (53 échecs CI) ; ENV-R06 NOT_VERIFIED si :5434 absent ; P1 USER_MESSAGE accepte decisionId/restrictionId résolus depuis hints durables ; C02 fault hook après autorité SEM/TV ; P1 follow-on D4 différé tant que D2 attend l'acte Pilote ; P1 pending ACK-lost conservé (pas d'écrasement B) ; PilotagePanel OPEN toujours structuré |
| Schema | unchanged |
| Tests | unit 248 PASS ; PG 318 PASS (baseline conservée) ; Playwright Atlas+ML3 9 PASS ; lint/build PASS ; LIVE NOT RUN |
| Status | PUSH PR #676 — CI distante à observer sur nouveau SHA |

## delivery_id: DELIV-2026-11-12-ML4C-SEMANTIC-INTENT-FINAL-RUNTIME-QUAL

| Field | Value |
| --- | --- |
| Date | 2026-11-12 ~15:10 CET (Europe/Paris) |
| Macro-lot | ML4C — Q1 real D2 AWAITING_PILOT_ACT + S05 / Q2 ENV-01 runtime+PG isolation |
| Type | EVOL Critical corrective QA (NO RELEASE) |
| Branch | `fix/next-semantic-intent-convergence-20261112` (local only) |
| Parent tip | `2416e2ee25662821b015407346c64ec204f67488` |
| Lane | DEV isolé ; Playwright :3101 / `sfia_next_e2e` ; RECETTE :3200 non mutée (creds DENIED :5434) |
| Changes | Tests Q1 parcours D2 réel (PG+E2E) ; ENV-01 matrix + cross-lane auth deny ; as-built Q1/Q2 ; **aucune** injection artificielle de mission pour Q1-A |
| Schema | unchanged |
| Tests | Q1 PG 3 PASS ; Q1 E2E 1 PASS ; ENV 6 PASS ; tsc PASS ; related unit/PG PASS ; LIVE NOT RUN |
| Status | LOCAL ONLY — Review Handoff L3 ; IMPLEMENTED — READY FOR CHATGPT REVIEW (reserves LIVE/S02-01/A-006) |

## delivery_id: DELIV-2026-11-12-ML4C-SEMANTIC-INTENT-ADMISSIBILITY-CLOSURE

| Field | Value |
| --- | --- |
| Date | 2026-11-12 ~14:45 CET (Europe/Paris) |
| Macro-lot | ML4C — C-01 AUTH-R06 positif / C-02 S05-REAL-05 AWAITING / C-03 fixture isolation / C-04 pack cumulatif |
| Type | EVOL Critical corrective (NO RELEASE) |
| Branch | `fix/next-semantic-intent-convergence-20261112` (local only) |
| Parent tip | `2416e2ee25662821b015407346c64ec204f67488` |
| Lane | DEV isolé + PG e2e + Playwright :3101 ; RECETTE non mutée |
| Changes | AUTH-R06 OPEN+TRANSITION both APPLIED ; seed_awaiting_mission + S05-REAL-05 ; e2eFixtureMutationsAllowed (E2E obligatoire) ; pack FULL cumulatif |
| Schema | unchanged |
| Tests | AUTH 13 PASS ; fixture gate 6 PASS ; S05 real-api 7 PASS ; LIVE NOT RUN |
| Status | LOCAL ONLY — Review Handoff L3 ; IMPLEMENTED WITH RESERVES — REVIEW REQUIRED |

## delivery_id: DELIV-2026-11-12-ML4C-SEMANTIC-INTENT-EVIDENCE-CLOSURE

| Field | Value |
| --- | --- |
| Date | 2026-11-12 ~14:05 CET (Europe/Paris) |
| Macro-lot | ML4C — F1–F4 evidence closure (reconcile / AUTH real / S05 real API / D4 epistemic) |
| Type | EVOL Critical corrective (NO RELEASE) |
| Branch | `fix/next-semantic-intent-convergence-20261112` (local only) |
| Parent tip | `2416e2ee25662821b015407346c64ec204f67488` |
| Lane | DEV isolé + PG e2e + Playwright :3101 ; RECETTE :3200 non mutée |
| Changes | F1 runner reorder ; F2 AUTH-R01–R14 PG ; F3 S05 real-api E2E ; F4 no FACT from Nora alone + pre/post knowledge roles ; multi-intent durable match |
| Schema | unchanged (no DB migration) |
| Tests | unit+ML4C PG 264 PASS ; AUTH 13 PASS ; E2E S05 real-api 3 PASS ; LIVE NOT RUN ; S02-01 FAIL (source) |
| Status | LOCAL ONLY — Review Handoff L3 ; IMPLEMENTED WITH RESERVES — REVIEW REQUIRED |

## delivery_id: DELIV-2026-11-12-ML4C-SEMANTIC-INTENT-INTEGRATOR-CLOSURE

| Field | Value |
| --- | --- |
| Date | 2026-11-12 ~13:35 CET (Europe/Paris) |
| Macro-lot | ML4C — Integrator closure R1 S05 full / R2 human-act idempotence / R3 D4 semantic knowledge / R4 preuves |
| Type | EVOL Critical corrective (NO RELEASE) |
| Branch | `fix/next-semantic-intent-convergence-20261112` (local only) |
| Parent tip | `2416e2ee25662821b015407346c64ec204f67488` |
| Lane | DEV isolé + PG e2e + Playwright :3101 ; RECETTE :3200 non mutée |
| Changes | S05 gate D2/D4/D5/D6/D7 + missions ; actInstanceId serveur + replay ALREADY_APPLIED ; `d4.record_knowledge` + capitalisation sélective ; sélection preferred-ids |
| Schema | unchanged (Zod envelope extended ; no DB migration) |
| Tests | unit 240 PASS ; PG 35 PASS ; E2E S05 1 PASS ; LIVE NOT RUN ; S02-01 FAIL (source) |
| Status | LOCAL ONLY — Review Handoff L3 ; IMPLEMENTED WITH RESERVES |

## delivery_id: DELIV-2026-11-12-ML4C-SEMANTIC-INTENT-INTEGRATOR

| Field | Value |
| --- | --- |
| Date | 2026-11-12 ~12:45 CET (Europe/Paris) |
| Macro-lot | ML4C — Integrator Lots A–E (superseded by INTEGRATOR-CLOSURE) |
| Type | EVOL Critical corrective (NO RELEASE) |
| Branch | `fix/next-semantic-intent-convergence-20261112` (local only) |
| Parent tip | `2416e2ee25662821b015407346c64ec204f67488` |
| Status | SUPERSEDED |

## delivery_id: DELIV-2026-11-12-ML4C-SEMANTIC-INTENT-CORRECTIVE

| Field | Value |
| --- | --- |
| Date | 2026-11-12 ~12:10 CET (Europe/Paris) |
| Macro-lot | ML4C — Corrective convergence sémantique (D5/D6 / T-03 / S05 / lexical purge) |
| Type | EVOL Critical corrective (NO RELEASE) |
| Branch | `fix/next-semantic-intent-convergence-20261112` (local only) |
| Parent tip | `2416e2ee25662821b015407346c64ec204f67488` |
| Lane | DEV isolé ; RECETTE figée ; STABLE N/A |
| Changes | `pilotageOperation` typé ; match qualification durable owner ; stash `applied` obligatoire ; merge terminal ; `nextTurnKind` serveur ; fixture scénarios exacts ; purge `PHRASES` / corps lexical D4/D5 ; page S05 sans `qualifyThreadTurn` |
| Schema | unchanged |
| Tests | unit 36 PASS ; PG/E2E/LIVE NOT RUN |
| Status | LOCAL ONLY — Review Handoff L3 corrective ; IMPLEMENTED WITH RESERVES |

## delivery_id: DELIV-2026-11-12-ML4C-SEMANTIC-INTENT-CONVERGENCE

| Field | Value |
| --- | --- |
| Date | 2026-11-12 11:43 CET (Europe/Paris) |
| Macro-lot | ML4C — Qualification sémantique Nora + mobilisation gouvernée |
| Type | EVOL Critical — remplacement routeurs lexicaux métier (NO RELEASE) |
| Branch | `fix/next-semantic-intent-convergence-20261112` (local only) |
| Parent tip | `2416e2ee25662821b015407346c64ec204f67488` |
| Lane | DEV isolé ; RECETTE figée `2416e2ee` ; STABLE N/A |
| Changes | Enveloppe `ml4c-sem-qual-v1` ; LIVE `outputType`+Zod ; fixture TEST_BOUNDARY ; D5/D6 après Nora + `preQualified` ; stubs fail-closed ; stash pré-effet — **revue ChatGPT NOT READY → corrective** |
| Schema | unchanged (stash via `resultJson` existant) |
| Tests | unit semantic/intent/S05/cognitive/mission PASS ; PG/E2E/LIVE NOT RUN |
| Status | SUPERSEDED BY CORRECTIVE — réserves D5/D6/T-03/S05/lexical |

## delivery_id: DELIV-2026-11-11-ML4C-S05-POSITIVE-INDEPENDENCE

| Field | Value |
| --- | --- |
| Date | 2026-11-11 (Europe/Paris) |
| Macro-lot | ML4C — INC S05 qualification positive (PR #676) |
| Type | INC — indépendance positivement établie ; inconnu → INCERTAIN (NO RELEASE) |
| Branch | `build/next-ml4c-functional-convergence` |
| Parent tip | `8cff1591` |
| Lane | DEV :5433; mutative → `sfia_next_e2e`; RECETTE/STABLE untouched |
| Changes | Supprime repli « inconnu/? ⇒ indépendant » ; `qualifyThreadTurn` n'établit DIALOGUE_INDEPENDANT que sur marqueurs cognitifs positifs ; INCERTAIN sans pending n'invente pas de pending métier |
| Schema | unchanged |
| Status | PR #676 corrective — CI à rejouer — LIVE/REAL carried |

## delivery_id: DELIV-2026-11-11-ML4C-S05-INTENT-QUALIFICATION

| Field | Value |
| --- | --- |
| Date | 2026-11-11 (Europe/Paris) |
| Macro-lot | ML4C — INC correctif S05 qualification d'intention (PR #676) |
| Type | INC — robustesse qualification vs exclusion (NO RELEASE) |
| Branch | `build/next-ml4c-functional-convergence` |
| Parent tip | `ba91cf71` |
| Lane | DEV :5433; mutative → `sfia_next_e2e`; RECETTE/STABLE untouched |
| Changes | `qualifyThreadTurn` (DIALOGUE_INDEPENDANT / INTENTION_EFFET / INCERTAIN) réutilise `qualifyPilotageIntent` + D4 ; fin du défaut « aucune regex ⇒ indépendant » ; CR-02 OPEN_CYCLE « le » |
| Schema | unchanged |
| Status | PR #676 corrective — CI à rejouer — LIVE/REAL carried |

## delivery_id: DELIV-2026-11-11-ML4C-S03-S05-CORRECTIVE

| Field | Value |
| --- | --- |
| Date | 2026-11-11 (Europe/Paris) |
| Macro-lot | ML4C — INC correctif S03/S05 (même candidat) |
| Type | INC — vérité des effets + pending préservé (NO RELEASE) |
| Branch | `build/next-ml4c-functional-convergence` (local — no project push) |
| Parent tip | `cb0738b5` (S02 taxonomy + S05 dialogue) |
| Lane | DEV :5433; mutative tests → `sfia_next_e2e`; RECETTE/STABLE untouched |
| Changes | S03 `documentSaveToEffectSummary` / no UNKNOWN→FAILED collapse in `continueAfterProjectCreated`; S05 `preserveUnresolvedMetierPending` on independent COMPLETE; classifier tightens interrogative effect requests |
| Schema | unchanged |
| Status | LOCAL CORRECTIVE — ChatGPT technical review — LIVE/REAL gates carried |

## delivery_id: DELIV-2026-11-11-ML4C-FUNCTIONAL-CONVERGENCE

| Field | Value |
| --- | --- |
| Date | 2026-11-11 (Europe/Paris) |
| Macro-lot | ML4C — Convergence fonctionnelle intégrée |
| Type | EVOL — construction locale (NO RELEASE) |
| Branch | `build/next-ml4c-functional-convergence` (local — no project push) |
| Parent | main `6d237452` (ENV-B merged) |
| Lane | DEV :5433; mutative tests → `sfia_next_e2e`; RECETTE/STABLE untouched |
| Changes | S01 honest portfolio status; S02 create ACK reconcile UI + versioned D2_ACK_OBS; S03 continueAfter document ACK; S05 independent-Q while awaiting; S04 cognitive baseline doc (no vector engine); SCRIPTED S06 path reused |
| Schema | unchanged |
| Status | LOCAL CANDIDATE — ChatGPT technical review — LIVE/REAL gates carried |

## delivery_id: DELIV-2026-11-11-ENV-B-VITEST-PG-GATE

| Field | Value |
| --- | --- |
| Date | 2026-11-11 (Europe/Paris) |
| Macro-lot | ML4C / CP2 — ENV-B sécurisation tests PostgreSQL |
| Type | INC — sûreté dispositif de test (NO RELEASE) |
| Branch | `fix/next-env-b-vitest-pg-gate` |
| Parent | main `42aa3739` |
| Lane | DEV :5433; mutative Vitest → `sfia_next_e2e` only; RECETTE/STABLE untouched |
| Changes | Fail-closed Vitest PG gate (`e2e-pg-gate` + setup + `db/client`); CI migrates `sfia_next_e2e` before Vitest integration |
| Schema | unchanged (reuse migrations 001→012 on ephemeral CI E2E DB) |
| Status | PR readiness — merge soumis à décision Morris — NO RELEASE |

## delivery_id: DELIV-2026-11-10-ML4-NORA-PR-READINESS-INTEGRATION

| Field | Value |
| --- | --- |
| Date | 2026-11-10 (Europe/Paris) |
| Macro-lot | Cycle 13 — PR readiness / intégration locale ML4 + Nora continuity |
| Type | EVOL — consolidation candidature (MINOR CANDIDATE, NO RELEASE) |
| Branch | `integrate/next-ml4-nora-pr-readiness-20261110` (local — not pushed) |
| Parent tips | Nora DEV-08 `e40a1baf` + main `6667a438` + docs cadrage `69c27832` + registre RECETTE `2075aa4f` |
| Morris decision | RECETTE ML4 TERMINÉE AVEC RÉSERVES (10/11/2026); R13/R14 NOT RUN carried; no merge GO |
| Changes | Integration merges only — no functional development; candidacy consolidates ML4 Git, post-RECETTE fixes, Nora DEV-01..08, cadrage, RECETTE register |
| Schema | migrations 008–012 inherited from ML4 lineage (unchanged this cycle) |
| Tests on candidacy | unit intent+mission 15; PG global 21 + ACCEPT-01 8; tsc/build PASS |
| Status | LOCAL PR READINESS — READY FOR MORRIS PUSH/PR DECISION — NO PRODUCT PUSH |

## delivery_id: DELIV-2026-11-10-NORA-INTENT-CONTINUITY-DEV-08

| Field | Value |
| --- | --- |
| Date | 2026-11-10 (Europe/Paris) |
| Macro-lot | R5 / Contexte de travail + isolation mission (RG-CTX-001) |
| Type | EVOL — même macro-lot (MINOR CANDIDATE, NO RELEASE) |
| Branch | `feat/next-nora-intent-continuity-20261110` (local — not pushed) |
| Parent | DEV-07 @ `833a3e6c` |
| Lane | DEV :5433; E2E :3101 / `sfia_next_e2e`; RECETTE untouched |
| Changes | `recoverPendingMissionContinuation` binds to `create_project_commands` d2:mission owner act for THIS project — never lone neighboring awaiting; S06/S07/S05 isolation proofs; interproject Nora read = N/A non-implemented (D4 tools prep-scoped) |
| Schema | unchanged |
| Tests | PG global 21; ACCEPT-01 8; Playwright Atlas 2; tsc/build |
| Status | LOCAL FINALISATION — READY FOR CHATGPT ACCEPTANCE REVIEW — NO PRODUCT PUSH |

## delivery_id: DELIV-2026-11-10-NORA-INTENT-CONTINUITY-DEV-07

| Field | Value |
| --- | --- |
| Date | 2026-11-10 (Europe/Paris) |
| Macro-lot | R5 / Continuité globale — autorité avant effet + reprise nominale + concurrence progressive + oracle navigateur |
| Type | EVOL — même macro-lot (MINOR CANDIDATE, NO RELEASE) |
| Branch | `feat/next-nora-intent-continuity-20261110` (local — not pushed) |
| Parent | DEV-06 @ `3fac229f` |
| Lane | DEV :5433; E2E browser :3101 / `sfia_next_e2e`; RECETTE untouched |
| Changes | G1 `authorizeMissionBoundD2Create` before `createProjectCommand` (mismatch ⇒ zero project); G2 `recoverPendingMissionContinuation` + POST `/mission-continuation/resume` + project open COMMAND; G3 concurrency oracle requires COMPLETED + recovery; G4 Atlas Playwright document/reload + forged-key BEFORE create; classic path unbound |
| Schema | unchanged |
| Tests | unit intent-conduction 8; PG global 18; ACCEPT-01 8; Playwright Atlas 2 PASS; tsc/build PASS |
| Status | LOCAL FINALISATION — READY FOR CHATGPT GLOBAL ACCEPTANCE REVIEW — NO PRODUCT PUSH |

## delivery_id: DELIV-2026-11-10-NORA-INTENT-CONTINUITY-DEV-06

| Field | Value |
| --- | --- |
| Date | 2026-11-10 (Europe/Paris) |
| Macro-lot | R5 / Conduite globale — concurrence xact fence + liaison mission↔D2 + reprise crash + browser |
| Type | EVOL — même macro-lot (MINOR CANDIDATE, NO RELEASE) |
| Branch | `feat/next-nora-intent-continuity-20261110` (local — not pushed) |
| Parent | DEV-05 @ `f99e4501` |
| Lane | DEV :5433; E2E browser :3101 / `sfia_next_e2e`; RECETTE untouched |
| Changes | Removed session `pg_advisory_lock`; short `pg_advisory_xact_lock` + `owner_token` CAS; `verifyMissionForD2Act`; structured `awaitingMission` API/UI (no Nora text parse); crash hooks P3/P5; Atlas Playwright BROWSER OBSERVED |
| Schema | unchanged |
| Tests | unit 8; PG global 16; ACCEPT-01 8; Playwright Atlas 1 PASS; tsc/build PASS |
| Status | LOCAL FINALISATION — READY FOR CHATGPT GLOBAL ACCEPTANCE REVIEW — NO PRODUCT PUSH |

## delivery_id: DELIV-2026-11-10-NORA-INTENT-CONTINUITY-DEV-05

| Field | Value |
| --- | --- |
| Date | 2026-11-10 (Europe/Paris) |
| Macro-lot | R5 / Continuité globale — fiabilisation G1–G7 |
| Type | EVOL — même macro-lot (MINOR CANDIDATE, NO RELEASE) |
| Branch | `feat/next-nora-intent-continuity-20261110` (local — not pushed) |
| Parent | DEV-04 @ `5c6b0cee` |
| Lane | DEV only; RECETTE `8vZjme4-KnnPkAqm_QxMz` untouched |
| Changes | Latest-per-intentKey mission load (G1/G3); ownerActBinding + clientIntentKey D2 correlation (G2); mobilizeCapability on real D2/D4 (G4); advisory lock + RUNNING continuation fence (G5/G6); S07 knowledge + S08b D5→D4; UI create-project passes clientIntentKey |
| Schema | unchanged |
| Tests | unit 8 PASS; PG global 13 PASS; PG ACCEPT-01 8 PASS; tsc/eslint/build PASS; browser S14 NOT PROVEN (no DEV server :3100) |
| Status | LOCAL FINALISATION — READY FOR CHATGPT GLOBAL REVIEW — NO PRODUCT PUSH |

## delivery_id: DELIV-2026-11-10-NORA-INTENT-CONTINUITY-DEV-04

| Field | Value |
| --- | --- |
| Date | 2026-11-10 (Europe/Paris) |
| Macro-lot | R5 / Finalisation conduite globale des intentions (GAP-01..07) |
| Type | EVOL — même macro-lot (MINOR CANDIDATE, NO RELEASE) |
| Branch | `feat/next-nora-intent-continuity-20261110` (local — not pushed) |
| Parent | DEV-03 @ `12e26e32` |
| Lane | DEV only (`sfia_next_dev` @ 5433); RECETTE `8vZjme4-KnnPkAqm_QxMz` untouched |
| Changes | `continueAfterProjectCreated` after D2 create (no second Pilot message); exact project name extract (GAP-05); intention-anchored `loadPriorMissionProjection`; `mobilizeCapability` executable contract; D5/D6 PG proofs; Atlas blocking scenario C |
| Schema | unchanged (mission fields on projection JSON only) |
| Tests | unit intent-conduction 7 PASS; PG global 10 PASS; PG ACCEPT-01 8 PASS; tsc PASS; eslint PASS; next build PASS |
| Evidence limits | SCRIPTED GitHub + Nora fixture DEV; no REAL; no Product push; no RECETTE |
| Status | LOCAL FINALISATION — READY FOR CHATGPT GLOBAL ACCEPTANCE REVIEW — NO PRODUCT PUSH |

## delivery_id: DELIV-2026-11-10-NORA-INTENT-CONTINUITY-DEV-01

| Field | Value |
| --- | --- |
| Date | 2026-11-10 (Europe/Paris) |
| Macro-lot | R5 / Continuité cognitive Nora/Studio ACCEPT-01 |
| Type | EVOL — capacité transverse (MINOR CANDIDATE, NO RELEASE) |
| Branch | `feat/next-nora-intent-continuity-20261110` (local DEV worktree — not pushed) |
| Base | `d7f1507a56e50660ea24903c2dc563c249ba9086` / tree `3e9e1086…` |
| Lane | DEV only (`sfia_next_dev` @ 5433); RECETTE 3200/5434 untouched |
| Changes | D3 mission-continuity helper; post-D4 CognitiveContinue; D7 prepare from chat; auto resume after authorizePublication; tests unit+PG |
| Schema | unchanged (no WorkIntent table) |
| Tests | unit mission-continuity 5 PASS; PG ACCEPT-01 3 PASS; NR CREATE subset 3 PASS; tsc --noEmit PASS |
| Evidence limits | SCRIPTED GitHub + Nora fixture; no REAL publish; no RECETTE; no Product push |
| Status | LOCAL CONSTRUCTION — NO RECETTE OR REAL PROMOTION |

## delivery_id: DELIV-2026-11-10-NORA-INTENT-CONTINUITY-DEV-01-REG

| Field | Value |
| --- | --- |
| Date | 2026-11-10 (Europe/Paris) |
| Macro-lot | R5 / ACCEPT-01 — régularisation Review Pack + correctif UX panel |
| Type | EVOL correction locale (NO RELEASE) |
| Branch | `feat/next-nora-intent-continuity-20261110` (local — not pushed) |
| Parent | DELIV-2026-11-10-NORA-INTENT-CONTINUITY-DEV-01 @ `b0e23c46` |
| Lane | DEV only; RECETTE `8vZjme4-KnnPkAqm_QxMz` untouched |
| Changes | PublicationInspectionPanel reflects `missionResume.status` after authorize; PG replay C2/C5 test; FULL Review Pack |
| Defect fixed | After auto-resume, UI kept AUTHORIZED and left Dispatch enabled as if nominal |
| Schema | unchanged |
| Status | LOCAL REGULARIZATION — NO PRODUCT PUSH / RECETTE |

## delivery_id: DELIV-2026-11-10-NORA-INTENT-CONTINUITY-DEV-02

| Field | Value |
| --- | --- |
| Date | 2026-11-10 (Europe/Paris) |
| Macro-lot | R5 / Continuité cognitive — correction P0-A..P1-E + preuves transverses |
| Type | EVOL correction intégrée (NO RELEASE) |
| Branch | `feat/next-nora-intent-continuity-20261110` (local — not pushed) |
| Parent | REG @ `cf5bac70` |
| Lane | DEV only; RECETTE untouched |
| Changes | Mission-gated auto-resume; durable recover via listMessages/turn/reconcile; idempotent restitution; cognitive continue post-effet; publish qualification sans GitHub-centrisme; tests T01/T03/P0-A/P0-B/P1-E |
| Schema | unchanged |
| Status | LOCAL CONSTRUCTION — NO PRODUCT PUSH / RECETTE |

## delivery_id: DELIV-2026-11-10-NORA-INTENT-CONTINUITY-DEV-03

| Field | Value |
| --- | --- |
| Date | 2026-11-10 (Europe/Paris) |
| Macro-lot | R5 / Continuité cognitive GLOBALE — mise en conformité transverse |
| Type | EVOL (NO RELEASE) |
| Branch | `feat/next-nora-intent-continuity-20261110` (local — not pushed) |
| Parent | DEV-02 @ `f42cb2f5` |
| Lane | DEV only; RECETTE untouched |
| Changes | intent-conduction D3 commun; D2 await Pilot act + reprise; READ≠COMMAND (listMessages); scénarios A/B/C/D/I/K + ACCEPT-01; contrats d'extensibilité |
| Schema | unchanged |
| Status | LOCAL CONSTRUCTION — NO PRODUCT PUSH / RECETTE |

## delivery_id: DELIV-2026-11-04-ML1-LOCAL-01

| Field | Value |
| --- | --- |
| Date | 2026-11-04 (Europe/Paris) |
| Macro-lot | R5 / entrée & continuité (premier vertical) |
| Type | INC / nouvelle capacité, pré-1.0 |
| Branch | `sfia/next-access-preparation-continuity` (local only — not published) |
| Base | `origin/main@61a6765a4e8d92760aab595b61b66aa2425906c6` |
| Working tree | local uncommitted construction under `projects/sfia-studio-next/web` |
| Product version target | `NO RELEASE` (proposal `0.1.0-rc.1` not attributed) |
| Lane | DEV (`127.0.0.1:3100`, Postgres `5433`) |
| Schema revision | `001_initial_studio_core` |
| Tests | Vitest unit + PostgreSQL integration (see web test run) |
| Evidence limits | GitHub OAuth LIVE BLOCKED without secrets; OpenAI LIVE optional; Figma native pending; RECETTE NOT AVAILABLE |
| Status | LOCAL CONSTRUCTION — no project push/PR/merge |

## delivery_id: DELIV-2026-11-04-ML1-LOCAL-02-CRITIQUE

| Field | Value |
| --- | --- |
| Date | 2026-11-04 (Europe/Paris) |
| Macro-lot | R5 / ML1 consolidation critique (same lot) |
| Type | INC corrective / same vertical |
| Branch | `sfia/next-access-preparation-continuity` (local only — not published) |
| Base | `origin/main@61a6765a4e8d92760aab595b61b66aa2425906c6` |
| Changes | Next 15.5.29; D2 fingerprint under lock; D4 prep-scoped docs + SAVING; D3 Agents SDK adapter; D1 authMode + Better Auth mount + loopback DEV login; Playwright smoke PASS |
| Product version | `NO RELEASE` |
| Lane | DEV |
| Schema | `001_initial_studio_core` + `002_session_auth_mode` |
| Tests | unit 3 PASS; integration 13 PASS; Playwright 1 PASS |
| Status | LOCAL CORRECTIVE — no project push/PR/merge |

## delivery_id: DELIV-2026-11-04-ML1-LOCAL-03-CONTINUITE

| Field | Value |
| --- | --- |
| Date | 2026-11-04 (Europe/Paris) |
| Macro-lot | R5 / ML1 continuité D1–D2 (same lot) |
| Type | INC corrective / same vertical |
| Branch | `sfia/next-access-preparation-continuity` (local only — not published) |
| Base | `origin/main@61a6765a4e8d92760aab595b61b66aa2425906c6` |
| Changes | Better Auth→PilotId session bridge; advisory-lock atomic idempotency across preparations; project reopen by projectId API/UI; Playwright portfolio path |
| Product version | `NO RELEASE` |
| Lane | DEV |
| Schema | unchanged (`001` + `002`) |
| Tests | unit 3 PASS; integration 21 PASS; Playwright 1 PASS; build+tsc PASS |
| Status | LOCAL CORRECTIVE — no project push/PR/merge |

## delivery_id: DELIV-2026-11-04-ML1-LOCAL-04-OAUTH-STATUS-REPROOF

| Field | Value |
| --- | --- |
| Date | 2026-11-04 (Europe/Paris) |
| Macro-lot | R5 / ML1 continuité D1–D2 (same lot) |
| Type | INC corrective / same vertical |
| Branch | `sfia/next-access-preparation-continuity` (local only — not published) |
| Base | `origin/main@61a6765a4e8d92760aab595b61b66aa2425906c6` |
| Changes | Fix `/api/auth/status` when OAuth configured; re-proof A/B/C; bounded OAuth start URL (no callback LIVE claim); secrets never in handoff |
| Product version | `NO RELEASE` |
| Lane | DEV |
| Schema | unchanged |
| Tests | unit 3; integration 21; Playwright 1; build+tsc; OAuth status+signin-start PASS |
| Status | LOCAL CORRECTIVE — no project push/PR/merge |

## delivery_id: DELIV-2026-11-04-ML1-LOCAL-05-LIVE-QA-CONSOLIDATION

| Field | Value |
| --- | --- |
| Date | 2026-11-04 (Europe/Paris) |
| Macro-lot | R5 / ML1 LIVE qualification consolidation (same lot) |
| Type | INC corrective / qualification |
| Branch | `sfia/next-access-preparation-continuity` (local only — not published) |
| Base | `origin/main@61a6765a4e8d92760aab595b61b66aa2425906c6` |
| Changes | D1 late GitHub link backfill; PostCSS override 8.5.32; A01–A16 reclass; Nora LIVE adapter proof; integration forces fixture; Playwright LIVE-aware |
| Product version | `NO RELEASE` |
| Lane | DEV |
| Tests | unit 3; integration 22; Playwright 1; build+tsc; npm audit prod postcss closed |
| Status | ML1 LOCAL QUALIFICATION REVIEWABLE candidate — no project push/PR/merge |

## delivery_id: DELIV-2026-11-04-ML1-LOCAL-06-PRECOMMIT

| Field | Value |
| --- | --- |
| Date | 2026-11-04 (Europe/Paris) |
| Macro-lot | R5 / ML1 first local project commit |
| Type | INC / same vertical |
| Branch | `sfia/next-access-preparation-continuity` (local only — not published) |
| Base | `origin/main@61a6765a4e8d92760aab595b61b66aa2425906c6` |
| Commit | `0b982b3b6a09b16d7f5ae36f9794c3fc8b3614c2` (parent = base; unpublished) |
| Changes | ML1 web vertical + D1 lane fail-closed emit; matrice temporal DESIGN ONLY vs DEV |
| Product version | `NO RELEASE` |
| Status | LOCAL COMMIT — awaiting ChatGPT review / Morris push gate |

## delivery_id: DELIV-2026-11-04-ML1-LOCAL-07-PREPUSH-CORRECTIONS

| Field | Value |
| --- | --- |
| Date | 2026-11-04 (Europe/Paris) |
| Macro-lot | R5 / ML1 targeted pre-push corrections (same lot) |
| Type | INC corrective / Critical Review findings |
| Branch | `sfia/next-access-preparation-continuity` (local only — not published) |
| Base | `origin/main@61a6765a4e8d92760aab595b61b66aa2425906c6` |
| Parent commit | `0b982b3b6a09b16d7f5ae36f9794c3fc8b3614c2` (preserved) |
| Commit | `8767185234bab9b2cad7800771a6bfc0ae1d19e4` (parent `0b982b3b…`; unpublished) |
| Changes | A: strict loopback + DEV consume fail-closed; B: `db:migrate` 001→002 + fresh-container proof; C: owned E2E :3101 / `sfia_next_e2e` / Nora fixture-only |
| Product version | `NO RELEASE` |
| Lane | DEV |
| Schema | `001` + `002` via `npm run db:migrate` |
| Tests | unit / integration (incl. isolated migrate container) / Playwright FAKE E2E — see Review Pack |
| Status | LOCAL CORRECTIVE — preserved under subsequent guardrail commit |

## delivery_id: DELIV-2026-11-04-ML1-LOCAL-08-ENV-BOUNDARIES

| Field | Value |
| --- | --- |
| Date | 2026-11-04 (Europe/Paris) |
| Macro-lot | R5 / ML1 pre-push environment boundaries (same lot) |
| Type | INC corrective / isolation guardrails |
| Branch | `sfia/next-access-preparation-continuity` (local only — not published) |
| Base | `origin/main@61a6765a4e8d92760aab595b61b66aa2425906c6` |
| Parent commit | `8767185234bab9b2cad7800771a6bfc0ae1d19e4` (preserved; commits 1–2 untouched) |
| Commit | tip SHA after this delivery commit (resolve via `git rev-parse HEAD`; no circular amend) |
| Changes | P1: Nora fixture DEV-only + fail-closed outside DEV / missing key; P2: E2E PG preflight before CREATE/migrate; P3: `distDir` `.next-e2e` vs `.next` |
| Product version | `NO RELEASE` |
| Lane | DEV |
| Tests | unit 22; integration 26; Playwright FAKE 1; build/tsc/lint — see Review Pack |
| Status | LOCAL CORRECTIVE candidate — no project push/PR/merge |

## delivery_id: DELIV-2026-11-04-ML1-MERGE-09

| Field | Value |
| --- | --- |
| Date | 2026-11-04 (Europe/Paris) |
| Macro-lot | R5 / ML1 — entrée et continuité |
| Type | INC / Git integration and bounded functional acceptance record |
| Branch | `sfia/next-access-preparation-continuity` |
| Candidate SHA | `0db58be8240a00593092048ee74299f19374f489` |
| Candidate commits | `0b982b3b6a09b16d7f5ae36f9794c3fc8b3614c2` → `8767185234bab9b2cad7800771a6bfc0ae1d19e4` → `0db58be8240a00593092048ee74299f19374f489` |
| PR / merge | [#649](https://github.com/mcleland147/sfia-workspace/pull/649) MERGED on 2026-11-04; `main@747cbec0ac9c161306db34121b0447391b23589c` |
| Tree | `69d48cc33a91af6635856babb620a7735aa55fe6` — identical between C3 candidate and merge |
| RECETTE | Morris functional acceptance, including GitHub OAuth LIVE and Nora LIVE; build `PMCGeil9wv8DZNBfEGf4H` bound to C3 candidate |
| Historical test evidence | Unit 22 PASS, PostgreSQL integration 26 PASS, Playwright 1 PASS with DEV fake identity/Nora fixture; separate LIVE observations; neither implies R6 or Next CI PASS |
| Carried reserve A | DEV/RECETTE cookie collision on shared `127.0.0.1` host despite different ports; separate browser profiles mitigation; re-mediate/re-test before STABLE; no cross-DB authority breach proven |
| Carried reserve B | Historical GitHub Required Gate SUCCESS with Next build SKIPPED; dedicated Next CI workflow and proof needed before next significant delivery, under distinct shared-path GO |
| Post-merge runtime | Independent smoke NOT OBSERVED |
| Product version | `NO RELEASE` ; `STABLE NOT AVAILABLE` ; no release tag / no ADOPTED |
| Status | **MERGED / FUNCTIONAL RECETTE ACCEPTED WITH RESERVES — ML1 integration evidenced, technical remediation and R6 qualification still open** |

## delivery_id: DELIV-2026-11-05-ML2-LOCAL-01

| Field | Value |
| --- | --- |
| Date | 2026-11-05 (Europe/Paris) |
| Macro-lot | R5 / ML2 — Produire et capitaliser avec Nora |
| Type | INC / nouvelle capacité compatible (prospective MINOR) |
| Branch | `sfia/next-ml2-production-capitalisation` (local only — **not published**) |
| Base | `origin/main@6e4406c63639330c7826423cdcf08f06ff019eed` |
| Périmètre | D3 cognition + D4 knowledge/documents + UX surfaces + streaming attempt + tests |
| Product version target | `NO RELEASE` (NOT AVAILABLE — no official attribution) |
| Compatibility | Additive migration `003_ml2_knowledge_documents` ; ML1 data preserved |
| Schema | `001` + `002` + `003` |
| Tests | unit 26 PASS ; PG integration 32 PASS ; Playwright 2 PASS (FAKE) ; `tsc` PASS ; `next build` PASS |
| Evidence limits | Nora LIVE / COG panel / Figma fidelity matrix / CI Next = NOT PROVEN or ABSENT |
| Streaming | Attempted in adapter (`stream: true`) ; UI progressive NOT wired ; LIVE streaming NOT PROVEN |
| Status | LOCAL CONSTRUCTION — no project push/PR/merge ; Review Handoff L3 only |
| Verdict candidate | `READY WITH RESERVES` |

## delivery_id: DELIV-2026-11-05-ML2-CORRECTIVE-02

| Field | Value |
| --- | --- |
| Date | 2026-11-05 (Europe/Paris) |
| Macro-lot | R5 / ML2 — correctif intégrité D4 / documents / cognition |
| Type | Correctif intégré (même macro-lot) |
| Branch | `sfia/next-ml2-production-capitalisation` (local only) |
| Parent HEAD | `a9a468e9f883128045c516a881f30d6372175c96` |
| Base | `origin/main@6e4406c63639330c7826423cdcf08f06ff019eed` |
| Périmètre | C1 sujets atomiques ; C2 concurrence révision ; C3 idempotence création ; C4 diff ordonné ; C5 épistémologie capitalisation ; C6 états UX |
| Schema | `004_ml2_integrity_corrective` |
| Product version | `NO RELEASE` |
| Tests | unit 31 PASS ; PG integration 45 PASS ; Playwright 2 PASS ; tsc+build PASS |
| Status | LOCAL CORRECTIVE — no project push/PR/merge ; Review Handoff L3 only |
| Verdict candidate | `READY FOR MORRIS REVIEW` (réserves S1/S2/S3/CI/COG qualifiées, non bloquantes pour intégrité) |

## delivery_id: DELIV-2026-11-05-ML2-CONSOLIDATION-03

| Field | Value |
| --- | --- |
| Date | 2026-11-05 (Europe/Paris) |
| Macro-lot | R5 / ML2 — consolidation corrective C3/C4/C1 |
| Type | Correctif intégré (même macro-lot) |
| Branch | `sfia/next-ml2-production-capitalisation` (local only — **not published**) |
| Parent HEAD | `5c7dd7528ff859c9717db865c74d45930dff4219` |
| Base | `origin/main@6e4406c63639330c7826423cdcf08f06ff019eed` |
| Périmètre | C3-A fingerprint all paths ; C3-B clé UI stable ; C4 budget diff ; C1 journal + concurrence |
| Schema | unchanged (`004_ml2_integrity_corrective`) — no new migration |
| Product version | `NO RELEASE` |
| Tests | unit 34 PASS ; PG integration 50 PASS ; Playwright 3 PASS (FAKE) ; tsc+lint+build PASS |
| Evidence limits | LIVE Nora / COG panel / Figma ML2-S3 / CI Next = NOT PROVEN or ABSENT |
| Status | LOCAL CORRECTIVE — no project push/PR/merge ; Review Handoff L3 only |
| Verdict candidate | `READY FOR MORRIS REVIEW` |

## delivery_id: DELIV-2026-11-05-ML2-INTEGRATION-PREP-04

| Field | Value |
| --- | --- |
| Date | 2026-11-05 (Europe/Paris) |
| Macro-lot | R5 / ML2 — Cycle 7 Intégration / DevOps (préparation) |
| Type | EVOL / préparation intégration Git + instruction CI |
| Branch | `sfia/next-ml2-production-capitalisation` @ `1967b2c5` (local only — **not published**) |
| Base | `origin/main@6e4406c63639330c7826423cdcf08f06ff019eed` |
| Périmètre | Git Truth, inventaire candidat, revalidation locale, proposition CI Next (artefact `.tmp` uniquement) |
| CI Next workflow path | **PROPOSED** `.github/workflows/sfia-studio-next-ci.yml` — contenu dans `.tmp-sfia-review/ci-next-workflow-proposal.yml` ; **NOT WRITTEN** under `.github/` |
| CI Next remote | **NOT RUN** — requires distinct Morris GO to install workflow + publish SHA |
| Product version | `NO RELEASE` ; STABLE NOT AVAILABLE |
| Local revalidation | unit 34 ; PG 50 ; Playwright 3 ; tsc+lint+build PASS |
| SVG residuals | 5× `web/public/*.svg` create-next-app defaults, untracked, unused → **EXCLUDE** (do not commit) |
| Status | LOCAL INTEGRATION PREP — no project push/PR/merge ; Review Handoff L3 only |
| Verdict candidate | `READY WITH RESERVES` (intégration Git bloquée tant que CI Next absente / non exécutée) |

## delivery_id: DELIV-2026-11-05-ML2-CI-NEXT-INSTALL-05

| Field | Value |
| --- | --- |
| Date | 2026-11-05 (Europe/Paris) |
| Macro-lot | R5 / ML2 — Cycle 7 Intégration / DevOps (installation CI Next locale) |
| Type | EVOL / workflow CI versionné sur branche construction |
| Branch | `sfia/next-ml2-production-capitalisation` (local only — **not published**) |
| Parent HEAD | `f937477026d25812db000af4d16ab48bd22e9e47` |
| Base | `origin/main@6e4406c63639330c7826423cdcf08f06ff019eed` |
| Created | `.github/workflows/sfia-studio-next-ci.yml` |
| Historical workflows | `sfia-studio-ci.yml` / `interv360-ci.yml` **unchanged** (hashes match origin/main) |
| Gate name | `SFIA Studio Next Required Gate` (not yet added to GitHub branch protection) |
| CI Next remote | **NOT RUN** — requires Morris GO to push branch / open PR for first Actions execution |
| Product version | `NO RELEASE` ; STABLE NOT AVAILABLE |
| Local revalidation | unit 34 ; PG 50 ; Playwright 3 ; tsc+lint+build PASS ; actionlint PASS (no findings) |
| SVG residuals | still EXCLUDE (untracked, not staged) |
| Status | LOCAL CI INSTALL — no project push/PR/merge ; Review Handoff L3 only |
| Verdict candidate | `READY FOR MORRIS REVIEW` (publication Git projet + premier run Actions = gates suivants) |

## delivery_id: DELIV-2026-11-05-ML2-C3B-LOST-ACK-06

| Field | Value |
| --- | --- |
| Date | 2026-11-05 (Europe/Paris) |
| Macro-lot | R5 / ML2 — Cycle 9 QA / validation (C3-B lost-ACK) |
| Type | INC corrective / BROWSER FAKE C3-B |
| Branch | `sfia/next-ml2-production-capitalisation` (PR #655 DRAFT) |
| Parent HEAD | `23e55da80ac774511b467bc53ab7eaa5d60ac969` |
| Base | `origin/main@6e4406c63639330c7826423cdcf08f06ff019eed` |
| Cause | After simulated ACK loss, incidental `reload()` adopted `docId` while create intent was still open, hiding `create-intent-key` and diverting retry into revise-via-save (rev 2 / new key) |
| Fix | `page.tsx` reload skips `docId` adoption while `createDocIntentRef` is active; C3-B Playwright asserts stable create key, zero revise calls, single doc at revision 1 |
| Schema | unchanged |
| Product version | `NO RELEASE` ; STABLE NOT AVAILABLE |
| Status | CORRECTIVE on PR #655 — see Review Pack for CI proof |
| Verdict candidate | pending GitHub Actions on published SHA |

## delivery_id: DELIV-2026-11-05-ML2-COG-OBS-INTEGRATED-07

| Field | Value |
| --- | --- |
| Date | 2026-11-05 (Europe/Paris) |
| Macro-lot | R5 / ML2 — cognition Nora + observabilité intégrées |
| Type | EVOL / construction locale Critical |
| Branch | `sfia/next-ml2-cognition-observability-integrated` (**local only — not published**) |
| Base documentary | `origin/docs/next-ml2-d3-d4-architecture-20261105@6d85fd9b7c724b020011f19d8814333116674475` |
| origin/main | `6e4406c63639330c7826423cdcf08f06ff019eed` (unchanged) |
| Implemented | cognitive policy TEST_BOUNDARY≠OPERATIONAL ; D4 read tools ; turn command + migration 005 ; JSON obs sink ; HTTP error classification ; tracingDisabled |
| Schema | `005_ml2_conversation_turn_command` applied on DEV `sfia_next_dev` + `sfia_next_e2e` |
| Product version | `NO RELEASE` ; package `0.0.0-dev` ; STABLE NOT AVAILABLE |
| Local proofs | unit 42 PASS ; PG 53 PASS ; Playwright 3 PASS ; tsc+lint+build PASS |
| LIVE / RECETTE / CI new SHA | **NOT RUN / NOT AUTHORIZED** |
| Status | LOCAL DELIVERY — no project push/PR/merge ; Review Handoff L3 only |
| Verdict candidate | `LOCAL DELIVERY WITH RESERVES — REVIEW REQUIRED` |

## delivery_id: DELIV-2026-11-05-ML2-CRITICAL-CORRECTIVE-08

| Field | Value |
| --- | --- |
| Date | 2026-11-05 (Europe/Paris) ~18:25 CET |
| Macro-lot | R5 / ML2 — correctif Critical post-revue ChatGPT |
| Type | EVOL corrective integrated (same ML2, not new lot) |
| Branch | `sfia/next-ml2-cognition-observability-integrated` (**local only — not published**) |
| Parent entry SHA | `53be6097612825b24333821ab3001c35a0b4d757` |
| Base documentary | `origin/docs/next-ml2-d3-d4-architecture-20261105@6d85fd9b` |
| origin/main | `6e4406c63639330c7826423cdcf08f06ff019eed` (unchanged) |
| Corrected | TURN orphan reconcile+CAS ; D4 AVAILABLE-only ; no uncertain SDK fallback ; budgets fail-closed ; search pagination/budget ; OBS allowlist/RO/purge/lane |
| Schema | `005` unchanged (forward-safe) ; `schemaRevision` aligned to 005 |
| Product version | `NO RELEASE` ; STABLE NOT AVAILABLE |
| Local proofs | unit 50 PASS ; PG 62 PASS ; Playwright 3 PASS ; tsc+build PASS |
| LIVE / CI new SHA / RECETTE | **NOT RUN / NOT AUTHORIZED** |
| Status | LOCAL CORRECTIVE — no project push/PR/merge ; Review Handoff L3 only |
| Verdict candidate | `LOCAL CORRECTIVE DELIVERY — REVIEW REQUIRED` |

## delivery_id: DELIV-2026-11-05-ML2-THREE-BLOCKER-09

| Field | Value |
| --- | --- |
| Date | 2026-11-05 (Europe/Paris) ~18:45 CET |
| Macro-lot | R5 / ML2 — three-blocker Critical corrective |
| Type | INC/EVOL corrective (same ML2) |
| Branch | `sfia/next-ml2-cognition-observability-integrated` (**local only**) |
| Parent SHA | `00736f3a6c34f6f56d628b6dee2097a4aadda91b` |
| origin/main | `6e4406c63639330c7826423cdcf08f06ff019eed` (unchanged) |
| Corrected | owner_token fencing+CAS ; SQL pagination terminante ; no SDK auto-retry after run() |
| Schema | migration `006_ml2_turn_owner_token` (forward-only) |
| Product version | `NO RELEASE` ; STABLE NOT AVAILABLE |
| Local proofs | unit 52 ; PG 68 ; Playwright 3 ; tsc+build PASS |
| LIVE / CI / RECETTE | **NOT RUN / NOT AUTHORIZED** |
| Status | LOCAL CORRECTIVE — no project push/PR/merge ; Review Handoff L3 only |
| Verdict candidate | `LOCAL THREE-BLOCKER CORRECTIVE DELIVERY — READY FOR CHATGPT REVIEW` |

## delivery_id: DELIV-2026-11-05-ML2-TURN-INTEGRITY-10

| Field | Value |
| --- | --- |
| Date | 2026-11-05 (Europe/Paris) ~19:15 CET |
| Macro-lot | R5 / ML2 — turn transactional integrity |
| Type | INC corrective (same ML2) |
| Branch | `sfia/next-ml2-cognition-observability-integrated` (**local only**) |
| Parent SHA | `57f6fc54888f607d8a70ef959f39057764e4b20a` |
| origin/main | `6e4406c63639330c7826423cdcf08f06ff019eed` (unchanged) |
| Corrected | atomic `commitTurnTerminal` (FOR UPDATE + rollback on CAS miss) ; knowledge write fencing ; D4-PAGE-03 STALE termination |
| Schema | unchanged (`006` already present) |
| Product version | `NO RELEASE` ; STABLE NOT AVAILABLE |
| Local proofs | unit 52 ; PG 78 ; Playwright 3 ; tsc+lint+build PASS |
| LIVE / CI / RECETTE | **NOT RUN / NOT AUTHORIZED** |
| Status | LOCAL CORRECTIVE — no project push/PR/merge ; Review Handoff L3 only |
| Verdict candidate | `LOCAL ML2 TURN INTEGRITY CORRECTIVE — READY FOR CHATGPT REVIEW` |

## delivery_id: DELIV-2026-11-05-ML2-CONSOLIDATION-PREMERGE-11

| Field | Value |
| --- | --- |
| Date | 2026-11-05 (Europe/Paris) ~20:25 CET |
| Macro-lot | R5 / ML2 — consolidation pré-merge PR #659 |
| Type | INC corrective integrated (same ML2) |
| Branch | `sfia/next-ml2-cognition-observability-integrated` (**project push FF authorized**) |
| Parent SHA | `df7357873b487d48e32af5de89995bcfbf720210` |
| origin/main | `6e4406c63639330c7826423cdcf08f06ff019eed` (unchanged) |
| PR | `#659` OPEN DRAFT ; #655–#658 untouched |
| Corrected | UNKNOWN-CAP DB reconstitution ; ASSIST-REUSE generationId gate ; SAFE-01 two-session PG + DB-fail ; CI labels 001→006 |
| Schema | unchanged (`006` already present) ; no new migration |
| Product version | `NO RELEASE` ; STABLE NOT AVAILABLE |
| Local proofs | unit 52 PASS ; PG 89 PASS ; Playwright FAKE 3 PASS ; tsc+lint+build PASS |
| LIVE / RECETTE | **NOT RUN / NOT AUTHORIZED** |
| Status | PROJECT BRANCH PUSH (FF) — merge/LIVE/RECETTE still gated |
| Verdict candidate | `PR #659 UPDATED — await CI Next on new SHA — READY FOR CHATGPT PRE-MERGE REVIEW` (CI status filled post-push) |

## delivery_id: DELIV-2026-11-05-ML2-PRE-RECETTE-QUAL-12

| Field | Value |
| --- | --- |
| Date | 2026-11-05 (Europe/Paris) ~20:50 CET |
| Macro-lot | R5 / ML2 — qualification intégrée pré-RECETTE PR #659 |
| Type | INC corrective + QA préparation (same ML2) |
| Branch | `sfia/next-ml2-cognition-observability-integrated` (**FF push authorized**) |
| Parent SHA | `bf2deb0e90e1bac7b444ccb58ed2cca20b7919d1` |
| origin/main | `6e4406c63639330c7826423cdcf08f06ff019eed` (unchanged) |
| PR | `#659` OPEN DRAFT ; #655–#658 untouched |
| Corrected | ASSIST-REUSE dual-gen strict + bindTurnGenerationId ; SAFE-01 strict RUNNING + client abort mid-TX ; D4 gen-priority reconstitution ; LIVE/RECETTE docs préparés |
| Schema | unchanged (`006`) ; no migration |
| Product version | `NO RELEASE` ; STABLE NOT AVAILABLE |
| Local proofs | unit 52 PASS ; PG 93 PASS ; Playwright FAKE 3 PASS ; tsc+lint+build PASS |
| LIVE / RECETTE | **NOT RUN / NOT DEPLOYED** ; manifeste PREPARED |
| Status | PROJECT BRANCH PUSH (FF) — LIVE/RECETTE/merge gated Morris |
| Verdict candidate | `ML2 PRE-RECETTE TECHNICAL CONSOLIDATION — CI NEXT PASS — LIVE/RECETTE GATES PENDING MORRIS` |

## delivery_id: DELIV-2026-11-05-ML2-LIVE-RECETTE-COND-13

| Field | Value |
| --- | --- |
| Date | 2026-11-05 (Europe/Paris) ~21:15 CET |
| Macro-lot | R5 / ML2 — LIVE borné + RECETTE conditionnelle PR #659 |
| Type | CAPA+INC+QA integrated (same ML2) |
| Branch | `sfia/next-ml2-cognition-observability-integrated` |
| Parent SHA | `01ae25e1dfc7b062d3b2a73838335ef8630ec6f2` |
| origin/main | `6e4406c63639330c7826423cdcf08f06ff019eed` |
| LIVE proofs | 3 scenarios `openai-agents-sdk-live` COMPLETE ; D4 tools on complex ; ~3 contacts / ~€1.05 est. ; model `gpt-6.1-sol` requested |
| Corrected | cookie name per `STUDIO_LANE` ; SAFE-01 DBFAIL-03 ephemeral persistent table + pg_locks waiter |
| Schema | `006` unchanged |
| Product version | `NO RELEASE` ; STABLE NOT AVAILABLE |
| Local proofs | unit 52 ; PG 93 ; e2e FAKE 3 ; tsc+lint+build — filled at commit |
| RECETTE | activation conditionnelle après CI du SHA final ; ML1 RECETTE :3200 **non réinitialisée** |
| Status | PROJECT PUSH FF + conditional RECETTE provision |
| Verdict candidate | `ML2 LIVE BOUNDED REAL PROVEN — RECETTE CANDIDATE AVAILABLE FOR MORRIS REVIEW` (si gate E PASS) |

## delivery_id: DELIV-2026-11-06-ML3-PILOTAGE-DECISIONS-14

| Field | Value |
| --- | --- |
| Date | 2026-11-06 (Europe/Paris) |
| Macro-lot | R5 / ML3 — Piloter et décider |
| Type | INC / nouvelle capacité D5–D6 (MINOR candidate) |
| Branch | `sfia/next-pilotage-decisions-delivery` (**local only — no project push/PR**) |
| Base | `origin/main@7f1f41c30df08a34c3c82b60f1da9b4f8fe0a480` (PR #660 docs merged) |
| Schema | additive `007_ml3_pilotage_decisions` (from `006_ml2_turn_owner_token`) — applied **DEV only** |
| Changes | D6 human_decisions/restrictions ; D5 trajectories/cycles/method ; business_commands + effects ; CKI pin R01 ; atomic CLOSE+OPEN R04 ; Nora pilotage/CKI context ; UX Pilotage panel ; tests unit/PG/e2e |
| Product version | `NO RELEASE` ; STABLE NOT AVAILABLE ; package `0.0.0-dev` |
| Lane | DEV construction ; RECETTE/STABLE **not mutated** |
| Figma | visual contract #22 native + inventory lot B ; runtime comparison partial (screenshot e2e) — not pixel-perfect claim |
| LIVE Nora | NOT EXECUTED — GATE MORRIS REQUIRED |
| Status | LOCAL ML3 DELIVERY — review handoff only |
| Verdict candidate | `LOCAL ML3 DELIVERY COMPLETE — REVIEW REQUIRED` (if proofs green) |

## delivery_id: DELIV-2026-11-06-ML3-CORRECTIFS-F01-F08

| Field | Value |
| --- | --- |
| Date | 2026-11-06 (Europe/Paris) |
| Macro-lot | R5 / ML3 — correctifs pilotage F01–F08 et T01–T04 |
| Type | INC corrective (same ML3, not a new lot) |
| Branch | `sfia/next-pilotage-decisions-delivery` (**local only — no commit, no push, no PR**) |
| Base | `7f1f41c` dirty candidate |
| Schema | unchanged `007_ml3_pilotage_decisions` — `actInstanceId` lives in `source_action_key` + fingerprint, no migration 008 |
| Corrected | Idempotence UI + GET by client key ; manifeste CKI 0.2.0 ; restriction ciblée ; journal `state` ; GO naturel sans operation ; identité d'acte ; `REVISE_DECISION` + contradiction exacte ; `DELIVERED` seulement après generate réel |
| Product version | `NO RELEASE` ; STABLE NOT AVAILABLE |
| Lane | DEV only ; RECETTE/STABLE not mutated |
| LIVE Nora | NOT EXECUTED |
| Status | LOCAL CORRECTIVE — no project push/PR/merge |

## delivery_id: DELIV-2026-11-06-ML3-AUTHORITY-CR01-CR04

| Field | Value |
| --- | --- |
| Date | 2026-11-06 (Europe/Paris) |
| Macro-lot | R5 / ML3 — ajustement autorité & preuves CR-01..CR-04 |
| Type | INC corrective continuation (same ML3) |
| Branch | `sfia/next-pilotage-decisions-delivery` (**local only — no commit, no push, no PR**) |
| Base | `7f1f41c` dirty candidate (hashes F01–F08 pack as baseline) |
| Schema | unchanged `007` |
| Corrected | Transition A+B restrictions ; REVISE vs D5 founding refuse ; no global statement contradiction ; Review Pack with real logs |
| Product version | `NO RELEASE` ; STABLE NOT AVAILABLE |
| Lane | DEV only ; RECETTE/STABLE not mutated |
| LIVE Nora | NOT EXECUTED |
| Status | LOCAL CORRECTIVE — no project push/PR/merge |
| Verdict candidate | `ML3 AUTHORITY ADJUSTMENT COMPLETE — READY FOR CHATGPT CRITICAL REVIEW` (if proofs green) |

## delivery_id: DELIV-2026-11-06-ML3-B13-ASSISTED-CONTRADICTIONS

| Field | Value |
| --- | --- |
| Date | 2026-11-06 (Europe/Paris) |
| Macro-lot | R5 / ML3 — B13 contradictions assistées (Niveau A Nora + Niveau B typé) |
| Type | EVOL complementary on existing ML3 |
| Branch | `sfia/next-pilotage-decisions-delivery` (**local only — no commit, no push, no PR**) |
| Base | `7f1f41c` dirty candidate |
| Contrat | B13 v0.1 **VALIDATED IN CONTENT BY MORRIS** 2026-11-06 |
| Schema | unchanged `007` — no migration 008 |
| Implemented | divergence-assist Level A ; nora-context/fixture ; UX legend ; typed Level B unchanged |
| Product version | `NO RELEASE` |
| Lane | DEV ; RECETTE/STABLE not mutated ; LIVE Nora NOT EXECUTED |
| Status | LOCAL CANDIDATE — no project push/PR/merge |
| Verdict candidate | `ML3 B13 DELIVERY COMPLETE — READY FOR CHATGPT CRITICAL REVIEW` (DEV limits) |

## delivery_id: DELIV-2026-11-06-ML3-B13-C01-C03-CORRECTIVE

| Field | Value |
| --- | --- |
| Date | 2026-11-06 (Europe/Paris) |
| Macro-lot | R5 / ML3 — B13 corrective continuation C01–C03 (after Critical Review) |
| Type | INC corrective continuation (same ML3 ; not a new macro-lot) |
| Branch | `sfia/next-pilotage-decisions-delivery` (**local only — no project commit/push/PR**) |
| Base | `origin/main@7f1f41c30df08a34c3c82b60f1da9b4f8fe0a480` dirty candidate preserved |
| Contrat B13 | v0.1 remains **VALIDATED IN CONTENT BY MORRIS** — Cursor hypothesis ≠ new normative decision |
| Schema | unchanged `007` — no migration 008 ; no new authority category |
| C01 | `findMessageDecisionConfrontations` — single APPLICABLE D6 + new USER message → structured `levelASignals` via conversation→nora-context→adapter (no second persisted decision) |
| C02 | `qualifyCommandOutcome(status, reasonCode)` — CONFLICT≠authority ; RESTRICTION→authority-block ; STALE/HUMAN_INTENT/FINGERPRINT→technical ; ACTIVE_CYCLE→d5_state |
| C03 | FULL Review Pack + integrated tests (unit/PG/e2e FAKE) ; real logs |
| Product version | `NO RELEASE` ; STABLE NOT AVAILABLE |
| Lane | DEV only (`127.0.0.1:5433/sfia_next_dev`) ; RECETTE/STABLE not mutated ; LIVE Nora NOT EXECUTED |
| Status | LOCAL CORRECTIVE — handoff L3 only |
| Verdict candidate | `ML3 B13 TARGETED ADJUSTMENT COMPLETE — READY FOR CHATGPT CRITICAL REVIEW` (if proofs green) |

## delivery_id: DELIV-2026-11-06-ML3-B13-R1-R3-CORRECTIVE

| Field | Value |
| --- | --- |
| Date | 2026-11-06 (Europe/Paris) |
| Macro-lot | R5 / ML3 — B13 R1–R3 final corrective (after Critical Review on C01–C03) |
| Type | INC corrective continuation (same ML3 ; not a new macro-lot) |
| Branch | `sfia/next-pilotage-decisions-delivery` (**local only — no project commit/push/PR**) |
| Base | `origin/main@7f1f41c30df08a34c3c82b60f1da9b4f8fe0a480` dirty candidate preserved |
| Prior handoff | `sfia/review-handoff@9b98a7fa` blob `e921982c` |
| Contrat B13 | v0.1 **VALIDATED IN CONTENT BY MORRIS** |
| Schema | unchanged `007` |
| R1 | Clear stale `lastOutcome` on new command ; UNKNOWN presentation replaces prior RESTRICTION motif |
| R2 | Negation/polarity-safe Level A framing (never false COMPATIBLE on « n'est plus obligatoire ») |
| R3 | PG integrated `postUserMessageAndNora` proof (persist USER+Nora, no invented HumanDecision) |
| Product version | `NO RELEASE` ; STABLE NOT AVAILABLE |
| Lane | DEV only ; RECETTE/STABLE not mutated ; LIVE Nora NOT EXECUTED |
| Status | LOCAL CORRECTIVE — handoff L3 only |
| Verdict candidate | `ML3 B13 R1-R3 CORRECTIONS COMPLETE — READY FOR CHATGPT CRITICAL REVIEW` (if proofs green) |

## delivery_id: DELIV-2026-11-06-ML3-B13-R2-R3-FINAL-ADJUST

| Field | Value |
| --- | --- |
| Date | 2026-11-06 (Europe/Paris) |
| Macro-lot | R5 / ML3 — B13 R2/R3 final targeted adjustments |
| Type | INC corrective continuation (same ML3) |
| Branch | `sfia/next-pilotage-decisions-delivery` (**local only**) |
| Base | `origin/main@7f1f41c` dirty candidate preserved |
| Prior handoff | `sfia/review-handoff@541c0894` blob `ada98550` |
| R2 | Polarity: jamais / aucunement / typographic apostrophe / ne doit pas être — never false COMPATIBLE |
| R3 | Isolation proof: foreign APPLICABLE decision on same objectRef created BEFORE Nora gen ; marker absent from A context/reply |
| Schema | unchanged `007` |
| Product version | `NO RELEASE` |
| Lane | DEV only ; LIVE Nora NOT EXECUTED |
| Verdict candidate | `ML3 B13 R2-R3 TARGETED ADJUSTMENTS COMPLETE — READY FOR CHATGPT CRITICAL REVIEW` |

## delivery_id: DELIV-2026-11-06-ML3-IMMUTABLE-CANDIDATE-PUBLISH

| Field | Value |
| --- | --- |
| Date | 2026-11-06 (Europe/Paris) |
| Macro-lot | R5 / ML3 — consolidation & publication candidat Git |
| Type | RUN — consolidation / qualification / publication bornée |
| Branch | `sfia/next-pilotage-decisions-delivery` (**project push authorized — no PR/merge**) |
| Base | `origin/main@7f1f41c30df08a34c3c82b60f1da9b4f8fe0a480` |
| Schema | `007_ml3_pilotage_decisions` |
| Product version | `NO RELEASE` ; STABLE NOT AVAILABLE |
| Lane | DEV proofs only ; RECETTE/STABLE not mutated ; LIVE Nora NOT EXECUTED |
| Scope | Allowlist §6 only (docs + CKI manifest + web D5/D6/API/UX/tests) ; SVG / `.tmp-sfia-review` excluded |
| Status | IMMUTABLE PROJECT CANDIDATE — SHA `8bf8b5ce18f5d01da41a52b641f67baf4e8d0ef4` |
| Verdict candidate | `ML3 IMMUTABLE PROJECT CANDIDATE PUBLISHED — READY FOR CHATGPT GLOBAL CRITICAL REVIEW` |

## delivery_id: DELIV-2026-11-06-ML3-F01-F02-CONVERSATION-AUTHORITY

| Field | Value |
| --- | --- |
| Date | 2026-11-06 (Europe/Paris) |
| Macro-lot | R5 / ML3 « Piloter et décider » — F01/F02 consolidation fonctionnelle |
| Type | INC corrective (conversation → D5/D6) |
| Branch | `sfia/next-pilotage-decisions-delivery` (**local worktree — no project commit/push**) |
| Candidate ref | `8bf8b5ce18f5d01da41a52b641f67baf4e8d0ef4` (unchanged remote) |
| Base | `origin/main@7f1f41c30df08a34c3c82b60f1da9b4f8fe0a480` |
| Schema | unchanged `007` (no migration 008) |
| F01 | Fil Nora → `applyConversationalAuthority` → `executePilotageCommand` (USER_MESSAGE) |
| F02 | RECORD/REVISE documentaires depuis fil + geste Journal ; fondations D5 restent typées |
| Product version | `NO RELEASE` ; STABLE NOT AVAILABLE |
| Lane | DEV only ; RECETTE/LIVE Nora/STABLE NOT AUTHORIZED |
| Status | LOCAL CORRECTIVE — handoff L3 only |
| Verdict candidate | `ML3 F01/F02 CONVERSATION-AUTHORITY INTEGRATION COMPLETE — READY FOR CHATGPT CRITICAL REVIEW` |

## delivery_id: DELIV-2026-11-06-ML3-F01-F02-C01-C02-C03-AUTHORITY-RECOVERY

| Field | Value |
| --- | --- |
| Date | 2026-11-06 (Europe/Paris) |
| Macro-lot | R5 / ML3 — F01/F02 C01/C02/C03 after Critical Review NOT ACCEPTED |
| Type | INC corrective continuation (same ML3) |
| Branch | `sfia/next-pilotage-decisions-delivery` (**local — no project commit/push**) |
| Prior handoff | `sfia/review-handoff@c2bec44b` blob `bbf43260` |
| Candidate ref | `8bf8b5ce` unchanged |
| Schema | unchanged `007` |
| C01 | Exploratory language ≠ REVISE ; Level A non-authorizing |
| C02 | Durable reconstitution via business_commands + stable client turn key |
| C03 | Thread continuity after reload ; Journal >8 expandable |
| Product version | `NO RELEASE` |
| Lane | DEV only |
| Verdict candidate | `ML3 F01/F02 AUTHORITY AND RECOVERY CORRECTIONS COMPLETE — READY FOR CHATGPT CRITICAL REVIEW` |

## delivery_id: DELIV-2026-11-06-ML3-F01-F02-CR01-CR02-CONSOLIDATION

| Champ | Valeur |
|---|---|
| Date UTC | 2026-11-06 |
| Macro-lot | R5 / ML3 — F01/F02 CR-01/CR-02 after Critical Review PARTIALLY ACCEPTED |
| Type | INC CRITICAL |
| CR-01 | D6 revise uniqueness over full APPLICABLE set (not Nora window of 12) |
| CR-02 | Pending exclusive guard ; Nora COMPLETE ≠ métier UNKNOWN clear ; ACK-lost browser proof |
| Git projet | HEAD `8bf8b5ce` inchangé — **aucun** commit/push projet |
| ENV-01 | DEV only (`127.0.0.1:5433/sfia_next_dev`) |
| Versioning | NO RELEASE / STABLE NOT AVAILABLE |
| Verdict candidate | `ML3 F01/F02 AUTHORITY TARGET AND RECOVERY CONSOLIDATION COMPLETE — READY FOR CHATGPT CRITICAL REVIEW` |

## delivery_id: DELIV-2026-11-06-ML3-CANDIDATE-PUBLICATION-RECETTE-BUILD-PREP

| Champ | Valeur |
|---|---|
| Date UTC | 2026-11-06 |
| Macro-lot | R5 / ML3 — publication candidat corrigé + préparation build RECETTE |
| Type | RUN CRITICAL |
| Branche | `sfia/next-pilotage-decisions-delivery` |
| Base précédente | `8bf8b5ce` |
| R-UX-01 | NON CONFORME — CARRIED RESERVE Morris (entrée RECETTE conditionnelle) ; pas ACCEPTED FUNCTIONALLY |
| Publication | commit + push FF autorisés ; PR/merge/STABLE/deploy RECETTE **non** autorisés |
| Build | worktree propre au SHA publié → artefact préparé, **BUILD_PREPARED_NOT_DEPLOYED** |
| Versioning | NO RELEASE ; package `0.0.0-dev` technique ; product_version NOT AVAILABLE |
| ENV-01 | DEV tests only ; RECETTE DB/runtime non mutés ; cookie host réserve |
| Verdict candidate | `ML3 UPDATED IMMUTABLE CANDIDATE PUBLISHED — RECETTE BUILD PREPARED — READY FOR CHATGPT CRITICAL REVIEW` |
| Note | SHA/tree/build exacts consignés dans Review Pack / manifeste local après commit (pas d'autoréférence dans ce fichier avant commit). |

## delivery_id: DELIV-2026-11-06-ML3-RCT02-CORRECTIFS-LOCAL

| Champ | Valeur |
|---|---|
| Date UTC | 2026-11-06 |
| Macro-lot | R5 / ML3 — correctifs RCT-02 C01–C08 (conversation → D5/D6) |
| Type | INC CRITICAL |
| Branche | `sfia/next-ml3-rct02-correctifs` |
| Base entrée | `b9047a48` (docs RCT-02) sur candidat `ba831b25` |
| Code | qualification naturelle OPEN/CLOSE/RECORD/REVISE/LIFT ; objectif sans « . » ; CKI silencieux ; `restrictions_actives=aucune` explicite |
| Tests | unit RCT-02 + suites unit existantes ; PG `ml3-pilotage.pg` |
| Product version | `NO RELEASE` / package `0.0.0-dev` |
| ENV-01 | DEV isolé uniquement — RECETTE runtime non muté |
| Push projet / PR / merge / deploy RECETTE | **NON** (hors mandat) |
| Verdict candidat | `READY FOR MORRIS REVIEW — LOCAL CORRECTIVE DELIVERY` (sous réserve handoff L3) |

## delivery_id: DELIV-2026-11-06-ML3-RCT02-CR-REWORK-LOCAL

| Champ | Valeur |
|---|---|
| Date UTC | 2026-11-06 |
| Macro-lot | R5 / ML3 — Critical Review RCT-02 reprise C01/C05/C06 |
| Type | INC CRITICAL REWORK |
| Branche | `sfia/next-ml3-rct02-correctifs` |
| Handoff rejeté | `0a057278` (NOT ACCEPTED — REWORK REQUIRED) |
| Correctifs | C05 extractReviseStatement (T05 exact sans `:`) ; C06 négations + targetRef ; C01 framing non-performatif ; C04 split Nora ; overlap revise cible |
| Preuves | unit `ml3-rct02-intent` ; PG `RCT-02 Critical Review conversational chain` (6) ; suite PG `ml3-pilotage` 41/41 |
| Product version | `NO RELEASE` / package `0.0.0-dev` |
| ENV-01 | DEV isolé — RECETTE runtime non muté |
| Push projet / PR / merge / deploy RECETTE | **NON** |
| Verdict candidat | `READY FOR CHATGPT RE-REVIEW` (si preuves vertes + handoff L3) |

## delivery_id: DELIV-2026-11-06-ML3-RCT02-CR2-FALSE-GO-LOCAL

| Champ | Valeur |
|---|---|
| Date UTC | 2026-11-06 |
| Macro-lot | R5 / ML3 — Critical Re-Review faux GO C06/C08 + gates unifiés |
| Type | INC CRITICAL REWORK |
| Branche | `sfia/next-ml3-rct02-correctifs` |
| Handoff rejeté | `4b168905` (NOT ACCEPTED — REWORK REQUIRED) |
| Correctifs | `isSpecimenOrHistoricalFraming` + `refusesOrWithholdsAct` sur OPEN/CLOSE/LIFT/RECORD/REVISE ; LIFT affirmative stricte |
| Preuves | unit 47 ; PG CR 9/9 ; PG `ml3-pilotage` 44/44 ; lint/tsc/build PASS |
| Push projet / PR / merge / deploy RECETTE | **NON** |
| Verdict candidat | `READY FOR CHATGPT RE-REVIEW` |

## delivery_id: DELIV-2026-11-07-ML3-RCT02-LIVE-REMEDIATION-LOCAL

| Champ | Valeur |
|---|---|
| Date UTC | 2026-11-07 |
| Macro-lot | R5 / ML3 — remédiation LIVE RCT-02 C04/C05/C06 |
| Type | INC CRITICAL |
| Branche locale | `sfia/next-ml3-rct02-live-remediation` (depuis `d646d42a`, **non poussée**) |
| Source D0 | `sfia-next-rct02-live-gaps-d646d42a.md` (hors Git) |
| Correctifs | C04 objectRef/statement ; C05 éligibilité RECORD avant unicité ; C06 CLOSE non performatif (« ni clôturer ») |
| Preuves | unit `ml3-rct02-intent` 17 ; PG `ml3-pilotage` 45/45 dont LIVE chain ; lint/tsc PASS |
| Product version | `NO RELEASE` / package `0.0.0-dev` |
| ENV-01 | DEV `:3100` / PG `:5433` — RECETTE `:3200` / `d646d42a` **préservée, non mutée** |
| Push projet / PR / merge / deploy RECETTE | **NON** |
| Verdict candidat | `READY FOR CHATGPT REVIEW — LOCAL LIVE REMEDIATION` |

## delivery_id: DELIV-2026-11-07-ML3-RCT02-LIVE-REMEDIATION-REWORK

| Champ | Valeur |
|---|---|
| Date UTC | 2026-11-07 |
| Macro-lot | R5 / ML3 — rework LIVE remediation C01/C05 cibles |
| Type | INC CRITICAL REWORK |
| Branche locale | `sfia/next-ml3-rct02-live-remediation` (**non poussée**) |
| Handoff rejeté | `f2c5e3b5` / blob `d59ba25c` (REWORK REQUIRED) |
| Correctifs | C01 négation secondaire n'annule pas OPEN ; C05 refus si cible fondatrice désignée ; pack Full complet |
| Preuves | unit + PG C01/C05 rework + non-régression LIVE C04/C05/C06 |
| Push projet / PR / merge / deploy RECETTE | **NON** |
| Verdict candidat | `READY FOR CHATGPT RE-REVIEW` |

## delivery_id: DELIV-2026-11-07-ML3-RCT02-C01-FALSE-GO-RETRACT

| Champ | Valeur |
|---|---|
| Date UTC | 2026-11-07 |
| Macro-lot | R5 / ML3 — C01 false-GO retract vs exclusion autre ouverture |
| Type | INC CRITICAL REWORK |
| Branche locale | `sfia/next-ml3-rct02-live-remediation` (**non poussée**) |
| Handoff rejeté | `d89c3009` / blob `4d2cefb9` (REWORK REQUIRED — C01 FALSE GO) |
| Correctif | distinguer négation du GO demandé vs « ni en ouvrir un autre » |
| Preuves | unit 3 formulations ; PG zéro mutation négatifs + positif C01 ; non-régression LIVE C04/C05/C06 |
| Push projet / PR / merge / deploy RECETTE | **NON** |
| Verdict candidat | `READY FOR CHATGPT FINAL REVIEW — LOCAL LIVE REMEDIATION` |

## delivery_id: DELIV-2026-11-07-ML3-RCT02-LIVE-RETEST-61FE

| Champ | Valeur |
|---|---|
| Date UTC | 2026-11-07 |
| Macro-lot | R5 / ML3 — consolidation LIVE retest 8/8 + publication documentaire + Draft PR |
| Type | QA / capitalisation preuve (Critical) |
| SHA recetté (LIVE) | `61fe295b6704e820694d2379e7f6ab1814143172` |
| Parent correctif | `d646d42addb5a4c4a3cab441e9e39018d85fae70` |
| Branche | `sfia/next-ml3-rct02-live-remediation` |
| Preuve LIVE | T01–T08 PASS ; rapport `construction/pilotage-et-decisions/recette-ml3-rct02-live-retest-61fe295b.md` |
| Build RECETTE | `ZCkIWQ341KK1KOHTD1a5L` ; lane `:3200` ; schema `007_ml3_pilotage_decisions` ; DB `5434/sfia_next_recette_ml3` |
| Product version | `NO RELEASE` / package `0.0.0-dev` |
| Push documentaire / Draft PR | **OUI** (GO Morris borné) — merge / STABLE / ADOPTED / redeploy RECETTE : **NON** |
| CI | à observer sur la Draft PR (≠ PASS local) |
| Verdict candidat | `ML3 RCT-02 DOCUMENTATION PUBLISHED — DRAFT PR OPEN — CI GATE [à relever]` |

> Le SHA Git du commit documentaire ≠ SHA recetté `61fe295b`. L'arbre fonctionnel `web/`/`cki/` doit rester identique au candidat LIVE.

## delivery_id: DELIV-2026-11-07-PILOTAGE-FORMAL-EXIT

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-07 |
| Macro-capacité | R5 — Piloter et décider (ML3) ; sortie formelle bornée |
| Type | D2 décision Morris + documentation Git, **NO SEMANTIC PRODUCT IMPACT** |
| Autorité / GO | Morris valide en conversation la clôture ML3 avec réserves et l'intégration Git documentaire ; aucune autorisation PR/merge/promotion implicite |
| Base Git | `main@56d263e83de7bb3af4a5b480131002684a5626ca` ; PR #661 MERGED |
| LIVE | RCT-02 T01–T08 8/8 sur `61fe295b`, build `ZCkIWQ341KK1KOHTD1a5L` ; C03 intercycle ciblé PASS rév7/journal7, `02-conception-fonctionnelle RESOLVED pin 0.2.0` |
| CI | PR #661 pré-merge `42332186084` PASS, post-merge `42333954356` PASS, migration 007 ; PG-DBFAIL-03 non réellement exécuté |
| Documents de sortie | `governance/decisions/2026-11-07-pilotage-decisions-formal-exit.md` ; `governance/roadmap.md` ; `construction/pilotage-et-decisions/recette-cki-intercycles-live.md` ; `construction/pilotage-et-decisions/tracabilite-r2-r3-r4.md` ; présent journal |
| Git documentaire | Branche `docs/next-pilotage-decisions-formal-exit` créée depuis merge SHA ; publication documentaire autorisée, **PR/merge non autorisés dans ce mandat** |
| Environnements / version | DEV/RECETTE non modifiés ; STABLE NOT AVAILABLE ; `NO RELEASE` / package `0.0.0-dev` |
| Réserves / exits | `ckiDelivery DELIVERED` non indépendant, cookies ENV-01 A avant STABLE, PG restore avant promotion adaptée, PG-DBFAIL-03 avant preuve reprise, R6 E2E/REAL |
| Verdict | **ML3 CLOSED BY MORRIS AT BOUNDED D5/D6 + CKI GUIDANCE SCOPE — WITH CARRIED RESERVES** ; R5 IN PROGRESS ; ML4 Git/D9 NOT STARTED/NOT AUTHORIZED |

> Cette entrée décrit la décision de sortie et la publication de ses documents, sans altérer les historiques de delivery antérieurs. Les SHAs exacts des commits documentaires sont vérifiables dans l'historique de la branche de publication.

## delivery_id: DELIV-2026-11-08-G4-POSTMERGE-PILOTAGE-CI

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-08 |
| Macro-capacité | R5 / G4 post-merge — stabilisation CI Pilotage |
| Type | RUN corrective Critical ; `NO RELEASE` |
| Autorité / GO | Morris GO unique stabilisation CI post-merge ; merge conditionnel si contrôles PASS |
| Base Git | `origin/main@ebf3d150` (merge PR #669) ; tree `6f144851` |
| Incident | CI main run 42477468119 FAIL 10/12 ; `pilotage-panel` / `b13-authority-legend` absents après clic Pilotage |
| Cause | Race `load()` vs `selectSurface('pilotage')` / `searchParams` — `applyUrlDocumentState` réapplique `travail` |
| Correctif | `pendingSurfaceRef` dans `page.tsx` ; E2E ML3 URL-observable |
| Preuves locales | tsc OK ; unit 123 PASS (STUDIO_LANE=DEV) ; PG 144 PASS ; e2e full 12/12 ×2 PASS |
| DEV 500 | Cause = `next dev --turbopack` font flake sur WT construction ; restore non destructive `next dev` sans turbopack → `/login` 200 ; RECETTE `:3200` inchangée 200 |
| Verdict attendu | PR/merge conditionnel puis post-merge CI GREEN ; STABLE/ML4 NOT STARTED |

## delivery_id: DELIV-2026-11-08-ML4-GIT-LOCAL-01

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-08 |
| Macro-capacité | R5 / ML4 — Collaborer et publier avec Git |
| Type | EVOL / FEATURE DELIVERY — construction locale intégrée |
| Autorité / GO | Morris GO R5/ML4 INTEGRATED LOCAL DELIVERY (2026-11-08) — DEV only |
| Branche / worktree | `feat/next-git-collaboration-20261108` @ `/Users/morris/Projects/sfia-workspace-next-ml4-git-collaboration` |
| Base Git | `origin/main@c658f59023d44a0e22448c7ee034e3c1dda292a2` (PR #670 merged) |
| État Git Product | **LOCAL DIRTY / NO PROJECT COMMIT / NO PUSH / NO PR** |
| Architecture | D6→D7→D9→D8 ; domaines `integrations` (D9), `execution` (D7), `proofs` (D8) ; D4 `document_publication_refs` ; Nora lecture Git only |
| Migration | `008_git_collaboration` additive (DEV/`sfia_next_e2e`) — jamais RECETTE/STABLE |
| Provider | `STUDIO_GITHUB_PROVIDER=scripted` par défaut ; REAL → `NOT_CONFIGURED` |
| UX | Paramètres→Intégrations (218–224) ; surface projet git/publication (227–231) ; badge SCRIPTED ; shell G4 réutilisé |
| Figma | Contrat extrait `.tmp-sfia-review/figma-visual-contract-ml4.md` + captures 218/219/225/227/229/231/233 |
| Validations locales | unit 131 PASS ; integration PG 154 PASS (dont git-collaboration 10) ; `tsc --noEmit` PASS ; `next build` PASS ; e2e `git-collaboration.spec.ts` **1/1 PASS (15.6s)** SCRIPTED |
| Versioning | **NO RELEASE** ; package `0.0.0-dev` ; STABLE NOT AVAILABLE |
| Limites Fake/Real | Aucune installation App REAL ; aucun commit/PR/merge GitHub REAL ; DETERMINISTIC ≠ READY FOR REAL |
| Gates restants | Critical Review ChatGPT ; GO Git Product ; GO RECETTE + effets REAL ; acceptation Morris ML4 |
| Verdict candidat | `ML4 INTEGRATED LOCAL DELIVERY — READY FOR CHATGPT CRITICAL REVIEW — DETERMINISTIC SCOPE ONLY` |

## delivery_id: DELIV-2026-11-08-ML4-GIT-CORRECTIVE-B1-B9

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-08 |
| Macro-capacité | R5 / ML4 — correctif Critical B1–B9 |
| Type | INC / CORRECTIVE LOCAL DELIVERY — `NO RELEASE` |
| Autorité / GO | Morris GO ML4 CORRECTIVE LOCAL DELIVERY (2026-11-08) |
| Branche / worktree | `feat/next-git-collaboration-20261108` (même worktree dirty) |
| Base Git | `origin/main@c658f590…` inchangée ; handoff précédent `877b502a` |
| Corrections | B1 autorité courante ; B2 claim atomique ; B3 merge lié publication ; B4 reconcile/lost ACK ; B5 path-policy ; B6 diff inspectable ; B7 provenance fingerprint ; B8 matrice ; B9 Review Pack + package-lock |
| Migration | aucune 009 — progress/claim via colonnes 008 existantes |
| Validations | unit 132 PASS ; git-collaboration PG 15 PASS ; e2e git corrective PASS ; Playwright **13/13 PASS** (ML1–ML3/G4 + ML4) ; tsc PASS |
| Fake/Real | SCRIPTED only ; DETERMINISTIC ≠ READY FOR REAL |
| Verdict candidat | `ML4 CORRECTIVE LOCAL DELIVERY — READY FOR CHATGPT CRITICAL RE-REVIEW — DETERMINISTIC SCOPE ONLY` |

## delivery_id: DELIV-2026-11-08-ML4-GIT-FINAL-CORRECTIVE

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-08 |
| Macro-capacité | R5 / ML4 — FINAL CORRECTIVE LOCAL (B1/B2/B3/B4/B6/B7/B8) |
| Type | INC / CORRECTIVE LOCAL DELIVERY — `NO RELEASE` |
| Autorité / GO | Morris « OK, GO CORRECTION » (2026-11-08) |
| Branche / worktree | `feat/next-git-collaboration-20261108` (LOCAL DIRTY préservé) |
| Base Git | `origin/main@c658f590…` inchangée ; handoff correctif B1–B9 `253f6bed` |
| Corrections | B1 niveaux permission read≠write ; B2 exclusivité DISPATCHED + claim ; B3 base/head/refs merge ; B4 lost ACK post-PR + findPullRequest ; B6 taxonomie lecture distante ; B7 acteur/provenance courants ; B8 requal AT + preuves ; B5/B9 préservés |
| Migration | aucune 009 — claimToken dans `resultJson` (008) |
| Validations | unit **136 PASS** ; git-collaboration PG **24 PASS** ; `tsc` PASS ; `next build` PASS ; Playwright **13/13 PASS** ; integration globale 167/168 (1 flaky préexistant `portfolio-a1` hors ML4) |
| ENV-01 | DEV + e2e `sfia_next_e2e` ; RECETTE/STABLE non touchés |
| Versioning | **NO RELEASE** ; package `0.0.0-dev` ; STABLE NOT AVAILABLE |
| Fake/Real | SCRIPTED only ; REAL NOT_CONFIGURED ; DETERMINISTIC ≠ READY FOR REAL |
| Gates restants | Critical Review ChatGPT (handoff L3) ; GO Git Product Morris ; GO RECETTE + effets REAL |
| Verdict candidat | `ML4 FINAL CORRECTIVE LOCAL DELIVERY — READY FOR CHATGPT CRITICAL REVIEW — DETERMINISTIC SCOPE ONLY` |

## delivery_id: DELIV-2026-11-08-ML4-EXECUTION-INVARIANTS

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-08 |
| Macro-capacité | R5 / ML4 — STABILISATION FINALE DES INVARIANTS GIT (C1/C2/C3/B2/Q1) |
| Type | INC / CORRECTIVE LOCAL DELIVERY — `NO RELEASE` |
| Autorité / GO | Morris « OK GO » (2026-11-08) ; Critical Review entrée `f15a8e99…` NOT READY |
| Branche / worktree | `feat/next-git-collaboration-20261108` (LOCAL DIRTY préservé) |
| Base Git | `origin/main@c658f590…` inchangée |
| Corrections | C1 `assertStepAuthority` inter-mutations ; B2 claim lease/fencing + reconcile READ-ONLY ; C2 PR historique vs courant ; C3 SCRIPTED `PilotId+fullName` ; Q1 keyset portfolio µs |
| Migration | aucune 009 — lease dans `resultJson` (008) |
| Validations | unit **140 PASS** ; git PG **28 PASS** ; integration **172 PASS** ; `tsc` PASS ; `build` PASS ; Playwright **13/13 PASS** |
| Handoff L3 | `sfia/review-handoff@4bcc8e4e4171bf886beab06c52b488e88ff2f308` (parent `f15a8e99…`) — mono-fichier |
| Q1 | Flake préexistant prouvé (code = main) ; cause truncation JS Date ms ; fix tuple keyset + cursor µs ; stress 25/25 PASS |
| ENV-01 | DEV + e2e `sfia_next_e2e` ; RECETTE/STABLE non touchés |
| Versioning | **NO RELEASE** ; package `0.0.0-dev` ; STABLE NOT AVAILABLE |
| Fake/Real | SCRIPTED only ; REAL NOT_CONFIGURED ; DETERMINISTIC ≠ READY FOR REAL |
| Gates restants | Critical Review ChatGPT (handoff L3) ; GO Git Product Morris |
| Verdict candidat | `ML4 EXECUTION-INVARIANTS STABILIZATION — READY FOR CHATGPT CRITICAL REVIEW — DETERMINISTIC SCOPE ONLY` |

## delivery_id: DELIV-2026-11-08-ML4-FENCING-RECONCILIATION-CLOSURE

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-08 |
| Macro-capacité | R5 / ML4 — EXECUTION SAFETY FINAL BOUNDED CLOSURE (B2/B4/B9) |
| Type | INC / CORRECTIVE LOCAL DELIVERY — `NO RELEASE` |
| Autorité / GO | Morris « OK GO » ; Critical Review entrée `4bcc8e4e…` NOT READY + pack incomplete |
| Branche / worktree | `feat/next-git-collaboration-20261108` (LOCAL DIRTY préservé) |
| Base Git | `origin/main@c658f590…` inchangée |
| Corrections | B2 claimToken dans WHERE SQL + touch lease + old-worker CONFLICT ; B4/C2 `prRemoteProven` fail-closed ; B9 diffs docs dans Review Pack |
| Migration | aucune 009 |
| Validations | unit **140** ; git PG **32** ; integration **176** ; tsc/build PASS ; Playwright **13/13 PASS** |
| Handoff L3 | `sfia/review-handoff@c67ec07ff4d292c09f57015529515ba1deaf4c69` (parent `4bcc8e4e…`) — mono-fichier + diffs B9 |
| ENV-01 | DEV + e2e ; RECETTE/STABLE non touchés |
| Versioning | **NO RELEASE** ; `0.0.0-dev` |
| Fake/Real | SCRIPTED only ; DETERMINISTIC ≠ READY FOR REAL |
| Verdict candidat | `ML4 FENCING & RECONCILIATION CLOSURE — READY FOR CHATGPT CRITICAL REVIEW — DETERMINISTIC SCOPE ONLY` |

## delivery_id: DELIV-2026-11-08-ML4-PR-RESUME-VERIFICATION

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-08 |
| Macro-capacité | R5 / ML4 — B4/C2 PR resume verification after lost ACK |
| Type | INC / CORRECTIVE LOCAL — `NO RELEASE` |
| Autorité / GO | Morris « OK GO » ; Critical Review `c67ec07f…` NOT READY |
| Branche | `feat/next-git-collaboration-20261108` LOCAL DIRTY |
| Base Git | `origin/main@c658f590…` |
| Correction | `prHistoricallyCreated` force relecture distante ; gate `prRemoteVerified` ; upsert publicationRef ; tests resume/unread/nomatch/CLOSED |
| Validations | unit **140** ; git PG **36** ; integration **180** ; tsc/build PASS ; Playwright **13/13 PASS** |
| Handoff L3 | `sfia/review-handoff@66134ea4ec6d9bf8aea92b6a8ad05aae8b3b0a3c` (parent `c67ec07f…`) |
| Fake/Real | SCRIPTED only ; DETERMINISTIC ≠ READY FOR REAL |
| Verdict candidat | `ML4 PR RESUME VERIFICATION CLOSURE — READY FOR CHATGPT CRITICAL REVIEW — DETERMINISTIC SCOPE ONLY` |

## delivery_id: DELIV-2026-11-08-ML4-D7-D8-INTEGRITY

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-08 |
| Macro-capacité | R5 / ML4 — D7–D8 publication integrity (UNIQUE + atomicité + marker) |
| Type | INC / CORRECTIVE LOCAL — `NO RELEASE` |
| Autorité / GO | Morris « OK GO » ; Critical Review `66134ea4…` NOT READY |
| Branche | `feat/next-git-collaboration-20261108` LOCAL DIRTY |
| Base Git | `origin/main@c658f590…` |
| Migration | **009** additive UNIQUE `document_publication_refs(effect_attempt_id) WHERE NOT NULL` ; preflight DEV : 3 doublons test détachés explicitement |
| Corrections | `commitPublicationCompletion` txn ; `assertPrMarkerProvenance` ; schemaRevision 009 |
| Validations | unit / git PG **39** / integration / build / Playwright → Review Pack |
| Fake/Real | SCRIPTED only ; DETERMINISTIC ≠ READY FOR REAL |
| Verdict candidat | `ML4 D7-D8 PUBLICATION INTEGRITY CLOSURE — READY FOR CHATGPT CRITICAL REVIEW — DETERMINISTIC SCOPE ONLY` |

## delivery_id: DELIV-2026-11-08-ML4-GITHUB-APP-INSTALLATION-READ

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-08 |
| Macro-capacité | R5 / ML4 — GitHub App REAL installation READ-ONLY (D9) |
| Type | INC / DELIVERY LOCAL — `NO RELEASE` / `0.0.0-dev` |
| Autorité / GO | Morris « OK GO » ; App `sfia-studio-next-dev` (5670639) / install 179935689 / sandbox `mcleland147/chantiers360` |
| Branche | `feat/next-git-collaboration-20261108` LOCAL DIRTY |
| Base Git | `origin/main@c658f590…` |
| Implémentation | `github-app-config` + `github-app-auth` + `RealGitHubReadProvider` ; mutations REAL hard-blocked ; SCRIPTED défaut |
| Qualification réseau | **PASS** 2026-11-08 ~20:20 CET — App 5670639 / install 179935689 / `mcleland147/chantiers360` / HEAD `8c398c494dd918272aab5b2653777c6c21d2e76e` / token perms read-only |
| Validations | unit **153 PASS** (13 App/REAL DET) ; integration **183 PASS** ; tsc/build PASS ; Playwright **N/A** ; qualify REAL READ PASS |
| Fake/Real | SCRIPTED non-régression ; **REAL INSTALLATION AUTH PROVEN + REAL REPOSITORY READ PROVEN** (READ-ONLY) |
| Dette D7/D8 | Option A conservée ; réserves provenance PR + lease CAS **ouvertes** (hors cycle) |
| Verdict candidat | `ML4 GITHUB APP INSTALLATION READ — READY FOR CHATGPT CRITICAL REVIEW — REAL READ-ONLY SCOPE` |
| Gate suivant | Critical Review ; puis cycles user-to-server / D7-D8 / avant toute mutation REAL |
| Interdits | REAL mutation ; Product Git ; RECETTE/STABLE ; user-to-server |

## delivery_id: DELIV-2026-11-08-ML4-GITHUB-USER-AUTH-D7-D8-SAFETY

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-08 ~21:00 CET |
| Macro-capacité | R5 / ML4 — GitHub App user-to-server + D7/D8 safety closure |
| Type | INC / DELIVERY LOCAL — `NO RELEASE` / `0.0.0-dev` |
| Autorité / GO | Morris GO EXPLICITE (mandat CRITICAL intégré) ; handoff entrée `b6dccd6e…` |
| Branche / worktree | `feat/next-git-collaboration-20261108` LOCAL DIRTY préservé |
| Base Git | `origin/main@c658f590…` inchangée ; aucun commit/push Product |
| Corrections D7/D8 | (A) `assertPrMarkerProvenance` obligatoire même avec `prNumber` connu (dispatch + reconcile) ; (B) `sqlClaimLeaseActive()` dans CAS owned de `commitPublicationCompletion` / `casOwnedTransition` / `assertAndTouchOwnership` |
| OAuth D9 | Web app flow distinct de Better Auth ; state CSRF+TTL+consume atomique ; PKCE S256 ; identité GitHub stable vs D1 ; installations/repos vérifiées ; tokens AES-GCM si clé présente |
| Migration | **010** additive `010_github_app_user_oauth` (colonnes PKCE/token chiffré) — DEV+e2e only ; D8 Option A intacte ; 009 UNIQUE préservée |
| Configuration manuelle restante | `GITHUB_APP_CLIENT_ID` / `GITHUB_APP_CLIENT_SECRET` / `GITHUB_APP_CALLBACK_URL` / `INTEGRATION_TOKEN_ENCRYPTION_KEY` absents du `.env.local` — REAL interactive NOT PROVEN |
| PEM | path configuré ; mode `0600` vérifié (métadonnées seules) |
| Validations | tsc PASS ; unit **160 PASS** ; integration **186 PASS** ; build PASS ; Playwright **13/13 PASS** (~20:43–20:46 CET) |
| Fake/Real | SCRIPTED DET user-to-server ; REAL installation READ-ONLY inchangé ; REAL user OAuth interactive **NOT PROVEN** ; mutations REAL hard-blocked |
| UX | `/settings/integrations` + API ; parcours Figma 218–235 : **PENDING UX INTEGRATION** (surface minimale, pas de marketplace) |
| ENV-01 | DEV + e2e ; RECETTE/STABLE non touchés |
| Versioning | **NO RELEASE** ; `0.0.0-dev` |
| Verdict candidat | `ML4 GITHUB USER AUTH + D7/D8 SAFETY — READY FOR CHATGPT CRITICAL REVIEW — DETERMINISTIC USER FLOW / REAL INSTALLATION READ ONLY` |
| Gates suivants | Critical Review ; config manuelle Client Secret+Callback ; qualification navigateur REAL user-to-server ; puis effet documentaire REAL sous GO distinct |

## delivery_id: DELIV-2026-11-08-ML4-GITHUB-USER-AUTH-SECURITY-CLOSURE

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-08 ~21:15 CET |
| Macro-capacité | R5 / ML4 — GitHub App user auth SECURITY CORRECTIVE CLOSURE |
| Type | INC / CORRECTIVE LOCAL — `NO RELEASE` / `0.0.0-dev` |
| Autorité / GO | Morris GO CORRECTION EXPLICITE CRITICAL |
| Handoff entrée | `6509b4bc…` (NOT READY FOR REAL USER FLOW) |
| Branche | `feat/next-git-collaboration-20261108` LOCAL DIRTY @ `c658f590` |
| P1 SCRIPTED | garde centrale `scripted-github-guard` ; pas de fallback SCRIPTED si REAL demandé ; routes complete/callback verrouillées |
| P1 permissions | plus de write hardcodé REAL ; snapshot `source=scripted_fixture\|user_token_observed\|unknown` |
| P1 callback | `safeReturnPath` allowlist ; erreurs opaques ; state lié `studioSessionId` + PilotId |
| P2 tokens | refresh user token + fencing ciphertext ; REQUIRES_REAUTH ; disconnect wipe local (KNOWN GAP révocation distante) |
| P2 txn D9 | revoke+insert+seed en transaction PG ; GitHub I/O hors txn |
| D7 | `persistOwnedProgress` exige `sqlClaimLeaseActive()` |
| Migration | **011** additive `studio_session_id` + `flow` sur oauth states ; 009/010/Option A préservés |
| Validations | tsc PASS ; unit **167** ; integration **190** ; build PASS ; Playwright **13/13** |
| Fake/Real | DET only ; REAL user interactive NOT PROVEN ; REAL mutations HARD-BLOCKED |
| Verdict candidat | `ML4 GITHUB USER AUTH SECURITY CLOSURE — READY FOR CHATGPT CRITICAL RE-REVIEW — DETERMINISTIC SCOPE ONLY` |

## delivery_id: DELIV-2026-11-08-ML4-GITHUB-AUTH-CONCURRENCY-CLOSURE

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-08 ~21:45 CET |
| Macro-capacité | R5 / ML4 — GitHub Auth CONCURRENCY SAFETY CLOSURE (C1+C2) |
| Type | INC / CORRECTIVE LOCAL — `NO RELEASE` / `0.0.0-dev` |
| Autorité / GO | Morris GO CORRECTION EXPLICITE CRITICAL |
| Handoff entrée | `b6c87a8c…` |
| Branche | `feat/next-git-collaboration-20261108` LOCAL DIRTY @ `c658f590` |
| C1 | Lease refresh PostgreSQL + `markRequiresReauth` conditionnel à la génération `refresh_ciphertext` ; I/O GitHub hors txn |
| C2 | UNIQUE partiel `(pilot_id, provider) WHERE CONNECTED` ; préflight 0 doublons ; collision → CONFLICT / état courant |
| Migration | **012** additive `012_auth_concurrency_safety` — DEV+e2e ; Option A / 009–011 préservés |
| Validations | tsc PASS ; unit **167** ; integration **193** ; build PASS ; Playwright **13/13** |
| Fake/Real | DET only ; REAL interactive NOT PROVEN ; mutations HARD-BLOCKED |
| Verdict candidat | `ML4 GITHUB AUTH CONCURRENCY CLOSURE — READY FOR CHATGPT CRITICAL RE-REVIEW — DETERMINISTIC SCOPE ONLY` |

## delivery_id: DELIV-2026-11-08-ML4-GITHUB-AUTH-FINAL-SAFETY-CLOSURE

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-08 ~21:59 CET |
| Macro-capacité | R5 / ML4 — GitHub Auth FINAL CONCURRENCY SAFETY CLOSURE (R1+R2) |
| Type | INC / CORRECTIVE LOCAL — `NO RELEASE` / `0.0.0-dev` |
| Autorité / GO | Morris GO CORRECTION EXPLICITE CRITICAL |
| Handoff entrée | `2a9eb05a…` |
| Branche | `feat/next-git-collaboration-20261108` LOCAL DIRTY @ `c658f590` |
| R1 | Fencing refresh : CAS génération **+** `refreshLeaseToken` ; reclaim lease expiré fail-closed sans 2e refresh distant ; ACCESS_DENIED seulement avec propriété du bail ; DEPENDENCY_UNAVAILABLE → clear lease only |
| R2 | Callback concurrent : unique violation → CONFLICT strict (pas de CONNECTED emprunté) |
| Migration | **Aucune** — 009–012 / Option A préservés |
| Validations | tsc PASS ; unit **167** ; integration **205** ; build PASS ; Playwright **13/13** |
| Fake/Real | DET only ; REAL interactive NOT PROVEN ; mutations HARD-BLOCKED |
| Verdict candidat | `ML4 GITHUB AUTH FINAL SAFETY CLOSURE — READY FOR CHATGPT CRITICAL RE-REVIEW — DETERMINISTIC SCOPE ONLY` |

## delivery_id: DELIV-2026-11-08-ML4-GITHUB-AUTH-REFRESH-LIFECYCLE

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-08 ~22:36 CET |
| Macro-capacité | R5 / ML4 — GitHub Auth REFRESH LIFECYCLE CLOSURE (R1-A + R1-B) |
| Type | INC / CORRECTIVE LOCAL — `NO RELEASE` / `0.0.0-dev` |
| Autorité / GO | Morris GO EXPLICITE CRITICAL — CORRECTION R1 |
| Handoff entrée | `59d07663…` |
| Branche | `feat/next-git-collaboration-20261108` LOCAL DIRTY @ `c658f590` |
| R1-A | Timeout/ambigu après refresh engagé : **ne plus** `clearRefreshLease` ; bail durable ; concurrent CONFLICT ; expiry → reclaim fail-closed sans 2e remote |
| R1-B | Persist / markRequiresReauth / clearRefreshLease : `refresh_lease_expires_at > now()` ; late positive ne restitue pas G1 expiré |
| R2 | Non rouvert (CONFLICT accepté) |
| Migration | **Aucune** — 009–012 / Option A préservés |
| Validations | tsc PASS ; unit **167** ; integration **211** ; build PASS ; Playwright **13/13** |
| Fake/Real | R1 LIFECYCLE DETERMINISTIC PROVEN ; REAL interactive NOT PROVEN ; mutations HARD-BLOCKED |
| Verdict candidat | `ML4 GITHUB AUTH REFRESH LIFECYCLE — READY FOR CHATGPT CRITICAL RE-REVIEW — DETERMINISTIC SCOPE ONLY` |

## delivery_id: DELIV-2026-11-08-ML4-GITHUB-USER-OAUTH-REAL-READ-PREFLIGHT

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-08 ~22:52 CET |
| Macro-capacité | R5 / ML4 — GitHub App user-to-server REAL OAuth DEV interactive READ qualification |
| Type | VALIDATION REAL bornée — `NO RELEASE` / `0.0.0-dev` |
| Autorité / GO | Morris GO CONFIGURATION OAUTH DEV + premier parcours utilisateur REAL lecture seule |
| Handoff entrée | `41373d2e…` |
| Branche | `feat/next-git-collaboration-20261108` LOCAL DIRTY @ `c658f590` |
| Préflight App | App `sfia-studio-next-dev` / App ID `5670639` / Installation `179935689` / sandbox `mcleland147/chantiers360` — JWT GET `/app` confirme Client ID public |
| Config locale | Callback `http://127.0.0.1:3100/api/integrations/github/callback` + Client ID + AES key préparés dans `.env.local` gitignoré ; **Client Secret ABSENT** |
| REAL interactive | **NOT PROVEN** — CONFIGURATION REQUIRED (secret + callback GitHub App settings + consentement Morris) |
| Non-régression | tsc PASS ; unit **167** ; integration **211** ; build PASS ; Playwright **13/13** |
| Mutations | HARD-BLOCKED inchangé |
| Verdict candidat | `ML4 GITHUB USER OAUTH — CONFIGURATION REQUIRED — REAL NOT PROVEN` |

## delivery_id: DELIV-2026-11-08-ML4-GITHUB-USER-OAUTH-REAL-INTERACTIVE-READ

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-08 ~23:50 CET |
| Macro-capacité | R5 / ML4 — GitHub App user-to-server REAL OAuth DEV interactive READ |
| Type | VALIDATION REAL bornée — `NO RELEASE` / `0.0.0-dev` |
| Autorité / GO | Morris GO — Callback App enregistré/vérifié + reprise qualification REAL READ |
| Handoff entrée | `d8117ee6…` |
| Branche | `feat/next-git-collaboration-20261108` LOCAL DIRTY @ `c658f590` |
| App / install | `sfia-studio-next-dev` / App ID `5670639` / Installation `179935689` / repo `mcleland147/chantiers360` |
| OAuth REAL | Consent → CONNECTED `iauth_37cc71f1…` / pilot `pilot_cba50eb6…` / login `mcleland147` / GH `295557155` ; tokens sealed ; meta `REAL_USER_OAUTH` |
| UI host-aligned | `http://127.0.0.1:3100/settings/integrations` (même host que callback) — banner CONNECTED + `mcleland147/chantiers360 · main` ; reload persisté ; status JSON sans secret |
| API READ user-token | `/user` `/user/installations` `/repos/…/chantiers360` `/git/ref/heads/main` → HTTP 200 ; HEAD `8c398c49…` |
| Blocage levé | Callback App settings vérifié ; mismatch `localhost`≠`127.0.0.1` documenté (cookie host) |
| Harness | `e2e-web-server.sh` neutralise `STUDIO_GITHUB_USER_OAUTH` pour E2E SCRIPTED |
| Non-régression | tsc PASS ; unit **167** ; integration **211** ; build PASS ; Playwright **13/13** |
| Mutations GitHub / push Product | **AUCUNE** |
| Verdict candidat | `REAL INTERACTIVE READ PROVEN` |

## delivery_id: DELIV-2026-11-09-ML4-GIT-DOCUMENT-PUBLICATION-BOUNDED-REAL-E2E

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-09 ~00:25 CET |
| Macro-capacité | R5 / ML4 — Premier E2E publication documentaire REAL sandbox |
| Type | DELIVERY + QUALIFICATION E2E REAL — `NO RELEASE` / `0.0.0-dev` |
| Autorité / GO | Morris GO CRITICAL — effets REAL bornés (branche + fichier + PR, **pas** merge) |
| Handoff entrée | `ffffec1f…` |
| Branche Product | `feat/next-git-collaboration-20261108` LOCAL DIRTY @ `c658f590` |
| Cible | `mcleland147/chantiers360` · App `sfia-studio-next-dev` / install `179935689` |
| D4 | `doc_8351c2b1…` / `drev_ce62a84c…` contenu = fichier Git |
| D6 | `dec_b93e9bef…` |
| D7 | `efx_fcca79b2…` COMPLETED · correlation `pub-e2e-20261109001806-retry1` |
| Effets REAL | branche `sfia/pub-pub-e2e-2026` · commit `790a5315…` · PR **#18 OPEN** (non mergée) |
| main | inchangée `8c398c49…` |
| Provider | REAL + user-token mutations ; `STUDIO_GITHUB_ALLOW_MUTATIONS=documentary` |
| Non-régression | tsc PASS ; unit **171** ; integration **211** ; build PASS ; Playwright **13/13** |
| Push Product | **AUCUN** |
| Verdict candidat | `ML4 GIT DOCUMENT PUBLICATION — BOUNDED REAL E2E PROVEN — READY FOR CHATGPT CRITICAL REVIEW` |

## delivery_id: DELIV-2026-11-09-ML4-PUBLICATION-GIT-TECHNICAL-CONSOLIDATION

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-09 ~01:00 CET |
| Macro-capacité | R5 / ML4 — Consolidation sécurité / preuves / qualité publication documentaire |
| Type | DELIVERY / CRITICAL REVIEW CORRECTIVE — INC / CONSOLIDATION BORNÉE — `NO RELEASE` / `0.0.0-dev` |
| Autorité / GO | Morris GO consolidation technique ; **pas** de nouvelle mutation GitHub REAL ; USER E2E = Morris RECETTE |
| Handoff entrée | `160becf9…` |
| Branche Product | `feat/next-git-collaboration-20261108` LOCAL DIRTY @ `c658f590` |
| Acquis préservés | PR #18 OPEN · commit `790a5315…` · main `8c398c49…` |
| Digest D4↔Git | SHA-256 `11906026…` (D4 = Git UTF-8) · blob `da920aca…` |
| Corrections | gate documentary-only ; branch hash ; marker exact ; D6 effect_conditions ; AND source/objectRef ; reconcile tip SHA ; ACCESS_DENIED→FAILED ; REAL permission source |
| HumanDecision UI | contrat + persisté + contrôlé — geste humain observé **NOT RUN** (RECETTE) |
| Mutations REAL ce cycle | **AUCUNE** |
| Push Product | **AUCUN** |
| Verdict candidat | `ML4 PUBLICATION GIT — TECHNICAL CONSOLIDATION REVIEW READY — USER E2E RESERVED FOR MORRIS RECETTE` |

## delivery_id: DELIV-2026-11-09-ML4-PRODUCT-LOCAL-FREEZE

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-09 ~01:35 CET |
| Macro-capacité | R5 / ML4 — Finalisation et gel local candidat Product |
| Type | CYCLE 8 DELIVERY — `NO RELEASE` / `0.0.0-dev` |
| Autorité / GO | Morris GO gel local : R7+R8 + commit Product LOCAL uniquement |
| Corrections | R7 labels mode d'effet REAL/SCRIPTED ; R8 statuts AS-IMPLEMENTED courants vs snapshots historiques |
| Réserves conservées | R1–R6 CARRIED/NON ISSUE (R6 NON ISSUE) |
| Push Product / PR / merge / REAL mutation | **AUCUN** |
| USER E2E | NOT RUN — Morris RECETTE |
| Verdict candidat | `ML4 PRODUCT — LOCAL CANDIDATE COMMITTED — READY FOR CHATGPT CRITICAL REVIEW — PRODUCT PUSH NOT AUTHORIZED` |

## delivery_id: DELIV-2026-11-09-ML4-PUBLICATION-INTEGRITY-CORRECTIVE

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-09 ~02:30 CET |
| Macro-capacité | R5 / ML4 — Correctif CRITICAL intégrité publication D7/D8 + provenance fournisseur |
| Type | INC / CORRECTIF PRODUCT — `NO RELEASE` / `0.0.0-dev` |
| Autorité / GO | Morris GO intégrité ; push Product / PR / merge / REAL mutation **NON AUTORISÉS** |
| Parent Product | `79b100527a9c43fb789ca62b7f87b50a8bc2adf1` |
| Correctifs | validateur unique `publication-steps.ts` ; reject `steps=[]` ; preuve COMPLETED/D8 ; `effectProviderMode` figé ; reconcile fail-closed ; UI provenance tentative |
| Tests | T01–T20 DET SCRIPTED (service+DB) ; suites unit/integration/build/tsc |
| REAL multi-repo | NOT PROVEN — réserve sandbox `chantiers360` |
| Push Product distant | **AUCUN** — remote reste `79b10052…` |
| Verdict candidat | `ML4 PUBLICATION INTEGRITY — CORRECTED AND LOCALLY COMMITTED — READY FOR CHATGPT CRITICAL RE-REVIEW — PRODUCT PUSH NOT AUTHORIZED` |

## delivery_id: DELIV-2026-11-09-ML4-REC-01-RECONCILE-PROVIDER-PROVENANCE

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-09 ~02:45 CET |
| Macro-capacité | R5 / ML4 — Correctif `ML4-REC-01` réconciliation liée à la provenance fournisseur |
| Type | INC / CORRECTIF PRODUCT — `NO RELEASE` / `0.0.0-dev` |
| Parent Product | `d4f158ce4abe793706d005fc7fafdfe365d2c207` |
| Correctif | `reconcileAttempt` : gate mode historique vs live **avant** observations provider ; COMPLETED/D8 protégés ; UNKNOWN fail-closed |
| Risques | R1–R8 historiques préservés ; nouveau = `ML4-REC-01` (pas de renumérotation) |
| Tests | REC-01…REC-10 DET SCRIPTED |
| Push Product distant | **AUCUN** — remote reste `79b10052…` |
| Verdict candidat | `ML4 PUBLICATION RECONCILIATION — PROVIDER PROVENANCE GUARDED — LOCALLY COMMITTED — READY FOR CHATGPT CRITICAL REVIEW — PRODUCT PUSH NOT AUTHORIZED` |

## delivery_id: DELIV-2026-11-09-ML4-RECETTE-ENV-LANE-APP

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-09 ~09:20 CET |
| Macro-capacité | R5 / ML4 — ENVIRONMENT DELIVERY : App GitHub bornée par lane + préparation RECETTE |
| Type | CYCLE 11 ENVIRONMENT DELIVERY — `NO RELEASE` / `0.0.0-dev` |
| Autorité / GO | Morris GO finalisation technique RECETTE ; push Product / PR / merge / bascule G4 **NON inclus** |
| Parent Product tip entrée | `51b0c3b6f70188b64ca43bcf1dc6e13bb605ab5b` |
| Code | `github-app-config.ts` / `github-app-user-oauth.ts` : profils `DEV`/`RECETTE` fail-closed |
| DB RECETTE | `127.0.0.1:5434/sfia_next_recette_ml4` rôle `sfia_next_recette_ml4` ; migrations `001→012` ; isolation CONNECT vs G4/ML3 |
| Secrets | hors dépôt `~/.config/sfia-studio-next/recette/.env.local` (0600) — non publiés |
| Port 3200 | encore servi par G4 `29535d07` — bascule **AWAITING MORRIS GO** |
| Push Product distant | **AUCUN** sans GO distinct |
| USER E2E | NOT RUN |
| Verdict candidat | `ML4 RECETTE ENVIRONMENT — STAGED AND VERIFIED — AWAITING MORRIS G4 SWITCH GO` (si build local OK) |

## delivery_id: DELIV-2026-11-09-ML4-RECETTE-SWITCH-A2C5E9F8

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-09 ~17:43 CET |
| Macro-capacité | R5 / ML4 — Mise à disposition RECETTE macro-correctif Chat First D4 + provenance Git |
| Type | CYCLE 11 DÉPLOIEMENT / RECETTE — `NO RELEASE` / PATCH candidate / `0.0.0-dev` |
| Autorité / GO | Morris GO 2026-11-09 CRITICAL — bascule RECETTE conditionnelle ; push Product / PR / merge / STABLE / REAL mutation **NON inclus** |
| Source applicative | `a2c5e9f8819cbe547bf925b39f38f783fc8aa52b` (branche `fix/next-ml4-chat-first-d4-provenance-20261109`) |
| Tree | `5d245e8adf1d32a7ceec6b129857d94f6398a488` |
| Build ID servi | `9yCs2GbSS5lDFX3LPiQTU` @ http://127.0.0.1:3200 |
| Worktree | `/Users/morris/Projects/sfia-workspace-next-ml4-recette-build-a2c5e9f8` |
| Remplacé | `974b0030…` / BUILD `RzpCuGMK6SnwfucphK7Qa` (artefact préservé) |
| Migration | **aucune** — `schemaRevision=012_auth_concurrency_safety` inchangé |
| Données | CampusFlow + D4 v1 `doc_1e5d8c16…` / `drev_c07ca162…` AVAILABLE préservés (md5 `de4bd1a6…`) |
| Backup | `/Users/morris/Projects/sfia-recette-backups/ml4-20261109-173817-pre-a2c5e9f8` sha256 `7a9dde7b…` — restore DB sans GO Morris **interdit** |
| Validations | unit document-act 25 PASS ; tsc PASS ; next build PASS ; HTTP smoke 200/401 |
| Nora | OPENAI PRESENT ; LIVE behavior **NOT PROVEN** ; profil `TEST_BOUNDARY` |
| GitHub | App RECETTE 5677465/180092114 ; mutations OFF ; REAL write **NONE** |
| USER RECETTE | **NOT RUN** — R06 réservé Morris |
| Push Product / PR / merge | **AUCUN** |
| Manifeste | `construction/integration-git/env01-recette-manifest-ml4-a2c5e9f8-2026-11-09.md` |
| Verdict candidat | `RECETTE BUILD UPDATED — SOURCE SHA VERIFIED — DATA PRESERVED — TECHNICAL SMOKE PASS — USER R06 NOT RUN` |

## delivery_id: DELIV-2026-11-09-ML4-R06-SECTION-NORA-CORRECTIVE

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-09 ~18:16 CET |
| Macro-capacité | R5 / ML4 — Correctif intégré R06 section D4 + vérité Nora |
| Type | CYCLE 8 DELIVERY / RUN CORRECTIF — `NO RELEASE` / PATCH candidate / `0.0.0-dev` |
| Autorité / GO | Morris GO 2026-11-09 — diagnostic RECETTE RO + correction DEV + tests + handoff L3 ; **pas** de redéploiement RECETTE / push / PR / merge |
| Parent HEAD | `a2c5e9f8819cbe547bf925b39f38f783fc8aa52b` |
| Cause racine | `matchSectionSpans` : hint `"2"` via `\b2\b` ambigu avec `Source 2` / `3.2` sur v1 ATX numérotée |
| Correctifs | `leadingSectionNumber` + matching structurel ; ACK FAILED distingue outils Nora RO vs refus Studio |
| Validations | unit document-act **32 PASS** ; PG Chat First **9 PASS** ; PG knowledge **6 PASS** ; provenance **2 PASS** ; tsc PASS ; build PASS |
| Fake/Real | DETERMINISTIC PROVEN (fixture Nora) ; LIVE NOT RUN ; GitHub REAL write NONE |
| RECETTE | **inchangée** — SHA servi `a2c5e9f8` / BUILD `9yCs2GbSS5lDFX3LPiQTU` ; v1 md5 `de4bd1a6…` ; 0 v2 |
| Push Product | **AUCUN** |
| Verdict candidat | `READY FOR REVIEW — R06 REAL-DOCUMENT STRUCTURE CORRECTIVE VERIFIED LOCALLY` |

## delivery_id: DELIV-2026-11-09-ML4-RECETTE-SWITCH-8BA77730

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-09 ~18:30 CET |
| Macro-capacité | R5 / ML4 — Bascule RECETTE correctif R06 D4 (section numérotée + ACK) |
| Type | CYCLE 11 DÉPLOIEMENT / RECETTE — `NO RELEASE` / PATCH candidate / `0.0.0-dev` |
| Autorité / GO | Morris GO 2026-11-09 CRITICAL — bascule conditionnelle ; push Product / PR / merge / restore DB / REAL write **NON inclus** |
| Source | `8ba777300adebe3ba70ddbe3c386a3ad709034f6` tree `368159d7…` |
| Build servi | `ygu4moVrYUNZPkvprgvB_` @ http://127.0.0.1:3200 |
| Worktree | `/Users/morris/Projects/sfia-workspace-next-ml4-recette-build-8ba77730` |
| Launcher | LaunchAgent `com.sfia.studio.next.recette.ml4` (KeepAlive, PPID launchd) |
| Remplacé | `a2c5e9f8…` / BUILD `9yCs2GbSS5lDFX3LPiQTU` (artefact préservé) |
| Migration | aucune — schema `012_auth_concurrency_safety` |
| D4 cible | v1 `drev_c07ca162…` AVAILABLE md5 `de4bd1a6…` ; user v2 NONE |
| Backup | `…/ml4-20261109-182800-pre-8ba77730` sha256 `6e3d3b60…` |
| Validations redeploy | unit 34 PASS ; tsc PASS ; next build PASS ; HTTP smoke 200/401 |
| USER R06 | **NOT RUN** |
| Push Product | **AUCUN** |
| Manifeste | `env01-recette-manifest-ml4-8ba77730-2026-11-09.md` |
| Verdict | `RECETTE BUILD UPDATED — SOURCE 8ba77730 VERIFIED — DATA PRESERVED — TECHNICAL SMOKE PASS — USER R06 NOT RUN` |

## delivery_id: DELIV-2026-11-09-ML4-ABD-DOCUMENT-BOUNDARY

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-09 ~20:05 CET |
| Macro-capacité | R5 / ML4 — Correctif intégré A+B+D parcours documentaire Chat First |
| Type | CYCLE 8 DELIVERY / PATCH candidate / `NO RELEASE` / `0.0.0-dev` |
| Autorité / GO | Morris GO 2026-11-09 CRITICAL — commit local + handoff L3 ; push Product / RECETTE / LIVE Nora / REAL GitHub **NON inclus** |
| Base tip | `8ba777300adebe3ba70ddbe3c386a3ad709034f6` |
| Changements | A splice NL ; B fence `sfia-document` (suppression fallback_wrap) ; D obs proposal ; prompt/fixture Nora ; tests oracle R06-G |
| Validations | unit document-act 38 PASS ; ml2+nora 8 PASS ; PG Chat First 9 PASS ; tsc PASS |
| Lane tests | DEV Postgres `127.0.0.1:5433` uniquement |
| RECETTE | **inchangée** — SHA `8ba77730` / BUILD `ygu4moVrYUNZPkvprgvB_` ; v1 md5 `de4bd1a6…` ; 0 v2 |
| Push Product | **AUCUN** |
| Verdict candidat | `READY FOR REVIEW — INTEGRATED A+B+D DOCUMENT CORRECTIVE DETERMINISTICALLY VERIFIED LOCALLY` |

## delivery_id: DELIV-2026-11-09-ML4-ABD-FENCE-ROBUSTNESS

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-09 ~20:25 CET |
| Macro-capacité | R5 / ML4 — Régularisation B scanner fences / intégrité Markdown |
| Type | CYCLE 8 DELIVERY / PATCH candidate / `NO RELEASE` |
| Parent | `9694cc7171006b747dd7f502a1f1ba8b3a0477f3` |
| Autorité | Morris GO 2026-11-09 CRITICAL — commit local + handoff L3 ; push Product / RECETTE NON inclus |
| Changements | `scanContractualDocumentFences` nest-aware ; tag exact `sfia-document` ; tests P/N + oracle nested-code PG |
| Validations | (voir Review Pack — commandes rejouées) |
| RECETTE | **inchangée** — `8ba77730` / `ygu4moVrYUNZPkvprgvB_` ; v1 `de4bd1a6…` |
| Push Product | **AUCUN** |
| Verdict candidat | `READY FOR REVIEW — DOCUMENT PROPOSAL BOUNDARY ROBUSTNESS VERIFIED LOCALLY` |

## delivery_id: DELIV-2026-11-09-ML4-ILLUSTRATIVE-FENCE-ISOLATION

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-09 ~20:40 CET |
| Macro-capacité | R5 / ML4 — Isolation des fences documentaires illustratives (Contrat B) |
| Type | CYCLE 8 DELIVERY / PATCH candidate / `NO RELEASE` / `0.0.0-dev` |
| Parent tip | `0b02de41cd7e3d08101419b49d6534d12edf70cf` |
| Autorité | Morris GO 2026-11-09 CRITICAL — commit local + handoff L3 ; push Product / RECETTE / LIVE Nora **NON inclus** |
| Changements | Scanner saute fences non contractuelles de premier niveau ; N1–N12 ; PG zéro D4 CREATE/REVISE ; hook test `replaceNoraAssistantText` |
| Validations | unit document-act 77 PASS ; nora 14 PASS ; PG Chat First 13 PASS ; tsc/lint/build (voir Review Pack) |
| Lane tests | DEV Postgres `127.0.0.1:5433` uniquement |
| RECETTE | **inchangée** — SHA `8ba77730` / BUILD `ygu4moVrYUNZPkvprgvB_` ; v1 md5 `de4bd1a6…` ; 0 v2 |
| Push Product | **AUCUN** |
| Verdict candidat | `READY FOR REVIEW — ILLUSTRATIVE FENCE ISOLATION VERIFIED LOCALLY` |

## delivery_id: DELIV-2026-11-09-ML4-ADE-CREATE-QUALIFY-OBS

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-09 ~23:10 CET |
| Macro-capacité | R5 / ML4 — Macro-correctif intégré A+D+E (qualification CREATE, restitution loyale, observabilité) |
| Type | CYCLE 8 DELIVERY / PATCH candidate / `NO RELEASE` / `0.0.0-dev` |
| Parent tip | `93da44beb7e7571c9406180027896769579b9815` |
| Autorité | Morris GO 2026-11-09 CRITICAL — commit local + handoff L3 ; push Product / RECETTE / LIVE Nora / REAL GitHub **NON inclus** |
| Cause | R12 : CREATE_PAIR_RE singulier ≤40 → NONE malgré demande CREATE explicite + fence Nora valide |
| Changements | `hasExplicitCreateIntent` ; ACK `NOT_EXECUTED` ; `d3.turn.document_act_qualification` + allowlist ; tests P/N + PG A-R12/A-N10 |
| Validations | unit document-act 89 PASS ; nora+ml2 8 PASS ; PG Chat First 15 PASS ; tsc PASS ; lint warnings préexistants ; build NODE_ENV=production PASS |
| Lane tests | DEV Postgres `127.0.0.1:5433` uniquement |
| RECETTE | **inchangée** — SHA `93da44be` / BUILD `sHkE8sHJBxD3U9AJdHWi7` |
| Push Product | **AUCUN** |
| Verdict candidat | `READY FOR REVIEW — R12 CREATE A+D+E CORRECTIVE DETERMINISTICALLY VERIFIED LOCALLY` |

## delivery_id: DELIV-2026-11-09-ML4-ADE-CONSOLIDATION-SAFETY

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-09 ~23:30 CET |
| Macro-capacité | R5 / ML4 — Consolidation A+D+E (faux positifs CREATE, campusflow, NOT_EXECUTED PG, handoff) |
| Type | CYCLE 8 DELIVERY / PATCH candidate / `NO RELEASE` |
| Parent tip | `8eab1317b97f5bfc438d736b42a1363ddfdb3e77` |
| Autorité | Morris GO consolidation 2026-11-09 CRITICAL — commit local descendant + handoff L3 |
| Changements | clause-scoped CREATE ; suppression token campusflow ; C1–C14/N11 ; PG NOT_EXECUTED + C10 |
| Validations | unit document-act 91 PASS ; PG Chat First 17 PASS ; tsc/build production PASS |
| Lane tests | DEV Postgres `127.0.0.1:5433` |
| RECETTE | **inchangée** — `93da44be` / `sHkE8sHJBxD3U9AJdHWi7` |
| Push Product | **AUCUN** |
| Verdict candidat | `READY FOR CHATGPT RE-REVIEW — A+D+E CONSOLIDATED — CREATE SAFETY AND NOT_EXECUTED VERIFIED LOCALLY` |

## delivery_id: DELIV-2026-11-09-ML4-CREATE-PLEASE-RE-AUTHORITY

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-09 ~23:45 CET |
| Macro-capacité | R5 / ML4 — Discriminant final CREATE_PLEASE_RE |
| Type | CYCLE 8 / PATCH candidate / `NO RELEASE` |
| Parent tip | `5ed702cb84cd8b409e4a7bb45b25389d0a5f1cea` |
| Autorité | Morris GO 2026-11-09 CRITICAL — commit local + handoff L3 ; RECETTE gelée |
| Cause | CREATE_PLEASE_RE global + fallback qualify sans verbe → FP T1/T2/T8 |
| Changements | suppression CREATE_PLEASE_RE ; clause window `puis`/consultatif ; tests T1–T10 + PG T2 |
| Validations | unit 92 PASS ; PG Chat First 18 PASS ; tsc/build production PASS |
| RECETTE | **inchangée** — `93da44be` / `sHkE8sHJBxD3U9AJdHWi7` |
| Push Product | **AUCUN** |
| Verdict | `CREATE_PLEASE_RE AUTHORITY GAP FIXED — DETERMINISTICALLY VERIFIED LOCALLY — READY FOR CHATGPT REVIEW` |

## delivery_id: DELIV-2026-11-10-ML4-G1-REC11-07-08

| Champ | Valeur |
| --- | --- |
| Date (Europe/Paris) | 2026-11-10 ~01:20 CET |
| Macro-capacité | R5 / ML4 — G1 correctif intégré REC-11 / REC-07 / REC-08 |
| Type | CYCLE 8 DELIVERY / PATCH candidate / `NO RELEASE` / `0.0.0-dev` |
| Parent tip | `771844fda083ce3c1858b77b0012e5bf2b801605` |
| Autorité | Morris GO technique G1 2026-11-10 CRITICAL — DEV only ; push Product / RECETTE / REAL Git **NON inclus** |
| Cause | R12-D : `read_git_file` → DENIED sur toute exception (y compris absence) ; provenance blob/commit consommée incorrectement ; narration Nora « ne peux pas confirmer » vs ACK AVAILABLE |
| Changements | Classification D3 `FILE_ABSENT` qualifiée ; garde permalink ; strip REC-08 ; docs matrice/spec/delivery |
| Validations | unit document-act 94 + git-read-tools 9 PASS ; PG Chat First 19 PASS ; tsc PASS ; lint warnings préexistants ; `NODE_ENV=production` build PASS |
| Lane tests | DEV Postgres `127.0.0.1:5433` uniquement |
| RECETTE | **inchangée** — SHA `771844fd` / BUILD `SmL2kyWbd1Q3kIuwNw0mQ` |
| Push Product | **AUCUN** |
| Verdict candidat | `G1 DEV QUALIFIED — AWAITING DISTINCT RECETTE GO` |


---

## delivery_id: DELIV-2026-11-18-ML4D-E05-COMPOSITION-RECETTE-UAT-SYNTHESIS

> **Entrée rétrospective documentaire D1 (ChatGPT, 18/11/2026).** Elle synthétise des livraisons **Cursor rapportées** dans leurs handoffs SFIA v2.6 ; elle ne constitue **ni une nouvelle livraison Cursor, ni une vérification directe du runtime local ou du commit produit non poussé**. Les entrées historiques du présent journal restent inchangées.

| Champ | Valeur |
|---|---|
| Date / capacité | 18 novembre 2026 — R5 / ML4D / Ensemble 05, **composition visuelle conversationnelle** |
| Mandats Morris | Construction et RECETTE Ensemble 05, correctif UAT-03, consolidations UX-01…07 puis UX-05/01 ; GO livraison RECETTE bornés, aucun GO push produit/PR/merge |
| Candidat RECETTE initial E05 | `ba1e55ece782eb9f2bbfad9336ed346de1acf037` / build `_eeb9Jy2hV242myk86VTu` ; mise à disposition et UAT-01/02 rapportées |
| Incident et correctif UAT-03 | `steps[].detail.max(400)` → validation SDK/UNKNOWN ; correctif `max(5000)` par étape et observabilité durable ; candidat `90c3e59f4a355b463ea047cc45486906bde15680` / `5C3be3-ils1iOmH3qXo4d` |
| Consolidation UX-01…07 | Candidat `bd3854ac50520f3ce5e46ec773b67ec3ae5cc70b` / build `qw3FaPD1B4KBrRab3LyKL` ; tests et captures rapportés, réserve UX-05 persistante puis corrigée |
| Correctif final UX-05/01 | **Candidat local** `5c94c86737f0965c71a7e058e3f1e45ff4415024`, tree `74fbf2b90f95951d5049efc5a854ad213fb0f47f`, build `IEINNuPl0bHWJOWkh0ZhG` ; cause `classifyLanes()` double claim ; graphes corrects en RECETTE selon handoff |
| Environnement | RECETTE `http://127.0.0.1:3200`, no migration ; DB rapportée conservée : 23 projets, 560 messages, 196 conversations, 280 commandes de tour |
| Qualification utilisateur | **UAT-01…08 visuels acceptés par Morris avec réserves** après corrections ; dernière capture UAT-07 et alignement UX-01 validés le 18/11 ; scroll horizontal autorisé |
| Qualité/gates | UNIT/FAKE/BROWSER/LIVE/RECETTE différenciés dans handoffs ; 88 oracles candidats de Travail **non assimilés** à huit UAT ; intégrité ACL `owner_pilot_id` et ascendance locale à vérifier |
| Source probante | [Dernier handoff Full](https://github.com/mcleland147/sfia-workspace/blob/dc9fd0ba16bef2f056a4f9cc294bf3506c09fa7d/sfia-review-handoff/latest-chatgpt-review.md), [dossier de réception](../validation-qualite/qualification-integree/grammaire-visuelle-conversationnelle/07-dossier-reconciliation-reception.md), [matrice C-01…22 V0.10](../validation-qualite/qualification-integree/grammaire-visuelle-conversationnelle/06-matrice-convergence-vision-realisation.md) |
| Intégration / statut | *(État au moment de la synthèse D1)* Code candidat **local non poussé** ; documentation sur branche `docs/next-ml4d-registre-revues-20261116`, sans PR/merge ; `USER ACCEPTED WITH RESERVES — VISUAL UAT ONLY`, `RECONCILIATION PENDING`, `Gate C OPEN`, `NO STABLE/RELEASE/ADOPTED`. **Addendum post-intégration :** voir `DELIV-2026-11-18-ML4D-CI-REMEDIATION-PRODUCT-MERGE`. |

**Point de gouvernance non clos :** le rapport final signale une attribution temporaire d'`owner_pilot_id` aux objets RECETTE pour capture, puis une restauration déclarée ; les compteurs identiques ne démontrent pas la restauration objet par objet. La vérification des droits devra être faite **en lecture seule**, sans écrire dans la base pour produire une preuve.

---

## delivery_id: DELIV-2026-11-18-ML4D-CI-REMEDIATION-PRODUCT-MERGE

| Champ | Valeur |
|---|---|
| Date (Europe/Paris) | 18 novembre 2026 ~22:37 CET |
| Macro-capacité | R5 / ML4D — remédiation CI autonome + intégration Git produit |
| Type | CYCLE 8 / 13 / 7 / 14 — PATCH candidat / `NO RELEASE` |
| Autorité | Morris GO « remédiation CI autonome et bornée, intégration conditionnelle ML4D » |
| Candidat RECETTE immuable (UAT) | `5c94c86737f0965c71a7e058e3f1e45ff4415024` / tree `74fbf2b90f95951d5049efc5a854ad213fb0f47f` / build `IEINNuPl0bHWJOWkh0ZhG` — **non redéployé** |
| Tip produit mergé | `ac08b381e434b65c09ec9eb2d49abcc221a543cf` (branche `integrate/next-ml4d-ux003-to-ensemble05-20261118`) |
| Merge commit `main` | `b7de1fb0826f373dcab609b2c1deff992a36fbd1` — PR [#681](https://github.com/mcleland147/sfia-workspace/pull/681) |
| Baseline `main` avant merge | `997d4c4e8204993de7107552898c8cc08cd3b0ed` |
| Correctifs CI (après `5c94c867`) | `98646171` fixtures/tsc/create-project/Playwright helpers ; `519f40e3`/`3d51a594`/`53d1db73`/`a127d337` assertions E04/E05/ml* ; `fd01cd9d`/`ac08b381` whitespace `git diff --check` |
| Runtime produit dans le delta correctif | Uniquement typage `getDerivedStateFromError(_error)` dans `NoraComposition.tsx` — **aucun comportement observable** ; pas de requalification RECETTE |
| CI GitHub PASS | Run [`44400455666`](https://github.com/mcleland147/sfia-workspace/actions/runs/44400455666) @ `ac08b381` — tsc, lint, build, Vitest unit, PG migrations/integration, Playwright BROWSER FAKE, secret scan, trailing whitespace, Required Gate |
| RECETTE | **inchangée** — toujours le build UAT `IEINNuPl0bHWJOWkh0ZhG` ; aucune écriture DB RECETTE/STABLE |
| Documentation | Branche `docs/next-ml4d-registre-revues-20261116` / PR [#680](https://github.com/mcleland147/sfia-workspace/pull/680) — réconciliation post-`main` en cours |
| Réserves conservées | ACL historique non démontrée objet par objet ; responsive/a11y bornés ; PG historique non exhaustif ; 88 oracles ≠ 8 UAT ; Gate C OPEN ; NO STABLE/RELEASE/ADOPTED |
| Verdict | `ML4D PRODUCT MERGED ON MAIN — CI FULL PASS — RECETTE UAT SHA IMMUTABLE — DOCS PR PENDING — GATE C OPEN` |

---

## delivery_id: DELIV-2026-11-19-ML4D-JOURNAL-V4-LOCAL

| Champ | Valeur |
|---|---|
| Date (Europe/Paris) | 19 novembre 2026 |
| Macro-capacité | Ensemble 06 — Journal cohérent V4 |
| Type | CYCLE 8 DELIVERY / `NO RELEASE` / `0.0.0-dev` |
| Parent tip docs | `6879d34eb38fbd1d8f899c6f8713ccc98f0ae178` |
| Base main | `d3d199adb782462b93467934f5f1e8a0c98fb492` |
| Autorité | Morris GO Journal V4 delivery ; push projet/PR/merge **NON inclus** |
| Changements | Migration 014 D4 revisions ; journal.ts ; ProjectJournal V4 ; API journal ; ensureSubject parent-aware ; subjectId préservé |
| Validations | tsc PASS ; journal-d4-revisions.pg 6/6 PASS (`sfia_next_e2e`) ; BROWSER/Figma runtime NOT RUN ; LIVE Nora NOT RUN |
| Lane | DEV `:5433` only ; RECETTE/STABLE non mutées |
| Push Product | **AUCUN** |
| Verdict candidat | `READY FOR MORRIS REVIEW WITH RESERVES — JOURNAL V4 CORE LOCAL / SCOPE PARTIAL ON J-C04/06/13/14/BROWSER` |

## 2026-11-20 — Ensemble 07 Projet/Trajectoire (DEV construction, NO RELEASE)

| Champ | Valeur |
|-------|--------|
| Source SHA base | `e36fd8b0531c4f649830990a18f9cfdaecb3c03f` |
| Branche | `sfia/next-ensemble07-projet-trajectoire-delivery` |
| Statut | NO RELEASE — construction DEV |
| Capacités | Qualification initiale durable post-create ; message Nora proactif ; compositeur verrouillé (UI+API) ; ProjectOverview 09.01/09.06 ; TrajectoryBoard 09.02–09.11 ; forecast_json D5 |
| Tests | unit / PG E07 (historique premier delivery) |
| Verdict candidat (1er) | FIGMA TO RUNTIME PARTIAL — DELIVERY REQUIRED |
| Handoff tip (1er immuable) | `93ee58ee5208daa4abe6d657550b523fea244db2` blob `65dacb671da74b93974deb12af62fb5007f33264` |

## 2026-11-20 — Ensemble 07 corrective (P0 cohérence + UI, NO RELEASE)

| Champ | Valeur |
|-------|--------|
| Source SHA base | `e36fd8b0531c4f649830990a18f9cfdaecb3c03f` |
| Branche | `sfia/next-ensemble07-projet-trajectoire-delivery` (WT non commitée) |
| Statut | NO RELEASE — Gate C OPEN |
| Corrections P0 | COR-01 ensure+retry ; COR-02 GET sans kick ; COR-03/04 fence+reprise D5→message ; COR-05 UNKNOWN+reconcile POST ; COR-06 no default CADRAGE ; COR-08 system incident ; COR-09 closed asc(openedAt) ; COR-11/12 matrice exclusive |
| Tests | unit 687 PASS ; integration 518 PASS (E07 PG 8/8) ; tsc OK |
| Fake/Real | DETERMINISTIC/FAKE forecast ; LIVE Nora NOT PROVEN ; HOLD DEV captures only |
| Visuel | 09.07 clarification runtime obtenue ; 09.10/09.11/09.06/05.17 recapturés ; 09.02/03/08/09 ACTIVE/CLOSED encore absents (GO conversationnel COR-14 non clos) |
| Réserves | COR-14/15 GO naturel+maturité non prouvés e2e ; COR-16/17 bilan/CKI éditorial partiels ; 13/13 Figma non READY |
| Verdict candidat | FIGMA TO RUNTIME PARTIAL — DELIVERY REQUIRED / READY WITH GOVERNED RESERVES sur P0 |

## 2026-11-20 — Ensemble 07 DEV integrated qualification (NO RELEASE)

| Champ | Valeur |
|-------|--------|
| Source SHA base | `e36fd8b0531c4f649830990a18f9cfdaecb3c03f` |
| Branche | `sfia/next-ensemble07-projet-trajectoire-delivery` (WT non commitée) |
| Statut | NO RELEASE — Gate C OPEN — **pas** de candidat RECETTE figé |
| Prior handoff | FUNCTIONAL STABILIZATION `97db03d6` / blob `02c1190e` |
| Correctifs cycle | IQ-REG-01 `expectInitialQualification` default false (route produit seule true) ; E2E A–F harness (`nav-*` vs sr-only) ; e2e-web-server HOLD unset |
| Suites | tsc PASS ; build PASS ; unit **690 PASS** ; integration PG **525 PASS** ; E2E A–F **6/6 PASS (38s)** FAKE :3101 / `sfia_next_e2e` |
| FIX-03 | RECONCILIATION PROVEN / PROCESS AUTONOMY NOT PROVEN |
| Nora | DETERMINISTIC/FAKE — LIVE NOT PROVEN (GO NL C/D navigateur = REAL-GAP) |
| UX | gel Figma respecté |
| RECETTE/STABLE | intouchées |
| Verdict | `DEV INTEGRATION QUALIFIED WITH RESERVES — MORRIS ARBITRATION REQUIRED` |

## 2026-11-20 — Ensemble 07 RECETTE candidate preparation (NO RELEASE)

| Champ | Valeur |
|-------|--------|
| Source SHA base | `e36fd8b0531c4f649830990a18f9cfdaecb3c03f` |
| Branche | `sfia/next-ensemble07-projet-trajectoire-delivery` (WT non commitée) |
| Prior handoff IQ | `52f47ed7` / blob `0e2a5863` |
| Travail cycle | Oracles E2E honnêtes A1/A2/C1/C2/D1/D2/E/F ; inventaire INCLUDE/EXCLUDE ; manifeste préparation ; préflight ENV-01 RO |
| E2E révisé | A1 refuse FAILED ; C2 fixture OPEN ; D2 CLOSE browser NOT PROVEN (voir gel pour compteurs PASS/SKIP exacts) |
| Régressions ciblées | unit E07 **10 PASS** ; PG E07 **15 PASS** |
| Suites globales héritées | tsc/build/690/525 — arbre delivery précédent |
| Trees prospectifs (temp index, **historiques**) | `3fc00997…` (avant entrée delivery-history) puis `0c585940…` (après) — **pas** des SHA candidats ; divergence = contenu `delivery-history` inclus dans le write-tree |
| candidate_sha | **NOT AVAILABLE** (préparation) |
| FIX-03 / LIVE / UX | inchangés |
| RECETTE :3200 | HTTP 200 observé RO — **aucune écriture** |
| Verdict | `ENSEMBLE 07 — CANDIDATE PREPARATION COMPLETE WITH GOVERNED RESERVES — MORRIS ARBITRATION REQUIRED` |

## 2026-11-20 — Ensemble 07 LOCAL GIT FREEZE (NO RELEASE)

| Champ | Valeur |
|-------|--------|
| Branche | `sfia/next-ensemble07-projet-trajectoire-delivery` |
| Parent HEAD | `e36fd8b0531c4f649830990a18f9cfdaecb3c03f` |
| Périmètre | **34 chemins INCLUDE** exacts (handoff préparation) ; EXCLUDE conservés hors commit |
| E2E freeze | A1 strict ; A2 **SKIPPED** browser failure ; C2 **ACTIVE strict** ; D2 **SKIPPED** conversational CLOSE |
| Réserves | R1 FIX-03 autonomy NOT ; R2 LIVE NOT ; R3 UX deferred ; R4 browser CLOSE NOT PROVEN |
| SHA / tree finaux | **Voir métadonnées Git du commit de gel et Review Pack** (pas d'empreinte autoréférentielle dans ce fichier) |
| Push projet | **NONE** |
| RECETTE / STABLE | intouchées |
| Classe | NO RELEASE · Gate C OPEN |
| Verdict cible | `LOCAL GIT CANDIDATE FROZEN` (± GOVERNED RESERVES) |

## 2026-11-25 — ML5 Nora Livraison 1 — RECETTE cutover (Cycle 11 RUN)

| Champ | Valeur |
|---|---|
| Cycle | 11 — Déploiement / release · Critical RUN |
| Candidate SHA | `2a024b1c8d713ded6260d2a6427448a29f98a646` |
| Tree | `031f13043423c0e93d0b94af9fb27e852e262e74` |
| Web tree | `f57bb8eed98af19f4ea6d0a33d6de431084f635d` |
| Build RECETTE | `3RyhswMcKrNv8woukVXsT` |
| contentDigest | `cc7f5e5dbcff5af418393630de1d7d80d24e9cc44aa847eebda59eaa4e557a25` |
| Worktree | `/Users/morris/Projects/sfia-workspace-next-ml5-recette-build-2a024b1c8d71` |
| URL | `http://127.0.0.1:3200` |
| Cognitive | `ml5-cog-policy-v3-recette-operational-provisional` · `OPERATIONAL_PROVISIONAL` · 24/200k · model `gpt-6.2-sol` |
| WEB | LIVE BLOCKED (ENABLED=0 LIVE=0) — P0 OPEN |
| Nora smoke | `openai-agents-sdk-live` COMPLETE — not F2 proven |
| Cursor | LIVE configured + confinement PASS — no D6 dispatch |
| DB | `sfia_next_recette_ml4` :5434 preserved projects=27 documents=118 revisions=189 · migrations 001→021 unchanged |
| Previous | `7f48daa28f00` / `_ZDI1cWa1hscluvBhaiA4` retained for rollback |
| Backup | `/Users/morris/Projects/sfia-recette-backups/ml5-20261125T064937Z-pre-2a024b1c8d71` |
| Class | NO RELEASE · STABLE NOT AVAILABLE · ML5 OPEN |
| Verdict | RECETTE AVAILABLE — MORRIS UAT REQUIRED — WEB LIVE BLOCKED |


## 2026-11-25 — ML5 RoomBooking integrated corrective (Cycle 8 Delivery / DEV candidate)

| Champ | Valeur |
|---|---|
| Delivery ID | `next-ml5-roombooking-integrated-corrective-20261125` |
| Date | 2026-11-25 |
| Macro-lot | RoomBooking integrated corrective RB-01..31 (axes A–E) |
| Type | INC · Critical · Cycle 8 Delivery |
| Base | tip diagnostic `3c663fd2809cae9e91b3f4929515d859b0284e81` · UAT candidate `2a024b1c8d713ded6260d2a6427448a29f98a646` |
| SHA candidat | `98e58ec46b4d9cac2921b68c361ded91a714e8f3` |
| Tree | `76efa6f2487a18291f13fe8fb99dc94da770ba2e` |
| Web tree | `bf00736cafa90ad233afbce59d6ae08be4a18d9a` |
| Diff | `47818360` mechanisms A–D + `98e58ec4` SAS LIVE clear |
| Compatibilité | NO RELEASE · STABLE NOT AVAILABLE · ML5 OPEN |
| Environnement | DEV `:3100` / PG `:5433` · Build `iPIn-B5JYIW9udTiFAG7o` · Digest `dd3565f9e2aa527cd4c50f7b7318f30b65edd3b9a01c537132717f408650feb8` |
| Migration | NONE |
| Contrôles | Vitest multi-section + envelope/continuity PASS · tsc clean · next build · DEV restart · SAS LIVE mid-turn observed · RECETTE identity preserved `2a024b1c` / `3RyhswMcKrNv8woukVXsT` |
| Réserves | Discriminant PG conserve multi-section path + Git investigation→note LIVE + token before/after measures not fully closed in-cycle · F2 global not claimed · WEB LIVE blocked |
| Statut | DEV CANDIDATE BUILT — COMPLETENESS GATE PARTIAL — NOT READY FOR RECETTE CUTOVER |

## 2026-11-25 — ML5 RoomBooking corrective completion (Cycle 8 Delivery / DEV final)

| Champ | Valeur |
|---|---|
| Delivery ID | next-ml5-roombooking-corrective-completion-20261125 |
| Date | 2026-11-25 |
| Macro-lot | Finalisation du macro-lot correctif RoomBooking RB-01..31 (pas un nouveau lot) |
| Type | INC · Critical · Cycle 8 Delivery |
| Base | 3c663fd2809cae9e91b3f4929515d859b0284e81 |
| Delivery précédent incomplet | 98e58ec46b4d9cac2921b68c361ded91a714e8f3 |
| SHA candidat final (avant ce sync docs) | e93a5b75b68372f005fff883c487c01658970827 |
| Tree (avant ce sync docs) | c119d0f0f5af9b2f1938d6fcf8ccbb2dc2a2c54f |
| Web tree | eb8dc550456c87f77053a3a5952e3edd20de5099 |
| Commits finalisation | efda774a Git LIVE journal · 1da28a66 type fix · d4b66e3c multi-section/fork/ceilings · docs delivery-history |
| Compatibilité | NO RELEASE · STABLE NOT AVAILABLE · ML5 OPEN |
| Environnement | DEV :3100 / PG :5433 · Build 51-56htNe0RqDnqwULV8n · Digest b39574559a81b0f3adb3e24e2e70368e20c102bd25e781d3c8748faec6425348 |
| Migration | NONE |
| Contrôles | LIVE Git multi-états · révision naturelle+conserve PG v2 · note depuis acquis · mesures ressources · resume unit/PG · SAS browser · Completeness Gate 31/31 · Review Pack FULL diffs |
| RECETTE | inchangée 2a024b1c / 3RyhswMcKrNv8woukVXsT |
| Réserves | Soft-stop ≠ garantie d'interruption mid-SDK ; F2 globale non revendiquée ; WEB LIVE blocked ; OAuth utilisateur GitHub interactif non complété (reads via App installation) |
| Statut | DEV CANDIDATE COMPLETE — READY FOR CHATGPT REVIEW — NOT ADOPTED — NO RECETTE CUTOVER |

## 2026-11-25 — ML5 adaptive cognitive continuation (Cycle 8 Delivery / DEV final)

| Champ | Valeur |
|---|---|
| Delivery ID | `next-ml5-adaptive-cognitive-continuation-20261125` |
| Date | 2026-11-25 |
| Macro-lot | Finalisation ML5 Livraison 1 — conduite cognitive adaptative (pas un nouveau macro-lot) |
| Type | INC · Critical · Cycle 8 Delivery |
| Base | tip `cb4ae5990c0e8c2f75c466962f8a77f300c63e24` · tree `ad1f01fa976666dddb64e80665abdb677ec17717` · web tree `eb8dc550456c87f77053a3a5952e3edd20de5099` |
| SHA candidat | `b34defd09a34feb8a5daa871fd8fa468c7af78e0` |
| Tree | `43b9ddadf292865f891ee95af3f38e5672ae23fe` |
| Web tree | `7e7b793e614026933cc81aaa76909592cadb5aaa` |
| Calibration | `SFIA_COGNITIVE_MAX_TOKENS=2000000` · `REEVAL=1000000` · `MAX_SEGMENTS=120` · OPERATIONAL_PROVISIONAL |
| Compatibilité | NO RELEASE · STABLE NOT AVAILABLE · ML5 OPEN · R5 IN PROGRESS |
| Environnement | DEV `:3100` / PG `:5433` · Build `CC0wLCfVBY-Q1uALQDItr` · Digest `882e1eff3c198e79a91c8d732275195a31841dd2ba469c4540e50934889f02a7` |
| Migration | NONE |
| Contrôles | Vitest envelope/continuity + C18 PASS · next build · LIVE S1 simple · S2 multi-seg + D4 note · S3 50-sources 26 segments / 50/50 coverage · parent_work_id provenance · RECETTE `2a024b1c` / `3RyhswMcKrNv8woukVXsT` préservée |
| Preuves clés | `cgw_1991a962` 26 segs · 2045830 tok · 27 ckpts · couverture 34 CONSULTED + 14 PARTIAL + 2 DENIED · `cgw_cd948312` parent=`cgw_ef647d73` · doc_86a08511 |
| Réserves | Inflation inventaire 51/52 corrigée (freeze périmètre) ; travaux note-from-acquis peuvent encore relire Git malgré injection parent ; soft-boundary ne pollue plus le corps DOCUMENT ; timeouts HTTP client ≠ arrêt serveur |
| Statut | DEV CANDIDATE — LONG INVESTIGATION PROVEN — READY FOR CHATGPT REVIEW — NOT ADOPTED — NO RECETTE CUTOVER |

## 2026-11-25 — ML5 Nora×Studio capability interactions (Cycle 8 Delivery / DEV final)

| Champ | Valeur |
|---|---|
| Delivery ID | `next-ml5-nora-studio-capability-interactions-20261125` |
| Date | 2026-11-25 |
| Macro-lot | ML5 livraison 1 — correctif intégré AssetTrack (AT-01…13, AT-10 retirée) |
| Type | INC · Critical · Cycle 8 Delivery |
| GO Morris | 25/11 — Option B + corrections A + stratégie C ; Nora pivot cognitif ; activité hiérarchisée dépliable ; suppression complexité inutile |
| Base | tip produit `0d37b12a8dae07c88907b7e5a7cfa130e1940a41` |
| Diagnostic AssetTrack | handoff `ca3d90a90e24197dabb700768b4220986d652ef3` |
| SHA candidat | `3473122c3b0ab06ebfb6522ffecd5f7e8f7b1da3` (tip docs pin ; code `ce1418f2`) |
| Tree | `20eedf0f9a7fa79b74b4842e6b7f385528fcf191` |
| Web tree | `686cbaa7add566e3602aee17ed69b2574ea71d09` |
| Compatibilité | NO RELEASE · STABLE NOT AVAILABLE · ML5 OPEN · R5 IN PROGRESS · R6 NOT STARTED |
| Environnement | DEV `:3100` / PG `:5433` · Build `BMd8qv-bn6m9Hj6YEtdee` · Digest `d0fa2be3b6eaed2b687817ceecfb2f0cff2888e60d854db7f6d5f1caa1a2e37d` |
| Migration | NONE |
| Contrôles | Vitest 23 PASS (documentary PREPARE, activity hierarchy 45-ops, forecast, restitution) · parcours LIVE naturel EquipLoans · conserve V2 cand≡stock · note first-pass · Git REAL read-only · AT-11 NO_GIT · densité DETERMINISTIC/BROWSER · RECETTE `ca0b114c` / `RkthxGW_bZUygxYbwP9Hq` préservée |
| Preuves clés | proj `proj_154814aa…` · IQ PROPOSED CONCEPTION→DELIVERY→QA · doc V1→V2 `drev_a7124a79…` · note `doc_7a640d03…` · activity git 6 events |
| Réserves | Rebuild DEV nécessaire pour string tutoiement conserve après fix source ; activité historique UI reste compacte (carte hiérarchique prouvée LIVE events + DETERMINISTIC 45-ops) ; F2 globale / WEB LIVE non revendiqués |
| Statut | DEV CANDIDATE — INTEGRATED CORRECTIVE — READY FOR CHATGPT REVIEW — NOT ADOPTED — NO RECETTE CUTOVER |


## 2026-11-26 — ML5 provisional cognitive policy v0.1 + integrated qualification (Cycle 8 Delivery / DEV)

| Champ | Valeur |
|---|---|
| Delivery ID | `next-ml5-provisional-policy-integrated-qualification-20261126` |
| Date | 2026-11-26 |
| Macro-lot | ML5 — Convergence cognitive transverse (politique provisoire + qualification intégrée) |
| Type | EVOL · Critical · Cycle 8 Delivery |
| GO Morris | 26/11 — Terra Medium initial ; Luna Medium expérimental ; Luna Low/Terra High candidats ; Sol L/M/H historiques ; DEV only |
| Base tip | `4f1bb0f2cd7ad1e9b46444c6f0de4d2c761bfce3` |
| Politique | `SFIA_COG_PROVISIONAL_POLICY=v0.1` (`ml5-cog-provisional-policy-v0.1-20261126`) ; rollback `legacy_sol` |
| Build DEV | BUILD_ID `-8zagoVhrLvhtuKL7ThVc` · digest `5137d2b0…` · working tree dirty at build (identity demonstrated, not immutable HEAD alone) |
| LIVE work | `cgw_cd9955c5-b2c9-48ba-a1bc-80ae7c03d1ad` · Terra medium → Sol medium observé |
| Consommation campagne | product ~132k in / 4.3k out / ~0.131 USD · adapter Luna 22k/0.9k · Responses product providerRequestsSum=12 + adapter 3 |
| WEB | G-WEB-PUBLIC / G-WEB-MIXED NOT CONSUMED · dossier `.tmp-sfia-review/web-gate-decision-dossier.md` |
| Compatibilité | NO RELEASE · STABLE NOT AVAILABLE · ML5 OPEN · R5 IN PROGRESS · R6 NOT STARTED · NOT ADOPTED |
| Migration | NONE |
| Réserves | RoomBooking/StockTrack IT-06 différés enveloppe ; F2 visuelle ; WEB LIVE ; Luna Low non admis opérationnellement ; modelApplied souvent UNVERIFIED |
| Statut | DEV CANDIDATE — PROVISIONAL POLICY ACTIVE — INTEGRATED REVIEW REQUIRED |


## 2026-11-26 — ML5 consolidation cognitive transverse finale + préparation RECETTE (Cycle 8 Delivery / DEV)

| Champ | Valeur |
|---|---|
| Delivery ID | `next-ml5-cognitive-consolidation-finale-recette-prep-20261126` |
| Date | 2026-11-26 |
| Macro-lot | ML5 livraison 1 — consolidation transverse finale |
| Type | EVOL · Critical · Cycle 8 Delivery |
| GO Morris | 26/11 — intégrer réserves documentaires/WEB + revue architecturale ChatGPT ; préparation candidat RECETTE ; pas de cutover |
| Base tip | `8c82b6c18f64af873ea780e692beb816d9d9f36e` |
| Contenu | Frontière fournisseur commune + enveloppe campagne ; suspend allocation sans substitution ; FinOps observation≠estimation ; autorité WEB D6 (parse≠authority) ; PDF viewerToken rotation + auth owner/lane/project ; manifeste RECETTE |
| Migration | NONE |
| LIVE | Non rejoué (S1 démontré déterministe ; preuves LIVE antérieures réutilisées) · WEB OFF |
| Compatibilité | NO RELEASE · STABLE NOT AVAILABLE · ML5 OPEN · R5 IN PROGRESS · R6 NOT STARTED · NOT ADOPTED · G-WEB-MIXED fermé · G-RECETTE non consommé |
| Contrôles | Vitest unit ml5* 337 PASS (dont frontier, authority, FinOps, sessions) |
| Réserves | Git PDF text B ; WEB-05 C ; F2 C ; kind D6 dédié D |
| Statut | DEV CANDIDATE — COGNITIVE CONSOLIDATION — RECETTE SCOPE DECISION REQUIRED |


## 2026-11-26 — ML5 cognitive foundation conformance + integrated qualification (Cycle 8 Delivery / DEV)

| Champ | Valeur |
|---|---|
| Delivery ID | `next-ml5-cognitive-foundation-conformance-20261126` |
| Date | 2026-11-26 |
| Macro-lot | ML5 livraison 1 — mise en conformité transverse du socle cognitif (pas livraison 2) |
| Type | EVOL · Critical · Cycle 8 Delivery |
| GO Morris | 26/11 — qualité du socle > rapidité RECETTE ; traiter causes racines ; pas de faux READY FOR RECETTE |
| Base tip | `ee6c170e46b8b995e30c78c90231a0fa1e2110a0` |
| Contenu | Build NODE_ENV=production ; frontière HTTP réelle (fetch) vs SDK invocation ; latch campagne ; allocation message Pilote ; FinOps couverture honnête ; D6 WEB effectConditions+decisionId+egress ; PDF habilitation DB |
| BUILD_ID | `X94NdR5lxD655tzAciId3` |
| Migration | NONE |
| LIVE §12.1/12.2 | **NON CONSOMMÉES** (S2 déterministe transport substitué satisfait) |
| WEB | OFF · G-WEB-MIXED fermé |
| Compatibilité | NO RELEASE · STABLE NOT AVAILABLE · ML5 OPEN · R5 IN PROGRESS · R6 NOT STARTED · NOT ADOPTED · G-RECETTE non consommé |
| Contrôles | Vitest unit ml5* 356 PASS · next build EXIT 0 |
| Réserves | B: GIT PDF text corpus · LIVE SDK multi-req ; C: WEB-05 · F2 · efficience RB ; D: kind WEB optionnel ; A build LEVÉE |
| Statut | DEV CANDIDATE — FOUNDATION CONFORMANCE — MORRIS REVIEW REQUIRED — NOT ADOPTED |

## DELIV-2026-11-26-ML5-PROVIDER-NATIVE-BOUNDS-AND-RECETTE-PREP

- **Cycle**: R5 / ML5 · CRITICAL · Type 8
- **UTC**: 2026-11-26T17:23:23.209314+00:00
- **Focus**: Comptage natif `responses.inputTokens.count` ; `max_tool_calls` hosted ; FinOps même périmètre PG/API/UI ; D6/PDF résiduels ; LIVE count ciblé
- **Code tip (pré-docs)**: à figer au commit
- **LIVE native count**: PASS — count=28 ≡ usage.input_tokens=28 (`/tmp/sfia-ml5-g-live-native-count-20261126`)
- **FinOps reconcile**: work `cgw_b20fcbe3…` PG billableReq=8 ≡ API/UI 8 ; tokens 123377 ; pas de double comptage
- **G-WEB-PUBLIC**: toujours FERMÉ — `max_tool_calls` borne built-in tool calls ≠ unité facturée hosted (arbitrage actualisé)
- **WEB**: OFF
- **NO RELEASE** · RECETTE protégée · livraison 2 non engagée

## DELIV-2026-11-28-ML5-DOCUMENTARY-LIFECYCLE-DEV

- **Date** : 2026-11-28T09:20+01:00, finalisé le même jour
- **Cycle** : 08 Delivery / Critical · lot 1 uniquement
- **Base** : `0ae9e1f7aaee3658eb3e9a135523e83a72631b31` · tree `842537274c3ad0b2f672c9ebe2e9e0f54c55d968`
- **SHA final** : publié sur `sfia/next-ml5-integrated-delivery-20261123` et reporté dans le Review Pack. Il n'est pas inscrit dans ce commit, pour éviter une seconde publication dont le seul objet serait son propre identifiant.
- **Nature** : correctif de fiabilité du cycle documentaire, compatible avec les invariants D4. Le complément distingue le candidat d'une révision de même texte et borne les retours tardifs au document encore sélectionné.
- **Schéma** : aucun changement · 027 inchangé
- **Build DEV de production** : voir le Review Pack du candidat publié
- **Preuve navigateur** : Playwright isolé `:3101` / `sfia_next_e2e`, Nora substituée. Le serveur webpack canonique n'a pas démarré (parse préexistant de `@cursor/sdk` `agent.d.ts.map`) ; le parcours a été exécuté sur le même port et la même base avec Turbopack.
- **Limites** : pas de fournisseur réel ; pas de promotion RECETTE ; DOC-D et DOC-E reportés au lot 7 ; lots 2 à 7 non engagés
- **Versioning** : NO RELEASE · STABLE NOT AVAILABLE · aucune version sémantique officielle
- **Statut** : DEV PUBLIÉ POUR REVUE — NOT ACCEPTED — NOT ADOPTED
- **Complément** : gardes de contexte documentaire. Une erreur de restauration obsolète ne retire plus la proposition active. Un numéro de révision absent n'hérite plus de l'ancien numéro. Une tête résolue après un changement de sélection n'écrase plus le focus. Le SHA de ce complément est reporté dans le Review Pack, pas dans un second commit destiné à l'y inscrire.

## DELIV-2026-11-28-ML5-PROJECT-CONTEXT-DEV

- **Date** : 2026-11-28
- **Cycle** : 08 Delivery / Critical · lot 2 uniquement
- **Base** : `96c0129f6dce61cd1f545d1b07821ea6d6e67e9b` · tree `8b320ccaa383fa14cf296e7e3b0255eb9254397b`
- **SHA final** : publié sur `sfia/next-ml5-integrated-delivery-20261123` et reporté dans le Review Pack.
- **Nature** : chargement de la continuité déjà persistée à l'ouverture du projet, même application des projections après effet, quatrième repère de préparation lié à la lecture réelle du contexte. Aucune constitution cognitive nouvelle.
- **Schéma** : aucun changement · aucune migration
- **Versioning** : NO RELEASE · STABLE NOT AVAILABLE · aucune version sémantique officielle
- **Statut** : DEV CANDIDATE — NOT ACCEPTED — NOT ADOPTED
- **Complément** : relectures coordonnées par génération et identité courante, erreur de relecture séparée d'un effet déjà confirmé, fenêtre SAS06 alignée sur la frame 1022:164 (702×823, état de chargement du contexte). Le SHA de ce complément est reporté dans le Review Pack.

## DELIV-2026-11-30-ML5-CYCLE3-UX-AUTHORITY

- **Date** : 2026-11-30
- **Cycle** : 08 Delivery / Critical · lot 1 · cycle 3
- **Base** : `5254c2f07288a73c2028c7dc9cc1d082539fcd1e`
- **Publication** : cet incrément UX. La requalification cognitive positive et le parcours navigateur Q1 vers Q2 sont reportés en RECETTE.
- **Nature** : raccordement de la référence contractuelle au tour producteur, conservation de la composition Travail décidée par Morris, un tour Nora LIVE borné.
- **Schéma** : 031 inchangé · aucune migration
- **Build DEV** : `FHLSCMTmqujqGfoxMYYwb` · 127.0.0.1:3100 · SCRIPTED
- **Versioning** : 0.0.0-dev · NO RELEASE · STABLE NOT AVAILABLE
- **Statut** : publié ensuite à `60c07d9c33176e6b59e9d80c2d27cf0d71b79279` · READY WITH RESERVES — RECETTE PENDING · NOT ACCEPTED — NOT ADOPTED

## DELIV-2026-11-30-ML5-CYCLE3-EXECUTION-TREE

- **Date** : 2026-11-30
- **Cycle** : 08 Delivery / Standard · lot 1 · complément UX
- **Base** : `60c07d9c33176e6b59e9d80c2d27cf0d71b79279`
- **Nature** : arborescence Exécution inspirée du Journal, hauteur des panneaux adaptée au contenu, mandat et situation complétés avec les données réelles.
- **Schéma** : 031 inchangé · aucune migration
- **Build DEV** : `PTZG014MB6NHFen9nYJGL` · 127.0.0.1:3100 · SCRIPTED
- **Versioning** : 0.0.0-dev · NO RELEASE · STABLE NOT AVAILABLE
- **Statut** : SHA consigné dans le Review Pack · NOT ACCEPTED · lot 2 non engagé — NOT ADOPTED

## DELIV-2026-11-30-ML5-CYCLE3-EXECUTION-UX-REMEDIATION

- **Date** : 2026-11-30
- **Cycle** : 08 Delivery / Standard · lot 1 · correctif UX
- **Base** : `36f0ec15a53d1267d294ea384e60b181b10c7a14`
- **Nature** : retraits réels de l'arborescence, sélection limitée à l'objet choisi, repli des tentatives, mandat composé en cartes, en-tête de consultation, signal distinct d'une tentative refusée. La version courante affichée par un contrat est calculée sur toutes ses versions, pas sur le seul sous-ensemble filtré.
- **Schéma** : 031 inchangé · aucune migration
- **Build DEV** : `gKVLspt-u15WzQipMJ_03` · 127.0.0.1:3100 · SCRIPTED
- **Versioning** : 0.0.0-dev · NO RELEASE · STABLE NOT AVAILABLE
- **Statut** : SHA consigné dans le Review Pack · LOT 1 NOT ACCEPTED · LOT 2 NOT STARTED — NOT ADOPTED

## DELIV-2026-11-30-ML5-CYCLE3-EXECUTION-UX-FINALIZATION

- **Date** : 2026-11-30
- **Cycle** : 08 Delivery / Standard · lot 1 · finition UX
- **Base** : `891e7a5a47814e1bb6668b3f41202c36405d65c1`
- **Nature** : panneaux d'Exécution bornés comme Travail, instruction contractuelle à l'échelle du Studio, cartes de mandat aérées, en-tête de lecture intégrale. L'arborescence validée n'est pas reprise.
- **Schéma** : 031 inchangé · aucune migration
- **Build DEV** : `MHsAhKIEKi6qKeVIKB1ap` · 127.0.0.1:3100 · SCRIPTED
- **Versioning** : 0.0.0-dev · NO RELEASE · STABLE NOT AVAILABLE
- **Statut** : SHA consigné dans le Review Pack · LOT 1 NOT ACCEPTED · LOT 2 NOT STARTED — NOT ADOPTED

## DELIV-2026-11-30-ML5-C1-RESTITUTION-CONTRACT

- **Date** : 2026-11-30
- **Cycle** : 08 Delivery / Critical · lot 2 · C1 contrat et obligations de restitution
- **Base** : `50247ab226ec7c9eb894cbc2dee89409e6cd251b`
- **Nature** : trois obligations communes canoniques dans `acceptanceJson`, destination de restitution dans `gitScopeJson`, refus READY si l'une manque, aucun dispatch Cursor LIVE. La transmission intégrale reste C2.
- **Schéma** : 031 inchangé · aucune migration
- **Versioning** : 0.0.0-dev · NO RELEASE · STABLE NOT AVAILABLE
- **Réserve** : le SHA de base n'est pas observé dans ce cycle. Un contrat Nora dont le dépôt est rattaché reste DRAFT tant que ce SHA n'est pas établi. Les six frames Figma C1 ne sont pas encore comparées au runtime.
- **Statut** : SHA consigné dans le Review Pack · C2 NON AUTORISÉ · LOT 1 NOT ACCEPTED — NOT ADOPTED

## DELIV-2026-11-30-ML5-C1-RESTITUTION-DESTINATION

- **Date** : 2026-11-30
- **Cycle** : 08 Delivery / Critical · lot 2 · C1 finalisation corrective
- **Base** : `69f36cb4ae0b2acf5d66feb461d1a6c106342dab`
- **Nature** : la destination de restitution est le dépôt autorisé rattaché au projet. Branche, SHA et chemin ne sont plus exigés pour READY. Les trois restitutions portent le format v1 et s'inspectent dans le volet 5. Une restriction déterminante reste opposable. Un nouvel effet est refusé si le dépôt n'est plus autorisé. Le dispatch LIVE reste refusé.
- **Schéma** : 031 inchangé · aucune migration
- **Build DEV** : `RCVlX5COxoDR7taIqA3Gf` · 127.0.0.1:3100 · SCRIPTED
- **Versioning** : 0.0.0-dev · NO RELEASE · STABLE NOT AVAILABLE
- **Réserve** : comparaison graphique exhaustive Figma/runtime reportée à la RECETTE intégrée, propriétaire Morris, sortie lors de cette recette. La transmission intégrale reste C2.
- **Statut** : correction locale · C2 NON AUTORISÉ · LOT 1 NOT ACCEPTED — NOT ADOPTED

## DELIV-2026-11-30-ML5-C2-INTEGRAL-TRANSMISSION

- **Date** : 2026-11-30
- **Cycle** : 08 Delivery / Critical · lot 2 · C2
- **Base** : `c21c54b9efee2844f0a97282f2d9bd151c7e6719`
- **Nature** : après Oui, le serveur transmet le contrat intégral à l'adaptateur SCRIPTED et lance la tentative dans la même requête. Le navigateur ne possède plus le lancement. Trois empreintes distinctes. Le mandat de restitution existe sans branche imposée. LIVE reste refusé.
- **Schéma** : 031 inchangé · aucune migration · SDK 1.4.2 inchangé
- **Versioning** : 0.0.0-dev · NO RELEASE · STABLE NOT AVAILABLE
- **Réserve** : réception SDK LIVE non prouvée. Collecte et supervision hors cycle. Comparaison graphique exhaustive reportée à la RECETTE intégrée. Seize diagnostics TypeScript hors périmètre inchangés.
- **Statut** : SHA et build consignés dans le Review Pack · C3 NON AUTORISÉ · LOT 1 NOT ACCEPTED · LOT 2 IN PROGRESS · NOT ADOPTED

## DELIV-2026-11-30-ML5-C3-SUPERVISION

- **Date** : 2026-11-30
- **Cycle** : 08 Delivery / Critical · lot 2 · C3
- **Base** : `c18bb350a18596dbc6764b7dc376f02970b393f2`
- **Nature** : Studio observe la même tentative sans le navigateur, persiste le payload avant l'envoi, enregistre le STOP avant l'appel, et ne déclare ni fin ni arrêt sans observation. LIVE reste refusé.
- **Schéma** : 031 inchangé · aucune migration · SDK 1.4.2 inchangé
- **Versioning** : 0.0.0-dev · NO RELEASE · STABLE NOT AVAILABLE
- **Réserve** : observation SDK LIVE non prouvée. Run SCRIPTED non restauré après perte du processus. Collecte C4 et qualification C5 hors cycle. Comparaison graphique reportée à la RECETTE intégrée. Seize diagnostics TypeScript hors périmètre inchangés.
- **Statut** : SHA et build consignés dans le Review Pack · C4 NON AUTORISÉ · C5 NON AUTORISÉ · LOT 1 NOT ACCEPTED · LOT 2 IN PROGRESS · NOT ADOPTED

## DELIV-2026-11-30-ML5-C3-SUPERVISION-CORRECTIVE

- **Date** : 2026-11-30
- **Cycle** : 08 Delivery / Critical · lot 2 · finalisation corrective C3
- **Base** : `a421d2fd44cf6167f7fc4732915ea31ee26a7f40`
- **Nature** : Le superviseur démarre pour une tentative SCRIPTED non terminale. Le STOP qui gagne avant l'appel empêche l'envoi. Les écritures concurrentes partent de la ligne verrouillée. L'historique conserve les transitions déterminantes et la fraîcheur se rétablit après une indisponibilité.
- **Schéma** : 031 inchangé · aucune migration · SDK 1.4.2 inchangé
- **Versioning** : 0.0.0-dev · NO RELEASE · STABLE NOT AVAILABLE
- **Réserve** : observation SDK LIVE non prouvée. Run SCRIPTED non restauré après perte du processus. Collecte C4 et qualification C5 hors cycle. Comparaison graphique reportée à la RECETTE intégrée. Seize diagnostics TypeScript hors périmètre inchangés.
- **Statut** : SHA et build consignés dans le Review Pack · C4 NON AUTORISÉ · C5 NON AUTORISÉ · LOT 1 NOT ACCEPTED · LOT 2 IN PROGRESS · NOT ADOPTED

## DELIV-2026-12-17-ML5-D9-GIT-TRANSVERSE-ACCESS

- **Date** : 2026-12-17
- **Cycle** : 08 Delivery / Standard · R5 · ML5 · N07 correctif transverse D9
- **Base** : `57307ce68fd1919a5b02d4f0723cb0de90503f8a`
- **Branche** : `fix/next-git-native-capabilities` (commit candidat local, sans push projet sans GO Morris)
- **Nature** : suppression des contrôles d'accès Git fondés sur `project_git_links` pour la lecture et les capacités natives ; résolution `owner/repository` ou identifiant interne ; découverte transverse via `authorized_repositories` ; rattachement contextuel uniquement ; décision Morris 17/12 intégrée ; aucune modification cognitive Nora
- **Schéma** : 033 inchangé · aucune migration
- **Build DEV** : reconstruit et servi sur 127.0.0.1:3100 (worktree git-native) · RECETTE préservée port 3200 / même source `57307ce68`
- **Versioning** : 0.0.0-dev · NO RELEASE · STABLE NOT AVAILABLE
- **Réserve** : qualification LIVE Atlas (efx/tcmd Atlas) non rejouée ; push branche projet et promotion RECETTE hors cycle
- **Statut** : candidat DEV pour revue Morris · N07 BEHAVIOR NOT PROVEN · NOT ADOPTED

