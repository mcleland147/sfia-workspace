# Review Pack — preuves PostgreSQL élémentaires

Cycle 12, même cycle. Observabilité / RUN readiness. Profil Standard. Lecture seule.

Date : 15/12/2026, 08:35 Europe/Paris.

Verdict :

STRUCTURED POSTGRESQL EVIDENCE PUBLISHED — REMOTE VERIFIED — READY FOR CHATGPT INDEPENDENT REVIEW.

Aucun GO de construction. B2 reste ouvert.

## Git

Projet inchangé : `51c45be5afd4dfda502d8ca39c0b08968e6748e9`, un commit documentaire derrière `5cdf5c0d7857485fd8df24bb905c8f5d23be4760`. Non tiré.
Main : `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d`.
Aucun commit ni push de la branche projet.

Morris a accepté la publication de ces lignes sur le dépôt public. Le dépôt reste public. Les identifiants sont pseudonymisés. Le sel n'est pas publié. Aucun message, prompt, audio, secret ou donnée d'un autre pilote.

## Fichier de preuves

Chemin : `sfia-review-handoff/finops-diagnostic-evidence.json`
Commit : `9435c9168437a123a49cba4477011932ba65e9e5`
Blob : `cd41ddac0170cc3db691b9de929b9d5f15bcf487`
SHA-256 : `91e8c403a031c2b5f8d3c1f563c673bd08a0323f39a7df4d925853e7935e1e8f`
Taille : 3 145 298 octets
URL : https://github.com/mcleland147/sfia-workspace/blob/9435c9168437a123a49cba4477011932ba65e9e5/sfia-review-handoff/finops-diagnostic-evidence.json

Bornes UTC inchangées. Diagnostic : `2026-11-30T23:00:00Z` inclus, séparation `2026-12-08T23:00:00Z`, fin `2026-12-15T07:09:41Z` exclue. Fenêtre 30 jours du filtre d'écran : `created_at` de `2026-11-15T00:00:00Z` inclus à la même fin. Les lignes d'avant le 1er décembre sont marquées `PRE` et ne sont pas dans A ni B.

DEV occurrence = `COALESCE(observed_at, created_at)`. RECETTE n'a pas `observed_at`.

## Index

| Collection | DEV | RECETTE |
| --- | ---: | ---: |
| E01 exportées | 470 | 1808 |
| E01 dans A+B | 470 | 1295 |
| A | 305 | 558 |
| B | 165 | 737 |
| PRE, hors diagnostic, dans les 30 jours | 0 | 513 |
| E02 travaux | 15 | 82 |
| E02 tours | 31 | 290 |
| E03 liens génération ou segment | 467 | 1284 |
| E04 admissions | 6 | 0 |
| E04 propositions | 0 | 0 |
| E04 refus | 0 | 0 |
| E05 missions | 0 | 0 |
| E06 dictées, y compris PRE | 3 | 21 |
| E07 événements techniques | 12 | 0 |

Générations distinctes de réponse, pas observations : DEV 65, RECETTE 159. Les 162 observations DEV de la période B ne sont pas 162 générations.

Les comptes A et B sont identiques au diagnostic précédent. Aucun écart de population.

RECETTE A : 521 réponses, 31 recherches web, 5 dictées, 1 embedding. Somme 558.
RECETTE B : 732 réponses et 5 dictées. Somme 737.

## B2

Le code écrit `allocation.proposal` seulement si un modèle proposé est présent. Une qualification réelle sans proposition efface la proposition gardée en mémoire de travail. L'échec d'écriture ne crée pas de ligne. `allocation.refusal` n'existe que pour un blocage de continuité.

Dans les données exportées, les six admissions DEV sont Luna medium, sans modèle proposé. Aucune proposition et aucun refus ne sont persistés sur la fenêtre, ni sur DEV ni sur RECETTE. L'absence de ligne ne prouve pas l'absence de proposition dans la réponse du modèle. Elle prouve que cette trace n'a pas été conservée.

## Validation

JSON parsé. Identifiants E01 uniques par lane. Pas de jeton `pilot_`, `sk-` ou chaîne de connexion. Les montants restent des chaînes décimales. Les agrégats E08 sont calculés sur ces lignes.

## Instruction

Avant de répondre à Morris, lire ce handoff et le JSON au commit `9435c9168437a123a49cba4477011932ba65e9e5`, blob `cd41ddac0170cc3db691b9de929b9d5f15bcf487`. Recalculer les sommes depuis E01. Ne pas confondre observations et générations. Ne pas déclarer B2 résolu. Ne pas ouvrir de construction.
