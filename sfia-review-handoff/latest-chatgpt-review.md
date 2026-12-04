# SFIA Studio Next — QA de sortie du socle mono-agent

Cycle 9 — QA / validation — Critical — EVOL
Date : 2026-12-04 06:53 CET
Candidat d'entrée : fe4c7e7683e7495ec7a66cc0bad82490d6b19102
Base produit : 9a183b56dc9dd229bc51275d9a9611c012fd345d
Main : d0544f44d8d9676dbe04682948f6daf90ec3a6a7
Snapshot publié : 9f3dceaa0b177fab551811392761c212389d3270
Parent : fe4c7e7683e7495ec7a66cc0bad82490d6b19102
Arbre : 2e777d00e2300eea3c0fb4d12e182f243db1044a
Arbre web : c2c48b78667ad5b5ad6a2a6858f8cc6f586616d5
Build isolé : qc93WWKaftHacxsbF9Jbg
Port : 127.0.0.1:3198
DB : sfia_next_e2e sur le conteneur sfia-next-dev-pg, port hôte 5433
Version : 0.0.0-dev — NO RELEASE — NOT ADOPTED

Verdict proposé : PASS WITH RESERVES — TECHNICAL RECEPTION CANDIDATE

Morris décide de la réception. Aucune adoption, aucun LIVE, aucune délégation, aucun commit produit.

## 1. Git Truth Check

Dépôt mcleland147/sfia-workspace. Branche produit fix/next-cognitive-investigation-efficiency. HEAD 9a183b56. Index vide au départ, travaux locaux conservés. Aucun reset, stash, rebase ni commit produit. Le snapshot distant sfia/next-dev-review est passé de fe4c7e76 à 9f3dceaa par fast-forward. Delta du cycle : 18 fichiers, +362/−56. Cumul contre 9a183b56 : 43 fichiers, +3002/−261.

## 2. Environnement

DEV servi 127.0.0.1:3100, build WbRA397NzCIeK0Hi_0fLt, non utilisé et non reconstruit. RECETTE 127.0.0.1:3200 non touchée. Le serveur de qualification est un next start du build .next-qa, avec SFIA_QA_SUBSTITUTE_OPENAI=1. Cette installation remplace fetch pour api.openai.com et n'appelle pas le réseau fournisseur. Les autres hôtes restent sur le fetch d'origine. Aucune clé réelle n'est utilisée. g-live-env-test est absente et n'a pas été reconstruite.

## 3. Matrice

| Exigence | Scénario | Résultat |
|---|---|---|
| Persistance d'un tour | native-application-turn.pg | PASS |
| Même clé sans nouvelle génération | rejeu du même clientTurnKey | PASS |
| Outil D4 | ml2, recherche projet, profil analyse | PASS |
| Lease | ml5-c24-fencing-lease.pg | PASS |
| Échec technique | acquis antérieurs conservés, travail non RUNNING | PASS |
| Continuité de contrat et de réalisation | trois suites PostgreSQL | PASS |
| Pré-effet et readiness | cursor-pre-effect, contract-readiness, nora-contract-bridge, qualified-effect | PASS |
| Borne catalogue | effective-output-bound, garde | PASS |
| Frontière WEB et comptage | public-web, e03, emission-frontier | PASS |
| Propriété du fichier de campagne | fichier arbitraire et enveloppe d'un autre processus non supprimés | PASS |
| Navigateur, perte après persistance | qa-cognitive-ack-loss, build qc93WWKaftHacxsbF9Jbg | PASS |
| Fixture UNKNOWN historique | ensemble05-r05 | NOT RUN comme preuve de rupture |
| Restitution sous contrainte | niveau B | NOT PROVEN |
| Adaptation effective hors Luna | application d'un autre modèle | NOT PROVEN |
| LIVE | aucun appel | N/A |

Le SDK OpenAI 0.21 type max_output_tokens comme nombre ou null, sans minimum numérique. Aucune borne minimale n'a été inventée. Une borne non positive reste refusée par le code existant.

## 4. Preuve navigateur

Le Pilote de test ouvre un projet. Il envoie une demande. Le serveur traite le tour par Nora sous transport substitué et persiste la réponse. Playwright appelle route.fetch(), constate le succès, puis route.abort. Le bandeau Vérifier et reprendre s'affiche. Après réconciliation, le texte « Résultat récupéré après perte du transport » est visible. Le brouillon saisi entre-temps est conservé. Le compteur de générations ne change pas.

Cette preuve est une rupture après persistance, pas une fixture UNKNOWN.

## 5. Corrections

Les oracles de profil investigation par la longueur et de second segment sur continueWork ont été alignés sur le contrat déjà construit : profil analyse, un segment, l'échec technique qui s'exécute vraiment conserve les acquis. La suppression d'un fichier de campagne exige un chemin sous le répertoire temporaire, un JSON de campagne, et refuse une enveloppe protégée dont le processus n'est pas le propriétaire. Le serveur de qualification isole son cache dans .next-qa.

## 6. Réserves

La restitution technique de dernier recours est démontrée. La synthèse cognitive sous contrainte ne l'est pas. Luna Medium reste l'allocation initiale ; une adaptation admise puis appliquée n'est pas une preuve nouvelle de ce cycle. Les 32 tours restent expérimentaux et exigent le transport substitué. g-live-env-test reste perdue.

## 7. Proposition LIVE, non exécutée

Source : snapshot 9f3dceaa. Build à produire depuis cet arbre, distinct de WbRA397. Environnement DEV, nouvelle identité de campagne, pas g-live-env-test. Modèle gpt-6-luna, effort medium. Corpus court : une demande simple, une consultation interne, une lecture Git bornée, une recherche WEB query-only. Critère : le résultat affiché correspond au travail demandé, les sources citées ont été consultées, aucune génération en double après reprise. Confidentialité : pas de secret dans les demandes. Enveloppe : s'arrêter à 1M tokens ou à la première réserve de restitution. Les 120 s WEB et 360 s Git restent indicatifs. Rollback : ne pas remplacer le build WbRA397 ; arrêter le processus d'essai et conserver la campagne comme non réutilisable. Aucune activation automatique.

## 8. Instruction ChatGPT

Avant de répondre à Morris, lire les deux publications.

SOURCE 1 — sfia/review-handoff, fichier sfia-review-handoff/latest-chatgpt-review.md.
SOURCE 2 — sfia/next-dev-review, commit 9f3dceaa0b177fab551811392761c212389d3270.

Vérifier le parent fe4c7e76, l'arbre, le build qc93WWKaftHacxsbF9Jbg, et distinguer la fixture UNKNOWN de la rupture provoquée après persistance. Ne pas traiter une preuve absente comme acquise. Ne pas passer au LIVE, à la délégation ni à la promotion.
