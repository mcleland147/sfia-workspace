# Revue ChatGPT — limites de consultation, délégation et confirmation d'exécution

Date : 08/12/2026, 04h50 Europe/Paris.
Cycle : 6 — Architecture technique. Diagnostic. Profil Standard. Lecture seule.
Aucun fichier projet modifié. Aucune écriture PostgreSQL. Aucun appel LIVE. Aucun dispatch.

## 1. Git et runtime

HEAD et origin : `2e488ab046abfb62a178e2fdf1a6bdf7b049bb00`.
`origin/main` `48314eb3`. Document `a8f2ab5a`. Handoff précédent `0c06e33a`.
DEV servi : PID `11079`, cwd `sfia-wt-next-dev-2e488ab0/.../web`, build `IXUavwkq4cofn6jXq1Gsg`, HEAD du worktree `2e488ab0`, port 3100.
https://github.com/mcleland147/sfia-workspace/tree/2e488ab046abfb62a178e2fdf1a6bdf7b049bb00/projects/sfia-studio-next
https://github.com/mcleland147/sfia-workspace/tree/2e488ab046abfb62a178e2fdf1a6bdf7b049bb00/projects/sfia-studio-next/web/src
RECETTE : PID 985, cwd `sfia-wt-next-recette-50c4bce3`, SHA `50c4bce3`, port 3200. Branche protégée `d7308336` non servie. Aucune action.

## 2. Tours retrouvés

Projet `proj_597aaef0`, conversation `conv_47b572f4`. Heures Europe/Paris.

| Heure | Message | Génération | Statut | Travail |
| --- | --- | --- | --- | --- |
| 04:20:43 | Investigation Git | `gen_7a7e92fa` | COMPLETE | `cgw_f760ad0d` r3, non repris |
| 04:24:11 | Approfondissement | `gen_3746535d` | COMPLETE | même travail, r6, repris |
| 04:30:19 | Enrichissement documentaire | `gen_3af49712` | UNKNOWN / INTERRUPTED | sortie structurée invalide, bulle vide |
| 04:32:32 | Reprise de cet enrichissement | `gen_f532040d` | COMPLETE | proposition, pas encore conservée |
| 04:33:53 | Conservation | conserve du tour | COMPLETE | document V2 |
| 04:36:06 | Contrat Cursor | `gen_67470f90` | COMPLETE | `cgw_d4760c7f` |

Document `doc_f40d6dad`. V1 : 13 533 caractères. V2 : 22 596 caractères, 04:33:48.
Contrat `tctr_87479160`, version 1, statut DRAFT, titre « Implémenter la simulation comparative et le garde-fou contre les écrasements divergents ».

Profil des trois tours analysés : `OPERATIONAL_PROVISIONAL` / analyse, modèle demandé `gpt-6-luna`, effort `medium`.

## 3. Limites de consultation

Plafonds opérationnels dans `OPERATIONAL_BUDGETS_PROVISIONAL` : Git 6 / 12 / 14, D4 2 / 10 / 12 appels, caractères D4 100 000 / 64 000 / 48 000. Le profil retenu est analyse, donc 12 appels Git, 10 appels D4, 64 000 caractères. Chaque tour ouvre un budget neuf. Le second tour Git n'hérite pas du reste du premier.

FAIT. `gen_7a7e92fa` : compteur final `TOOL_GIT_READ:12`, `TOOL_INTERNAL_READ:1`, environ 52 s. Le plafond Git d'analyse est atteint. Quatre fichiers cités par Nora ne sont pas douze appels : listes et navigations consomment le même compteur (`consumeGitCall` dans `git-read-tools.ts`). Motif de refus ensuite : `GIT_TOOL_BUDGET_EXHAUSTED`.

FAIT. `gen_3746535d` : encore `TOOL_GIT_READ:12`, `TOOL_INTERNAL_READ:0`, environ 39 s. Même plafond, à nouveau atteint. Sept fichiers lus ne contredisent pas douze appels.

FAIT. `gen_67470f90` : `TOOL_GIT_READ:0`, `TOOL_INTERNAL_READ:3`, 24 862 caractères documentaires. Ni les 10 appels D4 ni les 64 000 caractères ne sont atteints. La lecture d'une révision est fenêtrée : `read_project_document_revision` prend au plus 16 000 caractères, 8 000 si Nora n'en demande pas plus (`d4-read-tools.ts`, `charOffset` permet la suite). V2 fait 22 596 caractères. Une lecture intégrale en un appel est impossible. Elle l'est par pagination, et le budget du tour le permettait encore. Nora s'est arrêtée avant.

La baisse des caractères D4 quand le profil devient plus profond (100 000, puis 64 000, puis 48 000) est dans le code. Elle n'explique pas ce contrat : le plafond analyse n'a pas été touché.

Aucune trace `TOOL_*DELEG*` sur ces générations. La délégation n'a pas été invoquée. NON OBSERVÉ comme choix de Nora : les traces ne disent pas pourquoi.

## 4. Délégation

IMPLEMENTED. `cognitive-delegation.ts` expose `consulter_specialiste_lecture` via `Agent.asTool`. `nora-adapter.ts` l'ajoute dès qu'un tour a un périmètre d'outils. L'instruction dit qu'il est facultatif.

AVAILABLE AT RUNTIME : oui, sur ce chemin nominal, au SHA servi.

INVOKED : non sur les tours ci-dessus. PROVIDER EXECUTION OBSERVED : non. RESULT RETURNED : non. BEHAVIOR PROVEN : non.

Le spécialiste reçoit les outils de lecture du parent. Le compteur Git est le même objet. Déléguer ne donne pas un second budget de 12. Les références autorisées sont au plus 8. Pas de plafond de tours propre observé dans l'appel. Une émission enfant ouvrirait un nouveau contexte d'émission, sans preuve que cela se soit produit.

Recommandation : ne pas ajouter d'agent. Le blocage observé est le plafond Git du parent, partagé. Relever ou séparer découverte et lecture est plus direct qu'une délégation systématique.

## 5. Bouton Exécuter

FAIT. Aucune ligne dans `effect_attempts` pour ce projet depuis 04:20. Aucune tentative préparée. La fenêtre Oui/Non ne s'ouvre qu'après un `attemptId` (`prepareTravailD6` dans la page projet, `prepareFromContract` sur l'exécution).

FAIT. Le processus 11079 n'a pas `SFIA_CURSOR_WORKSPACE_ROOT`. `resolveCursorWorkspace` lève alors « SFIA_CURSOR_WORKSPACE_ROOT requis » avant d'insérer une tentative (`workspace-resolver.ts`, appelé par `prepareCursorExecution`).

FAIT. Le contrat est DRAFT, ce qui autorise l'exécution. Les trois obligations de restitution sont présentes. Le bouton Exécuter est donc proposé. Le clic qui atteint le serveur échoue avant la confirmation.

Le message affiché à côté du bouton, si la requête aboutit, est « L'espace de travail nécessaire à cette réalisation n'est pas disponible pour le moment. » (`pilotRealizationMessage`). Ce n'est pas la fenêtre Oui/Non. Que Morris ait vu cette ligne : NON OBSERVÉ. L'absence de tentative en base est observée.

CAUSE CONFIRMÉE pour ce runtime : la racine de workspace n'est pas configurée sur le processus servi. Ce n'est pas le répertoire historique `/tmp/sfia-c12-cursor-live-ws`, que le code actuel crée sous la racine si elle existe. Ce n'est pas un retour de READY ni un second contrôle de périmètre Git. Le commit `2e488ab0` ne change pas ce résolveur. La livraison de ce processus a démarré sans la variable.

## 6. Calibration proposée, non appliquée

Garder 32 tours. Ne pas baisser les caractères documentaires quand l'investigation s'approfondit. Séparer, ou ne plus compter, les appels de découverte Git par rapport aux lectures de fichiers. La fenêtre de 16 000 caractères par lecture peut rester, à condition que le budget d'appels laisse paginer un document de la taille de V2. Aucune valeur n'est décidée ici.

Pour Exécuter : définir `SFIA_CURSOR_WORKSPACE_ROOT` sur un répertoire existant, hors arbres produit, puis relancer seulement DEV. Morris doit nommer ce répertoire. Aucun Oui, aucun dispatch.

## 7. Verdict

CONSULTATION LIMITS DIAGNOSED.
SPECIALIST DELEGATION NOT OBSERVED.
EXECUTION CONFIRMATION ROOT CAUSE IDENTIFIED.
DIAGNOSTIC COMPLETE.
DEV COMPLETE SOURCE REMOTE VERIFIED.
READY FOR MORRIS DESIGN REVIEW.

N05 ACCEPTED WITH RESERVES. R5 IN PROGRESS. ML5 OPEN. N06 NOT AUTHORIZED. NO RELEASE. NOT ADOPTED.
