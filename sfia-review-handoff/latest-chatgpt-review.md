# Review Pack FULL — ML5 Macro-lot E — diagnostic technique préalable au dossier d'architecture

Date : 2026-12-27 18:15 Europe/Paris
Mandat : SFIA STUDIO NEXT — ML5 — MACRO-LOT E — DIAGNOSTIC TECHNIQUE PRÉALABLE AU DOSSIER D'ARCHITECTURE
Profil : Critical
Typologie : EVOL
Cycle principal : C06 — Architecture technique
Cycles supports : C04 — UX/UI ; C10 — Sécurité / RSSI
Processus : SFIA v2.6
Review Pack : FULL
Review Handoff : required / publish-in-cycle
Review pack réinitialisé au début du cycle : oui

Posture : Cursor investigateur uniquement. Aucune architecture cible, aucun contrat d'implémentation, aucune correction, aucune dépendance nouvelle, aucune modification GitHub App.

Instruction ChatGPT : consulter depuis Git la branche sfia/review-handoff et sfia-review-handoff/latest-chatgpt-review.md avant toute synthèse.

## 1. Mandat et périmètre

Diagnostiquer l'existant Next pour fournir à ChatGPT et Morris la matière du dossier d'architecture E. Quatre axes : E1 pièces jointes et sources importées ; E2 finition UX/UI ; E3 identité GitHub affichée ; E4 GitHub App publique multi-utilisateurs.

Hors mandat : cadrage définitif, arbitrage fonctionnel, architecture cible, implémentation, CI nouvelle, LIVE/REAL nouveaux, mutation runtime/DB.

## 2. Git Truth

- Dépôt : `mcleland147/sfia-workspace`
- Remote : `https://github.com/mcleland147/sfia-workspace.git`
- Worktree d'exécution : `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-d`
- Branche locale : `fix/next-ml5-consolidation-d`
- HEAD local : `2ff9e04222d646332f88e7ed6da1057d7bddeb03`
- `origin/main` : `dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de` (PR #717)
- Parent 2 du merge : `2ff9e04222d646332f88e7ed6da1057d7bddeb03`
- Arbre web HEAD et main : `6e747679a8d13a580749dde7219417c583fdbf22`
- `git status --short` : `?? .tmp-sfia-review/` uniquement
- staged / unstaged projet : aucun
- Worktree principal `/Users/morris/Projects/sfia-workspace` : divergé et sale, non modifié
- Snapshot diagnostiqué : code Next identique entre HEAD D et `origin/main` (même arbre web). Sources documentaires lues dans le worktree D, dont le contenu Next correspond au merge.
- Handoff d'entrée : `8b4561e8ebd8a82b65fd83cd69591af28dfd5abf` blob `7df9eef8ac26450bbeabec49dddd4071dbb5a16f`
- Aucun commit projet

Worktrees nombreux existent ; seuls D, RECETTE `sfia-wt-recette-f54069d32` et handoff ont été observés pour identité. Les autres n'ont pas été modifiés.

## 3. Sources consultées

Méthode v2.6, ref worktree D / objets Git :
- `method/sfia-fast-track/core/sfia-cycle-routing-guide.md` — routage
- `prompts/templates/sfia-cycle-execution-template.md` — §9 rapport, handoff
- `method/sfia-fast-track/core/sfia-chatgpt-cursor-operating-model.md` — posture
- `method/sfia-fast-track/core/sfia-rules-and-guardrails.md` — garde-fous
- `method/sfia-fast-track/checklists/sfia-validation-checklist.md` — sortie
- `docs/foundation/sfia-engineering-principles.md` — principes
- `docs/architecture/sfia-repository-blueprint.md` — blueprint
- `docs/architecture/2026-06-27-sfia-decision-engine.md` — moteur de décision
- CKC C06 `method/sfia-fast-track/documentation/capitalization/cycle-knowledge-contracts/pilots/03-architecture-technique.md` — candidate, sans autorité d'exécution ; options multiples, pas d'implémentation

Next :
- `governance/SEF.md`, `roadmap.md` checkpoint D réception, `product-naming-conventions.md`
- ENV-01 blob `5d5fa3e50b10060bf9161bac5d22e6650819c477`
- versioning blob `8bc93e0fafac0f981c446e978a37f5f93d183875`
- décisions 2026-12-05, 06, 12, 16 dont compléments 17/12
- `cadrage/vision-cible/README.md` — vision, pas architecture validée
- specs R2 accès, SAS, conduite Nora, connaissance, décisions, Git, FinOps
- `architecture-technique/conducteur-cognitif-et-production-nora.md` notes 13–18/12
- UX `espace-projet-interaction-pilote-nora.md`, `integration-git-ux-ml4.md`
- `construction/delivery-history.md`
- doctrine v3 `projects/sfia-studio/sfia-v3-framing/30`, `33`, `34`, `35` — doctrine Studio v3, runtime v3 NON ADOPTED ; utilisée comme contrainte de provenance, pas comme runtime Next

Handoff D relu avant investigation.

## 4. Environnements et limites d'observation

Observé sans mutation :
- DEV `:3100` BUILD_ID `tthNxCqGj_cb5ZeIvFIK0`, cwd worktree D, login 200
- RECETTE `:3200` BUILD_ID `N89uatYhPfyfysTE5FbWT`, worktree `sfia-wt-recette-f54069d32` HEAD `d1b97dbc4`, arbre web identique, login 200
- CI `:5436` à l'écoute ; aucune CI relancée
- Schéma 033 non rejoué ; identité runtime D déjà livrée

RECETTE non inspectée visuellement au-delà du login. Aucun tour Nora. Aucun rebuild/restart.

Inspection DEV non mutante : Travail 1920, Documents 1280, Journal 1280, Travail 768 et 390. Zoom 200 % NON OBSERVÉ. Captures : `.tmp-sfia-review/captures/`.

NO RELEASE. STABLE NOT AVAILABLE. Version technique `0.0.0-dev`.

## 5. Diagnostic E1 — pièces jointes et sources importées

### Fonctionnement actuel

Le compositeur unique `NoraSharedComposer` sert SAS (`variant="prep"`) et Travail (`variant="travail"`). Le `+` visible est décoratif : `span.fig-travail-composer-plus`, `aria-hidden`, sans `input[type=file]`. Runtime DEV Travail : `fileInputs=0`, `plus=true`.

Pièces déjà présentes, distinctes d'un import fichier Pilote :
- puce dossier D8 `dossierAttachment` en Travail seulement, retirable avant envoi (`dossier-composer-attachment.ts`)
- dictation audio (`ComposerDictationControl`)
- captures D8 PNG/JPEG base64, plafond 2 Mo (`evidence-captures.ts`)

Transport : `POST /api/preparations/[preparationId]/messages` avec `content`, `clientTurnKey`, optionnel `realizationAttachment`. Pas de route projet dédiée. SAS n'envoie pas `realizationAttachment`.

Création de projet : `createProjectCommand` rattache `conversations` et `documents` au `projectId`. Pas de table de fichiers importés à transférer.

### Traitement documentaire réutilisable

- PDF : `pdfjs-dist` ^4.10.38 ; `extractPdfText` ; limites `DEFAULT_PDF_READ_LIMITS` maxBytes 8_000_000, maxPages 80 ; refus `ENCRYPTED`, `SCANNED_NO_TEXT`, `DECOMPRESS_BUDGET_EXCEEDED`, `TOO_LARGE`
- Vision ponctuelle : `document-vision-punctual.ts`, `store: false`, flag `SFIA_DOCUMENT_VISION_PUNCTUAL`
- Visionneuse : `PdfViewer.tsx`, jeton `/api/web/pdf-viewer/[viewerToken]`
- Lecture progressive : `text-read-window.ts`, budgets de consultation
- Outils Nora : `read_project_document_revision`, `read_git_file`, `read_git_pdf`, WEB PDF, D8 workspace
- Documents D4 : markdown en `document_revisions.content_markdown`
- Aucune dépendance npm docx/pptx/xlsx/csv/OCR

Qualification des formats demandés — liste à qualifier, pas un support déclaré :

| Format | Extraction texte | Structure | Visuel | OCR | État actuel |
| --- | --- | --- | --- | --- | --- |
| PDF | oui, pdfjs, Git/WEB | pages | vision ponctuelle optionnelle | non, scan sans texte refusé | supporté sous plafonds |
| DOCX | absent | absent | absent | absent | non supporté |
| PPTX | absent | absent | absent | absent | non supporté |
| XLSX | absent | absent | absent | absent | non supporté |
| CSV | absent comme parseur dédié | absent | n/a | n/a | non supporté comme source importée |
| TXT / Markdown | possible seulement si déjà document D4, Git ou WEB | faible | n/a | n/a | pas d'import conversationnel |
| Images usuelles | non comme pièce jointe | n/a | vision PDF/Git ponctuelle ; captures D8 | non | pas d'import conversationnel |
| Fichiers protégés / malformés | PDF chiffré refusé | — | — | — | autres formats non admis |

### Persistance et cycle de vie

Tables utiles : `documents`, `document_revisions`, `knowledge_*`, `messages`, `nora_activity_events`, `derived_embedding_chunks`, `provider_usage_observations`. Aucune table binaire d'import Pilote.

Stockage durable = PostgreSQL. Fichiers : captures D8 sur disque ; PDF WEB en mémoire de session. Sauvegarde actuelle = dump PG ; les originaux importés n'existent pas encore.

Cycle de vie import / disponibilité / consultation / réutilisation / remplacement / retrait / suppression / historique / références citées / transfert SAS / archivage projet : non implémenté pour des fichiers joints.

### Frontières

Encodé aujourd'hui : document Nora D4 ; connaissance Journal ; publication Git ; preuve de consultation par outil exécuté ; rattachement Git contextuel. Absent : source importée durable distincte. Un texte de fichier, s'il était admis, devrait rester une donnée, jamais une autorité — aligné doctrine 33.

### Sécurité et FinOps

Contrôles existants réutilisables : session, `ownerPilotId`, plafonds PDF, viewer token non suffisant seul, isolation dictation. Absents pour upload : validation MIME/taille d'import, zip bomb hors logs Actions, antivirus, politique de conservation fournisseur pour fichiers Pilote.

FinOps : ledger unique `provider_usage_observations`. Pas d'opération FinOps dédiée « import fichier ».

### Options non arbitrées — conservation

1. Originaux en PostgreSQL bytea / large object — simple sauvegarde dump, coût volume.
2. Originaux sur filesystem hors Git, métadonnées PG — dump DB insuffisant seul.
3. Originaux éphémères + texte extrait durable — moins de secrets au repos, perte de relecture fidèle.
4. Extraction à la demande sans persistance d'original — réversible, faible continuité.

Aucune option n'est retenue.

## 6. Diagnostic E2 — finition UX/UI

Identité visuelle actuelle observée : rail sombre, surfaces projet, compositeur, Journal à onglets.

### Responsive

Code : shell `100dvh` + `overflow: hidden` ; rail 246 px ; Travail grille deux colonnes puis empilement ≤1100 px ; Journal viewer `min-width: 784px` ; hero exécution titre `height: 40px; overflow: hidden`.

Runtime DEV :
- 1920 Travail : pas de débordement horizontal ; `+` décoratif ; compte « Pilote »
- 1280 Documents : bibliothèque D4 vide, pas d'onglets, pas de débordement
- 1280 Journal : onglets Sujets / Décisions, soulignement actif, recherche
- 768 Travail : rail encore visible ; contexte projet empilé sous le compositeur ; pas de débordement horizontal
- 390 Travail : rail masqué ; bandeau `Portefeuille Travail Projet Journal Trajectoire` ; Documents Nora / Sources Git / Exécution / Résultats absents du bandeau ; contexte empilé

Zoom 200 % NON OBSERVÉ.

### Rail gauche

Pas de bibliothèque d'icônes. Glyphes Unicode dans `railNavGlyph` et liens directs : Travail `◉`, Projet `▦`, Journal `▤`, Trajectoire `◇`, Documents `▤`, Git `◇`, Exécution `▷`, Résultats `▦`. Doublons Journal/Documents et Projet/Résultats. Runtime confirme ces glyphes.

### Rail droit

Inspecteur inline `travail-aside-inspector` : En bref, cycle, trajectoire, consultations récentes, points à clarifier. Abréviations : `recentItemGlyph()` dans `project-recent-consultation.ts` — bilan → `Bil`, document → `Doc`, etc. Pas de miniatures image. Projet D observé : aucune consultation récente, donc `Bil` non revu en runtime sur cet écran.

### Journal

`ProjectJournal` onglets `journal-tab-subjects` / `journal-tab-decisions`, recherche client. Filtre Points ouverts sur Sujets seulement. Pas de filtre par type de décision. `human_decisions.kind` texte libre, libellés dans `journal-editorial.ts`. Route `/journal/search` présente, non appelée par l'UI.

### Autres surfaces

Portefeuille, Projet, Git, Trajectoire, Exécution, Résultats, Paramètres : revue code proportionnée. Écart mobile Accès directs observé. Documents : pas d'onglets Sources importées.

### Constats classés

| Constat | Source | Nature | Impact | Priorité proposée, non décidée |
| --- | --- | --- | --- | --- |
| `+` compositeur non fonctionnel | runtime + code | fonctionnel E1 | pas d'import | haute si E1 retenu |
| Documents sans onglets | runtime | écart vs intention UX Morris | Sources importées invisibles | haute si E1 retenu |
| Identité « Pilote » | runtime | E3 | identité réelle absente | moyenne |
| Bandeau 390 sans Accès directs | runtime | fonctionnel navigation | Documents/Git inatteignables depuis le bandeau | moyenne |
| Glyphes rail dupliqués | runtime + code | finition | reconnaissance | basse |
| `Bil` / `Doc` | code | finition | lisibilité type | basse |
| Journal sans filtre type | code + runtime | finition / fonctionnel léger | recherche décisions | basse |
| Viewer Journal 784 px | code | risque responsive | NON OBSERVÉ en overflow | à qualifier |
| Zoom 200 % | doc UX | réserve historique | a11y | à qualifier |

## 7. Diagnostic E3 — identité utilisateur GitHub

Better Auth GitHub OAuth Studio : `src/lib/auth.ts`, scopes dépôt absents. Provision : `ensurePilotForAuthUser` mappe `accounts.accountId` numérique vers `pilots.github_user_id`. `displayName` initial = `users.name` ou email ou `"Pilote"`. Pas de resynchronisation ensuite.

Stocké : `pilots.display_name`, `users.name`, `users.image` (jamais lu par l'UI), `integration_authorizations.account_login` après connexion App.

`GET /api/portfolio` expose `session.displayName` ; le portefeuille ne l'affiche pas.

Origine du libellé générique observé : `StudioShell.tsx` lignes 440 et 494, texte dur « Pilote », monogramme « P ». Runtime DEV confirme « P / Pilote / Connecté ». Les bulles de conversation utilisent aussi le rôle « Pilote », distinct du nom de compte.

Faisabilité technique, non décidée : afficher `displayName` déjà projeté ; ou login App `accountLogin` ; avatar `users.image` si URL présente. Fallback nécessaire. Ne pas recréer de PilotId. Login GitHub changeant : l'id numérique reste la clé.

Utilisateurs DEV de test : libellés « Pilote A/B (DEV) » sur l'entrée, hors session GitHub réelle.

## 8. Diagnostic E4 — GitHub App publique et multi-utilisateurs

Deux piles distinctes :
- D1 login Studio : `GITHUB_CLIENT_ID/SECRET`
- D9 App user-to-server : `GITHUB_APP_*`, tokens scellés `INTEGRATION_TOKEN_ENCRYPTION_KEY`

Données déjà multi-Pilotes : `integration_authorizations` une CONNECTED par pilote×provider ; `authorized_repositories` par pilote ; lectures REAL par jeton utilisateur uniquement.

Couplage mono-opérateur dans le code, identifiants non secrets :
- `GITHUB_APP_LANE_PROFILES.DEV` appId `5670639`, installation `179935689`, owner `mcleland147`, repo `mcleland147/chantiers360`, callback `127.0.0.1:3100`
- RECETTE appId `5677465`, installation `180092114`, même owner/repo, callback `:3200`
- `assertGitHubAppEnvMatchesLane` exige App ID et installation ID égaux au profil
- lanes autorisées : DEV et RECETTE seulement
- commentaire source : allowlist sandbox encore mono-repo `chantiers360`

Décision 16/12 : plus d'allowlist READ/WRITE comme gate d'autorité. Code : `GITHUB_APP_ALLOWED_REPOS` / `WRITE_ALLOWED_REPOS` encore parsés ; `isFullNameAllowed` non appliqué sur les chemins produit. RECETTE conserve la clé d'env `GITHUB_APP_WRITE_ALLOWED_REPOS`. Écart documentation/code à traiter en conception, pas corrigé ici.

Connexion D9 : identité OAuth App doit égaler `pilots.githubUserId`. Inventaire = installations visibles de l'App pour cet utilisateur. `installationId` persisté = première installation ; liste complète dans `metadataJson.installationIds`.

Disconnect : révocation locale ; pas de révocation distante GitHub observée dans le service.

Restrictions de qualification légitimes : provider scripted en tests ; D6/D7 ; retrait live d'inventaire ; rattachement projet non gate (17/12).

Bloqueurs d'une App publique, factuels :
- identité App et installation figées par lane dans le source
- callbacks loopback figés
- owner attendu `mcleland147`
- pas de lane STABLE
- admin GitHub App (visibilité, installations org, Marketplace) NON OBSERVÉ

Prérequis à qualifier plus tard, non exécutés : App installable par comptes tiers ; installations multiples ; org ; sélection dynamique ; autorisations séparées ; révocation/désinstallation ; callbacks de déploiement ; conservation des intégrations historiques ; preuve à deux comptes indépendants, accès croisé interdit, révocation.

Aucun essai REAL ce cycle. Paramètres d'administration GitHub NON OBSERVÉS.

Noms d'env inventoriés sans valeurs : voir clés DEV/RECETTE listées en investigation ; secrets non exportés.

## 9. Impacts et dépendances

Chemin critique probable, non décidé :
- E4 conditionne l'usage multi-comptes de Git et donc toute source Git liée à E1
- E1 dépend du compositeur, du transport de tour, de D4/PDF existants, du ledger, de l'isolation Pilote
- E3 est surtout présentation + projection session, faible couplage E1/E4 sauf si l'avatar/login App est choisi comme source
- E2 onglets Documents dépend de la frontière E1 Documents Nora / Sources importées
- E2 rail/responsive peut avancer sans E1/E4

Impacts : API messages, schéma, stockage binaire, UI compositeur et Documents, outils Nora, FinOps, OAuth/App, tests PG et navigateur.

## 10. Options techniques non arbitrées

E1 conservation : §5.
E1 extraction : réutiliser pdfjs ; ajouter parseurs Office ; ou extraction fournisseur ponctuelle déjà esquissée pour PDF/image. Chaque option a un coût FinOps et un risque de contenu non fiable.
E3 : afficher `displayName` ; afficher login GitHub ; afficher les deux ; garder le rôle « Pilote » dans le fil.
E4 : App unique publique multi-installations ; Apps séparées par environnement ; conserver l'App actuelle privée et ajouter une App publique. Callbacks et secrets par lane.
E2 : réutiliser onglets Journal ; glyphes actuels ou jeu d'icônes déjà absent.

Aucune option n'est une décision.

## 11. Questions de conception

1. Un fichier joint au tour est-il éphémère, ou devient-il une source importée durable ?
2. Les originaux sont-ils conservés, et où, avec quelle sauvegarde ?
3. Quels formats sont dans le premier contrat, et que faire des formats refusés ?
4. Nora lit-elle une source importée seulement via outil gouverné, jamais par injection automatique à chaque tour ?
5. Les onglets Documents Nora / Sources importées existent-ils aussi dans le SAS ?
6. Que devient une source citée après retrait ou suppression ?
7. L'identité affichée est-elle le nom GitHub, le login, l'avatar, ou une combinaison, avec quel fallback ?
8. Le rôle « Pilote » reste-t-il dans le fil et le Journal ?
9. L'App E4 est-elle la même App rendue publique, ou une App distincte par environnement ?
10. Comment migrer les installations `mcleland147` existantes sans casser DEV/RECETTE ?
11. Quelle preuve minimale à deux comptes GitHub indépendants avant tout REAL ?
12. Le bandeau mobile doit-il exposer les Accès directs ?

## 12. Matrice de qualification future

| Scénario | Statut ce cycle |
| --- | --- |
| Import nominal PDF puis lecture Nora | NOT RUN |
| Import DOCX/XLSX/image | NOT RUN |
| Fichier trop gros / chiffré / malformé | NOT RUN |
| Retrait avant envoi, doublon, interruption | NOT RUN |
| Persistance après rechargement | NOT RUN |
| Transfert SAS → projet | NOT RUN pour fichiers ; documents D4 déjà transférés en code |
| Isolation inter-Pilotes sur source importée | NOT RUN |
| Texte de fichier non traité comme mandat | NOT RUN |
| Onglets Documents | NOT RUN — absents |
| Responsive 1280/768/390 | OBSERVÉ partiellement DEV, sans zoom 200 % |
| Affichage identité GitHub | NOT RUN — UI montre « Pilote » |
| Connexion App second compte | NOT RUN — non autorisé |
| Accès croisé interdit / révocation | NOT RUN |
| Non-régression A–D | preuves D existantes ; pas de rejeu ce cycle |
| Nora LIVE / GitHub REAL nouveaux | non autorisés |

## 13. Réserves et risques

Réserves A–D préservées, interactions E seulement :
- ATLAS-011 OPEN : réconciliation historique, distincte d'un import fichier
- ATLAS-018 : effets incertains, pertinent si import/effet
- D3 chronologie : restitution Git, pas E1
- ATLAS-007 Playwright FAIL
- 14 unitaires hors CI
- cookies inverse RECETTE→DEV non prouvés
- effort UNVERIFIED
- D1 REAL REMOVED sous intégration connectée non isolé
- FinOps ledger unique à préserver si extraction facturable

Risques E : contenu non fiable ; fuite inter-Pilotes ; secrets dans fichiers ; explosion zip/PDF ; App encore liée au compte Morris ; confusion document Nora / source importée.

## 14. Contrôle de non-mutation

- Aucun fichier projet modifié
- Aucun commit projet
- DEV/RECETTE non reconstruits ni redémarrés
- BUILD_ID inchangés
- Aucune écriture DB
- Aucun tour Nora
- GitHub App non modifiée
- Seuls `.tmp-sfia-review/` et captures locales

Git Truth final : HEAD `2ff9e0422`, `origin/main` `dddf3fcb`, arbre web `6e747679`, status uniquement `.tmp-sfia-review/`.

## 15. Verdict

MACRO-LOT E DIAGNOSTIC COMPLETE —
READY FOR CHATGPT/MORRIS ARCHITECTURE DESIGN.

MACRO-LOT A INTEGRATED.
MACRO-LOT B INTEGRATED.
MACRO-LOT C INTEGRATED WITH CARRIED RESERVES.
MACRO-LOT D INTEGRATED WITH CARRIED RESERVES.
MACRO-LOT E IN DIAGNOSTIC.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.

Ce verdict n'est ni une architecture validée, ni READY FOR BUILD, ni une autorisation d'implémentation.
