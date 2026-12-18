# Review Handoff — Investigation chaîne d’autorité et effets externes

| Champ | Valeur |
| --- | --- |
| **Tentative** | `efx_52ba341a-a4cc-489c-addf-d5e06eb467e5` |
| **Contrat** | `tctr_2ec32c0a-d1c8-41a6-926b-df94b062e2df` / `rctr_tcmd_bc90f79b-aad0-45c9-b88d-9361218a2e90` v1 |
| **Intervention** | `riv_207aa06d-8ba7-42b7-8338-27485d2722f3` |
| **Exécuteur** | CURSOR_SDK_LOCAL (workspace default) |
| **Commit applicatif analysé** | `343bd8b60facc84e5d35e05eb527b0008c3196a9` (fetch depuis `origin` — objet initialement absent du cache local) |
| **Branche publication livrables** | `docs/atlas-documentation` |

## Résumé opérationnel

Investigation statique transverse de la chaîne **intention → autorité D6 → préparation D7/D9 → effet externe → preuve D8**, centrée sur `projects/sfia-studio-next/web/` au snapshot `343bd8b60…`. Trois chapitres Atlas publiés sous `atlas/architecture/chaine-autorite-effets/`, reliés par renvois croisés aux dossiers Atlas existants (documentaire, publication Git, cycle contrat Cursor) **sans les recopier**.

Aucun code applicatif, test, build ou migration n’a été exécuté. Aucune branche créée, aucune PR, aucune fusion.

## Conditions STOP / cadrage Git

- **Base documentaire contractuelle** : le contrat mentionne `72c407ddf2a0a5c91f15e05eb527b0008c3196a9` (suffixe identique au commit applicatif) — **objet Git invalide** dans le dépôt. La pointe réelle de `origin/docs/atlas-documentation` avant push : `72c407ddf2a0a5c91f15e479e489f324f77d76de` (identique à HEAD local pré-commit).
- **Cibles** : répertoire `chaine-autorite-effets/` absent avant intervention — OK.
- **Applicatif** : lisible après `git fetch origin 343bd8b60…` — OK.

## Sources consultées (lecture)

| Source | Repère |
| --- | --- |
| Code | `mcleland147/sfia-workspace@343bd8b60facc84e5d35e05eb527b0008c3196a9` — domaines execution, decisions, pilotage, document, proofs, integrations |
| Atlas (branche docs, lecture partielle / en-têtes) | `72c407ddf2a0a5c91f15e479e489f324f77d76de` — v2.md, parcours révision, cycle publication Git, cycle-vie-contrat-execution |
| Index fonctionnel | `conception-fonctionnelle/README.md` (arbre de travail ; contenu R2 confronté via références) |

## Constats déterminants (qualifiés)

| Tag | Constat |
| --- | --- |
| **CODE** | Autorité au point d’effet : `assertCurrentCursorAuthority`, `assertCurrentGitAuthority`, `evaluateCurrentAuthority` + empreintes mandat fail-closed. |
| **CODE** | Trois `kind` dans `effect_attempts` : `CURSOR_EXECUTION`, `GIT_PUBLICATION`, `GIT_MERGE`. |
| **CODE** | Requalification systématique sur version contrat, fingerprint, acteur/installation Git. |
| **TEST-ÉCRIT** | `governed-chain.test.ts` enchaîne D4 + Cursor scripté + publication Git — non exécuté ici. |
| **ÉCART** | Dossier Atlas contrats ancré sur autre SHA (`6d1e7f16…`) — delta possible vs `343bd8b60…`. |

## Publication livrables projet

| Fichier | Rôle |
| --- | --- |
| `atlas/architecture/chaine-autorite-effets/01-cartographie-fonctionnelle-technique.md` | Cartographie responsabilités, objets, flux |
| `atlas/architecture/chaine-autorite-effets/02-scenarios-invariants-ecarts.md` | Scénarios, invariants, tests écrits, écarts |
| `atlas/architecture/chaine-autorite-effets/03-recommandations-trajectoire.md` | Propositions priorisées (non décisionnelles) |

**Commit de publication (docs)** : voir bloc `sfia-git-piece` dans le rapport SDK de cette tentative après vérification distante.

## Limites

Snapshot ≠ runtime RECETTE/LIVE. Tests présents ≠ tests exécutés. Recommandations du fichier 03 = propositions uniquement.

## Suite suggérée (non mandatée)

Arbitrage Pilote sur R-P0-1 (double chemin Git) et R-P0-2 (AMBIGUOUS côté UX) ; éventuel addendum delta SHA pour dossier contrats.