# SFIA Studio Next — Macro-lot E : suivi des travaux et anomalies

Date d'ouverture et checkpoint initial : 27/12/2026 — Europe/Paris.  
**Cadrage VALIDATED SPEC — E NOT STARTED / NOT IMPLEMENTED / NOT ACCEPTED — NO BUILD GO.** Prochaine décision : GO Morris pour préparer le mandat E1-A (préparer ≠ exécuter).

Registre vivant macro/micro : trajectoire, avancement, couverture, preuves, anomalies, réserves et gates. Le [dossier d'architecture](dossier-architecture.md) reste la seule référence de conception. Morris décide, ChatGPT revoit/consolide et Cursor réalise sous mandat SFIA v2.6 ; E4-CONFIG relève de Morris + ChatGPT. Un changement de cible requiert un arbitrage, pas une simple mise à jour du suivi.

## 1. Références et baseline

- `main@dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de` (merge D PR #717), arbre web `6e747679a8d13a580749dde7219417c583fdbf22`. [Git](https://github.com/mcleland147/sfia-workspace/commit/dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de), [SEF](../../../governance/SEF.md), [Roadmap](../../../governance/roadmap.md) (checkpoint D historique, merge vérifié).
- Diagnostic [Review Pack FULL E](https://github.com/mcleland147/sfia-workspace/blob/814d9bf54f7d51a84b3a796472c9883c01230e66/sfia-review-handoff/latest-chatgpt-review.md) commit 814d9bf54f7d51a84b3a796472c9883c01230e66, blob c2bbcf1ff427146f631d558d689097eff72e74d1 : C06 Critical supports C04/C10, sans mutation ni nouveau LIVE/REAL.
- Baseline diagnostiquée DEV :3100 build tthNxCqGj_cb5ZeIvFIK0, RECETTE :3200 build N89uatYhPfyfysTE5FbWT ; schéma 033, CI :5436 (D historique : 37/37 + build + 2/2 navigateur). Etat local/runtime actuels NON OBSERVÉS directement par ChatGPT ; revérifier au mandat. Worktree opérateur principal historiquement sale/divergé, ne pas synchroniser sans autorité.
- Branche documentaire `docs/next-ml5-consolidation-e`, HEAD d'entrée `a4ab3b645a17425b716af77b1285f175c1d8430e`, dossier initial blob `78e75ac8b297656c0c119719074989ff4d7dded2`. Le dossier consolidé et ce registre appartiennent au même commit documentaire. Aucune branche technique/mandat créé ici.
- A/B intégrés, C/D intégrés avec réserves. N07 CLOSED WITH CARRIED RESERVES ; N08 ACCEPTED WITH CARRIED RESERVES ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## 2. Vue macro : trajectoire et gates

| Ensemble | Dépendance / résultat | Conception | Exécution | Preuve / réception |
| --- | --- | --- | --- | --- |
| E1-A — Importation et lecture | Source durable, import et lecture dans SAS/Travail, bibliothèque et suppression | VALIDATED SPEC | GO préparation attendu | NOT RUN / NOT ACCEPTED |
| E1-B — Continuité cognitive | E1-A ; index, recherche, réutilisation, capitalisation | VALIDATED SPEC | NOT STARTED | NOT RUN / NOT ACCEPTED |
| E2-A — Finitions UX/UI | E1 stable ; shell, navigation, Journal, portefeuille, repères | VALIDATED SPEC | NOT STARTED | NOT RUN / NOT ACCEPTED |
| E2-B — Compositeur et dictée | E1 + E2-A ; envoi finalisé | VALIDATED SPEC | NOT STARTED | NOT RUN / NOT ACCEPTED |
| E3 — Identité GitHub | Shell E2 ; login/avatar, PilotId intact | VALIDATED SPEC | NOT STARTED | NOT RUN / NOT ACCEPTED |
| E4-CONFIG — Administration GitHub | Morris et ChatGPT ; inventaire, App publique par lane et manifeste | VALIDATED SPEC | NOT STARTED — NON OBSERVÉ | NOT RUN / NOT ACCEPTED |
| E4 — Intégration GitHub ouverte | E3 + E4-CONFIG ; droits dynamiques et deux comptes | VALIDATED SPEC | NOT STARTED | NOT RUN / NOT ACCEPTED |
| Qualification intégrée E | Après tous les ensembles ; non-régression et réserves | DOCUMENTED | NOT STARTED | NOT RUN / NOT ACCEPTED |

**Avancement initial factuel :** 4/4 capacités cadrées fonctionnellement et techniquement ; 0/6 mandats Cursor préparés/ouverts ; 0/6 construits, qualifiés ou réceptionnés ; 0/1 chantier administratif lancé. E1 et E2 ne sont complets qu'après A+B. Aucun pourcentage de réalisation déduit du nombre de sous-lignes.

### 2.1 Identités techniques et gates de livraison

| Ensemble | Base / branche / SHA construction et HEAD | Arbre web / DEV build | CI / preuves | Review Handoff SHA/blob | RECETTE build / réception Morris | PR / merge / CI post-merge |
| --- | --- | --- | --- | --- | --- | --- |
| E1-A | — | — | NOT RUN | — | — / NOT ACCEPTED | — |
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
| E1-A-01 | Compositeur SAS/Travail, sélection multiple et retrait, pièce seule | NOT IMPLEMENTED (E) | DET/PG + BROWSER + LIVE ciblé / NOT RUN |
| E1-A-02 | Staging, admission atomique et idempotence, fichier invalide et reprise | NOT IMPLEMENTED (E) | DET/PG + BROWSER + LIVE ciblé / NOT RUN |
| E1-A-03 | PG bytea, intégrité, provenance et transfert SAS→projet | NOT IMPLEMENTED (E) | DET/PG + BROWSER + LIVE ciblé / NOT RUN |
| E1-A-04 | PDF natif/scan >50 pages, OCR, vision et sécurité worker | NOT IMPLEMENTED (E) | DET/PG + BROWSER + LIVE ciblé / NOT RUN |
| E1-A-05 | DOC/DOCX/ODT, PPT/PPTX/ODP, extraction structurée | NOT IMPLEMENTED (E) | DET/PG + BROWSER + LIVE ciblé / NOT RUN |
| E1-A-06 | XLS/XLSX/ODS/CSV/TSV, feuilles/cellules/formules | NOT IMPLEMENTED (E) | DET/PG + BROWSER + LIVE ciblé / NOT RUN |
| E1-A-07 | Images, texte/code, extensions inconnues, type faux/protégé | NOT IMPLEMENTED (E) | DET/PG + BROWSER + LIVE ciblé / NOT RUN |
| E1-A-08 | Dix documents simultanés, lecture progressive et couverture | NOT IMPLEMENTED (E) | DET/PG + BROWSER + LIVE ciblé / NOT RUN |
| E1-A-09 | Deux onglets, pictogrammes, aperçu/download, liens du fil | NOT IMPLEMENTED (E) | DET/PG + BROWSER + LIVE ciblé / NOT RUN |
| E1-A-10 | Suppression dure, concurrence/reprise, sauvegarde/restauration, isolation | NOT IMPLEMENTED (E) | DET/PG + BROWSER + LIVE ciblé / NOT RUN |
| E1-A-11 | Ledger unique, tests migration base existante/vierge et non-régression D4/D8 | NOT IMPLEMENTED (E) | DET/PG + BROWSER + LIVE ciblé / NOT RUN |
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

### 4.2 Anomalies de réalisation (à renseigner)

**Aucune anomalie de réalisation E observée à ce jour : aucun mandat lancé.**

Attribuer ID stable E-ANO-001 et suivants uniquement à défaut établi. Consigner reproduction/source, environnement & SHA/build, attendu/réel, impact (bloquant/significatif/mineur), responsable et lot, état et action, SHA correction, retest et décision/réserve. Ne jamais publier de payload privé ni fermer sur promesse de correction. Préserver l'historique des anomalies fermées.

| ID | Lot / contrôle | Observation + preuve / identité | Attendu vs réel / impact | Etat / action / responsable | Correction et retest / décision |
| --- | --- | --- | --- | --- | --- |
| — | — | Aucune réalisation nouvelle | — | N/A | — |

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
| 27/12/2026 | Validation E-TECH-01..12 et six mandats + E4-CONFIG, no Figma ; dossier et suivi consolidés | READY FOR E1-A MANDATE PREPARATION — WAITING MORRIS GO |

Après chaque réalisation, mettre à jour §2/2.1 (macro, identités/gates), §3 (résultats/preuves), §4 (anomalies et retests), §5 (réserves et exit) et §7 (checkpoint). Relecture Git handoff FULL et diff/provenance avant recommandation, pas de fabrication de statut. Le registre n'est pas un mandat permanent d'écriture. Gates livraison RECETTE, réception, intégration et sortie ML5 distincts.

**NEXT : attendre GO Morris pour préparer E1-A depuis SFIA v2.6 Git et le dossier validé. Aucun prompt Cursor produit.**
