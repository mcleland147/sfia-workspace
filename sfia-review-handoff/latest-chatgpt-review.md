# Review Pack FULL — qualité éditoriale du Journal — 06/12/2026

Cycle 8 — Delivery / implémentation. Profil Standard. Mono-cycle. Le diff intégral depuis `ec1367c34ab92acac2c73a1e5423c4be8ebc2bbe` est inclus. Ce n'est pas une synthèse.

Verdict : READY FOR CHATGPT TECHNICAL REVIEW.

## Git

Worktree `/Users/morris/Projects/sfia-wt-next-structured-output-20261205`. Branche `fix/next-structured-output-isolation`. Parent `ec1367c34ab92acac2c73a1e5423c4be8ebc2bbe`. HEAD local et distant `3c802f0a34075400fb81fa3571c653c99480fb08`. Base `c767ec60`. Fast-forward. 17 fichiers, +221 / −24. Aucun fichier créé. Aucun fichier supprimé.

Arbres : dépôt `d9695813ccbd2148483d7cb067ef1d2886e36e6c`, Next `b1a5925c5b4125020d265ef59366756dd66473f8`, web `4c08f3654587d7008886dd11f974395e20e49a6f`, web/src `c2653720dd75b6332422a51156eb1787177f35e5`.

Commit : https://github.com/mcleland147/sfia-workspace/commit/3c802f0a34075400fb81fa3571c653c99480fb08
Diff : https://github.com/mcleland147/sfia-workspace/compare/ec1367c34ab92acac2c73a1e5423c4be8ebc2bbe...3c802f0a34075400fb81fa3571c653c99480fb08

## Tour Equipéo réussi

Tour `tcmd_b63b5a7c-caa6-4424-bbb8-18da16b0b0f1`, message `msg_864d7367-1eed-4941-8f43-05f6f96304b2`, 2026-12-06 00:58:45 UTC. Qualification QUALIFIED, trois intentions, aucune `decisionPresentation` :

1. `retain_extended_trajectory`, RETAIN_TRAJECTORY, objectRef `trj_06fb295e-fc60-4eaf-adda-e9930e5a4caf`. Décision `dec_8b2e9c10-03ed-4bd9-87f7-447248544254`.
2. `record_trajectory_decision`, RECORD_DECISION, énoncé qui répète la rétention. Décision `dec_5027fcc0-594f-48a1-a50d-eded1b2ae6ec`.
3. `open_functional_design`, OPEN_CYCLE, CONCEPTION_FONCTIONNELLE, dépend de la rétention. Décision `dec_a13fb5a3-5e73-44c8-bbbc-c4da7b64f068`.

Aucune révision d'explication. Le cycle `cyc_035e5039-7cb8-4d66-8469-7ad25d285495` a pour objectif le résumé « Ouvrir maintenant le cycle de conception fonctionnelle. » La sortie provider brute n'est pas conservée. Ce delivery n'a pas réécrit ces lignes : les trois explications sont toujours absentes.

## Causes

J01. Le titre vient de `decisionPresentation` ou, à défaut, d'un objectRef court. `CONCEPTION_FONCTIONNELLE` passait ce filtre. Sans présentation, le titre devient « Arbitrage sans titre éditorial ». Les instructions ne demandaient pas la présentation.

J02. L'explication n'était écrite que si le titre et le résumé étaient tous deux présents. Les trois décisions n'en avaient pas. Le Journal affichait donc l'absence d'explication. Studio ne lit pas la phrase du Pilote pour la reconstituer.

J03. Nora a émis un RECORD_DECISION en plus de RETAIN_TRAJECTORY. Les deux ont été exécutés, parce que ce sont deux intentions distinctes. Studio ne les fusionne pas par similarité.

J04. La restitution d'une rétention réussie ajoutait toujours « L'ouverture d'un cycle reste une décision distincte lorsque tu seras prêt. », même lorsque l'ouverture du même tour avait réussi.

J05. L'objectif du cycle recevait `intent.summary`, donc la phrase d'ouverture.

## Corrections

Nora est instruite de fournir `decisionPresentation` et de ne pas répéter par RECORD un choix déjà porté par RETAIN, OPEN ou CLOSE. L'absence de présentation n'empêche pas l'acte. Une présentation partielle, y compris une motivation sans titre, est enregistrée. Un code technique en capitales n'est plus utilisé comme titre. `cycleObjective` est le seul objectif persisté pour une ouverture ; à défaut, la finalité reste à préciser. La phrase « lorsque tu seras prêt » n'est ajoutée que si le tour n'a pas tenté d'ouverture.

## Preuves

35 tests passés : canonique PostgreSQL 3, éditorial PostgreSQL 5, titres 7, restitution 10, markdown 7. Le chemin injecté conserve la décision, écrit la motivation à côté de l'acte, distingue l'énoncé du titre, et n'utilise pas la phrase d'ouverture comme objectif. La rétention seule garde la phrase de suite. La rétention avec ouverture ne la garde pas. `git diff --check` propre. Build Next réussi.

## DEV

`http://127.0.0.1:3100`. SHA `3c802f0a34075400fb81fa3571c653c99480fb08`. Build `3bZ_mBDpAPHy6a_-mjn6P`. PID 57684. Login 200. Base `sfia_next_dev`. Version `0.0.0-dev`. NO RELEASE. Rollback `/tmp/sfia-dev-rollback-ec1367c3-next`, build `b355Y3YATeOsRISzVy4OA`.

GitHub DEV inchangé : provider real, mutations documentary, une cible. WRITES ENABLED — UNCHANGED BY MORRIS DECISION. Aucun effet GitHub.

RECETTE PID 19349, login 200, build `0okhoVe3MrL9ZDTdYWAYr`.

## Réserves

Les trois décisions Equipéo déjà écrites restent sans titre ni explication. Ce n'est pas repris. Une qualification injectée ne prouve pas que Nora produira spontanément le titre et la motivation. DEV-04 n'est pas fait.

## Diff intégral depuis ec1367c3

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index 480dd53e..b288c843 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -2,6 +2,8 @@

 **VALIDATED IN CONTENT BY MORRIS.** Construction livrée après `89e6f207`. Voir [décision](../governance/decisions/2026-12-05-exclusivite-cognitive-nora.md) et [cartographie et contrat technique](nora/cartographie-et-contrat-neutralite-linguistique-studio.md).

+**Suivi as-built — 06/12/2026, Journal.** Pour chaque décision, Nora qualifie un titre, un résumé et, lorsqu'ils sont établis, la motivation du Pilote ou sa propre lecture. Ce n'est pas une seconde autorisation. L'objectif d'un cycle décrit le travail à produire.
+
 **Suivi as-built — 06/12/2026, option B.** Nora n'a pas à répéter un acte ordinaire dans un second objet. Studio exécute l'intention qualifiée lorsque le contrat de la capacité et les préconditions le permettent. Une demande conditionnelle, une préparation et un refus ne sont pas convertis en engagement inverse.

 **Suivi as-built — 06/12/2026.** Le correctif après `76f6095b` retire la confrontation lexicale, les signaux vides et les fragments du contrat courant. Le contexte initial donne à Nora les trajectoires proposées et retenue, leurs identifiants, versions, étapes dans l'ordre et objectifs. Une liste bornée ou un texte tronqué est annoncé. Nora qualifie elle-même confirmation, contradiction, complément, révision, autorisation et conditions. Studio n'ajoute pas de seconde confirmation lorsque cette qualification est claire et que les règles permettent l'exécution conversationnelle.
diff --git a/projects/sfia-studio-next/architecture-technique/nora/cartographie-et-contrat-neutralite-linguistique-studio.md b/projects/sfia-studio-next/architecture-technique/nora/cartographie-et-contrat-neutralite-linguistique-studio.md
index 1aee371d..0412bd92 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/cartographie-et-contrat-neutralite-linguistique-studio.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/cartographie-et-contrat-neutralite-linguistique-studio.md
@@ -104,6 +104,10 @@ Cycle de construction à router SFIA v2.6 au GO technique ; profil Critical just

 STOP si changement non autorisé, besoin de migration ou changement de gate, impossibilité de conserver une garantie sensible, défaut d'ownership, régression significative, divergence Git ou contamination DEV/RECETTE. Aucun GO technique dans ce document. Aucun ADOPTED ni BEHAVIOR PROVEN anticipé. Suite : revue de conception et GO distinct, construction intégrée, revue ChatGPT, qualification Morris, clôture, réception, GO RECETTE distinct, reprise N04.

+## 10. As-built éditorial — 06/12/2026
+
+Le tour Equipéo réussi a montré trois décisions sans présentation, une explication absente, une restitution contradictoire et un objectif de cycle égal au résumé d'ouverture. Nora reste seule à qualifier le titre, la motivation et l'objectif. Studio les conserve lorsqu'ils sont fournis, n'en fait pas une condition d'acte, et ne reconstruit pas un titre depuis l'énoncé ou un code technique.
+
 ## 9. As-built de l'option B — 06/12/2026

 Morris valide l'option B après le diagnostic `615620c8`. Une intention ordinaire qualifiée par Nora n'a pas à être répétée dans `humanAct`. Studio admet `REQUEST_EFFECT`, l'opération et le référent canonique, puis contrôle l'objet, l'état, la version fournie, le projet et les restrictions. `EXPLAIN`, `EXPLORE` et `PREPARE` n'exécutent pas l'acte. Une levée de restriction reste hors du chemin conversationnel. Pour la publication et le merge, seul un `NONE` explicite autorise l'exécution immédiate. Le dépôt nommé et la branche de base nommée sont respectés ou refusés. Les écritures GitHub de DEV restent dans leur configuration actuelle. La qualification naturelle Equipéo n'est pas rejouée par ce correctif.
diff --git a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
index c4c43832..e24d01f4 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Contrat technique : qualification sémantique et mobilisation gouvernée

+> **Suivi as-built — 06/12/2026, Journal.** `decisionPresentation` contextualise la décision sans l'autoriser. `cycleObjective` porte le travail du cycle, pas la phrase d'ouverture. `RECORD_DECISION` ne répète pas un choix déjà porté par `RETAIN_TRAJECTORY` ou `OPEN_CYCLE`.
+
 > **Suivi as-built — 06/12/2026, option B.** Pour un acte ordinaire, la qualification canonique est `REQUEST_EFFECT` avec l'opération et ses paramètres. `humanAct` est retiré du contrat courant. La cible de rétention est `objectRef`. Un statut de condition absent n'est pas une absence qualifiée. Ce suivi ne modifie pas SEM-01–08.

 > **Suivi as-built — 06/12/2026.** Nora qualifie l'autorisation, sa portée, sa cible et les conditions. Studio vérifie les préconditions applicatives et les conditions objectivement vérifiables. `NONE` est une absence de condition explicitement qualifiée. `OPEN`, `UNVERIFIABLE`, `SATISFIED`, un statut absent ou incohérent sur un effet sensible ne deviennent pas une autorisation. Une préparation n'est pas une autorisation. Une publication n'est pas un merge. Ce suivi ne modifie pas SEM-01–08.
diff --git a/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-journal.md b/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-journal.md
index 6039769b..8379f35c 100644
--- a/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-journal.md
+++ b/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-journal.md
@@ -2,6 +2,8 @@

 **VALIDATED IN CONTENT BY MORRIS.** Construction livrée après `89e6f207`. Voir [décision](../../governance/decisions/2026-12-05-exclusivite-cognitive-nora.md) et [cartographie et contrat](../nora/cartographie-et-contrat-neutralite-linguistique-studio.md).

+**Suivi as-built — 06/12/2026, Journal.** Nora fournit `decisionPresentation` : titre métier, résumé, motivation exprimée par le Pilote lorsqu'elle existe, et lecture propre lorsqu'elle est établie. L'absence de cette présentation n'empêche pas l'enregistrement. Le titre n'est pas découpé dans l'énoncé ni pris sur un code technique. L'objectif d'un cycle est `cycleObjective`, distinct de la phrase d'ouverture. `RETAIN_TRAJECTORY` et `OPEN_CYCLE` sont déjà les décisions ; elles ne sont pas répétées par un `RECORD_DECISION` du même choix.
+
 **Suivi as-built — 06/12/2026, option B.** L'ancre technique relie le message, l'intention et l'objet vérifié par Studio. Elle ne contient pas de fragment ni de seconde qualification de posture.

 **Suivi as-built — 06/12/2026.** Une présentation de décision absente reste absente. Une présentation nulle ou non conforme au schéma est retirée et n'invalide pas la décision. La fusion d'une provenance supplémentaire relit la ligne courante sous verrou, dans la même transaction que l'écriture. Une cible qui n'est plus applicable n'est pas annoncée comme conservée. L'équivalence ne devient pas une révision.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index fea86f23..7c9a83a4 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## Complément DEV — 06/12/2026 — qualité éditoriale du Journal
+
+Parent `ec1367c3`. Le tour Equipéo `tcmd_b63b5a7c-caa6-4424-bbb8-18da16b0b0f1` a retenu la trajectoire et ouvert le cycle, puis a aussi enregistré un `RECORD_DECISION` redondant. Aucune des trois décisions n'avait de `decisionPresentation`. Aucune explication n'a été écrite. L'objectif du cycle a repris le résumé d'ouverture. La restitution de rétention annonçait encore une ouverture à venir. Ce correctif demande à Nora le titre, le résumé et la motivation, sans en faire une condition d'enregistrement. L'objectif du cycle vient de `cycleObjective`, pas du résumé d'ouverture. Une opération métier déjà décisive ne doit pas être répétée par `RECORD_DECISION`. Les données Equipéo ne sont pas reprises. NO RELEASE. `0.0.0-dev`. Le SHA servi est celui du commit de cette note.
+
 ## Complément DEV — 06/12/2026 — contrat canonique d'intention

 Parent `18d4618c`. Diagnostic `615620c8`. Morris valide l'option B : pour un acte ordinaire, `REQUEST_EFFECT`, l'opération et ses paramètres métier suffisent. `humanAct` n'est plus un second contrat. La rétention lit `objectRef`. Une version explicitement qualifiée reste vérifiée. La levée d'une restriction reste un geste explicite. Un statut de condition absent n'est pas `NONE`. Le dépôt et la branche de base désignés ne sont pas remplacés en silence. Les écritures GitHub DEV restent activées, par décision de Morris, sans effet réel dans ce delivery. Aucune migration. NO RELEASE. `0.0.0-dev`. RECETTE non touchée. Le SHA servi est celui du commit de cette note. Equipéo n'a pas été modifié. Qualification naturelle DEV-03C non rejouée.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index cb4685e8..e973ec67 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Living Roadmap

+## ÉTAT COURANT — 06/12/2026 — qualité éditoriale après DEV-03C
+
+Le pilotage de DEV-03C est acquis sur `ec1367c3`. Le Journal montrait trois décisions sans titre métier ni motivation, dont un arbitrage qui répétait la rétention, et le cycle affichait la phrase d'ouverture comme objectif. Le correctif aligne la présentation éditoriale, la restitution du tour et l'objectif du cycle, sans revenir sur le contrat d'intention et sans reprendre les décisions déjà en base. DEV-04 reste à faire par Morris après revue. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.
+
 ## ÉTAT COURANT — 06/12/2026 — contrat canonique d'intention

 Morris valide l'option B. Le diagnostic `615620c8` est la cause retenue : la qualification Equipéo était complète et le second objet `humanAct` la faisait refuser. Le correctif retire cette représentation pour les actes ordinaires, lit la cible dans `objectRef`, et refuse une publication ou un merge dont le statut de condition n'est pas un `NONE` explicite. Les écritures GitHub DEV restent activées, sans effet réel de ce delivery. DEV-03C naturel n'est pas rejoué. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED. Suite : revue technique ChatGPT, puis Morris reprend la même formulation dans Equipéo.
diff --git a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
index ff48b7af..63ef6c2b 100644
--- a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
+++ b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement

+## Checkpoint 06/12/2026 — qualité éditoriale du Journal
+
+IMPLEMENTED sur le chemin conversationnel injecté. Une présentation absente n'empêche pas la décision. Une présentation fournie est conservée à côté de l'acte, avec la motivation humaine distincte de l'énoncé. L'objectif du cycle n'est plus le résumé d'ouverture. La restitution de rétention ne contredit pas une ouverture réussie dans le même tour. COVERAGE VERIFIED sur ces contrats. La production spontanée de Nora n'est pas prouvée. Les décisions Equipéo déjà écrites ne sont pas reprises. DEV-04 NOT RUN.
+
 ## Checkpoint 06/12/2026 — contrat canonique d'intention

 IMPLEMENTED. Une qualification de la forme persistée lors de DEV-03C, sans `humanAct`, retient la trajectoire désignée et ouvre uniquement le cycle demandé, sur `sfia_next_e2e`. Un statut de condition absent ne devient pas `NONE`. Le dépôt et la branche de base désignés sont projetés. COVERAGE VERIFIED sur ces contrats. Pas de qualification LIVE. Pas d'effet GitHub REAL. Les écritures DEV restent activées par décision de Morris. BEHAVIOR PROVEN non déclaré. DEV-03C naturel non rejoué. Réception DEV non prononcée.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index d7ae0093..985f184e 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1410,7 +1410,8 @@ async function runLiveWithToolsInner(
     "  • Révision adaptative : modification ciblée (quelques règles/sections) OU réécriture intégrale si refonte globale — selon l'intention et le volume. Pas de déclencheur lexical.",
     "  • N'annonce jamais qu'un document est « disponible dans la visionneuse » tant que Studio n'a pas confirmé documentSave/pendingCandidate.",
     "- REQUEST_EFFECT : engagement établi du Pilote. (a) effets protégés hors création documentaire naturelle (D2 projet, D5 ouverture/retenue, D6, Git/publication/merge) UNIQUEMENT lorsque le Pilote décide vraiment ; (b) d4.record_knowledge peut être REQUEST_EFFECT de façon autonome et sélective pour entretenir la mémoire du projet (voir MÉMOIRE DURABLE ci-dessous). EXPLAIN, EXPLORE et PREPARE ne font pas exécuter l'acte. Jamais REQUEST_EFFECT pour une question, une hypothèse, une recommandation, une préparation seule, une condition encore ouverte, ou un refus. Un refus n'est pas une décision inverse : le retrait s'exprime par l'opération de retrait, pas par un enregistrement négatif.",
-    "- Acte ordinaire D5/D6 : REQUEST_EFFECT + pilotageOperation + les paramètres métier suffisent. N'ajoute pas d'objet humanAct, de posture, ni de second identifiant de cible. RETAIN_TRAJECTORY : parameters.objectRef = l'identifiant de la trajectoire désignée, jamais la plus récente ni la seule disponible si elle n'a pas été désignée. OPEN_CYCLE : parameters.cycleType, et dependsOn la rétention lorsque les deux sont demandés ensemble. Une levée de restriction ne s'exécute pas depuis la conversation.",
+    "- Acte ordinaire D5/D6 : REQUEST_EFFECT + pilotageOperation + les paramètres métier suffisent. N'ajoute pas d'objet humanAct, de posture, ni de second identifiant de cible. RETAIN_TRAJECTORY formalise déjà la décision de retenir la trajectoire : parameters.objectRef = l'identifiant désigné, jamais la plus récente ni la seule disponible si elle n'a pas été désignée. OPEN_CYCLE formalise déjà la décision d'ouverture : parameters.cycleType, dependsOn la rétention lorsque les deux sont demandés ensemble, et parameters.cycleObjective = le résultat métier des travaux du cycle, distinct de la phrase d'ouverture. CLOSE_CYCLE formalise la clôture. N'émets pas RECORD_DECISION seulement pour répéter un choix déjà porté par RETAIN_TRAJECTORY, OPEN_CYCLE ou CLOSE_CYCLE. RECORD_DECISION reste réservé à un arbitrage métier qui n'a pas déjà son opération. Une levée de restriction ne s'exécute pas depuis la conversation.",
+    "- Présentation éditoriale : pour chaque décision humaine que tu fais enregistrer, ajoute parameters.decisionPresentation = { title, summary, expressedMotivation?, contextualAnalysis? }. title est un titre métier court, pas le type technique ni un identifiant. summary dit la portée. expressedMotivation reformule la raison réellement dite par le Pilote, et seulement celle-là. contextualAnalysis est ta lecture, distincte de cette raison. Si aucune raison humaine n'est exprimée et qu'aucune analyse utile n'est établie, omets les deux. Cette présentation n'autorise pas l'acte : son absence n'empêche pas l'enregistrement.",
     "- MP-09 multi-intentions : si le Pilote combine plusieurs actes gouvernés (ex. consolider des acquis D4 PUIS proposer une évolution de trajectoire D5, ou ouvrir un cycle ET enchaîner), émets des intents REQUEST_EFFECT séparés avec capabilityId exact (d4.record_knowledge / d5.pilotage_command / d6.human_decision), chacun typé, et dependsOn lorsque la dépendance est réelle. Studio vérifie les préconditions propriétaires (y compris inter-capacités) — n'omets pas une dépendance réelle pour forcer l'effet, et ne transforme pas un GO explicite en PREPARE. Studio applique chaque binding admissible — pas un seul « gagnant ».",
     "- PROPOSE_TRAJECTORY : lorsque le Pilote réoriente l'ordre des travaux futurs, émets d5.pilotage_command REQUEST_EFFECT + pilotageOperation=PROPOSE_TRAJECTORY + summary = orientation + parameters.forecastSteps = étapes structurées (cycleType, order, rationale). Studio persiste via D5 — jamais depuis un body client libre. RETAIN_TRAJECTORY uniquement sur GO explicite de retenue.",
     "- RECORD_DECISION : lorsqu'un arbitrage métier est structurant, émets une intention distincte capabilityId=d6.human_decision, mode=REQUEST_EFFECT, parameters.pilotageOperation=RECORD_DECISION, parameters.statement = l'énoncé métier précis (objet, choix, portée, conditions utiles). Le Pilote n'a pas à nommer ces champs. Plusieurs arbitrages distincts dans le même message = plusieurs intentions, chacune avec son propre statement. N'y recopie pas le message entier. Une décision cohérente ne se découpe pas en micro-actes. Aucun cycle actif n'est requis pour une portée projet.",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-restitution.ts b/projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-restitution.ts
index 6339e962..be2c60f6 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-restitution.ts
@@ -59,7 +59,10 @@ function stripPreEffectHedges(text: string): string {
  * Natural métier restitution (MP-11 / Morris 2026-11-27).
  * Confirm only after Studio owner outcome; avoid technical « Résultat Studio » blocks.
  */
-function effectSplit(effect: NonNullable<PilotageEffectView>): {
+function effectSplit(
+  effect: NonNullable<PilotageEffectView>,
+  turn?: { openCycleAttempted?: boolean },
+): {
   conversation: string[];
   activity: string[];
 } {
@@ -84,10 +87,10 @@ function effectSplit(effect: NonNullable<PilotageEffectView>): {
         return { conversation: lines, activity: [lines[0]!] };
       }
       if (effect.operation === "RETAIN_TRAJECTORY") {
-        const lines = [
-          "L'orientation de trajectoire est retenue.",
-          "L'ouverture d'un cycle reste une décision distincte lorsque tu seras prêt.",
-        ];
+        const lines = ["L'orientation de trajectoire est retenue."];
+        if (!turn?.openCycleAttempted) {
+          lines.push("L'ouverture d'un cycle reste une décision distincte lorsque tu seras prêt.");
+        }
         return { conversation: lines, activity: [lines[0]!] };
       }
       if (effect.operation === "RECORD_DECISION" || effect.operation === "REVISE_DECISION") {
@@ -228,6 +231,8 @@ export function composePilotageEffectRestitution(input: {
   if (ordered.length === 0) {
     return prior;
   }
+  const openCycleAttempted = ordered.some((effect) => effect.operation === "OPEN_CYCLE");
+  const turn = { openCycleAttempted };
   const applied = ordered.filter((effect) => (effect.status ?? "").toUpperCase() === "APPLIED");
   const others = ordered.filter((effect) => (effect.status ?? "").toUpperCase() !== "APPLIED");
   const sections: string[] = [];
@@ -237,7 +242,7 @@ export function composePilotageEffectRestitution(input: {
       const lines = recordRun.map((effect) => `- ${displayedStatement(effect) || "arbitrage"}`);
       sections.push(`J'ai enregistré ${recordRun.length} arbitrages :\n${lines.join("\n")}`);
     } else if (recordRun.length === 1) {
-      const facts = effectSplit(recordRun[0]!).conversation;
+      const facts = effectSplit(recordRun[0]!, turn).conversation;
       if (facts.length > 0) sections.push(facts.join("\n\n"));
     }
     recordRun = [];
@@ -248,12 +253,12 @@ export function composePilotageEffectRestitution(input: {
       continue;
     }
     flushRecords();
-    const facts = effectSplit(effect).conversation;
+    const facts = effectSplit(effect, turn).conversation;
     if (facts.length > 0) sections.push(facts.join("\n\n"));
   }
   flushRecords();
   for (const effect of others) {
-    const facts = effectSplit(effect).conversation;
+    const facts = effectSplit(effect, turn).conversation;
     if (facts.length > 0) {
       sections.push(facts.join("\n\n"));
     }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
index fe684ec7..51c1a6fc 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
@@ -120,6 +120,11 @@ export const QualifiedIntentItemSchema = z.object({
       /** Soft target ~240. */
       pathHint: z.string().max(LIVE_PROSE_HARD_MAX).optional(),
       cycleType: z.string().max(64).optional(),
+      /**
+       * Business result of the cycle's work. Distinct from the opening
+       * statement and from the intent summary. Absent means not yet established.
+       */
+      cycleObjective: z.string().max(LIVE_PROSE_HARD_MAX).optional(),
       toCycleType: z.string().max(64).optional(),
       methodRef: z.string().max(120).optional(),
       methodVersion: z.string().max(64).optional(),
@@ -1172,7 +1177,10 @@ function pilotageBindingFromIntent(
     statement: intent.parameters.statement,
     restrictionKindHint: intent.parameters.restrictionKindHint,
     restrictionTargetRefHint: intent.parameters.restrictionTargetRefHint,
-    objective: intent.summary,
+    objective:
+      operation === "OPEN_CYCLE" || operation === "TRANSITION_CYCLE"
+        ? intent.parameters.cycleObjective
+        : intent.summary,
     forecastSteps: intent.parameters.forecastSteps,
     decisionPresentation: intent.parameters.decisionPresentation,
   };
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index b45ff6ad..cad8f73e 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -3287,7 +3287,7 @@ export async function postUserMessageAndNora(
           const preQualified = {
             clarity: "CLEAR" as const,
             operation: pilotageBinding.operation,
-            objective: pilotageBinding.objective ?? content,
+            objective: pilotageBinding.objective,
             statement: pilotageBinding.statement,
             objectRef: pilotageBinding.objectRef,
             decisionId: pilotageBinding.decisionId,
@@ -3341,22 +3341,27 @@ export async function postUserMessageAndNora(
             }
             pilotageEffectRecords.push(effectRecord);
           }
-          if (
-            outcome.decisionId &&
-            outcome.humanDecisionCreated &&
-            pilotageBinding.decisionPresentation?.title?.trim() &&
-            pilotageBinding.decisionPresentation.summary?.trim()
-          ) {
+          const presentation = pilotageBinding.decisionPresentation;
+          const hasEditorial = Boolean(
+            presentation &&
+              (presentation.title?.trim() ||
+                presentation.summary?.trim() ||
+                presentation.expressedMotivation?.trim() ||
+                presentation.contextualAnalysis?.trim()),
+          );
+          if (outcome.decisionId && outcome.humanDecisionCreated && hasEditorial && presentation) {
             try {
               const { appendDecisionExplanationRevision } = await import(
                 "@/domains/knowledge/journal"
               );
-              const { composeDecisionEditorialDocument, qualifyDecisionEditorial } =
-                await import("@/domains/knowledge/journal-editorial");
-              const presentation = pilotageBinding.decisionPresentation;
+              const {
+                HISTORICAL_DECISION_TITLE,
+                composeDecisionEditorialDocument,
+                qualifyDecisionEditorial,
+              } = await import("@/domains/knowledge/journal-editorial");
               const qualified = qualifyDecisionEditorial({
-                title: presentation.title!.trim(),
-                summary: presentation.summary!.trim(),
+                title: presentation.title?.trim() || HISTORICAL_DECISION_TITLE,
+                summary: presentation.summary?.trim() || "",
                 expressedMotivation: presentation.expressedMotivation,
                 contextualAnalysis: presentation.contextualAnalysis,
               });
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts b/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts
index 9d349a0f..284e8709 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts
@@ -155,6 +155,7 @@ function readableLegacyLabel(value: string | null | undefined): string | null {
   const ref = (value ?? "").trim();
   if (!ref || ref.length > 80 || wordCount(ref) > 12) return null;
   if (/^(dec_|msg_|proj_|cmd_|trj_|cyc_|grs_|meth_)/i.test(ref)) return null;
+  if (/^[A-Z][A-Z0-9_]+$/.test(ref)) return null;
   return ref;
 }

diff --git a/projects/sfia-studio-next/web/src/domains/pilotage/cycle-objective-display.ts b/projects/sfia-studio-next/web/src/domains/pilotage/cycle-objective-display.ts
index 3eb3b957..6d05d2f6 100644
--- a/projects/sfia-studio-next/web/src/domains/pilotage/cycle-objective-display.ts
+++ b/projects/sfia-studio-next/web/src/domains/pilotage/cycle-objective-display.ts
@@ -8,6 +8,7 @@ const OPERATIONAL_OBJECTIVE = new RegExp(
   [
     "^\\s*OPEN_CYCLE\\b",
     "^\\s*Cycle\\s+[A-Z_]+\\s*$",
+    "^\\s*ouvrir\\b",
     "ouvrir\\s+le\\s+(premier\\s+)?cycle",
     "ouverture\\s+(effective\\s+)?(du\\s+)?cycle",
     "reprendre\\s+le\\s+cycle\\s+déjà\\s+actif",
diff --git a/projects/sfia-studio-next/web/src/domains/pilotage/service.ts b/projects/sfia-studio-next/web/src/domains/pilotage/service.ts
index 3470902f..a1be7862 100644
--- a/projects/sfia-studio-next/web/src/domains/pilotage/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/pilotage/service.ts
@@ -734,7 +734,10 @@ async function classifyCommand(tx: DbTx, input: ClientEnvelope): Promise<Classif
     const qualified: ClearIntent = {
       clarity: "CLEAR",
       operation: matched.operation,
-      objective: matched.objective ?? (utterance || message.content),
+      objective:
+        matched.operation === "OPEN_CYCLE" || matched.operation === "TRANSITION_CYCLE"
+          ? (matched.objective ?? "")
+          : (matched.objective ?? (utterance || message.content)),
       statement: matched.statement,
       objectRef: matched.objectRef,
       decisionId,
diff --git a/projects/sfia-studio-next/web/tests/integration/canonical-intent-dev03c.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/canonical-intent-dev03c.pg.test.ts
index a13c1e7c..78794968 100644
--- a/projects/sfia-studio-next/web/tests/integration/canonical-intent-dev03c.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/canonical-intent-dev03c.pg.test.ts
@@ -6,7 +6,14 @@
 import { and, eq } from "drizzle-orm";
 import { beforeAll, describe, expect, it } from "vitest";
 import { db } from "@/db/client";
-import { humanDecisions, pilots, preparations, projectCycles, trajectoryRevisions } from "@/db/schema";
+import {
+  humanDecisions,
+  knowledgeDecisionExplanationRevisions,
+  pilots,
+  preparations,
+  projectCycles,
+  trajectoryRevisions,
+} from "@/db/schema";
 import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
 import type { NoraGenerateInput, NoraGenerateResult } from "@/domains/conversation/nora-adapter";
 import { postUserMessageAndNora } from "@/domains/conversation/service";
@@ -192,6 +199,8 @@ describe("canonical intent without humanAct (PG)", () => {
     expect(cycles).toHaveLength(1);
     expect(cycles[0]?.cycleType).toBe("CONCEPTION_FONCTIONNELLE");
     expect(cycles[0]?.status).toBe("ACTIVE");
+    expect(cycles[0]?.objective).toMatch(/Finalité métier à préciser/);
+    expect(cycles[0]?.objective).not.toMatch(/^Ouvrir/i);

     const replay = await postUserMessageAndNora(
       seeded.pilotId,
@@ -257,4 +266,119 @@ describe("canonical intent without humanAct (PG)", () => {
       .where(and(eq(trajectoryRevisions.projectId, seeded.projectId), eq(trajectoryRevisions.status, "RETAINED")));
     expect(retained).toHaveLength(0);
   });
+
+  it("keeps the decision when the editorial reading is present and stores it beside the act", async () => {
+    const seeded = await seedProject();
+    const proposed = await executePilotageCommand(seeded.pilotId, seeded.projectId, {
+      clientCommandKey: newId("ck"),
+      expectedRevision: 0,
+      sourceKind: "COGNITIVE_PROPOSAL",
+      sourceRef: newId("cog"),
+      actInstanceId: newId("act"),
+      operation: "PROPOSE_TRAJECTORY",
+      orientation: "Jusqu'au bilan du pilote",
+      forecastJson: [
+        { order: 1, cycleType: "CONCEPTION_FONCTIONNELLE", rationale: "Premier travail", certainty: "QUALIFIED" },
+      ],
+    });
+    const designated = proposed.effects.find((effect) => effect.effectKind === "PROPOSE")?.targetRef;
+    if (!designated) throw new Error("trajectoire absente");
+    const validated = validateNoraTurnQualification({
+      schemaVersion: SCHEMA,
+      status: "QUALIFIED",
+      goal: "Retenir et ouvrir",
+      replyDraft: "Je retiens la trajectoire et j'ouvre la conception.",
+      intents: [
+        {
+          id: "retain_extended_trajectory",
+          capabilityId: "d5.pilotage_command",
+          mode: "REQUEST_EFFECT",
+          summary: "Retenir la trajectoire désignée.",
+          parameters: {
+            pilotageOperation: "RETAIN_TRAJECTORY",
+            objectRef: designated,
+            decisionPresentation: {
+              title: "Validation de la trajectoire jusqu'au bilan du pilote",
+              summary: "La trajectoire couvre le MVP et reste adaptable.",
+              expressedMotivation:
+                "Le Pilote veut une visibilité jusqu'à la mise en service et au bilan, tout en gardant les travaux adaptables.",
+            },
+          },
+          constraints: [],
+          dependsOn: [],
+          sourceEvidence: [],
+        },
+        {
+          id: "open_functional_design",
+          capabilityId: "d5.pilotage_command",
+          mode: "REQUEST_EFFECT",
+          summary: "Ouvrir maintenant le cycle de conception fonctionnelle.",
+          parameters: {
+            pilotageOperation: "OPEN_CYCLE",
+            cycleType: "CONCEPTION_FONCTIONNELLE",
+            cycleObjective:
+              "Définir les parcours, les règles et les critères de réussite du premier incrément.",
+            decisionPresentation: {
+              title: "Ouverture du cycle de conception fonctionnelle",
+              summary: "Les travaux de conception commencent maintenant.",
+              contextualAnalysis: "Le cycle ouvert est le premier de la trajectoire retenue.",
+            },
+          },
+          constraints: [],
+          dependsOn: ["retain_extended_trajectory"],
+          sourceEvidence: [],
+        },
+      ],
+    });
+    if (!validated.ok) throw new Error(validated.reason);
+    const turn = await postUserMessageAndNora(
+      seeded.pilotId,
+      seeded.preparationId,
+      "Je retiens cette trajectoire et je commence la conception.",
+      {
+        clientTurnKey: newId("ctk"),
+        generateReply: async (input: NoraGenerateInput): Promise<NoraGenerateResult> => {
+          const policy = input.policyOverride ?? buildCognitivePolicy(input.userText);
+          return {
+            content: validated.value.replyDraft,
+            status: "COMPLETE",
+            generationId: newId("gen"),
+            mode: "deterministic-fixture",
+            policy,
+            modelRequested: policy.modelRequested,
+            modelApplied: null,
+            effortRequested: policy.effortRequested,
+            effortApplied: null,
+            attempts: [],
+            toolCallsObserved: 0,
+            d4CharsReturned: 0,
+            observedToolSources: [],
+            qualification: validated.value,
+          };
+        },
+      },
+    );
+    expect(turn.status).toBe("COMPLETE");
+    const decisions = await db
+      .select()
+      .from(humanDecisions)
+      .where(eq(humanDecisions.projectId, seeded.projectId));
+    expect(decisions.map((row) => row.kind).sort()).toEqual(["OPEN_CYCLE", "RETAIN_TRAJECTORY"]);
+    const retain = decisions.find((row) => row.kind === "RETAIN_TRAJECTORY")!;
+    expect(retain.statement).not.toBe("Validation de la trajectoire jusqu'au bilan du pilote");
+    const explanations = await db
+      .select()
+      .from(knowledgeDecisionExplanationRevisions)
+      .where(eq(knowledgeDecisionExplanationRevisions.decisionId, retain.id));
+    expect(explanations).toHaveLength(1);
+    expect(explanations[0]?.explanationMarkdown).toContain("Motivation exprimée par le Pilote");
+    expect(explanations[0]?.explanationMarkdown).toContain("visibilité jusqu'à la mise en service");
+    const cycle = (
+      await db.select().from(projectCycles).where(eq(projectCycles.projectId, seeded.projectId))
+    )[0]!;
+    expect(cycle.objective).toBe(
+      "Définir les parcours, les règles et les critères de réussite du premier incrément.",
+    );
+    expect(cycle.objective).not.toBe("Ouvrir maintenant le cycle de conception fonctionnelle.");
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/ensemble07-pilotage-effect-restitution.test.ts b/projects/sfia-studio-next/web/tests/unit/ensemble07-pilotage-effect-restitution.test.ts
index bfd2aca0..2d79f01e 100644
--- a/projects/sfia-studio-next/web/tests/unit/ensemble07-pilotage-effect-restitution.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ensemble07-pilotage-effect-restitution.test.ts
@@ -91,6 +91,27 @@ describe("E07 post-effect métier restitution", () => {
     expect(out).not.toMatch(/état du projet a été mis à jour/i);
   });

+  it("does not ask to open a cycle that the same turn already opened", () => {
+    const out = composePilotageEffectRestitution({
+      priorContent: "Je retiens la trajectoire et j'ouvre le cycle.",
+      effects: [
+        { attempted: true, operation: "RETAIN_TRAJECTORY", status: "APPLIED" },
+        { attempted: true, operation: "OPEN_CYCLE", status: "APPLIED" },
+      ],
+    });
+    expect(out).toMatch(/orientation de trajectoire est retenue/i);
+    expect(out).toMatch(/cycle demandé est maintenant ouvert/i);
+    expect(out).not.toMatch(/lorsque tu seras prêt/i);
+  });
+
+  it("keeps the next-step sentence when only the trajectory was retained", () => {
+    const out = composePilotageEffectRestitution({
+      priorContent: "Je retiens la trajectoire.",
+      effects: [{ attempted: true, operation: "RETAIN_TRAJECTORY", status: "APPLIED" }],
+    });
+    expect(out).toMatch(/lorsque tu seras prêt/i);
+  });
+
   it("backward-compatible single effect via effect prop", () => {
     const out = composePilotageEffectRestitution({
       priorContent: "ok",
diff --git a/projects/sfia-studio-next/web/tests/unit/journal-decision-editorial.test.ts b/projects/sfia-studio-next/web/tests/unit/journal-decision-editorial.test.ts
index a7104d63..50dc89e3 100644
--- a/projects/sfia-studio-next/web/tests/unit/journal-decision-editorial.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/journal-decision-editorial.test.ts
@@ -50,6 +50,12 @@ describe("Journal decision editorial (D6 display-only)", () => {
         objectRef: "trj_123",
       }),
     ).toBe(HISTORICAL_DECISION_TITLE);
+    expect(
+      composeDecisionDisplayTitle({
+        statement: "Ouvrir maintenant le cycle de conception fonctionnelle.",
+        objectRef: "CONCEPTION_FONCTIONNELLE",
+      }),
+    ).toBe(HISTORICAL_DECISION_TITLE);
   });

   it("keeps the official choice intact and the summary separate", () => {
```
