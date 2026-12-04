# SFIA Studio Next — Contrat du probe et récupération

Cycle 08 — Delivery / Standard — RUN
Date : 2026-12-04 17:20 CET
Delivery : DELIV-2026-12-04-STUDIO-NEXT-COGNITIVE-WORK-ATTACHMENT

Verdict : CORRECTION IMPLEMENTED — CONTRACT AND RECOVERY COVERAGE VERIFIED — DEV REVIEW SNAPSHOT PUBLISHED — REMOTE VERIFIED — READY FOR CHATGPT TECHNICAL REVIEW

Réserve : le clic navigateur n'a pas été rejoué. READY WITH RESERVES sur ce point seulement. Pas prêt pour une livraison RECETTE.

## Git

Branche produit, non poussée : fix/next-cognitive-work-attachment
HEAD : da306f99fa173dd35d02e16b2ddc9185ad66285b
Parent : 4ba2ce87fb6faa954a9144bc1f2bf1f963037efc
Base : 28b4c93cca6b9a87440eb236b4bf128d7d0918e7
Arbre complet : 3061b679cea25423d6bb5f041f5ae8c89ab248e8
Arbre Next : c042948d31243b2061b7407d934b8f1073af8f99
Arbre web : 9fdd756dc122f3140a9aaabe768b663118d9388b
Arbre web/src : fdccf70a4208743b61b75db392ff80a98e3d34bd
14 fichiers, +322 / −29.

Snapshot de revue : branche review/next-cognitive-attachment-recovery-20261204
SHA distant vérifié : da306f99fa173dd35d02e16b2ddc9185ad66285b
Mêmes arbres que le HEAD local.
URL : https://github.com/mcleland147/sfia-workspace/commit/da306f99fa173dd35d02e16b2ddc9185ad66285b
La branche produit n'a pas été poussée. Aucune PR.

Build compilé dans le worktree candidat, non servi : ih7Yyp8sa9QmB1R6qL7xu
SDK Agents : 0.21.0
RECETTE inchangée : PID 42507, 4ba2ce87, QUpBkuhIyHA8kcjAaPrky, port 3200.
DEV inchangé : PID 6952, WbRA397NzCIeK0Hi_0fLt, port 3100.
Aucun appel fournisseur réel.

## Correction

Le probe exclusif n'est pas supprimé. Son contrat de sortie est `relation`. Les instructions et la liste des travaux candidats n'ordonnent plus d'émettre `cognitiveWorkRelation`. Ce nom reste celui du conducteur. Un identifiant nul ou vide devient une absence. Une sortie qui ne contient que `cognitiveWorkRelation` n'est pas convertie en relation valide.

Le tour technique reste `UNKNOWN`. Le service pose `attachmentRecovery` seulement lorsque le serveur a marqué la récupération. La projection peut alors rendre les choix actionnables sans `finalized` et sans devenir `COMPLETE`. Un tour plus ancien, une annulation, ou l'absence de cette marque serveur ne rend pas les choix actionnables. `suspendActions` reste en place.

Après un choix explicite, le probe n'est pas rejoué. Le conducteur reçoit la demande et les outils admis, dont la recherche web sous transport substitué.

Si le probe lève, la note peut porter le chemin de validation lorsqu'il est un identifiant sûr. S'il y a eu des tentatives HTTP, le contact est `YES`. Sinon il reste `UNCERTAIN`. Une ligne d'usage est écrite avec des jetons nuls si le résultat SDK n'est pas disponible. Aucun zéro n'est fabriqué. Aucun travail n'est imputé.

## Preuves

Base sfia_next_e2e, port 5433. Transport substitué. SDK réel.

- Relation `INDEPENDENT` avec identifiant nul : le conducteur part, `public_web_search` est dans l'appel suivant, le travail antérieur garde son objectif. PASS.
- Sortie `cognitiveWorkRelation` seule : tour `UNKNOWN`, `finalized` false, `attachmentRecovery` true, choix indépendant portant le texte complet, phrase technique, pas de faux refus web. La reprise `forceNewCognitiveWork` termine `COMPLETE`, avec les outils du conducteur et l'instruction `cognitiveWorkRelation` seulement sur ce second appel. Le corps du probe, lorsque le client de test est bien le sien, ne contient pas « Émettre cognitiveWorkRelation » et contient `relation=CONTINUE`. PASS, y compris isolé.
- Fichier d'intégration complet : 7 tests PASS, dont le comptage 140/37 puis 240/62.
- Unitaire de réception : 11 PASS, dont le contrat textuel, le null, le refus de l'autre champ, et l'actionnabilité avec `finalized` false.
- Parcours web sans travail ouvert : PASS.
- Garde de ressources, avec la politique RECETTE v0.2 : 14 PASS. Les plafonds n'ont pas changé.

Le clic dans le navigateur n'a pas été fait. Le composant désactive le bouton seulement lorsque la projection n'est pas actionnable. Cette projection a été produite par le service. Le clic lui-même reste NOT RUN.

## Fichiers

Code : cognitive-work-attachment.ts, run-nora-cognitive-turn.ts, nora-adapter.ts, service.ts, turn-projection.ts.
Tests : cognitive-work-attachment.pg.test.ts, cognitive-final-reception.test.ts.
Documentation factuelle : conducteur, suivi, delivery history, roadmap, registre de couverture, dossier et rapport N02.
Aucun fichier nouveau. Aucune migration.

## Limites

Pas de nouveau LIVE. La charge utile réelle du 16:26 n'a pas été rejouée. RECETTE sert encore `4ba2ce87`. N02 non reçu. N03 ON HOLD. NO RELEASE. NOT ADOPTED.

Gate suivant : revue ChatGPT de `da306f99`, puis un GO distinct pour remplacer la RECETTE.

## Instruction ChatGPT

Lire le commit `da306f99fa173dd35d02e16b2ddc9185ad66285b` sur `review/next-cognitive-attachment-recovery-20261204`, pas la branche produit. Arbre web/src `fdccf70a4208743b61b75db392ff80a98e3d34bd`. Le build non servi est `ih7Yyp8sa9QmB1R6qL7xu`. Ne pas conclure à une preuve LIVE ni à une livraison RECETTE.
