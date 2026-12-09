# SFIA Review Pack LIGHT — N06 operational readiness — 2026-12-09T18:20:00+01:00

**Verdict Cursor :** N06 OPERATIONAL READINESS — READY FOR MORRIS REVIEW

**N06 REAL EXECUTION — NOT AUTHORIZED / NOT RUN.** Aucun dispatch. NO RELEASE. NOT ADOPTED.

**GO consommé :** disponibilité opérationnelle Cursor en RECETTE et préparation du contrat, sans réalisation.

**CKC :** aucun pilote cycle 7. Fallback `02-fifteen-cycles-synthetic-map.md`, guidance seulement.

## Git Truth

origin/main `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`. RECETTE worktree toujours `c664fdd9`, arbre web `de725dd3`, build `bSNjwhFFCJnGOdOop14uv`. Checkout principal local `main` à `4b1a0580`, non réaligné. Aucun commit projet.

## Cause

`SFIA_CURSOR_WORKSPACE_ROOT` pointait vers `/tmp/sfia-ml5-recette-cursor-live-ws`. Ce chemin n'existe pas : `/tmp` n'est pas durable, et le démarrage RECETTE ne créait pas la racine. Le resolver refuse une racine absente et ne la crée pas. Le fichier de lane avait conservé cette valeur temporaire.

## Configuration

| | Avant | Après |
|--|--|--|
| Racine | `/tmp/sfia-ml5-recette-cursor-live-ws` absente | `/Users/morris/.config/sfia-studio-next/recette/workspaces/cursor` mode `700`, vide |
| Fichier de lane | `~/.config/sfia-studio-next/recette/.env.local` | même fichier, une clé remplacée |
| Démarrage | `start-recette-ml5.sh` | même script, `mkdir`/`chmod` de la racine puis journalisation du chemin |
| Service | `com.sfia.studio.next.recette.ml4d-ux004` | inchangé, redémarré |

Priorité effective : le script source le fichier de lane, puis exporte la lane. Aucune autre source ne redéfinit la racine après coup.

DEV reste `/tmp/sfia-c12-cursor-live-ws`. La racine RECETTE est hors `/tmp` et hors des marqueurs d'arbre produit du resolver.

## Preuves

- Log de démarrage : `SFIA_CURSOR_WORKSPACE_ROOT=/Users/morris/.config/sfia-studio-next/recette/workspaces/cursor`
- Processus `:3200` PID **30594**, cwd du worktree `c664fdd9`, `/login` 200
- `SFIA_EFFECTIVE_MODE cursor=LIVE github=REAL lane=RECETTE`
- Auth : test login false, auto-session false
- DEV PID **62883** toujours sur `:3100`
- Credential Cursor : absent de l'environnement de lane, **AVAILABLE** via FileCredentialStore. Valeur non lue dans ce rapport. Aucun `Agent.create`.
- Contrat `tctr_d95e2453` toujours V1 DRAFT, empreinte `86aa7becb7e55989721a08515f39d6b35ae9bac9b203177db59a3de9741b365e`
- Tentatives Procura : 2. Décisions : 8. Aucune création.
- Racine vide : pas de clone, pas de workspace Procura.

## Rollback

Copies dans `~/.config/sfia-studio-next/sfia-recette-backups/n06-cursor-root-20261209/` : `env.local.prev`, `start-recette-ml5.sh.prev`. Restaurer ces deux fichiers puis `launchctl kickstart -k` du même agent. Ne pas restaurer la base.

## Réserves

Le cwd n'est pas une sandbox. Morris a accepté ce risque (A5). L'identité fournisseur et une exécution LIVE ne sont pas prouvées. A3 (branche, commit, push, publications) vaut pour une réalisation future, pas pour ce cycle.

## Décisions restantes

Révision du contrat Procura par Nora, puis inspection de la nouvelle version et GO REAL distinct. Non faite ici.

---

> **Instruction ChatGPT obligatoire :**
>
> Consulter `sfia/review-handoff` / `sfia-review-handoff/latest-chatgpt-review.md`. Vérifier que le SHA servi reste `c664fdd9`, que la racine durable est hors `/tmp`, qu'aucun dispatch ni révision de contrat n'a eu lieu, et que N06 reste non autorisé. Synthèse Morris : disponibilité rétablie, prochaine étape = révision Nora du contrat.
