# SFIA Review Pack LIGHT — E4-B DEV authenticated environment restoration — 2026-12-09T00:52:00+01:00

**Verdict Cursor :** DEV AUTHENTICATED ENVIRONMENT RESTORED — READY FOR MORRIS AUTHENTICATED LOGIN

**Worktree :** `/Users/morris/Projects/sfia-wt-next-contract-reliability`  
**Branche produit :** `feat/next-parallel-cognitive-delegation`  
**HEAD initial / final :** `8d0b6357d67c8ad5968e6549900ead1e1504dfef` (inchangé)  
**origin/main :** `48314eb3f66ce4df7d1b7736196da12d78991cce`  
**Handoff précédent :** `5f617915` (cycle qualify / pilote de test)

## Cause technique confirmée

1. **`npm run qualify:start`** force `STUDIO_DEV_TEST_LOGIN=1`, `SFIA_QUALIFY_MODE=1` et bypass d'entrée via **`STUDIO_DEV_AUTO_SESSION=1`** dans `.env.local` — session automatique **Pilote A** (`pilot_b8d7e5a2`) sans OAuth GitHub Studio.
2. **227 projets** : propriété `owner_pilot_id=pilot_b8d7e5a2` (bac à sable tests), pas l'identité personnelle Morris.
3. **Environnement personnel Morris** (même base `sfia_next_dev` @ `127.0.0.1:5433`) :
   - Utilisateur `m.cleland@live.fr` → pilote **`pilot_8932fb1d`** (`mcleland147`, GitHub id `295557155`)
   - **1 projet** : `SFIA — Synchronisation Notion` (`proj_597aaef0…`)
   - GitHub App user OAuth : **CONNECTED** / `mcleland147` (refresh présent)
4. **Variables d'environnement héritées** : une valeur `STUDIO_DEV_TEST_LOGIN=1` déjà exportée dans le shell **écrase** `.env.local=0` au démarrage (comportement Next/dotenv). D'où le besoin d'`unset` + export explicite `0` au start.

Échec GitHub sur pilote de test : hors périmètre ; reconnexion sur pilote test refusée par mandat.

## Configuration avant / après (expurgée)

| Élément | Avant | Après |
|--------|--------|--------|
| Démarrage | `qualify:start` | `next start` nominal + `.sfia-evidence/start-dev-authenticated.sh` (local) |
| `STUDIO_DEV_TEST_LOGIN` | `1` (qualify + .env.local) | **`0`** (process + .env.local) |
| `STUDIO_DEV_AUTO_SESSION` | `1` | **`0`** |
| `SFIA_QUALIFY_MODE` | `1` (qualify) | **absent** |
| Base DEV | `sfia_next_dev` :5433 | **inchangée** (lane DEV correcte) |
| BUILD_ID | Ie3j_AjhjReFgflOTF8qZ | **inchangé** |
| Code produit | — | **aucun commit** |

Fichiers locaux : `.env.local` (gitignored) ; `.sfia-evidence/start-dev-authenticated.sh` (local, non versionné).

## Preuves

### V01 — Runtime
- URL `http://127.0.0.1:3100` — PID **29566** — BUILD_ID **Ie3j_AjhjReFgflOTF8qZ** — SHA **8d0b6357** — lane **DEV** — `SFIA_EFFECTIVE_MODE cursor=LIVE github=REAL lane=DEV`

### V02 — Authentification (sans session Morris)
- `GET /api/auth/status` : `testLoginAvailable=false`, `autoSessionAvailable=false`, GitHub OAuth `configured=true`
- `POST /api/dev/auto-session` : `DEV_AUTO_SESSION_UNAVAILABLE`
- `GET /api/portfolio` : **401**
- Navigateur isolé `/login` : écran **« Continuer avec GitHub »**, pas de redirection auto

### V03 — Identité et données (lecture seule PG)
- Pilote personnel `pilot_8932fb1d` — 1 projet nommé ci-dessus
- Pilote test `pilot_b8d7e5a2` — 227 projets (Equipéo et tests d'intégration ; **non** l'environnement personnel)

### V04 — GitHub REAL
- `STUDIO_GITHUB_PROVIDER=real` — App + user OAuth configurés (chemins locaux existants)
- Autorisation personnelle **CONNECTED** avec refresh (lecture distante revalidée au cycle précédent sur `chantiers360@main`)

### V05 — Nora LIVE
- Pas de fixture forcée au démarrage authentifié ; mode LIVE confirmé par instrumentation

### V06 — Préservation
- RECETTE :3200 non touchée ; aucune migration ; aucun dispatch ; HEAD produit inchangé

## Action Morris résiduelle

1. **Profil navigateur DEV dédié** (séparé RECETTE) : effacer les cookies `127.0.0.1:3100` issus de l'auto-session test (ou fenêtre privée).
2. Ouvrir `http://127.0.0.1:3100/login` → **Continuer avec GitHub** (identité Studio).
3. Vérifier **un seul projet** personnel dans le portefeuille.
4. Intégrations GitHub : utiliser le flux nominal **après** login personnel (pas depuis l'ancienne session Pilote A).
5. Redémarrages futurs : **ne pas** utiliser `npm run qualify:start` pour l'usage personnel ; utiliser `.sfia-evidence/start-dev-authenticated.sh` ou équivalent avec `STUDIO_DEV_TEST_LOGIN=0`.

Connexion Morris **non exercée** par Cursor (mandat).

## Verdict

| Critère | Statut |
|---------|--------|
| DEV AUTHENTICATED ENVIRONMENT RESTORED | **OUI** |
| TEST LOGIN BYPASS DISABLED | **OUI** |
| PERSONAL DEV DATASET VERIFIED | **OUI** |
| NORA LIVE CONFIGURATION VERIFIED | **OUI** |
| GITHUB REAL CONFIGURATION VERIFIED | **OUI** |
| READY FOR MORRIS AUTHENTICATED LOGIN | **OUI** |
| E4-B reprise | après login Morris + vérif projet/Git |

---

> **Instruction ChatGPT obligatoire :**
>
> Consulter `sfia/review-handoff` → `sfia-review-handoff/latest-chatgpt-review.md` et vérifier cohérence avec ce pack (HEAD, cause qualify vs authentifié, preuves V01–V06, action cookies/login). Synthèse Morris : objectif, correction, réserves, reprise E4-B après login effectif. Ne pas déclarer login Morris réussi avant exercice navigateur.
