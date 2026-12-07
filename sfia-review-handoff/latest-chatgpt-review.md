# Review Pack — socle contractuel et documentaire

Date et heure : 07/12/2026 02:07 Europe/Paris.
Cycle : 1 seulement. Profil Critical. Type 8 Delivery. Typologie INC.
Branche : fix/next-contract-reliability-experience.
Base : aa467df5a4a704340d5e4a3e260cd33167409ade.
Candidat : 3b4dc3dd9becc520d08ed6c508676ced487408d0.
Dépôt : mcleland147/sfia-workspace.
Ce rapport couvre uniquement ce cycle. Il remplace tout contenu précédent de ce fichier.

## 1. Objectif et périmètre

Construire le socle qui permet à Nora de produire un contrat intégral exploitable, de distinguer les sources consultées des sources nécessaires à Cursor, et de retrouver les publications enregistrées, y compris les plus anciennes. Admission, empreinte, fencing et transmission intégrale conservés. Cycle 2 non commencé. Macro-lot 2 non commencé. Aucun dispatch Cursor LIVE. Aucune publication Git métier.

## 2. Git Truth Check

Initial, avant construction :
- Workspace de construction : /Users/morris/Projects/sfia-wt-next-contract-reliability
- Branche créée depuis aa467df5, qui n'existait pas encore sur origin.
- aa467df5 a le même arbre web et web/src que d7308336 : web 286e736147b037dec1036fac0aebd356e625e488, src cbcf286a0ecf5c80526efc307adc7d47f0a9c5b6.
- origin/main : 48314eb3f66ce4df7d1b7736196da12d78991cce.
- Aucun fichier modifié au moment de la création du worktree.

Final :
- HEAD local et distant : 3b4dc3dd9becc520d08ed6c508676ced487408d0.
- Parent : aa467df5a4a704340d5e4a3e260cd33167409ade.
- Arbre : 088d9956a092bac526f791b781a320644b4c5adc.
- Arbre web : 126bd7c6db0af26905ebaee571367715cf846a2b.
- Arbre web/src : 945032cfda1f59f2eaf95b2eff6d3bedd9969d20.
- origin/main, origin/docs/next-n05-qualification-consolidated et origin/fix/next-recette-operational-authority inchangés : 48314eb3, aa467df5, d7308336.
- Worktree propre après le commit. Publication fast-forward, sans force-push.

URL du commit : https://github.com/mcleland147/sfia-workspace/commit/3b4dc3dd9becc520d08ed6c508676ced487408d0
Comparaison : https://github.com/mcleland147/sfia-workspace/compare/aa467df5a4a704340d5e4a3e260cd33167409ade...3b4dc3dd9becc520d08ed6c508676ced487408d0

## 3. Sources lues

Cadrage et suivi de la remédiation, à aa467df5. Décisions et politiques déjà en base : exclusivité cognitive, conduite native, ENV-01, versioning. Code propriétaire lu avant modification : nora-contract-bridge, cursor-contract-production-tool, nora-adapter, service, d4-read-tools, publication-effect-view, publication-projection-service, technical-contract, restitution-obligations, mandate-applicability, ContractViewer, realization-presentation. Registre N05 R01–R35 consulté pour qualifier le reliquat, pas pour le réécrire.

## 4. Causes établies

Le bridge plaçait l'instruction de Nora après une recomposition Studio, sous le titre « Élaboration Nora », et copiait le résultat attendu dans le titre lorsqu'aucun titre n'était fourni. Le champ title du tool n'était pas repris dans le corps. Les conditions STOP contenaient la chaîne interne « claim fence invalid », déjà traduite à l'affichage mais encore stockée. Le contexte de tour ne montrait que trois publications récentes, avec un SHA abrégé, sans moyen de retrouver une publication plus ancienne. assessDeterminingD4Dependencies n'est appelée par aucun parcours d'exécution.

## 5. Conception retenue

Une seule représentation canonique. L'instruction technique est le texte de Nora. Les faits Studio sont un chapitre « Repères Studio » : sources consultées, sources nécessaires, limite de publication, absence d'autorisation. Le titre vient de Nora. À défaut, le libellé stable est « Contrat de réalisation », sans troncature et sans copie de la mission. realizationSources est un champ facultatif du même appel, conservé dans l'instruction et le volet des preuves. Aucune table nouvelle. La lecture de révision joint les documentPublicationRefs du document, jusqu'à vingt, avec le SHA de commit complet. L'absence de ligne est « non enregistré ici », pas « absent de Git ». opposableRealizationRestrictions nomme ces sources et ne les contrôle pas. Les trois textes canoniques de restitution ne sont pas modifiés, pour ne pas invalider les contrats historiques. La projection rappelle que l'obligation Git n'élargit pas un mandat qui exclut la publication. Le fencing transactionnel n'est pas modifié.

Alternative écartée : vider publicationOps lorsque Git n'est pas requis. Le contrôle de préparation traite un dépôt nommé sans opération comme une destination absente. Ce changement aurait bloqué des contrats existants. Il relève du point d'effet, pas de ce socle.

## 6. Modifications

Voir le diff complet en annexe. Fichiers créés : as-built du socle, test PostgreSQL des publications enregistrées. Fichiers modifiés : bridge, tool, adapter, service, lecture D4, contrat technique, applicabilité, visionneuse, tests unitaires, cinq documents de conception ou d'architecture, delivery-history.

## 7. Tests

Commandes exécutées depuis projects/sfia-studio-next/web, avec DATABASE_URL de la lane DEV port 5433 réécrit par vitest vers sfia_next_e2e. Le port 5434 n'a pas été utilisé.

- tsc -p tsconfig.continuous-integration.json --noEmit : exit 0.
- Tests unitaires du bridge, du contrat, de la transmission, des obligations, de la présentation : 39 tests, 39 PASS après correction d'une attente du test lui-même.
- contract-documentary-foundation.pg.test.ts : 1 PASS. Six publications enregistrées retrouvées, dont une plus ancienne que les trois récentes ; autre pilote : aucune ligne ; lecture de révision : publications jointes.
- native-contract-production, realization-contract-continuity, realization-continuity-corrective, ml5-c24-fencing-lease, et quatre fichiers unitaires de publication et de format : 50 PASS.
- publication-target-post-uat : PASS dans le lot de trois fichiers.
- ml5-c4-triple-restitution et publication-nora-cloture : 6 échecs. Rejoués sur un worktree détaché à aa467df5, sans ce diff : les deux assertions de tête échouent de la même façon. Échec préexistant. Non corrigé. Le worktree de comparaison a été retiré.

Non exécuté : Nora LIVE, Cursor LIVE, publication GitHub réelle, build navigateur, suite e2e Playwright. Motif : le mandat borne la preuve à du déterministe et à un transport substitué, et interdit le dispatch LIVE ainsi que la publication métier.

## 8. Réserves N05

| Réserve | Traitement de ce cycle | État à la sortie |
|---|---|---|
| R01 | Conduite du titre et fin de la copie du résultat attendu. Pas de gate de longueur. | PARTIEL. Preuve naturelle absente. |
| R02 | Identité et filiation non modifiées. | OUVERT pour l'affichage, cycle 2. |
| R03 R04 | Non traités. | OUVERT, cycle 2. |
| R05 | Nora peut structurer l'instruction. Studio ne parse pas. | PARTIEL. |
| R06 | Preuves et sources distinguées dans le volet. | PARTIEL. Présentation au cycle 2. |
| R07 | Trois restitutions conservées. Formulation de projection précisée. | OUVERT. Preuve REAL différée. |
| R08 | Publications enregistrées avec révision et SHA de commit. | PARTIEL. |
| R09 | Instruction, contrat intégral et lancement distingués. Payload substitué capturé par le test unitaire. | PARTIEL. |
| R10 | Conduite des cas limites. | OUVERT. Preuve REAL différée. |
| R11 R23 | Non-régression des tests natifs. | CONSERVÉ. Pas une nouvelle preuve naturelle. |
| R12 R15 | Non traités. | OUVERT, cycle 2. |
| R18 | Consultation distincte de la source de réalisation. | PARTIEL. |
| R20 | Contradiction RM-03 non arbitrée. | OUVERT. |
| R24 | Interface sans contrôle et sans nouveau modèle. | OUVERT. |
| R25–R27 R29 R32 R35 | Hors du delta ou non rejoués en conditions réelles. | OUVERT. |

## 9. Limites

Aucune preuve naturelle Nora. Aucune réception Cursor LIVE. Une publication substituée ne prouve pas une publication réelle. Le contrôle au point d'effet des opérations Git et des restrictions documentaires n'est pas fait. Les opérations autorisables peuvent encore être présentes dans gitScope lorsqu'un dépôt est résolu, même si le texte dit que l'obligation commune n'autorise pas une publication exclue. DEV port 3100 et RECETTE port 3200 répondaient 200 et n'ont pas été modifiés.

## 10. Interfaces pour le cycle 2

realizationSources, le chapitre Repères Studio, le champ publications de la lecture de révision, et opposableRealizationRestrictions. Le cycle 2 peut présenter ces faits. Il ne doit pas réintroduire READY, C5, ni un gate documentaire avant Exécuter.

## 11. Publication du candidat

PROJECT CANDIDATE PUBLISHED — REMOTE VERIFIED.
Code testé et code publié : le commit 3b4dc3dd est celui des validations unitaires et PostgreSQL citées. Aucun fichier n'a été modifié après ces validations.

## 12. Verdict

READY WITH RESERVES.
Le socle demandé est publié et vérifié. Les réserves de présentation, la preuve naturelle, la preuve REAL et R24 restent ouvertes. Ce n'est pas un GO de cycle 2, ni un GO N06.

## Annexe — diff complet aa467df5...3b4dc3dd

diff --git a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md
index af16b8c8..63c43408 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md
@@ -8,6 +8,10 @@ Preuves techniques bornées : [handoff natif](https://github.com/mcleland147/sfi

 [Rapport N05 — consolidation et registre de réserves](../../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md). Les sections et checkpoints antérieurs ci-dessous sont historiques à leurs refs ; en cas de divergence d'état, ce checkpoint prime. Aucun nouveau choix de conception ou de réalisation implicite.

+## Socle — 7 décembre 2026
+
+L'admission reste l'appel `submit_cursor_contract_production`. Le corps distingue l'instruction de Nora, les repères Studio, les six volets, les obligations communes et les métadonnées de lancement. `projectIntegralContract` compose le contrat. `projectCursorTransmission` ajoute le lancement sans modifier la mission. Les empreintes du corps, de l'instruction et de la transmission restent distinctes. Les conditions STOP ne portent plus la chaîne interne « claim fence invalid » ; le fencing transactionnel est inchangé. `read_project_document_revision` joint les enregistrements `documentPublicationRefs` du document. `opposableRealizationRestrictions` nomme les sources de réalisation sans les contrôler. R24 n'est pas close.
+

 | Champ | Valeur |
 |---|---|
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index c423fa50..4b2652e1 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -6,6 +6,10 @@ Revue statique de d7308336 : evaluateRealQualificationGate retiré, qualificatio

 [Rapport N05 — consolidation et registre de réserves](../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md). Les sections et checkpoints antérieurs ci-dessous sont historiques à leurs refs ; en cas de divergence d'état, ce checkpoint prime. Aucun nouveau choix de conception ou de réalisation implicite.

+## Socle contractuel — 7 décembre 2026
+
+La composition du contrat et la lecture ciblée des publications enregistrées sont livrées sur le candidat de ce cycle. Aucune preuve Nora LIVE ni aucun dispatch Cursor LIVE n'est ajouté. R24 reste ouverte : les sources consultées ne redeviennent pas un blocage global, et le contrôle des restrictions explicitement opposables au point d'effet n'est pas réalisé ici.
+


 > **Addendum d'architecture cible — 06/12/2026.** [Décision Morris du 06/12/2026 — usage réel RECETTE](../governance/decisions/2026-12-06-recette-usage-reel-et-frontiere-autorite.md). RECETTE est un environnement d'usage et de qualification du produit complet, avec Nora LIVE, Git REAL et Cursor LIVE disponibles durablement pour les capacités effectivement livrées. Aucun armement par scénario, dépôt de campagne, projet, contrat, tentative, identité Cursor préqualifiée ou lane DEV ne conditionne l'usage nominal. Les enveloppes de qualification spéciales restent des outils de test explicites hors parcours ordinaire. Le Pilote décide des effets via les autorisations produit applicables ; les droits effectifs, périmètres, restrictions, intégrité, isolation, STOP et idempotence restent opposables. Ce principe ne donne ni autorité automatique à Nora ni mandat de mutation externe à l'intégrateur. Nora prépare le contrat et interprète les résultats. Studio matérialise, présente la confirmation de la version exacte, transmet après décision humaine et contrôles applicatifs, supervise et restitue. Morris administre Cursor, modèles, MCP, authentifications, accès Git et autres outils hors Studio. Les besoins restent dans le contrat ; Cursor signale les indisponibilités effectives. Studio n'exige ni préqualification MCP ni identité Cursor de campagne ; une absence réelle de credentials, de workspace ou une permission refusée reste une erreur technique explicite, pas un gate de campagne. La confirmation doit pouvoir être examinée et annulée sans appel fournisseur ni décision d'exécution. La conformité des contrôles au point d'effet est maintenue. Les sections C5 §18.14.16 et suivantes décrivent les mécanismes historiques, non une exigence permanente de produit. Retirer leurs consommateurs bloquants au prepare, authorize, claim, dispatch, observation, STOP, réconciliation et collecte ; conserver les faits historiques, l'empreinte du payload, le mode de tentative, l'autorité D6 et les contrôles de concurrence. Pas de nouveau moteur d'autorité, ni de remplacement du garde C5 par un autre armement. Le code f1bdbc68 diverge encore : KNOWN GAP, pas IMPLEMENTED.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/contrat-fonctionnel-depots-git-et-conduite-nora-candidat.md b/projects/sfia-studio-next/conception-fonctionnelle/contrat-fonctionnel-depots-git-et-conduite-nora-candidat.md
index 11c13426..837f8331 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/contrat-fonctionnel-depots-git-et-conduite-nora-candidat.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/contrat-fonctionnel-depots-git-et-conduite-nora-candidat.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Contrat fonctionnel candidat

+> **Précision — 07/12/2026.** Nora consulte les enregistrements de publication d'un document, y compris au-delà des trois publications récentes du contexte. Elle propose la publication native existante lorsque le Pilote doit autoriser la mise à disposition d'un document nécessaire à Cursor. Studio ne publie pas tous les documents consultés et n'ajoute pas de merge automatique. Une absence d'enregistrement n'est pas une absence de publication.
+
 > **Précision normative — 06/12/2026.** [Décision Morris du 06/12/2026 — usage réel RECETTE](../governance/decisions/2026-12-06-recette-usage-reel-et-frontiere-autorite.md). Le principe §2 de Git REAL durable en RECETTE est confirmé. Les dépôts sont ceux effectivement autorisés par le Pilote et les droits disponibles, sans dépôt de campagne obligatoire. La configuration REAL documentaire est durable, pas un armement par essai ; droits READ/WRITE, chemins, branches, décisions de publication/merge et conflits restent opposables. Ne pas élargir le catalogue des opérations livrées. RECETTE est un environnement d'usage et de qualification du produit complet, avec Nora LIVE, Git REAL et Cursor LIVE disponibles durablement pour les capacités effectivement livrées. Aucun armement par scénario, dépôt de campagne, projet, contrat, tentative, identité Cursor préqualifiée ou lane DEV ne conditionne l'usage nominal. Les enveloppes de qualification spéciales restent des outils de test explicites hors parcours ordinaire. Le Pilote décide des effets via les autorisations produit applicables ; les droits effectifs, périmètres, restrictions, intégrité, isolation, STOP et idempotence restent opposables. Ce principe ne donne ni autorité automatique à Nora ni mandat de mutation externe à l'intégrateur.

 ## Dépôts Git du projet et conduite conversationnelle des opérations par Nora
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/integration-git-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/integration-git-gouvernee.md
index 04b510c2..a39b739d 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/integration-git-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/integration-git-gouvernee.md
@@ -1,4 +1,6 @@
 # SFIA Studio Next — Spécification fonctionnelle R2
+
+> **Précision — 07/12/2026.** La chaîne documentaire du contrat réutilise les références `documentPublicationRefs` et la publication native déjà livrée. Aucun inventaire de publication concurrent n'est créé. La publication, la demande de fusion et la fusion restent des opérations distinctes.
 ## Intégration Git gouvernée et facultative par projet

 | Métadonnée | Qualification |
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index 4c7cca40..ac6271f8 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -6,6 +6,12 @@ L'expérience nominale reste la consultation libre, la correction par Nora et le

 [Rapport N05 — consolidation et registre de réserves](../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md). Les sections et checkpoints antérieurs ci-dessous sont historiques à leurs refs ; en cas de divergence d'état, ce checkpoint prime. Aucun nouveau choix de conception ou de réalisation implicite.

+## Socle contractuel et documentaire — 7 décembre 2026
+
+Nora choisit le titre et l'instruction technique. Le titre nomme le travail. L'instruction décrit ce que Cursor doit réaliser. Studio la conserve telle quelle, puis ajoute des repères distincts : sources consultées, sources nécessaires à la réalisation, limite Git, et le fait que préparer n'autorise pas. Une source consultée n'oblige pas Cursor. Une obligation commune de restitution ne rend pas autorisée une publication exclue. Le texte affiché comme instruction exacte est le champ d'instruction, pas le contrat intégral ni les métadonnées de lancement.
+
+Nora peut relire les publications enregistrées d'un document, y compris les plus anciennes, avec le SHA de commit. L'absence d'enregistrement n'est pas la preuve qu'aucune publication n'existe. Elle propose la publication native existante lorsque le Pilote doit la décider. Aucun gate documentaire n'est ajouté avant Exécuter. `assessDeterminingD4Dependencies` n'est pas rappelée sur le parcours d'exécution. R24 reste ouverte pour le contrôle au point d'effet.
+


 > **Addendum normatif — 06/12/2026 (VALIDATED CONTENT, implémentation à réaliser).** [Décision Morris du 06/12/2026 — usage réel RECETTE](../governance/decisions/2026-12-06-recette-usage-reel-et-frontiere-autorite.md). RECETTE est un environnement d'usage et de qualification du produit complet, avec Nora LIVE, Git REAL et Cursor LIVE disponibles durablement pour les capacités effectivement livrées. Aucun armement par scénario, dépôt de campagne, projet, contrat, tentative, identité Cursor préqualifiée ou lane DEV ne conditionne l'usage nominal. Les enveloppes de qualification spéciales restent des outils de test explicites hors parcours ordinaire. Le Pilote décide des effets via les autorisations produit applicables ; les droits effectifs, périmètres, restrictions, intégrité, isolation, STOP et idempotence restent opposables. Ce principe ne donne ni autorité automatique à Nora ni mandat de mutation externe à l'intégrateur. Nora prépare le contrat et interprète les résultats. Studio matérialise, présente la confirmation de la version exacte, transmet après décision humaine et contrôles applicatifs, supervise et restitue. Morris administre Cursor, modèles, MCP, authentifications, accès Git et autres outils hors Studio. Les besoins restent dans le contrat ; Cursor signale les indisponibilités effectives. Studio n'exige ni préqualification MCP ni identité Cursor de campagne ; une absence réelle de credentials, de workspace ou une permission refusée reste une erreur technique explicite, pas un gate de campagne. La confirmation doit pouvoir être examinée et annulée sans appel fournisseur ni décision d'exécution. La conformité des contrôles au point d'effet est maintenue. Les anciennes exigences de préflight MCP ou de qualification C5 sont historiques/superseded lorsqu'elles contredisent cet arbitrage. Le contrôle de dépendances réellement nécessaires (D4) reste une réserve distincte.
diff --git a/projects/sfia-studio-next/construction/as-built/as-built-socle-contractuel-documentaire.md b/projects/sfia-studio-next/construction/as-built/as-built-socle-contractuel-documentaire.md
new file mode 100644
index 00000000..9fa57517
--- /dev/null
+++ b/projects/sfia-studio-next/construction/as-built/as-built-socle-contractuel-documentaire.md
@@ -0,0 +1,25 @@
+# As-built — socle contractuel et documentaire
+
+Date : 07/12/2026. Cycle 1 seulement. Branche `fix/next-contract-reliability-experience`. Base `aa467df5a4a704340d5e4a3e260cd33167409ade`. Version technique `0.0.0-dev`. Schéma 032. NO RELEASE. Le SHA du candidat est celui du commit qui contient ce fichier.
+
+## Ce qui est livré
+
+Nora reste l'autorité du titre et de l'instruction. `productionInstruction` est le corps de l'instruction technique. Studio n'y réécrit plus la mission et n'y place plus la chaîne interne « claim fence invalid ». Les repères Studio sont un chapitre séparé : sources consultées, sources nécessaires à la réalisation, limite de publication, absence d'autorisation.
+
+Le titre vient du champ `title`. S'il est absent, le libellé stable est « Contrat de réalisation ». Studio ne copie plus le résultat attendu dans le titre et ne le tronque pas.
+
+`realizationSources` distingue les références demandées à Cursor des sources seulement consultées. Elles sont conservées dans l'instruction et dans le volet des preuves. `opposableRealizationRestrictions` les nomme sans les contrôler et sans lire la base.
+
+`read_project_document_revision` restitue les enregistrements `documentPublicationRefs` du document, jusqu'à vingt, avec le SHA de commit complet et l'identifiant de révision. Le contexte de tour continue de montrer trois publications récentes et dit que cette liste n'est pas l'historique. Une absence d'enregistrement est qualifiée comme non observée ici.
+
+`projectIntegralContract` nomme l'instruction technique exacte et rappelle qu'elle n'est pas le contrat intégral. `projectCursorTransmission` ajoute le lancement sans modifier la mission. L'obligation commune de productions Git reste le texte canonique v1. La projection ajoute qu'elle n'élargit pas un mandat qui exclut la publication.
+
+L'admission, le fencing, l'empreinte et l'idempotence ne sont pas remplacés.
+
+## Ce qui n'est pas livré
+
+Cycle 2 : présentation du registre, répétitions restantes, parcours multi-contrats. Macro-lot 2 : autorité au point d'effet. R24 : `assessDeterminingD4Dependencies` n'est pas réactivée et n'est pas déclarée résolue. Aucun dispatch Cursor LIVE. Aucune publication Git métier réelle. Aucune preuve naturelle Nora LIVE dans ce cycle. Aucune modification de DEV, de RECETTE, du schéma ou de Figma.
+
+## Interface laissée au cycle 2
+
+Le champ `realizationSources`, le chapitre « Repères Studio », la lecture `publications` de la révision, et `opposableRealizationRestrictions` sont stables. Le contrôle effectif des restrictions opposables reste à brancher plus tard, sans faire de chaque source consultée un blocage.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index a5d7394e..f78719ea 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,10 @@
-## ÉTAT COURANT — 06/12/2026 — N05 reçu avec réserves, remédiation avant N06
+## ÉTAT COURANT — 07/12/2026 — socle contractuel et documentaire
+
+Candidat de construction du cycle 1, branche `fix/next-contract-reliability-experience`, base `aa467df5a4a704340d5e4a3e260cd33167409ade`. Le SHA servi par cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Aucune promotion. DEV et RECETTE non remplacés. Le runtime RECETTE reste `d7308336`.
+
+Nora produit l'instruction technique et le titre. Studio les conserve et distingue ses repères, les sources consultées et les sources nécessaires à la réalisation. La lecture d'un document restitue ses publications enregistrées, y compris les plus anciennes. L'admission, le fencing, l'empreinte et la transmission intégrale sont conservés. R24 reste ouverte. N06 n'est pas autorisé. Le détail est dans `construction/as-built/as-built-socle-contractuel-documentaire.md`.
+
+## Checkpoint — 06/12/2026 — N05 reçu avec réserves, remédiation avant N06

 **N05 ACCEPTED BY MORRIS WITH RESERVES — périmètre fonctionnel exercé ; traitement des réserves OPEN avant N06.** Morris confirme le passage de N05 et demande de consolider les travaux sur Git, puis de traiter les anomalies/réserves dans un nouveau chat avant de commencer N06. Ce n'est ni une clôture sans réserve, ni un GO technique de correction, ni un GO N06. N06–N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

diff --git a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
index eb4c9959..33cfc868 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
@@ -364,8 +364,11 @@ export function ContractViewer(props: {
         >
           {props.instructionExpanded
             ? "Retour au contrat"
-            : `Lire l'instruction exacte de la version ${c.version}`}
+            : `Lire l'instruction technique exacte de la version ${c.version}`}
         </button>
+        <p data-testid="contract-instruction-scope">
+          {"Cette lecture est le champ d'instruction. Le contrat intégral et les métadonnées de lancement sont transmis avec elle."}
+        </p>
         <div
           className={
             props.instructionExpanded
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
index be39e608..ac0439d0 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
@@ -25,6 +25,8 @@ export const CursorContractProductionArgsSchema = z.object({
   acceptanceCriteria: z.array(z.string().min(3).max(2000)).min(1).max(40),
   desiredOutcome: z.string().min(3).max(2000),
   title: z.string().min(3).max(200).optional(),
+  /** Documents Cursor must be able to read. Distinct from documents Nora only consulted. */
+  realizationSources: z.array(z.string().min(3).max(500)).max(20).optional(),
   /** Work Cursor will perform. Not the act of writing the contract. */
   willDo: z.string().min(3).max(4000).optional(),
   willNotDo: z.string().min(3).max(4000).optional(),
@@ -100,7 +102,7 @@ export function buildCursorContractProductionTool(journal: CursorContractProduct
   return tool({
     name: "submit_cursor_contract_production",
     description:
-      "Record the technical mission for Cursor. This call is the only preparation. Do not also emit intent d7.prepare_cursor_contract. An internal project document uses documentProposal and d4.create_document or d4.revise_document, not this tool. A file an external executor must create in a repository is a technical mission, distinct from that internal document and from a Git publication. Restate the whole applicable mission, including on an enrichment, not only the delta and not the act of editing this contract. Also record the verifiable result, proofs, needed capabilities, needed permissions, mission-specific stop and reversibility, and whether Git is required. Set realizationOperation to revise when the mission should be recorded or updated. If no contract exists yet, do not invent an identifier: Studio records version 1. An explicit key that does not exist is not turned into a new mission. Use new_mission for an independent mission and same_intervention for a distinct contract in the current intervention. applicability=unchanged_applicable confirms the exact current contract remains applicable and does not create a version. Studio records a DRAFT after it still owns the turn. This call does not authorize or dispatch.",
+      "Record the technical mission for Cursor. This call is the only preparation. Do not also emit intent d7.prepare_cursor_contract. title names the work in a few words; the detailed mission stays in mission and productionInstruction. Keep the same title when revising the same work. productionInstruction states what Cursor must do, with the chapters you choose. It is not a summary of preparing this contract. realizationSources lists references Cursor must consult; documents you only read do not belong there. An internal project document uses documentProposal and d4.create_document or d4.revise_document, not this tool. A file an external executor must create in a repository is a technical mission, distinct from that internal document and from a Git publication. Restate the whole applicable mission, including on an enrichment, not only the delta and not the act of editing this contract. Also record the verifiable result, proofs, needed capabilities, needed permissions, mission-specific stop and reversibility, and whether Git is required. A needed permission is not a granted permission. If publication is excluded, set gitNeed=not_required and gitEffect=none. Set realizationOperation to revise when the mission should be recorded or updated. If no contract exists yet, do not invent an identifier: Studio records version 1. An explicit key that does not exist is not turned into a new mission. Use new_mission for an independent mission and same_intervention for a distinct contract in the current intervention. applicability=unchanged_applicable confirms the exact current contract remains applicable and does not create a version. Studio records a DRAFT after it still owns the turn. This call does not authorize or dispatch.",
     parameters: CursorContractProductionArgsSchema,
     execute: async (args: CursorContractProductionArgs) => {
       journal.submissions.push({
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
index 3f2b3bf6..23eb966f 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
@@ -6,6 +6,8 @@
 import { and, asc, count, desc, eq, ilike, ne, or } from "drizzle-orm";
 import { db } from "@/db/client";
 import {
+  authorizedRepositories,
+  documentPublicationRefs,
   documentRevisions,
   documents,
   knowledgeAcquis,
@@ -21,6 +23,55 @@ import type { ToolSourceJournal } from "./tool-source-journal";
 import { noteToolOperation, recordToolSource } from "./tool-source-journal";

 const DOCUMENT_READ_MARKER = "read_project_document_revision";
+
+/**
+ * Studio records of one document, including older ones.
+ * An empty result is "not recorded here", not proof that Git has no publication.
+ * commitSha is the recorded head commit, never a blob SHA.
+ */
+export async function listRecordedDocumentPublications(pilotId: string, documentId: string) {
+  const rows = await db
+    .select({
+      revisionId: documentPublicationRefs.revisionId,
+      targetPath: documentPublicationRefs.targetPath,
+      targetBranch: documentPublicationRefs.targetBranch,
+      headSha: documentPublicationRefs.headSha,
+      baseSha: documentPublicationRefs.baseSha,
+      status: documentPublicationRefs.status,
+      repositoryFullName: authorizedRepositories.fullName,
+      updatedAt: documentPublicationRefs.updatedAt,
+    })
+    .from(documentPublicationRefs)
+    .innerJoin(
+      authorizedRepositories,
+      eq(documentPublicationRefs.repositoryId, authorizedRepositories.id),
+    )
+    .where(
+      and(
+        eq(documentPublicationRefs.pilotId, pilotId),
+        eq(documentPublicationRefs.documentId, documentId),
+      ),
+    )
+    .orderBy(desc(documentPublicationRefs.updatedAt))
+    .limit(21);
+  const publications = rows.slice(0, 20).map((row) => ({
+    observation: "recorded" as const,
+    repositoryFullName: row.repositoryFullName,
+    targetPath: row.targetPath,
+    targetBranch: row.targetBranch,
+    revisionId: row.revisionId,
+    commitSha: row.headSha,
+    baseSha: row.baseSha,
+    status: row.status,
+    updatedAt: row.updatedAt.toISOString(),
+  }));
+  return {
+    observation: publications.length > 0 ? ("recorded" as const) : ("no_recorded_publication" as const),
+    note: "Une absence d'enregistrement Studio n'établit pas l'absence d'une publication Git. Le SHA de commit n'est pas le SHA de blob.",
+    truncated: rows.length > 20,
+    publications,
+  };
+}
 const DOCUMENT_EXCERPT_LIMIT = 500;

 /** Bounded text already returned by the read. Not the whole document. */
@@ -776,7 +827,8 @@ export async function readProjectDocumentRevision(
     notes: boundedDocumentReadNote(trimmed.text),
   });

-  return { ...result, charsCharged };
+  const publications = await listRecordedDocumentPublications(scope.pilotId, owned.id);
+  return { ...result, charsCharged, publications };
 }

 /**
@@ -1203,7 +1255,7 @@ export async function buildNoraD4Tools(scope: D4ToolScope) {
     tool({
       name: "read_project_document_revision",
       description:
-        "Read a bounded excerpt of a document revision the pilot owns in the current preparation. Revalidates rights on every call. Only AVAILABLE revisions return content.",
+        "Read a bounded excerpt of a document revision the pilot owns in the current preparation. Also returns the Studio publication records for that document, including older ones, with the full commit SHA. No recorded publication is not proof that Git has none. Revalidates rights on every call. Only AVAILABLE revisions return content.",
       parameters: z.object({
         documentId: z.string(),
         revisionId: z.string().nullable().optional(),
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 0682c61d..a9d59921 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1460,6 +1460,11 @@ async function runLiveWithToolsInner(
     "- Merge documentaire : capabilityId=d7.merge_publication uniquement sur demande positive explicite de fusionner une PR Studio déjà publiée. Renseigner parameters.prNumber ; parameters.repositoryFullName si le Pilote nomme un dépôt. Paraphrases autorisées (fusionner / intégrer / finaliser la fusion) — le routage métier est sémantique, pas une liste de verbes. Jamais d7.merge_publication pour négation, how-to, hypothèse, citation, question d'état, ou publication seule. Publication ≠ merge.",
     "- Contrat technique Cursor : appeler submit_cursor_contract_production lorsque le Pilote demande de préparer ou d'actualiser un contrat d'exécution. Ne pas répéter cette demande comme intent d7.prepare_cursor_contract. Pas pour une discussion, une explication, une négation, un conseil ou un document interne. Préparer n'autorise pas et ne lance pas Cursor.",
     "- L'outil porte l'instruction intégrale, les critères, le résultat attendu et, s'il y a lieu, l'opération et la clé. Sans cet appel, Studio ne crée pas de contrat. replyDraft seul ne crée rien. Un document interne reste d4.create_document ou d4.revise_document. Une publication Git reste d7.prepare_publication, d7.dispatch_publication ou d7.merge_publication.",
+    "- Titre : quelques mots qui nomment le travail. La mission détaillée reste dans mission et productionInstruction. Une simple révision conserve le même titre. Studio ne tronque pas le titre et n'en invente pas un à partir de la mission.",
+    "- productionInstruction décrit ce que Cursor doit réaliser. Tu choisis les chapitres, les listes et la profondeur : objectif, comportements, entrées et sorties, cas limites, tests et livrables. Ce n'est pas le récit de la préparation du contrat, et ce n'est pas une architecture imposée au-delà du mandat.",
+    "- realizationSources cite les références que Cursor doit pouvoir consulter, avec le dépôt, le chemin et le SHA exacts lorsqu'ils sont établis. Une source que tu as seulement consultée n'y figure pas. Ne pas inventer un chemin, un commit ou un contenu. Un SHA de commit n'est pas un SHA de blob.",
+    "- Si un document interne est nécessaire à Cursor et qu'aucune publication enregistrée ne le rend disponible, dis-le et propose une publication au Pilote. Utilise la capacité native seulement s'il l'autorise, puis reprends les références réellement produites. Les trois publications récentes du contexte ne sont pas l'historique : read_project_document_revision donne les enregistrements du document, y compris les plus anciens. Une absence d'enregistrement n'est pas la preuve qu'aucune publication n'existe. Une nouvelle révision interne n'invalide pas à elle seule un contrat.",
+    "- Une obligation commune de restitution n'élargit pas le mandat. Un besoin de permission n'est pas une permission accordée. Si la publication est exclue, gitNeed=not_required et gitEffect=none.",
     "- C18 SORTIE COGNITIVE (champs selon besoin — ne pas inventer) :",
     "  • workDisposition=COMPLETE|CONTINUE|AWAIT_PILOT|SUSPEND selon l'objectif du tour (investigation ≠ contrat ≠ document).",
     "  • Investigation longue : si des sources restent à examiner ou des conclusions à consolider, workDisposition=CONTINUE + remainingWorkItems (le conducteur ouvre un nouveau segment avec acquis compactés — ne pas tout relire).",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
index de33fc72..154a171c 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
@@ -97,6 +97,7 @@ export function draftBodyFromInvestigation(
   inv: InvestigationState,
   opts?: {
     title?: string;
+    realizationSources?: string[] | null;
     instructionExtra?: string;
     /** Full assistant prose when available — not silently truncated to a toy budget. */
     instructionFromNora?: string;
@@ -121,11 +122,7 @@ export function draftBodyFromInvestigation(
     workBranch?: string | null;
   },
 ): TechnicalContractBody {
-  const title =
-    opts?.title?.trim() ||
-    inv.desiredOutcome.trim() ||
-    inv.intentSummary.trim().slice(0, 120) ||
-    "Contrat technique préparé par Nora";
+  const title = opts?.title?.trim() || "Contrat de réalisation";
   const consulted = inv.sources.filter(
     (s) => s.coverage === "CONSULTED" || s.coverage === "VERIFIED",
   );
@@ -144,30 +141,42 @@ export function draftBodyFromInvestigation(
   const canonicalMission = opts?.mission?.trim() || opts?.willDo?.trim() || "";
   const canonicalResult = opts?.expectedResult?.trim() || "";

+  const realizationSources = (opts?.realizationSources ?? [])
+    .map((item) => item.trim())
+    .filter(Boolean);
+  const technicalInstruction = noraInstruction
+    ? noraInstruction
+    : [
+        `## Mission`,
+        canonicalMission || "Mission de réalisation non établie",
+        canonicalResult ? `\n## Résultat attendu\n${canonicalResult}` : null,
+      ]
+        .filter(Boolean)
+        .join("\n");
+  const statedGitNeed = opts?.gitNeed ?? "unknown";
+  const gitLimit =
+    statedGitNeed === "not_required"
+      ? "Publication Git : exclue de ce mandat. Une obligation commune de restitution n'autorise pas cette publication."
+      : statedGitNeed === "unknown"
+        ? "Publication Git : besoin non établi. Cette formulation n'autorise aucune publication."
+        : "Publication Git : seulement dans le périmètre Git de ce contrat. Une opération autorisable n'est pas exécutée d'office. Un besoin de permission n'est pas une permission accordée.";
   const instruction = [
     `# Instruction technique`,
     ``,
-    `## Mission`,
-    canonicalMission || "Mission de réalisation non établie",
-    canonicalResult ? `\n## Résultat attendu\n${canonicalResult}` : null,
-    inv.constraints.length
-      ? `\n## Contraintes / restrictions\n- ${inv.constraints.join("\n- ")}`
-      : null,
-    inv.exclusions.length
-      ? `\n## Exclusions (OUT)\n- ${inv.exclusions.join("\n- ")}`
-      : null,
-    inv.risks.length ? `\n## Risques\n- ${inv.risks.join("\n- ")}` : null,
-    sources
-      ? `\n## Sources consultées (CONSULTED/VERIFIED)\n${sources}`
-      : `\n## Sources\nAucune source CONSULTED/VERIFIED au moment de la préparation.`,
+    technicalInstruction,
     openQs ? `\n## Questions encore ouvertes\n- ${openQs}` : null,
     contradictions ? `\n## Contradictions non résolues\n- ${contradictions}` : null,
-    noraInstruction
-      ? `\n## Élaboration Nora (contexte technique)\n${noraInstruction}`
-      : null,
-    `\n## Exécuteur`,
-    `Cursor SDK local — aucune publication Git sans mandat D6/D9 distinct.`,
-    `Préparer ≠ autoriser. Aucun dispatch sans HumanDecision D6.`,
+    `\n## Repères Studio`,
+    `Ces repères complètent l'instruction de Nora. Ils ne la remplacent pas et ne modifient pas la mission.`,
+    sources
+      ? `Sources consultées par Nora : ${sources}. Une source consultée n'est pas une obligation de lecture pour l'exécuteur.`
+      : `Sources consultées par Nora : aucune source CONSULTED ou VERIFIED enregistrée. Cela n'établit pas l'absence d'une publication.`,
+    realizationSources.length
+      ? `Sources nécessaires à la réalisation : ${realizationSources.join("; ")}`
+      : `Sources nécessaires à la réalisation : non distinguées dans cet appel. L'instruction ci-dessus fait foi.`,
+    gitLimit,
+    `Préparer n'autorise pas. Aucun envoi sans décision du Pilote.`,
+    `Une perte de propriété du tour n'autorise aucun effet tardif.`,
   ]
     .filter(Boolean)
     .join("\n");
@@ -214,7 +223,14 @@ export function draftBodyFromInvestigation(
         "STOP demandé ou observé. Une interruption avec effet possible reste AMBIGUOUS.",
         ...missionStops,
       ].join(" "),
-      proofsSources: sources || "Aucune source CONSULTED ou VERIFIED enregistrée.",
+      proofsSources: [
+        sources
+          ? `Sources consultées par Nora : ${sources}. Une consultation n'oblige pas l'exécuteur.`
+          : "Aucune source consultée enregistrée. Cela n'établit pas l'absence d'une publication.",
+        realizationSources.length
+          ? `Sources nécessaires à la réalisation : ${realizationSources.join("; ")}`
+          : "Sources nécessaires à la réalisation : voir l'instruction technique.",
+      ].join(" "),
       integrity: "Empreinte du contenu canonique. Les métadonnées ne sont pas dans cette empreinte.",
     },
     instructionText: instruction,
@@ -229,7 +245,11 @@ export function draftBodyFromInvestigation(
       capabilities: capabilityNeeds,
       permissionsNeeded: permissionNeeds,
     },
-    stopConditions: ["STOP", "claim fence invalid", ...missionStops],
+    stopConditions: [
+      "STOP demandé par le Pilote ou observé pendant la réalisation.",
+      "Perte de propriété du tour : aucun effet tardif.",
+      ...missionStops,
+    ],
     reversibilityLimits: [
       "Pas de rollback automatique des effets Cursor",
       ...missionReversibility,
@@ -285,6 +305,8 @@ export type NoraContractBridgeInput = {
     | "consult"
     | "ambiguous"
     | null;
+  title?: string | null;
+  realizationSources?: string[] | null;
   willDo?: string | null;
   willNotDo?: string | null;
   expectedResult?: string | null;
@@ -399,6 +421,8 @@ export async function bridgeNoraTurnToContractPreparation(
   const acceptanceCriteria = canonical.acceptanceCriteria.filter((item) => item.trim());
   const productionInstruction = canonical.productionInstruction.trim();
   const body = draftBodyFromInvestigation(createEmptyInvestigation(canonical.desiredOutcome), {
+    title: canonical.title ?? input.title ?? undefined,
+    realizationSources: canonical.realizationSources ?? input.realizationSources ?? null,
     instructionFromNora: productionInstruction || undefined,
     instructionExtra: undefined,
     businessCriteria: acceptanceCriteria,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 50a38a1d..237f1bdc 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -1842,6 +1842,9 @@ export async function postUserMessageAndNora(
         });
         if (latest) publicationOwnerSnippets.push(latest);
       }
+      publicationOwnerSnippets.push(
+        "Ces lignes sont les publications récentes seulement. read_project_document_revision restitue les publications enregistrées d'un document, y compris les plus anciennes, avec le SHA de commit complet. Une absence d'enregistrement n'établit pas l'absence d'une publication Git.",
+      );
     } catch {
       /* projection unavailable — Nora still has git READ tools when projectId set */
     }
@@ -2174,6 +2177,8 @@ export async function postUserMessageAndNora(
               originContractId: filiated && continuity ? continuity.contractId : null,
               originAttemptId: filiated && continuity ? continuity.attemptId : null,
               interventionId: filiated && continuity ? continuity.interventionId : null,
+              title: production?.title ?? null,
+              realizationSources: production?.realizationSources ?? null,
               willDo: production?.willDo ?? null,
               willNotDo: production?.willNotDo ?? null,
               expectedResult: production?.expectedResult ?? null,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts b/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts
index 3e6da388..99f03f16 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts
@@ -68,8 +68,9 @@ export type MandateApplicability = {
 };

 /**
- * C20 — revalidate determining D4 dependencies without requiring a cognitive bump.
- * A newer AVAILABLE revision on a CONSULTED document invalidates the mandate.
+ * Historical consulted-source check. Not called from mandate applicability.
+ * A document Nora consulted is not, by that fact, a restriction opposable at effect time.
+ * R24 stays open: point-of-effect control of explicitly opposable restrictions is later.
  */
 export async function assessDeterminingD4Dependencies(input: {
   pilotId: string;
@@ -293,6 +294,19 @@ export async function assessTechnicalContractMandateApplicability(input: {
   };
 }

+/**
+ * Names kept on the contract for a later opposable check.
+ * This function does not read the database and does not block execution.
+ */
+export function opposableRealizationRestrictions(input: {
+  realizationSources: string[];
+}): { enforced: false; sources: string[] } {
+  return {
+    enforced: false,
+    sources: input.realizationSources.map((item) => item.trim()).filter(Boolean),
+  };
+}
+
 /**
  * The human act is bound by the contract fingerprint checked at authorize
  * and at the effect point. A cognitive revision is not a second confirmation.
diff --git a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
index 13cb47e3..7fdb9125 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
@@ -79,6 +79,9 @@ export function projectIntegralContract(input: {
         `Restriction de branche : ${git.workBranch ?? "aucune — Cursor la choisit"}`,
         `Restriction de SHA : ${git.baseSha ?? "aucune"}`,
         `Restriction de chemin : ${git.restitutionFolderRule ?? "aucune — Cursor l'organise"}`,
+        git.required === false || git.gitEffect === "none"
+          ? "Limite du mandat : une obligation commune de restitution n'autorise pas une publication exclue."
+          : "Les opérations autorisables ne sont pas exécutées d'office.",
       ]
     : ["Git : besoin non établi"];
   const lines = [
@@ -109,7 +112,9 @@ export function projectIntegralContract(input: {
     `Preuves et sources : ${input.body.volets.proofsSources}`,
     `Intégrité : ${input.body.volets.integrity}`,
     "",
-    "## Instruction",
+    "## Instruction technique exacte",
+    "",
+    "Ce chapitre est le champ d'instruction. Il n'est pas, à lui seul, le contrat intégral ni la transmission de la tentative.",
     "",
     input.body.instructionText,
     "",
@@ -128,6 +133,7 @@ export function projectIntegralContract(input: {
           `- ${input.body.acceptance.commonObligations.sdkReport}`,
           `- ${input.body.acceptance.commonObligations.reviewHandoff}`,
           `- ${input.body.acceptance.commonObligations.gitProductions}`,
+          "- Cette obligation décrit le format d'une publication lorsque le périmètre Git de ce contrat l'autorise. Elle n'élargit pas le mandat. Un besoin de permission n'est pas une permission accordée.",
           inspectedRestitutionFormat(input.body.acceptance.commonObligations.restitutionFormatText),
         ]
       : ["- Aucune obligation commune n'est enregistrée sur cette version."]),
diff --git a/projects/sfia-studio-next/web/tests/integration/contract-documentary-foundation.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/contract-documentary-foundation.pg.test.ts
new file mode 100644
index 00000000..e0aac029
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/contract-documentary-foundation.pg.test.ts
@@ -0,0 +1,185 @@
+/**
+ * Cycle 1 — recorded document publications beyond the three recent snippets.
+ * Isolated e2e database. No GitHub REAL write. No business repository.
+ */
+import { beforeAll, describe, expect, it } from "vitest";
+import { config } from "dotenv";
+config({ path: ".env.local" });
+
+import { eq } from "drizzle-orm";
+import { db } from "@/db/client";
+import {
+  documentPublicationRefs,
+  documentRevisions,
+  documents,
+  pilots,
+  preparations,
+} from "@/db/schema";
+import { newId } from "@/lib/ids";
+import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
+import { createProjectCommand } from "@/domains/preparation/create-project";
+import {
+  completeGitHubAuthorization,
+  startGitHubAuthorization,
+} from "@/domains/integrations/authorization-service";
+import { attachRepositoryToProject } from "@/domains/integrations/project-link-service";
+import {
+  getScriptedGitHubProvider,
+  resetScriptedStore,
+} from "@/domains/integrations/scripted-github-provider";
+import {
+  listRecordedDocumentPublications,
+  readProjectDocumentRevision,
+} from "@/domains/conversation/d4-read-tools";
+
+async function seedProject(label: string) {
+  resetScriptedStore();
+  const pilotId = newId("pilot");
+  await db.insert(pilots).values({ id: pilotId, displayName: label, githubUserId: `gh-${pilotId}` });
+  const prep = await openOrCreatePreparation(pilotId);
+  await updatePreview(pilotId, prep.id, label, "s");
+  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0];
+  const created = await createProjectCommand({
+    pilotId,
+    preparationId: prep.id,
+    expectedCreationRevision: refreshed!.creationRevision,
+    projectName: label,
+    previewSummary: "s",
+    idempotencyKey: newId("idem"),
+  });
+  if (created.status !== "CREATED" || !created.projectId) {
+    throw new Error(`seed failed: ${created.status}`);
+  }
+  const sessionId = newId("sid");
+  const { state } = await startGitHubAuthorization(pilotId, "/settings/integrations", sessionId);
+  const status = await completeGitHubAuthorization({
+    pilotId,
+    state,
+    studioSessionId: sessionId,
+  });
+  const repositoryId = status.repositories[0]!.id;
+  await attachRepositoryToProject(pilotId, created.projectId, repositoryId);
+  getScriptedGitHubProvider();
+  return { pilotId, projectId: created.projectId, preparationId: prep.id, repositoryId };
+}
+
+describe("recorded document publications (PG / scripted)", () => {
+  beforeAll(() => {
+    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
+    expect(process.env.DATABASE_URL).toMatch(/\/sfia_next_e2e(?:\?|$)/);
+    process.env.STUDIO_LANE = "DEV";
+    process.env.STUDIO_E2E = "1";
+    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
+    delete process.env.STUDIO_GITHUB_ALLOW_MUTATIONS;
+    delete process.env.OPENAI_API_KEY;
+  });
+
+  it("returns older recorded commits, and nothing for another pilot", async () => {
+    const owner = await seedProject("socle-doc");
+    const other = newId("pilot");
+    await db.insert(pilots).values({ id: other, displayName: "autre", githubUserId: `gh-${other}` });
+    const documentId = newId("doc");
+    const olderRevision = newId("drev");
+    const newerRevision = newId("drev");
+    await db.insert(documents).values({
+      id: documentId,
+      preparationId: owner.preparationId,
+      projectId: owner.projectId,
+      ownerPilotId: owner.pilotId,
+      title: "Règles locales",
+    });
+    await db.insert(documentRevisions).values([
+      {
+        id: olderRevision,
+        documentId,
+        revisionNumber: 1,
+        contentMarkdown: "version ancienne",
+        status: "AVAILABLE",
+      },
+      {
+        id: newerRevision,
+        documentId,
+        revisionNumber: 2,
+        contentMarkdown: "version récente",
+        status: "AVAILABLE",
+      },
+    ]);
+    const olderSha = "1111111111111111111111111111111111111111";
+    const newerSha = "2222222222222222222222222222222222222222";
+    const extra = ["3", "4", "5", "6"].map((n) => ({
+      id: newId("dpr"),
+      projectId: owner.projectId,
+      pilotId: owner.pilotId,
+      documentId,
+      revisionId: newerRevision,
+      repositoryId: owner.repositoryId,
+      targetPath: `docs/regles-${n}.md`,
+      targetBranch: "main",
+      headSha: `${n.repeat(40)}`.slice(0, 40),
+      status: "PUBLISHED",
+      updatedAt: new Date("2026-12-01T00:00:00Z"),
+    }));
+    await db.insert(documentPublicationRefs).values([
+      {
+        id: newId("dpr"),
+        projectId: owner.projectId,
+        pilotId: owner.pilotId,
+        documentId,
+        revisionId: olderRevision,
+        repositoryId: owner.repositoryId,
+        targetPath: "docs/regles.md",
+        targetBranch: "main",
+        headSha: olderSha,
+        status: "PUBLISHED",
+        updatedAt: new Date("2026-11-01T00:00:00Z"),
+      },
+      {
+        id: newId("dpr"),
+        projectId: owner.projectId,
+        pilotId: owner.pilotId,
+        documentId,
+        revisionId: newerRevision,
+        repositoryId: owner.repositoryId,
+        targetPath: "docs/regles.md",
+        targetBranch: "main",
+        headSha: newerSha,
+        status: "PUBLISHED",
+        updatedAt: new Date("2026-12-02T00:00:00Z"),
+      },
+      ...extra,
+    ]);
+
+    const facts = await listRecordedDocumentPublications(owner.pilotId, documentId);
+    expect(facts.observation).toBe("recorded");
+    expect(facts.publications.length).toBeGreaterThan(3);
+    expect(facts.publications.map((item) => item.commitSha)).toContain(olderSha);
+    expect(facts.publications.map((item) => item.commitSha)).toContain(newerSha);
+    expect(facts.publications.map((item) => item.revisionId)).toEqual(
+      expect.arrayContaining([olderRevision, newerRevision]),
+    );
+    expect(facts.note).toMatch(/n'établit pas l'absence/);
+    expect(olderSha).toHaveLength(40);
+
+    const absent = await listRecordedDocumentPublications(owner.pilotId, newId("doc"));
+    expect(absent.observation).toBe("no_recorded_publication");
+    expect(absent.publications).toEqual([]);
+
+    const isolated = await listRecordedDocumentPublications(other, documentId);
+    expect(isolated.observation).toBe("no_recorded_publication");
+
+    const read = await readProjectDocumentRevision(
+      {
+        pilotId: owner.pilotId,
+        preparationId: owner.preparationId,
+        operationId: "op_socle",
+        generationId: "gen_socle",
+        budget: { remainingCalls: 4, remainingChars: 8000 },
+      },
+      { documentId, revisionId: newerRevision, maxChars: 200 },
+    );
+    expect(read.status).toBe("AVAILABLE");
+    if (read.status !== "AVAILABLE") return;
+    expect(read.publications.observation).toBe("recorded");
+    expect(read.publications.publications.map((item) => item.commitSha)).toContain(olderSha);
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-nora-contract-bridge.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-nora-contract-bridge.test.ts
index 679e3f92..f5bfbc2c 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-nora-contract-bridge.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-nora-contract-bridge.test.ts
@@ -4,6 +4,11 @@ import {
   semanticWantsCorrectiveDraft,
   semanticWantsCursorContractPrepare,
 } from "@/domains/conversation/nora-contract-bridge";
+import { opposableRealizationRestrictions } from "@/domains/execution/mandate-applicability";
+import {
+  projectCursorTransmission,
+  projectIntegralContract,
+} from "@/domains/execution/technical-contract";
 import {
   createEmptyInvestigation,
   evaluateContractReadiness,
@@ -74,6 +79,10 @@ describe("ML5 CA-01 Nora contract bridge helpers", () => {
     });
     expect(body.instructionText).toMatch(/Sources consultées/);
     expect(body.instructionText).toMatch(/Détail technique long/);
+    expect(body.instructionText).not.toMatch(/Élaboration Nora/);
+    expect(body.instructionText).not.toMatch(/claim fence invalid/);
+    expect(body.stopConditions.join(" ")).not.toMatch(/claim fence invalid/);
+    expect(body.title).toBe("Contrat de réalisation");
     expect(body.acceptance.criteria).toContain("cas limite TVA 0%");
     expect(body.exclusions).toContain("push GitHub");
     expect(body.executor.kind).toBe("CURSOR_SDK_LOCAL");
@@ -121,10 +130,75 @@ describe("ML5 CA-01 Nora contract bridge helpers", () => {
     expect(body.volets.mission).toBe("Construire la page locale à quatre états");
     expect(body.instructionText).toContain("Construire la page locale à quatre états");
     expect(body.instructionText).not.toContain("Réviser le contrat de réalisation");
+    expect(body.volets.proofsSources).toMatch(/source consultée/i);
+    expect(body.volets.proofsSources).toMatch(/Sources nécessaires à la réalisation/);
     expect(body.acceptance.expectedProofs).toEqual(["Page ouverte localement"]);
     expect(body.executor.capabilities).toEqual(["édition locale"]);
     expect(body.executor.permissionsNeeded).toEqual(["workspace de qualification"]);
   });
+
+  it("keeps Nora's instruction, title and realization sources distinct from Studio facts", () => {
+    const body = draftBodyFromInvestigation(createEmptyInvestigation("mission longue qui ne doit pas devenir le titre"), {
+      title: "Page locale à quatre états",
+      instructionFromNora:
+        "## Objectif\nConstruire la page locale.\n\n## Cas limites\n- réseau absent\n- donnée vide",
+      mission: "Construire la page locale à quatre états",
+      willDo: "Construire la page locale à quatre états",
+      expectedResult: "Quatre états visibles hors réseau",
+      businessCriteria: ["Quatre états visibles"],
+      realizationSources: ["acme/docs@aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa path=docs/regles.md"],
+      gitNeed: "not_required",
+      productionExclusions: ["Pas de publication Git"],
+    });
+    expect(body.title).toBe("Page locale à quatre états");
+    expect(body.instructionText.startsWith("# Instruction technique")).toBe(true);
+    expect(body.instructionText.indexOf("## Objectif")).toBeLessThan(
+      body.instructionText.indexOf("## Repères Studio"),
+    );
+    expect(body.instructionText).toContain("réseau absent");
+    expect(body.instructionText).toContain("Sources nécessaires à la réalisation");
+    expect(body.instructionText).toContain("Publication Git : exclue");
+    expect(body.instructionText).not.toContain("claim fence invalid");
+    expect(body.instructionText).not.toContain("mission longue qui ne doit pas devenir le titre");
+    expect(body.volets.mission).toBe("Construire la page locale à quatre états");
+    expect(body.engagements.willDo).toBe("Construire la page locale à quatre états");
+    expect(body.exclusions).toEqual(["Pas de publication Git"]);
+    const restrictions = opposableRealizationRestrictions({
+      realizationSources: ["acme/docs@aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa path=docs/regles.md"],
+    });
+    expect(restrictions.enforced).toBe(false);
+    expect(restrictions.sources).toHaveLength(1);
+    const integral = projectIntegralContract({
+      contractId: "tctr_socle",
+      contractKey: "rctr_socle",
+      version: 1,
+      fingerprint: "fp",
+      status: "DRAFT",
+      interventionId: "itv_socle",
+      body,
+    });
+    expect(integral).toContain("## Engagements");
+    expect(integral).toContain("## Instruction technique exacte");
+    expect(integral).toContain("Ce chapitre est le champ d'instruction");
+    expect(integral).toContain("## Critères");
+    expect(integral).toContain("Quatre états visibles");
+    expect(integral).toContain("Pas de publication Git");
+    expect(integral).toContain("n'autorise pas une publication exclue");
+    const sent = projectCursorTransmission({
+      contractMarkdown: integral,
+      attemptId: "efx_socle",
+      pilotId: "plt_socle",
+      projectId: "prj_socle",
+      mode: "SCRIPTED",
+      workspaceCwd: "/tmp/socle",
+      decisionId: null,
+      qualificationRef: null,
+    });
+    expect(sent.startsWith(integral)).toBe(true);
+    expect(sent).toContain("## Lancement");
+    expect(sent).toContain("Elles ne modifient pas la mission.");
+    expect(sent).not.toContain("claim fence invalid");
+  });
 });

 describe("ML5 CA-08 synthesis vs Nora cognitive classification", () => {
