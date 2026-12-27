# Review Pack FULL — ML5 Macro-lot E1-A — Importation, conservation et lecture des sources importées

Date : 2026-12-27 23:05 Europe/Paris
Mandat : SFIA STUDIO NEXT — ML5 — MACRO-LOT E — FINITION PRODUIT ET OUVERTURE UTILISATEURS — MANDAT D'EXÉCUTION E1-A
Profil : Critical
Typologie : EVOL
Cycle principal : C08 — Delivery / implémentation
Cycles supports : C09 — QA / validation ; C10 — Sécurité / RSSI
Processus : SFIA v2.6
Review Pack : FULL
Review Handoff : required / publish-in-cycle
Review pack réinitialisé au début du cycle : oui

Verdict candidat : READY FOR INDEPENDENT REVIEW — MACRO-LOT E1-A — DEV CANDIDATE PUBLISHED AND SERVED — WITH CARRIED RESERVES

E1-A n'est pas accepté. E1 n'est pas complet. E1-B n'est pas commencé.

## 1. Git Truth Check

- Dépôt : `mcleland147/sfia-workspace`
- Remote : `https://github.com/mcleland147/sfia-workspace.git`
- Worktree d'exécution : `/Users/morris/Projects/sfia-wt-next-ml5-e1-a`
- Branche : `fix/next-ml5-consolidation-e1-a`
- Base : `main@dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de`
- Arbre web de base : `6e747679a8d13a580749dde7219417c583fdbf22`
- HEAD local et distant : `e15b1a921b5fed66bb607f69ec858398553a90e9`
- Arbre web candidat : `35342d4a44a9ad9decdfb84b4f9b9b7750ca79c8`
- Branche absente avant création : oui
- Worktree principal `sfia-workspace` : divergé et sale, non modifié
- Branche documentaire consommée en lecture : `docs/next-ml5-consolidation-e@1d1ac83bdc779ac47fadf344f12b367805a3d928`
- Dossier architecture blob : `f7a81fa53c83166e3216d105611ba3e934c93b2e`
- Suivi blob : `181a92b06b5ed8385c76f346df5d7684f42f534f`
- Diagnostic E : `814d9bf54f7d51a84b3a796472c9883c01230e66` blob `c2bbcf1ff427146f631d558d689097eff72e74d1`
- Push candidat : fast-forward, nouvelle branche, pas de force, pas de PR, pas de merge

Liens :
- Commit : https://github.com/mcleland147/sfia-workspace/commit/e15b1a921b5fed66bb607f69ec858398553a90e9
- Compare : https://github.com/mcleland147/sfia-workspace/compare/dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de...fix/next-ml5-consolidation-e1-a

## 2. Sources lues

Méthode v2.6, gouvernance Next, décisions 12/11, 05/12, 12/12, dossier d'architecture E §§3–5 et 9, suivi E1-A-01 à E1-A-11, diagnostic E. Doctrine v3 utilisée comme contrainte de provenance, runtime v3 non adopté.

## 3. Environnements

Entrée observée :
- DEV `:3100` build `tthNxCqGj_cb5ZeIvFIK0`, PostgreSQL `:5433`, schéma 033, worktree D
- RECETTE `:3200` build `N89uatYhPfyfysTE5FbWT`, PostgreSQL `:5434`, schéma 033, worktree `sfia-wt-recette-f54069d32`
- CI `:5436`

Sortie :
- DEV `:3100` build `ZZcxAyrIqdF4XRGcRnUdT`, worktree E1-A, schéma 034, URL `http://127.0.0.1:3100`
- RECETTE `:3200` build `N89uatYhPfyfysTE5FbWT` rétabli sans rebuild ni migration ; table `imported_sources` absente
- Extraction worker DEV `127.0.0.1:3410` ; CI worker `127.0.0.1:3411`
- Réserve cookies inverse RECETTE→DEV : non levée

Incident d'exploitation : les listeners DEV et RECETTE ont disparu pendant le cycle. RECETTE a été relancée depuis le même worktree, le même build et le même `.env.local`, sans rebuild. Aucune mutation RECETTE.

Sauvegarde DEV avant migration : `/Users/morris/Projects/sfia-recette-backups/dev-pre-ml5-e1a-034-20261227T215837Z.dump`
SHA-256 : `cbd45fe8749c9268853930f4e143e2eeba93108fdd029a8d68bbfa2ca6683020`
Compteurs DEV avant/après migration : préparations 301, projets 259, messages 1177, documents 97, révisions 112. `imported_sources` = 0 juste après migration.

## 4. Résultat utilisateur réalisé

Le bouton `+` du compositeur partagé ouvre une sélection multiple, y compris successive. Chaque pièce est visible et retirable avant envoi. Un message peut partir sans texte si au moins un fichier est admissible. L'upload est multipart ; le tour JSON ne transporte que des références opaques.

Une pièce admise devient une source importée durable, distincte d'un document Nora et d'une pièce D8. La bibliothèque projet expose les onglets Documents Nora / Sources importées. Consultation, téléchargement de l'original et suppression définitive sont disponibles. Nora reçoit un inventaire compact et les outils `list_imported_sources` / `read_imported_source`.

## 5. Architecture as-built

- Staging privé `imported_source_uploads` lié au Pilote, à la préparation et à la session
- Admission dans le tour après `reserveTurnCommand`, empreinte liée aux upload ids et SHA-256
- Originaux `bytea` dans `imported_source_originals`, séparés des métadonnées et fragments
- Jobs PostgreSQL claim/lease ; worker Docker sans DB ni secrets
- Transfert SAS→projet : `imported_sources.project_id` mis à jour dans `createProjectCommand`
- Suppression dure + registre `imported_source_deletions` sans contenu
- Lecture progressive via `text-read-window` 64 000 caractères

Worker : image `sfia-studio-next-extraction:e1a`, LibreOffice, Tesseract fra+eng, poppler, PDF.js, SheetJS CE 0.20.3. Conteneur `--read-only`, tmpfs `/tmp`, no-new-privileges, mémoire 1g, CPU 1.

Limites techniques : 40 Mo / fichier, 20 fichiers / tour, 200 pages PDF import, timeout 120 s. Les plafonds historiques Git/WEB 8 Mo / 80 pages ne sont pas réutilisés comme limites d'import. `extractPdfText` accepte désormais un `limitsOverride` pour le chemin d'import.

## 6. Dépendances qualifiées

| Composant | Version / provenance | Licence | Preuve |
| --- | --- | --- | --- |
| pdfjs-dist | 4.10.38 déjà présent | Apache-2.0 | PDF natif worker AVAILABLE |
| SheetJS CE | 0.20.3 `https://cdn.sheetjs.com/xlsx-0.20.3/xlsx-0.20.3.tgz` | Apache-2.0 | XLSX et XLS AVAILABLE |
| LibreOffice | image Debian bookworm du worker | MPL | RTF, DOC AVAILABLE |
| Tesseract | fra+eng dans l'image | Apache-2.0 | installé ; OCR scan/image non exercé sur fixture dédiée dans ce cycle |
| Node | 24.16.0 hôte ; image node:24-bookworm | — | worker health OK |

Le paquet npm historique `xlsx@0.18.5` n'a pas été utilisé.

## 7. Fichiers créés

- `web/src/db/migrations/034_imported_sources.sql`
- `web/src/domains/imported-sources/{limits,detect-format,extract-pipeline,service,nora-tools}.ts`
- `web/src/app/api/preparations/[preparationId]/imported-sources/**`
- `web/src/components/figma/imported-source-client.ts`
- `web/src/components/imported-sources/{LibraryTabs,ImportedSourcesLibrary}.tsx`
- `web/scripts/extraction-worker.ts`
- `web/scripts/extraction-worker-up.sh`
- `web/extraction/Dockerfile`
- `web/.dockerignore`
- tests unitaires, fixture PDF, test CI imported-sources

## 8. Fichiers modifiés

Compositeur, conversation SAS/Travail, route messages, `postUserMessageAndNora`, politique cognitive, adaptateur Nora, `create-project`, schéma, migration script, CI controls, `pdf-extract-server`, `package.json` / lockfile, `delivery-history.md`.

Diff stat du commit : 40 files, +2590 / −206.

## 9. Matrice formats

| Famille | Lecteur | Fixture | Attendu | Obtenu | Verdict |
| --- | --- | --- | --- | --- | --- |
| Texte sans extension | text-generic | `NOTE` | lecture fidèle | AVAILABLE | PROVEN unit |
| CSV | csv-text | `table.csv` | lignes | AVAILABLE | PROVEN unit |
| PDF natif | pdfjs | `minimal-text.pdf` | page + texte | AVAILABLE `Exigence Atlas page unique` | REAL worker |
| XLSX | SheetJS CE 0.20.3 | `suivi.xlsx` | feuille/cellules | AVAILABLE | REAL worker |
| XLS réel | SheetJS CE 0.20.3 | `e1a.xls` généré par LibreOffice MS Excel 97 | feuille/cellules | AVAILABLE | REAL worker |
| RTF | LibreOffice | `note.rtf` | texte | AVAILABLE | REAL worker |
| DOC réel | LibreOffice | `note.doc` MS Word 97 | texte | AVAILABLE `Exigence DOC Atlas` | REAL worker |
| PPTX synthétique minimal | LibreOffice | pptx artisanal | texte diapositive | PARTIAL vide | PARTIAL |
| Binaire renommé `.txt` | detect-format | MZ | refus | FAILED format non pris en charge | PROVEN |
| OCR scan / image texte | Tesseract | non exercé sur fixture image/scan dédiée | OCR | NOT RUN | RÉSERVE |
| PDF > 50 pages | pdfjs import | non exercé | lecture progressive | NOT RUN | RÉSERVE |
| 10 documents simultanés | pipeline | non exercé | 10 sources | NOT RUN | RÉSERVE |

## 10. Preuves

DETERMINISTIC :
- unit detect/formats : 6/6
- CI `npm run ci:qualify` : 39/39, build production, navigateur 2/2
- migration CI fresh 001→034

REAL :
- worker health
- extraction TXT, RTF, PDF, XLSX, XLS, DOC
- refus binaire déguisé

BROWSER DEV authentifié test-login, pas une preuve OAuth :
- SAS : bouton Ajouter des fichiers visible
- Travail : bouton Ajouter des fichiers visible
- Bibliothèque : onglets Documents Nora / Sources importées

LIVE DEV borné, données synthétiques :
- préparation `prep_03b22914-17c3-4ffd-ba1f-14de8cf4974c`
- tour fichier seul `tcmd_05d581b9-99b5-4821-8f1b-9e35c8973d78` / `op_c59008e1-f6fa-41fe-a0d0-361ddac0d527` COMPLETE
- source `src_a3308df3-fccb-48be-ac46-7ab5508b10c7` AVAILABLE COMPLETE
- tour lecture `tcmd_2d50dbd8-3f14-4228-875b-f6bcda4fb348` / `op_9a146231-3c34-434e-99cf-2634718d076d` COMPLETE
- Nora : inventaire ≠ lecture ; exigence restituée après lecture
- activité : « Lire la note importée pour en extraire l'exigence demandée. »
- modèle demandé/appliqué `gpt-6-luna` ; effort appliqué UNVERIFIED
- contributions observées, détails non additionnés
- OCR local : aucun coût fournisseur
- suppression : inventaire vide, lecture 404, download 404, original absent, registre de suppression = 1

Aucun tour Nora RECETTE.

## 11. Suivi E1-A-01 à E1-A-11

| ID | Attendu | État | Preuve | Réserve |
| --- | --- | --- | --- | --- |
| E1-A-01 | Compositeur SAS/Travail, multiple, retrait, pièce seule | IMPLEMENTED | BROWSER + API file-only | sélection multiple navigateur non filmée fichier par fichier |
| E1-A-02 | Staging, admission, idempotence, invalide, reprise | IMPLEMENTED | CI + API | rejeu ACK perdu non rejoué en LIVE |
| E1-A-03 | PG bytea, provenance, transfert SAS→projet | IMPLEMENTED | migration + create-project | transfert SAS→projet non rejoué en navigateur |
| E1-A-04 | PDF natif/scan >50 pages, OCR, worker | PARTIAL | PDF natif REAL | scan, OCR, >50 pages NOT RUN |
| E1-A-05 | DOC/DOCX/ODT, PPT/PPTX/ODP | PARTIAL | DOC et RTF REAL | PPTX fixture PARTIAL ; ODT/ODP/PPT NOT RUN |
| E1-A-06 | XLS/XLSX/ODS/CSV/TSV | PARTIAL | XLS/XLSX/CSV REAL | ODS/TSV NOT RUN |
| E1-A-07 | Images, texte, extension inconnue, faux type | PARTIAL | texte + faux MIME | image/OCR NOT RUN |
| E1-A-08 | 10 documents, lecture progressive | PARTIAL | lecture 64k disponible | 10 documents NOT RUN |
| E1-A-09 | Onglets, pictogrammes, aperçu, download, fil | IMPLEMENTED | BROWSER onglets | pictogrammes encore textuels DOC/XLS |
| E1-A-10 | Suppression dure, concurrence, restore, isolation | PARTIAL | suppression + 404 + CI isolation | restore isolé non rejoué |
| E1-A-11 | Ledger, migrations, non-régression D4/D8 | IMPLEMENTED | CI 39/39 + FinOps LIVE | réserves historiques A–D conservées |

E1-B-01 à E1-B-07 : NOT IMPLEMENTED par conception.

## 12. Sécurité

Contrôle session + propriété à l'upload, inventaire, lecture, download, preview, suppression. Un identifiant seul ne suffit pas. Worker sans DB. HTML/SVG non rendus comme contenu actif. Contenu importé traité comme donnée. Journalisation sans binaire ni contenu privé dans ce pack.

## 13. Réserves

1. Couverture formats incomplète : OCR scan/image, PDF > 50 pages, PPT/PPTX/ODP, ODT/ODP/ODS, TSV, 10 documents simultanés.
2. Restore isolé et réapplication des suppressions non rejoués sur une base restaurée.
3. Transfert SAS→projet non prouvé en navigateur.
4. Réserve cookies ENV-01 inchangée.
5. Effort appliqué UNVERIFIED ; estimation ≠ facture.
6. PPTX synthétique trop pauvre : extraction partielle.
7. E1-B non commencé.
8. ATLAS-011 OPEN et réserves A–D conservées.

## 14. Conditions de sortie

Revue indépendante ChatGPT, puis arbitrage Morris pour livraison RECETTE. Pas de merge, pas de RECETTE E1-A, pas de release.

## 15. Instruction ChatGPT obligatoire

Avant de répondre à Morris sur ce rapport, ChatGPT doit consulter :
- branche `sfia/review-handoff`
- fichier `sfia-review-handoff/latest-chatgpt-review.md`

Puis consulter directement le candidat E1-A publié `fix/next-ml5-consolidation-e1-a@e15b1a921b5fed66bb607f69ec858398553a90e9` et comparer base, diff, migrations, dépendances et tests. Ne pas se limiter à la synthèse Cursor.

MACRO-LOT A INTEGRATED.
MACRO-LOT B INTEGRATED.
MACRO-LOT C INTEGRATED WITH CARRIED RESERVES.
MACRO-LOT D INTEGRATED WITH CARRIED RESERVES.
MACRO-LOT E1-A NOT ACCEPTED.
MACRO-LOT E1-B NOT STARTED.
MACRO-LOT E NOT ACCEPTED.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.
