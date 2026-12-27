# Review Pack FULL — ML5 E1-A consolidation

Date : 2026-12-27 23:35 Europe/Paris
Mandat : SFIA STUDIO NEXT — ML5 — MACRO-LOT E — MANDAT DE CONSOLIDATION E1-A
Profil : Critical
Typologie : EVOL
Cycle principal : C08
Cycles supports : C09, C10
Review Pack : FULL
Review Handoff : required / publish-in-cycle
Review pack réinitialisé au début du cycle : oui

Verdict : E1-A TECHNICAL CONSOLIDATION COMPLETE — DEV CANDIDATE PUBLISHED AND SERVED — READY FOR INDEPENDENT REVIEW — WITH CARRIED QUALIFICATION RESERVES

E1-A n'est pas accepté. E1-B n'est pas commencé.

## 1. Git Truth

Initial :
- Worktree `/Users/morris/Projects/sfia-wt-next-ml5-e1-a`
- Branche `fix/next-ml5-consolidation-e1-a`
- HEAD `e15b1a921b5fed66bb607f69ec858398553a90e9`
- Arbre web `35342d4a44a9ad9decdfb84b4f9b9b7750ca79c8`
- `origin/main` `dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de`
- Dossier architecture blob `f7a81fa53c83166e3216d105611ba3e934c93b2e` @ `7e20acf0ceda6ffc9ee55a02a2f460c4048f4791`
- Suivi blob `684188a38ba3b5de3e9562b7842f8e8f821ba6f5`

Final :
- HEAD local et distant `1ac4e9220a59d3d0c9d950dca3f03447e56cf821`
- Arbre web `73c12a9657eff18865de5d37477826a9be416710`
- Compare : https://github.com/mcleland147/sfia-workspace/compare/e15b1a921b5fed66bb607f69ec858398553a90e9...1ac4e9220a59d3d0c9d950dca3f03447e56cf821
- Worktree principal non modifié

## 2. Environnements

RECETTE inchangée : `:3200` build `N89uatYhPfyfysTE5FbWT`, schéma 033, aucune table `imported_sources`. Aucun rebuild, LIVE ou migration RECETTE.

DEV : `:3100` build `ldIoOhlRoE9JBsauQXelp`, schéma 034, worker `:3410`.
CI : `:5436`, worker `:3411`.

## 3. Anomalies

### E-ANO-001 — Admission atomique et idempotence
Défaut confirmé : résolution avant réservation rejetait les uploads déjà consommés ; admission séquentielle hors transaction.
Correction : binding calculé sur uploads staged ou consumed ; admission transactionnelle ; rejeu idempotent ; compositeur conserve les pièces si l'envoi échoue.
Preuve : CI rejeu consumed ; DEV file-only COMPLETE puis replay idempotentReplay=true, une seule source.
Statut proposé : CORRIGÉ — qualification technique.

### E-ANO-002 — File et reprise
Défaut confirmé : claim de 4 jobs, lease commune, persistance sans fencing de lease.
Correction : claim d'un job, lease renouvelée, drain jusqu'à 32, persistance transactionnelle liée au lease et à extractionVersion.
Preuve : CI lot de 10 sources toutes AVAILABLE.
Statut proposé : CORRIGÉ — qualification technique.

### E-ANO-003 — Suppression et restauration
Défaut confirmé : suppressions séquentielles ; purge staging absente ; registre uniquement en base restaurable.
Correction : suppression transactionnelle ; purge des uploads expirés ; ledger local non-content hors base ; reapplyImportedSourceDeletions.
Preuve : script isolé imported-source-restore-proof.sh → RESTORE_PROOF_OK. DEV delete puis GET 404.
Limite : pas d'effacement physique WAL/backups/fournisseur.
Statut proposé : CORRIGÉ — qualification technique.

### E-ANO-004 — Cycle de vie SAS/projet
Défaut confirmé : deleteOwnedSpace ignorait les nouvelles tables, FK bloquantes.
Correction : purge des sources, originaux, fragments, jobs, liens et uploads du périmètre avant messages/préparations/projets.
Preuve : code + CI isolation de scope. Suppression d'espace complète NOT RUN en navigateur.
Statut proposé : CORRIGÉ — qualification PARTIAL sur le parcours UI de suppression d'espace.

### E-ANO-005 — Isolation worker
Défaut confirmé : inline possible hors fixture ; egress non contrôlé ; ZIP par extension ; CSV par extension.
Correction : inline réservé CI/Vitest ; worker --cap-drop ALL --dns 127.0.0.1 ; détection CSV par contenu texte ; plus de fallback ZIP par extension.
Preuve : worker health ; EGRESS_BLOCKED ; extraction TXT/PDF/DOC/XLSX réelle.
Limite : --dns 127.0.0.1 bloque la résolution de noms ; ce n'est pas une preuve d'absence de tout accès IP direct.
Statut proposé : CORRIGÉ AVEC RÉSERVE D'ISOLEMENT RÉSEAU.

### E-ANO-006 — Extraction et lecture
Défaut confirmé : clipping COMPLETE ; PPT par paragraphes ; lecture hors enveloppe 300 000 ; continuation sans empreinte obligatoire ; test PDF tolérant FAILED.
Correction : couverture honnête ; présentations converties en PDF puis pages vers diapositives ; lecture branchée sur remainingChars ; continuation exige expectedSha256 ; test PDF exige AVAILABLE.
Preuve : unit PDF AVAILABLE COMPLETE ; worker PDF/DOC/XLSX.
NOT RUN : OCR scan dédié, PDF > 50 pages, PPTX réel riche, ODS.
Statut proposé : CORRIGÉ POUR LES DÉFAUTS ÉTABLIS — formats restants à réception RECETTE E1-REC-03.

### E-ANO-007 — Intégration UI/API
Défaut confirmé : UI lisait page.text au lieu de page.excerpt ; retry absent ; scope delete/retry insuffisant ; liens de fil absents.
Correction : excerpt ; bouton reprise ; scope préparation sur lecture/download/preview/delete/retry ; sources listées dans le fil.
Preuve : DEV excerpt 49 caractères ; BROWSER onglets ; delete 404.
Statut proposé : CORRIGÉ — réception UX E1-REC-01/02.

## 4. Fichiers

Créés :
- web/src/domains/imported-sources/deletion-ledger.ts
- web/scripts/imported-source-restore-proof.sh

Modifiés : service imported-sources, extract-pipeline, detect-format, nora-tools, limits, routes imported-sources, conversation service, delete-owned-space, compositeur, conversations, bibliothèque, CI, worker-up, tests, delivery-history.

Diff : 22 files, +806 / -300.

## 5. Tests

- Unit detect/formats : 6/6, PDF AVAILABLE obligatoire
- Restore isolé : PASS
- CI npm run ci:qualify : 42/42, build, navigateur 2/2
- Worker réel : TXT, PDF, DOC, XLSX AVAILABLE COMPLETE
- DEV : admission file-only, replay, excerpt, delete 404
- LIVE Nora : non rejoué

## 6. E1-A-01 à E1-A-11

| ID | Statut consolidation |
| --- | --- |
| E1-A-01 | IMPLEMENTED — réception UX RECETTE |
| E1-A-02 | IMPLEMENTED — replay DEV/CI |
| E1-A-03 | IMPLEMENTED — transfert code ; navigateur NOT RUN |
| E1-A-04 | PARTIAL — PDF natif REAL ; OCR/scan/>50 NOT RUN |
| E1-A-05 | PARTIAL — DOC REAL ; PPTX riche NOT RUN |
| E1-A-06 | PARTIAL — XLSX REAL ; ODS/TSV NOT RUN |
| E1-A-07 | PARTIAL — texte/faux type ; image OCR NOT RUN |
| E1-A-08 | IMPLEMENTED techniquement — 10 sources CI |
| E1-A-09 | IMPLEMENTED — excerpt/retry/fil |
| E1-A-10 | IMPLEMENTED — delete/restore isolé |
| E1-A-11 | IMPLEMENTED — CI 42/42 |

## 7. E1-REC-01 à E1-REC-08

Tous NOT RUN — campagne Morris + ChatGPT après E1-B et livraison RECETTE A+B.

## 8. Réserves

1. OCR/scan, PDF > 50 pages, PPTX riche, ODS, images : NOT RUN.
2. Isolation réseau worker : DNS bloqué, accès IP direct non prouvé impossible.
3. Suppression d'espace UI NOT RUN.
4. Cookies ENV-01 inchangés.
5. E1-B non commencé.
6. Réception métier E1 reportée.

## 9. Recommandation E1-B

Le socle E1-A est techniquement consolidé pour engager E1-B après revue indépendante. E1-B ne doit pas commencer avant cette revue et un GO Morris.

## 10. Instruction ChatGPT obligatoire

Consulter sfia/review-handoff / sfia-review-handoff/latest-chatgpt-review.md, puis le candidat 1ac4e9220a59d3d0c9d950dca3f03447e56cf821. Recommander ou non le GO E1-B. Ne pas réceptionner E1-A ni E1.

MACRO-LOTS A–D INTEGRATED WITH EXISTING CARRIED RESERVES.
E1-A NOT ACCEPTED.
E1-B NOT STARTED.
MACRO-LOT E NOT ACCEPTED.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.
