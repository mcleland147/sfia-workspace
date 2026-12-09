# SFIA Review Pack FULL — N05 integrated candidate RECETTE — 2026-12-09T12:55:00+01:00

**Verdict Cursor :** N05 INTEGRATED CANDIDATE — RECETTE DELIVERED — READY FOR MORRIS USER QUALIFICATION WITH RESERVES

**GITHUB APP RECETTE ALIGNMENT :** PENDING (non confirmé par Morris dans ce cycle)

**Delivery ID :** 2026-12-09-next-n05-integrated-recette  
**Branche locale (non poussée) :** `integration/next-n05-qualification`  
**Candidat local :** `c664fdd9eb7a8e8fc25da61b16bee6eb739e551a`  
**Parents :** `8d0b6357d67c8ad5968e6549900ead1e1504dfef` (technique) + `9f4fb6b713c94c57ef6f37d94c4679538e98dccf` (documentaire)  
**origin/main :** `48314eb3f66ce4df7d1b7736196da12d78991cce` (ancêtre)  
**Ancêtre commun des sources :** `aa467df5a4a704340d5e4a3e260cd33167409ade`  
**Arbre web/ :** `de725dd3f18502516b8e679cdf040cf336e13b1b` — **identique** à `8d0b6357:projects/sfia-studio-next/web`  
**Worktree :** `/Users/morris/Projects/sfia-wt-next-n05-integration`  
**Version :** `0.0.0-dev` — NO RELEASE — STABLE NOT AVAILABLE — NOT ADOPTED

## 1. Git Truth

Initial : technique `8d0b6357` et documentaire `9f4fb6b7` conformes au mandat ; pas de branche `integration/next-n05-qualification` préexistante. DEV worktree `sfia-wt-next-contract-reliability` laissé sur `feat/next-parallel-cognitive-delegation` (untracked `.tmp-sfia-review/` préexistant, non touché). Aucun push projet.

Final : merge `--no-ff` local, worktree propre, les deux HEAD sources sont parents, main est ancêtre.

## 2. Merge

Conflits effectifs (2) :

1. `architecture-technique/conducteur-cognitif-et-production-nora.md` — conservation des notes as-built 08/12 (HEAD technique) **et** de la note de cible historique 08/12 (documentaire), avec titres distinctifs.
2. `construction/delivery-history.md` — conservation des entrées techniques E1–E4 **et** de l'entrée documentaire 7d4e83af, plus une entrée courante 09/12 (delivery id, réception E4, GitHub App PENDING). Le checkpoint N05 du 06/12 est conservé.

`cadrage-remediation-disponibilite-autorite-realisation.md` : pas de conflit (blob identique).  
`contrat-efficience-investigations-cognitives.md` : auto-merge sans marqueur.

État courant synchronisé (allowlist) : la formule « réception définitive E4 après relecture » est remplacée par **E4 ACCEPTED WITH RESERVES BY MORRIS — macro-lot délégation parallèle réceptionné ; N05 EXIT VALIDATED WITH RESERVES** dans roadmap, décision 09/12, dossier/suivi/cahier E4, analyse conduite, dossiers et rapport N05, registre de couverture. Les checkpoints historiques N01 ne sont pas réécrits.

Diff indexé vs technique : 21 fichiers, +2709 / −71, **aucun fichier sous `web/`**.

## 3. Contrôles

| Contrôle | Résultat |
|----------|----------|
| `web/` tree vs `de725dd3` | IDENTIQUE |
| `npm ci` | OK |
| `tsc -p tsconfig.continuous-integration.json` | PASS |
| `next lint` | exit 0, warnings préexistants (non bloquants) |
| `scripts/ci/secret-scan.mjs` | pass |
| schéma isolé `:5436` `sfia_studio_next_ci` | fresh 032, evolution 029→current |
| vitest `tests/continuous-integration` | 36/36 PASS (secret synthétique CI pour la session ; premier essai sans `BETTER_AUTH_SECRET` = incident d'environnement, pas régression) |
| `npm run build` | PASS |
| Playwright CI | NOT RUN (hors preuve de livraison ; arbre identique au candidat déjà qualifié) |

Base CI détruite après les tests. Aucun test contre `:5433` ou `:5434`.

## 4. RECETTE avant / après

Avant : launchd `com.sfia.studio.next.recette.ml4d-ux004`, cwd `sfia-wt-next-recette-50c4bce3`, SHA script `50c4bce3`, port 3200.  
Base `127.0.0.1:5434/sfia_next_recette_ml4`. Schéma applicatif attendu 032 (évolution CI confirme 032 ; pas de migration sur RECETTE).

Sauvegarde : `/Users/morris/.config/sfia-studio-next/sfia-recette-backups/n05-integrated-20261209/sfia_next_recette_ml4.dump`  
sha256 `d3d8dea4b305209229489fe63b9dd5b4ee741dbd77abc0c8f907fa47193efa72`  
Script précédent copié à côté (`start-recette-ml5.sh.prev`).

Rollback runtime : restaurer le script et le `WorkingDirectory` du plist vers le worktree `50c4bce3`, puis `launchctl kickstart`. Restauration données seulement si corruption, via `pg_restore` du dump, jamais vers DEV.

Après : cwd `/Users/morris/Projects/sfia-wt-next-n05-integration/projects/sfia-studio-next/web`, PID **11962**, BUILD_ID **bSNjwhFFCJnGOdOop14uv**, `/login` 200, `SFIA_EFFECTIVE_MODE cursor=LIVE github=REAL lane=RECETTE`, `testLoginAvailable=false`, `autoSessionAvailable=false`, GitHub OAuth `configured=true`.

## 5. Procura (avant = après)

Projet `proj_5b3c6334-f42a-44cd-b157-17e50ca04256`, pilote `pilot_98a7a89e-ba00-42c6-84d5-680eff67b73c`.  
Documents 2, tours 25, contrats 2, décisions 8, effets CANCELLED 2. Aucune mutation métier de ce cycle.

## 6. DEV

Inchangé : `http://127.0.0.1:3100` PID **62883**, `/login` 200, worktree technique `8d0b6357`. Aucune édition de `.env.local` DEV.

## 7. GitHub App RECETTE

Callback configuré dans l'env RECETTE : `http://127.0.0.1:3200/api/integrations/github/callback`. Provider `real`, user OAuth `real`, credentials propres au fichier `~/.config/sfia-studio-next/recette/.env.local` (non remplacés par DEV).  
**Alignement des permissions GitHub.com : PENDING Morris.** Non qualifié REAL utilisateur.

## 8. Manifeste ENV-01 (non sensible)

- delivery_id: 2026-12-09-next-n05-integrated-recette
- lane: RECETTE
- source_branch: integration/next-n05-qualification (local only)
- base_main_sha: 48314eb3f66ce4df7d1b7736196da12d78991cce
- candidate_sha: c664fdd9eb7a8e8fc25da61b16bee6eb739e551a
- parents: 8d0b6357, 9f4fb6b7
- web_tree: de725dd3f18502516b8e679cdf040cf336e13b1b
- build_identifier: bSNjwhFFCJnGOdOop14uv
- product_version: 0.0.0-dev
- release_tag: none
- served: http://127.0.0.1:3200 PID 11962
- schema: 032
- database: 127.0.0.1:5434/sfia_next_recette_ml4
- auth: GitHub OAuth configured, test login off, auto-session off
- modes: Nora/Cursor LIVE, GitHub provider REAL (qualification utilisateur en attente)
- github_app_alignment: PENDING
- known_gaps: LIVE parallelism not attested (E4-B), AC10 not run, AC12 live not exercised, activity/FinOps transverse, GitHub App external alignment, cookies DEV/RECETTE (profils navigateur distincts)
- N06: NOT AUTHORIZED

## 9. Décision Morris attendue

Qualification utilisateur RECETTE (Procura, identité réelle) après alignement GitHub App. Puis GO distinct pour push, PR et CI. Pas de merge main, pas de N06, pas de release.

---

> **Instruction ChatGPT obligatoire :**
>
> Consulter `sfia/review-handoff` / `sfia-review-handoff/latest-chatgpt-review.md`. Vérifier parents, arbre web/ `de725dd3`, absence de diff `web/`, livraison `:3200` BUILD `bSNjwhFFCJnGOdOop14uv`, Procura inchangé, DEV PID 62883 préservé, GitHub App PENDING. Ne pas déclarer le candidat poussé ni N06 autorisé. Synthèse Morris : intégration, livraison, réserves, prochaine décision (qualification utilisateur puis push/PR sous GO séparé).
