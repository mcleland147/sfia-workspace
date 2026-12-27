# SFIA Studio Next — Macro-lot E : suivi des travaux et anomalies

Date d'ouverture et checkpoint initial : 27/12/2026 — Europe/Paris.  
**Cadrage VALIDATED SPEC — E1-A ADVANCED, RESIDUAL TECHNICAL CONSOLIDATION REQUIRED — E1-B CONDITIONAL GO AUTHORIZED BY MORRIS — E1 NOT ACCEPTED — E1-B NOT STARTED.** Checkpoint : revue indépendante du candidat consolidé et arbitrage Morris pour un mandat E1-B unique avec gate interne de consolidation résiduelle A. RECETTE E1 après A+B uniquement ; aucune réception à ce stade.

Registre vivant macro/micro : trajectoire, avancement, couverture, preuves, anomalies, réserves et gates. Le [dossier d'architecture](dossier-architecture.md) reste la seule référence de conception. Morris décide, ChatGPT revoit/consolide et Cursor réalise sous mandat SFIA v2.6 ; E4-CONFIG relève de Morris + ChatGPT. Un changement de cible requiert un arbitrage, pas une simple mise à jour du suivi.

## 1. Références et baseline

- `main@dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de` (merge D PR #717), arbre web `6e747679a8d13a580749dde7219417c583fdbf22`. [Git](https://github.com/mcleland147/sfia-workspace/commit/dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de), [SEF](../../../governance/SEF.md), [Roadmap](../../../governance/roadmap.md) (checkpoint D historique, merge vérifié).
- Diagnostic [Review Pack FULL E](https://github.com/mcleland147/sfia-workspace/blob/814d9bf54f7d51a84b3a796472c9883c01230e66/sfia-review-handoff/latest-chatgpt-review.md) commit 814d9bf54f7d51a84b3a796472c9883c01230e66, blob c2bbcf1ff427146f631d558d689097eff72e74d1 : C06 Critical supports C04/C10, sans mutation ni nouveau LIVE/REAL.
- Baseline diagnostiquée DEV :3100 build tthNxCqGj_cb5ZeIvFIK0, RECETTE :3200 build N89uatYhPfyfysTE5FbWT ; schéma 033, CI :5436 (D historique : 37/37 + build + 2/2 navigateur). Etat local/runtime actuels NON OBSERVÉS directement par ChatGPT ; revérifier au mandat. Worktree opérateur principal historiquement sale/divergé, ne pas synchroniser sans autorité.
- Branche documentaire `docs/next-ml5-consolidation-e` : dossier consolidé validé au commit `1d1ac83bdc779ac47fadf344f12b367805a3d928`, blob `f7a81fa53c83166e3216d105611ba3e934c93b2e`, inchangé par cette mise à jour. Registre vivant séparé, documents non mergés ≠ baseline main.
- Premier candidat E1-A : `fix/next-ml5-consolidation-e1-a@e15b1a921b5fed66bb607f69ec858398553a90e9`, arbre web `35342d4a44a9ad9decdfb84b4f9b9b7750ca79c8`. [Comparaison](https://github.com/mcleland147/sfia-workspace/compare/dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de...e15b1a921b5fed66bb607f69ec858398553a90e9). [Review Handoff E1-A](https://github.com/mcleland147/sfia-workspace/blob/6701d3f7a024f976b413900aebf8d4de3272b1d5/sfia-review-handoff/latest-chatgpt-review.md) commit `6701d3f7a024f976b413900aebf8d4de3272b1d5`, blob `40e0a09a80081b40f68bbd69a91b3334e4ce10e7` : relu depuis Git, candidat analysé statiquement. DEV rapporté : `ZZcxAyrIqdF4XRGcRnUdT`, schéma 034, worker :3410 ; CI :5436, worker :3411 ; RECETTE D rétablie build `N89uatYhPfyfysTE5FbWT`, schéma 033. Aucun accès local/runtime direct ChatGPT. Aucun nouveau test exécuté par ChatGPT.
- Candidat consolidé E1-A : `fix/next-ml5-consolidation-e1-a@1ac4e9220a59d3d0c9d950dca3f03447e56cf821`, parent `e15b1a921b5fed66bb607f69ec858398553a90e9`, arbre web `73c12a9657eff18865de5d37477826a9be416710` vérifiés depuis Git ; [diff 22 fichiers](https://github.com/mcleland147/sfia-workspace/compare/e15b1a921b5fed66bb607f69ec858398553a90e9...1ac4e9220a59d3d0c9d950dca3f03447e56cf821). [Handoff](https://github.com/mcleland147/sfia-workspace/blob/9059461fad11a29b004284cc98fce40e03e4faf2/sfia-review-handoff/latest-chatgpt-review.md) commit `9059461fad11a29b004284cc98fce40e03e4faf2`, blob `94718c545c4d865f092d4d73a9cd93719cb4cb44` relus ; rapport 23:35 CET. DEV rapporté `ldIoOhlRoE9JBsauQXelp` 034, worker :3410 ; RECETTE D inchangée rapportée `N89uatYhPfyfysTE5FbWT` 033. ChatGPT : revue statique, aucun runtime/DB/CI directement observé ou rejoué.
- A/B intégrés, C/D intégrés avec réserves. N07 CLOSED WITH CARRIED RESERVES ; N08 ACCEPTED WITH CARRIED RESERVES ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## 2. Vue macro : trajectoire et gates

| Ensemble | Dépendance / résultat | Conception | Exécution | Preuve / réception |
| --- | --- | --- | --- | --- |
| E1-A — Importation et lecture | Source durable, import et lecture dans SAS/Travail, bibliothèque et suppression | VALIDATED SPEC | CANDIDAT DEV CONSOLIDÉ — PARTIAL ; corrections résiduelles dans E1-B phase 1 | Preuves partielles / NOT ACCEPTED ; aucune livraison RECETTE intermédiaire |
| E1-B — Continuité cognitive | E1-A consolidé ; index, recherche, réutilisation, capitalisation | VALIDATED SPEC | NOT STARTED — GO Morris conditionnel ; phase 1 A obligatoire avant phase 2 B | NOT RUN ; livraison RECETTE E1 A+B après gate de fin B ; réception Morris commune |
| E2-A — Finitions UX/UI | E1 stable ; shell, navigation, Journal, portefeuille, repères | VALIDATED SPEC | NOT STARTED | NOT RUN / NOT ACCEPTED |
| E2-B — Compositeur et dictée | E1 + E2-A ; envoi finalisé | VALIDATED SPEC | NOT STARTED | NOT RUN / NOT ACCEPTED |
| E3 — Identité GitHub | Shell E2 ; login/avatar, PilotId intact | VALIDATED SPEC | NOT STARTED | NOT RUN / NOT ACCEPTED |
| E4-CONFIG — Administration GitHub | Morris et ChatGPT ; inventaire, App publique par lane et manifeste | VALIDATED SPEC | NOT STARTED — NON OBSERVÉ | NOT RUN / NOT ACCEPTED |
| E4 — Intégration GitHub ouverte | E3 + E4-CONFIG ; droits dynamiques et deux comptes | VALIDATED SPEC | NOT STARTED | NOT RUN / NOT ACCEPTED |
| Qualification intégrée E | Après tous les ensembles ; non-régression et réserves | DOCUMENTED | NOT STARTED | NOT RUN / NOT ACCEPTED |

**Avancement factuel :** 4/4 capacités cadrées ; 1/6 ensembles techniques a fait l'objet d'un premier mandat et candidat DEV publié (E1-A, partiel), 0/6 réceptionnés ; 0/1 chantier administratif lancé. E1 et E2 ne sont complets qu'après A+B. Aucun pourcentage de réalisation déduit du nombre de sous-lignes. Les correctifs d'E1-A relèvent du même ensemble, pas d'un nouveau découpage produit.

### 2.1 Identités techniques et gates de livraison

| Ensemble | Base / branche / SHA construction et HEAD | Arbre web / DEV build | CI / preuves | Review Handoff SHA/blob | RECETTE build / réception Morris | PR / merge / CI post-merge |
| --- | --- | --- | --- | --- | --- | --- |
| E1-A | `dddf3fcb…` / `fix/next-ml5-consolidation-e1-a` / `e15b1a921b5fed66bb607f69ec858398553a90e9` | `35342d4a44a9ad9decdfb84b4f9b9b7750ca79c8` / `ZZcxAyrIqdF4XRGcRnUdT` ; 034 (rapporté) | CI locale 39/39, build et 2/2 navigateur (rapportés) ; REAL worker et LIVE DEV ciblé ; voir §3–5 | `6701d3f7a024f976b413900aebf8d4de3272b1d5` / `40e0a09a80081b40f68bbd69a91b3334e4ce10e7` | NON LIVRÉE : D rétablie `N89uatYhPfyfysTE5FbWT` / NOT ACCEPTED | Aucun / aucun / N/A |
| E1-A — consolidation (courant) | `e15b1a921…` / même branche / `1ac4e9220a59d3d0c9d950dca3f03447e56cf821` ; main inchangé | `73c12a9657eff18865de5d37477826a9be416710` / `ldIoOhlRoE9JBsauQXelp` ; 034 (rapporté) | CI 42/42, unit 6/6, build, 2/2 navigateur et REAL worker TXT/PDF/DOC/XLSX rapportés ; LIVE NOT RUN ; restore SQL manuel non probant | `9059461fad11a29b004284cc98fce40e03e4faf2` / `94718c545c4d865f092d4d73a9cd93719cb4cb44` | NON LIVRÉE : D `N89uatYhPfyfysTE5FbWT` / NOT ACCEPTED | Aucun / aucun / N/A |
| E1-B | — | — | NOT RUN | — | — / NOT ACCEPTED | — |
| E2-A | — | — | NOT RUN | — | — / NOT ACCEPTED | — |
| E2-B | — | — | NOT RUN | — | — / NOT ACCEPTED | — |
| E3 | — | — | NOT RUN | — | — / NOT ACCEPTED | — |
| E4 | — | — | NOT RUN | — | — / NOT ACCEPTED | — |

— = non attribué (aucun candidat). E4-CONFIG : chemin administratif distinct §6, pas de merge code. Distinguer IMPLEMENTED/qualification, livraison DEV, GO livraison RECETTE, réception et intégration ; pas de promotion runtime par merge.

## 3. Vue micro — couverture fonctionnelle et technique

Chaque ligne est un résultat à contrôler, **pas** un micro-mandat. Oracles complets : dossier §§3–8 et matrices §5/6.9/7.4/8.6. Niveaux DOCUMENTED / VALIDATED SPEC / IMPLEMENTED / COVERAGE VERIFIED / BEHAVIOR PROVEN / ADOPTED. NOT IMPLEMENTED (E) concerne la capacité nouvelle ; des composants préexistants sont réutilisables. NOT RUN concerne les essais E. En cas d'insuffisance noter PARTIAL/FAILED/BLOCKED/UNVERIFIED ou NOT RUN avec preuve et réserve. Préserver distinctions déterministe, navigateur, LIVE/REAL. Ajouter les références de résultats, dates, SHA/build, corrélations (tour/request/operation/ledger), Review Pack et anomalies à chaque revue.

| ID suivi | Résultat attendu | Implémentation E | Preuve cible / état |
| --- | --- | --- | --- |
| E1-A-01 | Compositeur SAS/Travail, sélection multiple et retrait, pièce seule | IMPLEMENTED — qualification PARTIAL | Bouton SAS/Travail BROWSER, file-only API/LIVE rapportés ; UX multi/retrait à réceptionner, E-ANO-001/007. |
| E1-A-02 | Staging, admission atomique et idempotence, fichier invalide et reprise | PARTIAL — E-ANO-001/005 | Admission transactionnelle des sources, rejeu file-only nominal rapporté ; cohérence tour/staging, concurrence et expiration encore à sécuriser. |
| E1-A-03 | PG bytea, intégrité, provenance et transfert SAS→projet | IMPLEMENTED — qualification PARTIAL | Migration et transfert code ; bytea, identités ; transfert navigateur NOT RUN, suppression périmètre E-ANO-004. |
| E1-A-04 | PDF natif/scan >50 pages, OCR, vision et sécurité worker | PARTIAL | PDF natif REAL worker ; OCR/scan, >50 pages, visuel non prouvés ; E-ANO-005/006. |
| E1-A-05 | DOC/DOCX/ODT, PPT/PPTX/ODP, extraction structurée | PARTIAL | DOC et RTF REAL worker ; PPTX fixture partielle ; formats complémentaires et structure à qualifier E-ANO-006. |
| E1-A-06 | XLS/XLSX/ODS/CSV/TSV, feuilles/cellules/formules | PARTIAL | XLS, XLSX, CSV rapportés ; ODS/TSV, couverture et structure E-ANO-006. |
| E1-A-07 | Images, texte/code, extensions inconnues, type faux/protégé | PARTIAL | Texte et binaire déguisé rapportés ; image/OCR non exercés ; validation faux type E-ANO-005/006. |
| E1-A-08 | Dix documents simultanés, lecture progressive et couverture | PARTIAL | 10 sources AVAILABLE en CI rapportée (inline), fenêtre 64k/300k et empreinte améliorées ; reprise/fencing durable et volumes réels à qualifier. |
| E1-A-09 | Deux onglets, pictogrammes, aperçu/download, liens du fil | PARTIAL | Onglets BROWSER, excerpt/retry et scope améliorés, suppression nominale 404 rapportée ; lien source précis et UX réelle à qualifier. |
| E1-A-10 | Suppression dure, concurrence/reprise, sauvegarde/restauration, isolation | PARTIAL — défauts bloquants | Purge DB transactionnelle ; registre externe post-commit, restore SQL manuel, egress et fencing non acquis ; E-ANO-003/004/005. |
| E1-A-11 | Ledger unique, tests migration base existante/vierge et non-régression D4/D8 | IMPLEMENTED — qualification PARTIAL | CI 42/42, build, 2/2 navigateur, schéma 034 rapportés ; LIVE dernier candidat NOT RUN ; budget partagé et restore réels à sécuriser. |
| E1-B-01 | Index hybride commun et isolation SAS/projet, rebuild sans effacement croisé | NOT IMPLEMENTED (E) | DET/PG + LIVE + BROWSER / NOT RUN |
| E1-B-02 | Recherche au-delà du titre, réutilisation autonome après ~40 messages/reload, lecture attestée | NOT IMPLEMENTED (E) | DET/PG + LIVE + BROWSER / NOT RUN |
| E1-B-03 | Analyse croisée multiformat, bilan, synthèse et repères précis | NOT IMPLEMENTED (E) | DET/PG + LIVE + BROWSER / NOT RUN |
| E1-B-04 | Transcription : acquis, sujet existant enrichi, nouveau sujet, point ouvert, provenance/déduplication | NOT IMPLEMENTED (E) | DET/PG + LIVE + BROWSER / NOT RUN |
| E1-B-05 | Décision D6 sous autorité établie, rapport/proposition distincts, fichier hostile sans effet | NOT IMPLEMENTED (E) | DET/PG + LIVE + BROWSER / NOT RUN |
| E1-B-06 | Purge originale et dérivés/index/cache/replay, métier historique préservé | NOT IMPLEMENTED (E) | DET/PG + LIVE + BROWSER / NOT RUN |
| E1-B-07 | FinOps, non-régression E1-A/C/D, réception E1 | NOT IMPLEMENTED (E) | DET/PG + LIVE + BROWSER / NOT RUN |
| E2-A-01 | Portefeuille : fermer hors menu/Échap, ancrage ligne/focus, modes et zoom | NOT IMPLEMENTED (E) | DET + BROWSER vrai zoom / captures / NOT RUN |
| E2-A-02 | Rail gauche pictogrammes, huit accès en navigation compacte 390 px | NOT IMPLEMENTED (E) | DET + BROWSER vrai zoom / captures / NOT RUN |
| E2-A-03 | Rail droit cycle/trajectoire et repères métier au lieu de Bil/Doc | NOT IMPLEMENTED (E) | DET + BROWSER vrai zoom / captures / NOT RUN |
| E2-A-04 | Journal : titre affiché et texte, filtres type/état, cas autorisation | NOT IMPLEMENTED (E) | DET + BROWSER vrai zoom / captures / NOT RUN |
| E2-A-05 | Bandeau opaque stable, zoom réel 75–150 %, accès complet 200 %/scroll | NOT IMPLEMENTED (E) | DET + BROWSER vrai zoom / captures / NOT RUN |
| E2-A-06 | Bibliothèque/compteurs E1, vérification autres surfaces sans refonte | NOT IMPLEMENTED (E) | DET + BROWSER vrai zoom / captures / NOT RUN |
| E2-B-01 | Onde amplitude réelle largeur flexible, minuterie, chevron et accessibilité | NOT IMPLEMENTED (E) | DET + BROWSER + micro réel / NOT RUN |
| E2-B-02 | Arrêter sans envoyer ; annuler restaure brouillon et pièces | NOT IMPLEMENTED (E) | DET + BROWSER + micro réel / NOT RUN |
| E2-B-03 | Envoi direct finalisé, dernier segment, exactement une fois, pièces préservées | NOT IMPLEMENTED (E) | DET + BROWSER + micro réel / NOT RUN |
| E2-B-04 | Échec/verrou/course/double clic/ACK ambigu, SAS/Travail, essai micro, réception E2 | NOT IMPLEMENTED (E) | DET + BROWSER + micro réel / NOT RUN |
| E3-01 | Login attesté au callback GitHub, actualisation avatar, migration additive | NOT IMPLEMENTED (E) | DET/PG + BROWSER + REAL / NOT RUN |
| E3-02 | Projection session privée, shell/paramètres, changement login même ID et fallback | NOT IMPLEMENTED (E) | DET/PG + BROWSER + REAL / NOT RUN |
| E3-03 | Logout/changement compte/isolation, mode DEV distinct, pas d'extension scopes | NOT IMPLEMENTED (E) | DET/PG + BROWSER + REAL / NOT RUN |
| E4-CONFIG-01 | Inventaire admin et profil de droits, transfert/création sous GO | NOT STARTED | ADMIN + REAL couplé E4 / NOT RUN |
| E4-CONFIG-02 | Organisation SFIA / DEV publique / callbacks / manifeste non secret et retour arrière | NOT STARTED | ADMIN + REAL couplé E4 / NOT RUN |
| E4-CONFIG-03 | RECETTE après preuve DEV et GO ; STABLE non provisionné | NOT STARTED | ADMIN + REAL couplé E4 / NOT RUN |
| E4-01 | Configuration par lane sans owner/repo/installation fixe ni allowlists nominales | NOT IMPLEMENTED (E) | DET/PG + CI + BROWSER + LIVE/REAL / NOT RUN |
| E4-02 | Installation/autorisation autonome, tous/sélection, org, OAuth/PKCE et reprise | NOT IMPLEMENTED (E) | DET/PG + CI + BROWSER + LIVE/REAL / NOT RUN |
| E4-03 | Multi-installations et dépôts réellement accordés, contrôle point d'effet, non-rattachement | NOT IMPLEMENTED (E) | DET/PG + CI + BROWSER + LIVE/REAL / NOT RUN |
| E4-04 | Ajout/retrait, suspension/désinstallation, déconnexion locale/révocation/cache | NOT IMPLEMENTED (E) | DET/PG + CI + BROWSER + LIVE/REAL / NOT RUN |
| E4-05 | Deux comptes réellement distincts même instance (Morris/Ludovic si disponible), second Mac si possible | NOT IMPLEMENTED (E) | DET/PG + CI + BROWSER + LIVE/REAL / NOT RUN |
| E4-06 | Nora lecture REAL + publication mandatée, D6/D7, provenance | NOT IMPLEMENTED (E) | DET/PG + CI + BROWSER + LIVE/REAL / NOT RUN |
| E4-07 | Transition non destructive, tokens par App/lane, backup/repli et CI | NOT IMPLEMENTED (E) | DET/PG + CI + BROWSER + LIVE/REAL / NOT RUN |
| E-EXIT-01 | Qualification intégrée E, non-régression A–D, réserves, décision Morris de sortie ML5 distincte | NOT STARTED | CI + BROWSER + LIVE/REAL / NOT RUN |

## 4. Ecarts et anomalies

### 4.1 Ecarts d'entrée

Ce sont des écarts de l'existant / fonctionnalités absentes déjà connues, **pas** des anomalies introduites par Cursor E. Le diagnostic Cursor n'a pas observé le zoom 200 % ; capture Morris disponible. Un risque identifié dans le code ne devient pas observation navigateur.

| ID | Lot | Constat d'entrée et source | Exit | Etat |
| --- | --- | --- | --- | --- |
| E-INIT-01 | E1-A | + décoratif, pas d'import (diagnostic §5 DEV/code), stockage/extraction import absents | Contrôles E1-A | OPEN |
| E-INIT-02 | E1-B | Index existant ne couvre pas imports et réutilisation (Git) | Contrôles E1-B | OPEN |
| E-INIT-03 | E2-A | Menu ne ferme qu'au déclencheur, ancrage ambigu (captures Morris) | E2-A-01 | OPEN |
| E-INIT-04 | E2-A | Glyphes dupliqués, Bil/Doc, accès directs absents à 390 px (diagnostic/captures) | E2-A-02..03 | OPEN |
| E-INIT-05 | E2-A | Recherche « autorisation » ne retrouve pas titre affiché, filtres absents (capture/code) | E2-A-04 | OPEN |
| E-INIT-06 | E2-A | Scroll sous bandeau Sources Git, Portefeuille tronqué à 200 % (captures Morris) | E2-A-05..06 | OPEN |
| E-INIT-07 | E2-B | Onde fixe, arrêt préalable requis pour envoi, chevron (Morris/code) | Contrôles E2-B | OPEN |
| E-INIT-08 | E3 | Pilote/P en dur, login/avatar absent UI (diagnostic §7) | Contrôles E3 | OPEN |
| E-INIT-09 | E4 | Installation/owner/repo fixes, premier installationId, parcours public incomplet (diagnostic §8) | Contrôles E4 | OPEN |
| E-INIT-10 | E4-CONFIG | Administration GitHub App et preuve tierce NON OBSERVÉES | Inventaire et preuves E4-CONFIG | OPEN |

### 4.2 Anomalies de réalisation — revue du premier candidat E1-A

Source commune : revue statique du candidat Git `e15b1a921b5fed66bb607f69ec858398553a90e9` et confrontation au handoff §1. Les chemins/symboles désignent le code examiné, pas un scénario reproduit sur le Mac. Les preuves runtime complémentaires restent à apporter. IDs E-ANO-001..007 stables (alias revue E1A-ANO-01..07). Ne pas fermer sur promesse ; historiser commit correctif et retest. Les cinq premiers concernent les invariants d'entrée E1-B ; les deux derniers nécessitent correction des défauts établis et qualification proportionnée, pas une réception métier artificielle.

| ID | Lot / contrôle | Observation code et écart | Impact / attendu de correction | Etat / responsable | Correction/retest |
| --- | --- | --- | --- | --- | --- |
| E-ANO-001 | E1-A-01/02 | `resolveUploadsForTurn` et `admitImportedSourcesInTurn` : écritures séquentielles, staging consommé rejeté avant réservation/rejeu, perte possible des références du compositeur ; file-only 400 / texte fingerprint différent 409 sur rejeu selon chemin | BLOQUANT — admission atomique avec tour et toutes sources, même clientTurnKey/charge = même résultat, conflit si charge différente, ACK ambigu/reprise sans doublon ni perte | OPEN — Cursor consolidation A | NOT RUN |
| E-ANO-002 | E1-A-08/10 | Batch claim limité à 4 sans drainage durable garanti ; lease 3 min commune à jobs séquentiels pouvant durer 120 s chacun ; persistance sans fencing de lease/version suffisant | BLOQUANT — file drainable, traitement/reprise durable >1 batch (10 sources), renouvellement/claim indépendant, fencing transactionnel des écritures tardives et retries | OPEN — Cursor consolidation A | NOT RUN |
| E-ANO-003 | E1-A-02/10/11 | Suppression dure multi-écritures sans transaction globale ; tâches/rejeux concurrents ; expiration staging renseignée mais purge/contrôle de durée non établis ; registre des suppressions seulement dans DB restaurable | BLOQUANT — purge logique atomique, invalidation des chemins d'accès/contexte/rejeu, nettoyage staging uniquement, registre non-content survivant à restauration et réapplication avant ouverture ; test restore isolé ; pas de claim d'effacement physique/fournisseur ; productions métier préservées | OPEN — Cursor consolidation A, E1-B complète dérivés cognitifs | NOT RUN |
| E-ANO-004 | E1-A-03/10 | `delete-owned-space.ts` n'intègre pas les nouvelles entités ; FK 034 vers préparation/projet/messages sans cascade adéquate | BLOQUANT — suppression SAS/projet selon canon existant, sans blocage FK, orphelin ni purge hors scope ; transfert SAS→projet transactionnel et identités préservées | OPEN — Cursor consolidation A | NOT RUN |
| E-ANO-005 | E1-A-02/04/07/10 | Conteneur sans DB/secrets rapporté, mais egress externe non explicitement interdit ; inline utilisable hors fixture et CI en inline ; contrôles ZIP expansion/entrées et détection de type (CSV extension, fallback ZIP) incomplets | BLOQUANT — worker nominal effectivement isolé, limites de décompression/timeout, macros/liens non actifs, faux types et binaires refusés honnêtement ; contrôle négatif, aucun transfert externe de contenu par extracteur | OPEN — Cursor consolidation A | NOT RUN |
| E-ANO-006 | E1-A-04..08/11 | Clipping texte/CSV/office pouvait être qualifié COMPLETE ; segmentation des PPT via textes et non diapositives établies ; OCR/mixte et visuels non prouvés ; lecteur import ne partage pas clairement enveloppe de lecture D4, identité de continuation facultative ; test PDF tolère FAILED | MAJEUR — extraction et couverture honnêtes par famille, repères réels, lecture progressive liée à empreinte/source et enveloppe canonique 300 000 / fenêtre 64 000 ; OCR/visuels sélectionnés via capacité existante, preuves réelles minimales de parsers, cas fonctionnels en RECETTE ; tests ne tolèrent pas succès fictif | OPEN — Cursor consolidation A | NOT RUN |
| E-ANO-007 | E1-A-01/09/10 | Contrat preview page.text/page.excerpt divergent ; lien depuis le fil et reprise extraction incomplets ; scope retry/delete à revérifier (notamment même Pilote, autre projet) ; pictos famille et erreurs par fichier | MAJEUR, contrôle de scope impératif — UI et routes cohérentes, relance/aperçu/téléchargement/fil conformes ; pas de faux support ; identité visuelle finale E2 mais fonctionnalité E1 obligatoire | OPEN — Cursor consolidation A | NOT RUN |

E-INIT-01 : première capacité réalisée partiellement mais pas fermé tant que consolidation et réception E1 non faites. Ne pas rouvrir les lots A–D pour leurs réserves historiques sauf régression imputable au candidat.

### 4.3 Revue indépendante de la consolidation E1-A (candidat 1ac4e922)

Les observations §4.2 sont historiques, non effacées. État courant ci-dessous ; aucune anomalie déclarée CLOSED. Les résultats rapportés ne valent pas exécution indépendante. Source : Git exact et handoff §1.

| ID | Etat courant | Constat et exit | Preuve / réserve |
| --- | --- | --- | --- |
| E-ANO-001 | PARTIAL — BLOQUANT phase 1 | Admission sources dans transaction et binding/rejeu nominal améliorés ; réservation tour distincte ; staging lu avant transaction, statut/consommation non verrouillés/confirmés, expiration et ACK incertain. Rejeu concurrent à suppression peut recréer une source à partir d'un snapshot. Exiger atomicité ou protocole de reprise équivalent, idempotence stable post-TTL, pas de réadmission d'un upload consommé/supprimé. | DEV file-only COMPLETE puis idempotentReplay=true rapportés ; tests courses, échec entre étapes et replay après suppression/TTL requis. |
| E-ANO-002 | PARTIAL — BLOQUANT phase 1 | Claim unitaire SKIP LOCKED et drainage 32 améliorés ; lease prolongée avant extraction seulement, checks sans verrou/CAS transactionnel complet, fragments écrits avant update final version et retry en écritures séparées. Exiger reprise autonome durable, fencing lease/version au point d'effet, retry atomique, pas de résultat obsolète. | 10 AVAILABLE CI rapportées ; tests PG de contention, lease/retry tardif, restart et drainage requis. |
| E-ANO-003 | PARTIAL — BLOQUANT phase 1 | Purge DB atomique acquise dans code nominal ; append registre hors base après commit, lecture fail-open, restore-proof.sh réinjecte à la main l'identifiant et purge SQL au lieu du chemin réel de réapplication. Couvrir interruption, registre indisponible/corrompu, purge avant remise en service et suppression concurrente, y compris périmètres. Pas de garantie physique WAL/backup/provider. | DELETE puis 404 et RESTORE_PROOF_OK rapportés ; ce dernier prouve scénario SQL manuel seulement, pas mécanisme réel. Restore isolé par chemin opérationnel requis. |
| E-ANO-004 | PARTIAL — GATE phase 1 | deleteOwnedSpace purge les entités importées ; cohérence du registre externe et restauration après suppression d'espace non démontrées. Contrôler PG et préservation autres scopes, transfert SAS/projet sans duplication. | Suppression UI et transfert SAS→projet BROWSER NOT RUN, report RECETTE ; tests cascade/ownership/restore techniques avant B. |
| E-ANO-005 | PARTIAL — BLOQUANT phase 1 | cap-drop ALL et DNS loopback améliorent confinement mais pas de règle egress IP démontrée ; double flag inline possible hors CI ; limites ZIP/décompression et macros/liens à vérifier. Interdire réseau sortant effectif et inline nominal, négatifs sur worker réel et isolation secrets/DB. | EGRESS_BLOCKED DNS rapporté seulement ; IP direct NOT PROVEN ; CI inline ≠ REAL worker. Contrôle discriminant requis. |
| E-ANO-006 | PARTIAL — MAJEUR | PDF natif requis AVAILABLE, budget/empreinte et clipping améliorés ; fallback PPT numérote des paragraphes en slides, OCR PDF mixte et couverture par page non établis, vision non démontrée. Corriger repères et faux COMPLETE, shared budget incl. métadonnées et appels ; ne pas inventer support. | REAL TXT/PDF/DOC/XLSX rapporté ; OCR/scan, >50 pages, PPTX riche, ODS, images NOT RUN ; RECETTE E1-REC-02/03/07 pour usage réel. |
| E-ANO-007 | PARTIAL — MAJEUR | Excerpt, retry, scope et onglets améliorés ; lien du fil générique ne sélectionne pas la source précise, reprise et contrôle de scope autres écritures à qualifier. Corriger défauts techniques ; report UX fine E2 uniquement si fonctionnelle. | DEV excerpt/delete 404 rapportés ; parcours UI complets RECETTE E1-REC-01/02/06/08. Tests ownership négatifs requis. |

**Review Handoff** : `REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING` : le pack annoncé FULL est une synthèse sans contenus créés complets/diffs des modifications ; le stub initial 502f0f8df a été remplacé selon Cursor. Revue indépendante possible par accès direct au candidat ; pas de cycle de republication isolé. Exiger pack FULL conforme et candidat source DEV au prochain mandat.

## 5. Réserves héritées et risques de sortie

Le [handoff D](https://github.com/mcleland147/sfia-workspace/blob/8b4561e8ebd8a82b65fd83cd69591af28dfd5abf/sfia-review-handoff/latest-chatgpt-review.md) et la Roadmap restent les registres historiques ; pas de résolution/clôture implicite par E. Distinguer régression nouvelle de défaut préexistant.

| Réserve / risque | Statut initial / suite |
| --- | --- |
| ATLAS-011 | OPEN ; réconciliation RECETTE exige GO d'écriture spécifique. |
| ATLAS-018, inventaire 2/3, historique ATLAS-005 | Portées, non résolues ici. |
| D3 chronologie REF_UNRESOLVED / lecture réussie dossier 03 | Portée, non intégralement résolue ; E1-B doit distinguer historique/courant. |
| ATLAS-007 Playwright à froid, six intégrations, quatre C4, C18, tests unitaires hors CI | Réserves rapportées, non rejouées ; baseline et suites à vérifier. |
| Cookies inverse RECETTE→DEV | Non prouvée, isolation à qualifier. |
| Effort UNVERIFIED, facture fournisseur, escalade/délégation LIVE, HTTP S4 | Portées, pas de faux attestation ; estimation ≠ facture. |
| E1 dépendances, versions/format ancien, isolement, seuils et restore | Architecture validée, faisabilité/versions/dimensionnement à prouver ; STOP si cible compromise. |
| E4 administration, transition et disponibilité deuxième compte | NON OBSERVÉ / NOT RUN ; dépend de GO distincts. |

Pas de classement arbitraire des réserves historiques à la sortie E. Identifier exit et responsable en revue intégrée. Correction hors périmètre nécessite requalification.

### 5.1 Arbitrage Morris — preuves proportionnées et campagne RECETTE E1

Cible maintenue, répartition de la preuve ajustée. Pas de livraison RECETTE intermédiaire E1-A. Cursor corrige les écarts réels et apporte les preuves techniques discriminantes (PG, scripts, extracteur réel, fixtures fiables, CI canonique, navigateur ciblé ; LIVE borné si utile pour lever une incertitude). Les invariants sécurité/isolation, cohérence transactionnelle, suppression/restauration, drainage et non-régression ne sont pas des réserves métier à transférer ; une fonctionnalité manquante ou erronée doit être corrigée. Ne pas multiplier les tours LIVE ni imposer un parcours artificiel pour simuler l'usage de Morris. Documenter les limites et NOT RUN précis. Arbitrage Morris après revue du candidat consolidé : un seul prochain mandat E1-B avec phase 1 de corrections résiduelles A, gate technique interne obligatoire E-ANO-001..005 (et correction des défauts de couverture/ownership démontrés 006/007), puis phase 2 continuité cognitive §4.4–4.5 du dossier et phase 3 qualification complète A+B. STOP avant B si invariants d'entrée non établis ; ne pas reporter défaut structurel en recette. Aucun tour artificiel répété. Fin B : candidat DEV source publié sous mandat borné et revue indépendante, puis GO distinct livraison RECETTE A+B ; réception de l'ensemble par Morris, pas par Cursor. Pas d'export JSON DB, dump ni fichier métier publié ; si besoin ultérieur, GO et extraction bornée.

Campagne Morris + ChatGPT après livraison RECETTE E1, sans prétendre qu'elle a déjà eu lieu (toutes lignes NOT RUN) :

| ID | Scénario métier et oracle | Couvre | Etat / responsable |
| --- | --- | --- | --- |
| E1-REC-01 | Compositeur SAS : joindre plusieurs fichiers, retirer un avant envoi, pièce seule, invalide explicite sans perte du reste ; création projet et source durable sans duplication avec provenance | A01–03/07 | NOT RUN — Morris + ChatGPT |
| E1-REC-02 | Travail : joindre jusqu'à dix documents compatibles, PDF >50 pages, parcours du fil, onglets, types/pictos, aperçu téléchargement et exactitude de contenu ; délais raisonnables, traitement/reprise et erreurs lisibles | A04–09 | NOT RUN — Morris + ChatGPT |
| E1-REC-03 | Echantillons réels multiformats dont Office anciens et modernes, OpenDocument, tableur, texte/code atypique, PDF scan et images ; synthèse croisée, cellules/pages/diapos/visuels et couverture honnête | A04–08, B03 | NOT RUN — Morris + ChatGPT |
| E1-REC-04 | Source au titre peu informatif, exigence utile plus tard après échanges et reload (ordre de grandeur ~40 messages si utile, pas une boucle artificielle) ; Nora retrouve l'information spontanément, distingue index/inventaire, nouvelle lecture et trace historique ; activité corrélée | B01–03 | NOT RUN — Morris + ChatGPT |
| E1-REC-05 | Transcription de réunion : enrichir sujet, points ouverts/acquis, nouveau sujet si justifié, dédupliquer ; décision confirmée via autorité applicable, recommandation/rapport distincts, contenu hostile ne crée pas de mandat | B04–05 | NOT RUN — Morris + ChatGPT |
| E1-REC-06 | Supprimer une source ; contrôler absence de lecture/recherche/preview/download après reload ; documents Nora, sujets et décisions produits historiquement conservés ; aucun réemploi du fichier ; suppression logicielle active ≠ effacement physique de tous backups/fournisseurs | A10, B06 | NOT RUN — Morris + ChatGPT |
| E1-REC-07 | Activité et FinOps : distinguer inventaire/lectures effectives, coût estimé/usage attesté, modèle et effort ; cohérence de la restitution même en traitement partiel, failures et reprise ; latence ressentie | A11, B07 | NOT RUN — Morris + ChatGPT |
| E1-REC-08 | Non-régression des usages principaux SAS/Travail, D4/Git, journal, D8, cycle et bibliothèque ; retour sur UX mineures découvertes, décision de réception E1 avec réserves résiduelles explicites | A+B, E2 si finition seule | NOT RUN — Morris + ChatGPT |

Le mandat E1-B devra actualiser la matrice des preuves, préparer jeux de données non sensibles et préciser l'identité RECETTE ; les scénarios peuvent être regroupés selon usage naturel, sans supprimer les oracles. Un incident ou défaut fonctionnel révélé en RECETTE reste un défaut à corriger selon gravité, pas une acceptation automatique.

## 6. Suivi administratif E4-CONFIG

| Gate | Etat | Preuve / décision |
| --- | --- | --- |
| Inventaire d'Apps, droits/callbacks/installation DEV & RECETTE | NON OBSERVÉ | Lecture administrative ; aucun secret dans registre |
| Choix transfert/création, organisation SFIA, repli | TO ARBITRATE après inventaire | GO Morris distinct |
| Configuration DEV | NOT RUN | Manifeste App/lane non secret, permissions et visibilité |
| Qualification DEV avec E4 | NOT RUN | Deux identités indépendantes et REAL |
| Transition RECETTE | NOT RUN | GO distinct, backup et repli |
| STABLE | NOT AVAILABLE | Hors réalisation, pas de provision |

## 7. Checkpoints et maintenance

| Date Europe/Paris | Checkpoint / source primaire | Etat et suite |
| --- | --- | --- |
| 27/12/2026 | Diagnostic E FULL commit 814d9bf54f7d51a84b3a796472c9883c01230e66 | Diagnostic complete, aucun changement |
| 27/12/2026 | Validation fonctionnelle/UX E1–E4, docs @a4ab3b645a17425b716af77b1285f175c1d8430e | VALIDATED SPEC, aucun build |
| 27/12/2026 | Validation E-TECH-01..12 et six mandats + E4-CONFIG, no Figma ; dossier et suivi consolidés | READY FOR E1-A MANDATE PREPARATION — checkpoint historique |
| 27/12/2026 | Premier candidat E1-A `e15b1a921b5fed66bb607f69ec858398553a90e9`, handoff `6701d3f7a024f976b413900aebf8d4de3272b1d5` (rapport 23:05 CET) | DEV publié et servi selon rapport ; CI 39/39 ; E1-A PARTIAL — NOT ACCEPTED |
| 27/12/2026 | Revue statique ChatGPT et arbitrage Morris dans le chat | Consolidation E1-A autorisée ; E-ANO-001..007 ; RECETTE E1 après A+B, campagne E1-REC-01..08 ; pas de DB export ni intégration |

| 27/12/2026 | Candidat consolidé `1ac4e9220a59d3d0c9d950dca3f03447e56cf821` / handoff `9059461fad11a29b004284cc98fce40e03e4faf2` ; CI 42/42 rapportée | Revue statique : avancée A, restes bloquants 001–005, 006–007 partiels ; FULL incomplet ; RECETTE inchangée rapportée. |
| 27/12/2026 | Arbitrage Morris après revue indépendante | GO consolidation documentaire et préparation mandat unique E1-B avec phase 1 A conditionnelle ; huit campagnes maintenues NOT RUN ; pas de réception ni promotion. |

Après chaque réalisation, mettre à jour §2/2.1 (macro, identités/gates), §3 (résultats/preuves), §4 (anomalies et retests), §5 (réserves et exit) et §7 (checkpoint). Relecture Git handoff FULL et diff/provenance avant recommandation, pas de fabrication de statut. Le registre n'est pas un mandat permanent d'écriture. Gates livraison RECETTE, réception, intégration et sortie ML5 distincts.

**NEXT : mandat unique E1-B — phase 1 consolidation résiduelle A avec STOP si gate non conforme, phase 2 continuité cognitive, phase 3 candidat DEV publié et revue indépendante. Livraison RECETTE E1 A+B après GO Morris distinct ; E1-REC-01..08 NOT RUN, réception et intégration distinctes. E1-A NOT ACCEPTED ; E1-B NOT STARTED ; ML5 OPEN.**
