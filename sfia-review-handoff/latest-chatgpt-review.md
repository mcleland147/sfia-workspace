# Review Pack FULL — admission durable et fencing transactionnel

Date : 2026-12-06 17:09 CET
Cycle : 8 — Delivery / implémentation
Méthode : SEF v0.2
Processus : SFIA v2.6
Jalon : R5 IN PROGRESS
Macro-lot : ML5 OPEN
Qualification : N05 non reçu
Profil : Critical
Typologie : EVOL
Version : 0.0.0-dev
Release : NO RELEASE
STABLE : NOT AVAILABLE
Adoption : NOT ADOPTED

## Mandat

Compléter les invariants d'admission durable, de fencing et de reprise du contrat d'architecture existant. Ne pas reconcevoir le parcours nominal démontré par `a97a9c57`.

Oracle inchangé :
`projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md`
Blob : `231922657a68c45b462f5e3f2d404fef9743076b`

## Git Truth Check

Repository : mcleland147/sfia-workspace
Worktree : `/Users/morris/Projects/sfia-wt-next-contract-readiness-20261206`
Branche : `fix/next-contract-readiness-continuity`
Base : `a97a9c57640dd9d819e2dc3e4001248c33d265ca`
Candidat : `f1bdbc68d4b9531ca10b35e769a5a891fad67490`
Parent : `a97a9c57640dd9d819e2dc3e4001248c33d265ca`
Origin/main : `48314eb3f66ce4df7d1b7736196da12d78991cce`
Push : fast-forward `a97a9c57..f1bdbc68`
Arbre dépôt : `a2f6039d89a54725f9adad7a92474ee0698a6c2b`
Arbre Next : `029f133f71d703f57b3561876c6aa36fb8a77d99`
Arbre web : `f7d0ce501ccffe374ef348340d0096c8d5da0c76`
Arbre web/src : `8b90d096d2552a4dc73e081e2304863b16ebfa70`
Aucun fichier créé. 23 fichiers modifiés.
Aucun reset, rebase, amend, merge ou force push.

Lien :
https://github.com/mcleland147/sfia-workspace/commit/f1bdbc68d4b9531ca10b35e769a5a891fad67490

## Admission durable

`stashTurnQualification` enregistre désormais, dans le même `resultJson` et sous le même CAS de propriété :

- `semanticQualification` : la qualification conversationnelle, y compris UNAVAILABLE, sans la transformer ;
- `canonicalContractOperation` : l'objet parsé du tool, l'identifiant de commande et l'empreinte SHA-256 stable.

Cette écriture a lieu avant l'appel du bridge. Le journal mémoire du tool ne suffit plus.

## Transaction et verrous

Dans `writeVersion`, lorsque le service transmet un `turnFence` :

1. `assertTurnFenceInTx` prend `FOR SHARE` sur la commande tant que le jeton et le statut RUNNING ou ACCEPTED tiennent ;
2. la ligne relit `canonicalContractOperation` et exige que l'empreinte recalculée soit celle stockée et celle annoncée ;
3. ensuite seulement, `lockRealization` (`projectId:realization`) ;
4. l'idempotence `continuityOperationId` et l'écriture de version.

Un échec de l'étape 1 ou 2 lève une erreur et annule la transaction. Aucune version, aucune opération de continuité.

L'ordre est partage de commande, puis verrou de réalisation. Les autres écritures de réalisation ne prennent pas la commande. Les écritures documentaires prennent la commande sans le verrou de réalisation. Pas d'inversion nouvelle.

`beforeContractFence` s'exécute dans cette transaction, avant le partage. Il sert à la preuve de perte tardive.

## Reprise

Si le contrat est commité et que le commit terminal échoue, la commande peut rester RUNNING. La réconciliation existante d'une commande périmée la passe en UNKNOWN et révoque le jeton. Le rejeu UNKNOWN appelle `findPersistedContractByOperation` sur l'identifiant de commande. Il restitue le même contrat, la même version et la même empreinte. Il ne relance pas Nora et n'écrit pas une nouvelle version. Le statut du tour reste UNKNOWN.

## Résidus

| Mécanisme | Sort |
|---|---|
| `canonicalProductionFromExplicitFields` | SUPPRIMÉ. Le bridge n'admet que `canonicalContractProduction`. Les tests directs transmettent l'objet parsé. |
| Investigation vide évaluée pour D7 | SUPPRIMÉE du chemin canonique. `recordInvestigation: false` n'évalue ni ne sauvegarde. Les appels historiques sans ce drapeau conservent leur comportement. |
| `unchanged_applicable` sans objet | REFUSÉ avec « Contrat inchangé non identifié ». Si une seule version courante est établie, son identité, sa version, son empreinte et son statut sont retournés, sans nouvelle version. |
| Services READY historiques | CONSERVÉS. Ils ont encore des tests et des lignes historiques. Ils ne sont pas sur le parcours Pilote. |

## Preuves

`npx vitest run tests/integration/native-contract-production.pg.test.ts` : 9 tests PASS, `sfia_next_e2e`.

| Oracle | Résultat |
|---|---|
| V1 | T1 lit `canonicalContractOperation` sur la commande : même identifiant, empreinte recalculée, contrat version 1 |
| V2 | `beforeContractFence` retire le jeton dans la transaction : zéro contrat, zéro opération de continuité |
| V3 | `beforeTerminalCommit` lève `ack-lost` après le commit. La commande reste RUNNING. Après péremption, le second appel est UNKNOWN et retrouve le même id, la même version et la même empreinte. Une seule ligne. |
| V4 | La sortie finale est `{"status":`, rejet `PROVIDER_SCHEMA_OR_OUTPUT` / `json_parse`. Le tour reste UNKNOWN. Le contrat est persisté. |
| V5 | T1, T3, T4, T6, T8 et les 13 tests d'autorité et de continuité : clé absente refusée, contenu identique, concurrence, révision |
| V6 | T3 aucun contrat sans tool. T4 aucun contrat si le tool est invalide. Les tests d'autorité refusent toujours un mandat périmé et une autorisation sans décision. Aucun dispatch réel. |

`npx vitest run tests/integration/ml5-contract-authority-requalification.pg.test.ts tests/integration/realization-contract-continuity.pg.test.ts` : 13 tests PASS.

`npx tsc -p tsconfig.continuous-integration.json --pretty false --incremental false` : exit 0.

Un `tsc --noEmit` hors de ce projet CI conserve des erreurs historiques dans des tests non modifiés. Ce n'est pas déclaré PASS.

`npx next build` avec `SFIA_SOURCE_SHA=f1bdbc68d4b9531ca10b35e769a5a891fad67490` : succès. Avertissements de lint historiques, aucune erreur nouvelle.

## E1–E9

E1–E5, E7–E9 restent résolus par `a97a9c57` et cette finition. E6 reste PARTIAL : une référence facultative invalide n'est pas une dépendance nécessaire ; une décision seulement proposée n'est pas enregistrée ; aucune nouvelle liste n'est créée. La réserve D4 reste ouverte avant REAL. Aucun effet dépendant illégitime n'est ajouté.

## Runtime

Build servi : `GjCl8X5La9zB_2Rgl2eFk`
PID DEV : 18472 sur `127.0.0.1:3100`, login 200
Rollback `a97a9c57` : `/Users/morris/Projects/sfia-dev-rollback-a97a9c57/.next`, build `d7_W6B2vH8gKBpVR0EacU`
Rollback `a83b8a7d` : build `0tbmGoHJumccwNhtpO6m_`
RECETTE : PID 3712, port 3200, login 200, SHA `c37b30260abb96e2eeb40aef0be2d91d637379bb`, build `SOI04SIZu7eLTtxuYaeT2`
Procura `tctr_d95e2453-ff21-47a6-82b1-5b9a4ffc7ddf` : DRAFT, version 1
Travail `cgw_0e0a5d66-5f38-485d-a1fc-71fa19c35c98` : OPEN, révision 10

Navigateur : rechargement d'EquipLoans, surface Travail, sur le port 3100. Aucun message envoyé. Aucun clic Exécuter.

## Diff depuis a97a9c57

diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index 47954387..dd7bae56 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -293,6 +293,8 @@ D4 : sauvegarde/révision explicite selon contrat existant, provenance/corrélat

 ### 9.1 Contrat technique, intégralité et permissions

+As-built 06/12/2026, finition. L'appel typé est d'abord enregistré sur la commande du tour. La transaction qui crée la version relit cette admission et la propriété avant d'écrire. Une commande interrompue après cet écrit retrouve le contrat déjà persisté. Le texte précédent décrit le parcours nominal.
+
 As-built 06/12/2026. L'opération de préparation D7 est l'appel `submit_cursor_contract_production`. Studio l'admet après la qualification durable du tour, tant que le tour est possédé, puis matérialise une version. Une intention `d7.prepare_cursor_contract` sans cet appel ne crée pas de contrat. L'investigation n'est ni chargée, ni évaluée, ni sauvegardée pour cette écriture. Le corps vient de la production typée. Studio ajoute ses obligations uniformes de sécurité et de restitution. Lorsqu'un seul contrat est courant, Nora en reçoit l'identité, la version, l'empreinte et le texte intégral. Plusieurs contrats courants sont listés sans être choisis. `contractPreparationAdmitted` reste une lecture historique et n'est plus la porte d'admission. Le paragraphe du 05/12/2026 qui disait que l'outil ne crée pas le contrat est historique pour cette responsabilité. Un document interne reste une intention D4. READY n'est pas une étape du parcours. Le dispatch reste soumis à la décision humaine et aux contrôles du point d'effet. Une source consultée n'est pas devenue une dépendance d'exécution.

 Préparer un contrat sur demande sémantique positive, GO de préparation ou mandat correctif existant exact et borné (A03–A05). Une négation, une hypothèse ou une simple explication n'autorise ni production métier mutative ni dispatch. Un brouillon correctif peut être proposé dans un mandat existant réellement vérifié, jamais par marqueur textuel seul ; nouvelle portée, restrictions, échec répété → requalification. Aucun dispatch automatique. Préserver quatre engagements, six volets, instruction intégrale, risques/exclusions, critères spécifiques, preuves attendues, capacité/permissions/STOP/réversibilité, Git/MCP conditionnels. Le contenu est issu des acquis et du résultat utilisateur, non d'une phrase générique ou de la reprise tronquée du texte conversationnel. Supprimer plafonds arbitraires observés (24 000 caractères d'instruction, 8 critères dérivés, mission 800 chars comme limite de contenu) sans supprimer les protections de transport et de sécurité ; produire réellement plus long lorsque requis et vérifier intégralité. Un aperçu UX n'est jamais le corps transmis.
diff --git a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
index 6d3e89ba..8ba5ccf2 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Contrat technique : qualification sémantique et mobilisation gouvernée

+> **Suivi as-built — 06/12/2026, admission durable D7.** L'opération typée est conservée sur la commande, à part de la qualification conversationnelle. Une qualification UNAVAILABLE n'est pas réécrite. La version n'est écrite que si cette admission et la propriété du tour tiennent dans la même transaction.
+
 > **Suivi as-built — 06/12/2026, préparation D7.** Pour cette seule responsabilité, l'admission est l'appel `submit_cursor_contract_production`, pas une seconde intention dans l'enveloppe finale. Une enveloppe incomplète peut coexister avec un contrat enregistré. Une intention seule n'enregistre rien. L'identifiant de capacité reste au catalogue et dans les lectures historiques. Les autres capacités de ce contrat ne sont pas réécrites. L'oracle de conception est `contrat-technique-production-contractuelle-native.md`, inchangé.

 > **Suivi as-built — 06/12/2026, observation SDK.** L'observation ABSENT, UNUSABLE, PARTIAL ou USABLE est calculée avant le retrait des champs et rattachée par le garde-fou à la qualification de cette génération. Elle n'est pas un champ du schéma fournisseur. Une valeur envoyée par le modèle est ignorée. La relecture d'une qualification déjà notée conserve l'état et les champs écartés tant que le contenu restant est le même. Une qualification ancienne sans note n'est pas requalifiée rétroactivement.
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index aae09427..98d95a4f 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1,4 +1,8 @@

+## Fencing D7 — 6 décembre 2026
+
+La transaction de version prend d'abord le partage de la commande du tour, puis le verrou de réalisation. L'ordre inverse n'est pas introduit. Une opération absente du journal de commande n'est pas matérialisée depuis la mémoire.
+
 ## Préparation D7 — 6 décembre 2026

 La préparation suit le contrat d'architecture natif, inchangé. Le tool est non mutatif. L'écriture a lieu après le retour du Runner, après la qualification durable et sous la propriété du tour. Une collection facultative invalide de l'enveloppe ne retire pas cette opération. Elle ne prouve pas qu'une dépendance réellement nécessaire serait ignorée. Aucune nouvelle représentation de dépendance n'est ajoutée. Une source consultée n'est pas une dépendance d'exécution.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index c5b0ec2a..cccd4144 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -1,4 +1,8 @@

+## Admission durable — 6 décembre 2026
+
+Le Pilote ne voit pas d'étape supplémentaire. Studio conserve l'opération avant de l'écrire, refuse une écriture si le tour n'est plus possédé, et retrouve un contrat déjà enregistré si la réponse finale n'a pas été confirmée.
+
 ## Préparation native — 6 décembre 2026

 Nora produit le contrat par un seul appel typé. Studio l'admet, le structure et le conserve. Le Pilote le consulte dans le fil et dans l'écran d'exécution. Il le fait évoluer en parlant à Nora. Exécuter puis confirmer est le seul engagement nominal. Une investigation peut aider Nora. Elle n'est pas une condition du contrat. Une décision seulement proposée n'autorise pas l'exécution.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 04a995af..daa174fe 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## Complément DEV — 06/12/2026 — admission durable et fencing du contrat
+
+Parent `a97a9c57`. Objectif : persister l'opération canonique avant l'écriture, vérifier la propriété dans la transaction de version, et retrouver le contrat si le résultat terminal est perdu. Base `a97a9c57`. Le SHA servi est le commit de cette note. Lane DEV. Schéma 032. Version `0.0.0-dev`. NO RELEASE. L'opération est stockée sur la commande du tour, distincte de la qualification conversationnelle. Le verrou de propriété est pris avant le verrou de réalisation. Une perte de propriété dans cette transaction n'écrit rien. Une commande redevenue UNKNOWN après un contrat déjà commité restitue le même identifiant, la même version et la même empreinte. Une sortie finale rejetée laisse le tour UNKNOWN et conserve le contrat. `canonicalProductionFromExplicitFields` est retiré. L'investigation n'est pas évaluée pour cette écriture. Un contrat inchangé n'est annoncé que si son identité est établie. Réserve D4 ouverte : aucune nouvelle liste de dépendances, aucun effet REAL. N05 non reçu. RECETTE non modifiée. Rollback du build `d7_W6B2vH8gKBpVR0EacU` conservé avant compilation.
+
 ## Complément DEV — 06/12/2026 — complétion de la production contractuelle native

 Parent `a83b8a7d`. Objectif : une admission, une matérialisation, une investigation facultative. Base `a83b8a7d`. Le SHA servi est le commit de cette note. Lane DEV. Schéma 032. Version `0.0.0-dev`. NO RELEASE. L'appel `submit_cursor_contract_production` est admis après `stashTurnQualification` et un second contrôle de propriété. Une intention seule, un tool invalide et une perte de propriété ne créent pas de contrat. Une enveloppe finale invalide ne retire pas un appel déjà admissible. Le rejeu de la même commande retrouve la version. L'investigation historique n'est pas recopiée dans l'instruction. Réserve D4 ouverte. N05 non reçu. RECETTE non modifiée. Rollback du build `0tbmGoHJumccwNhtpO6m_` conservé avant compilation.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 0174b6ab..fe8a8c8c 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Living Roadmap

+## Checkpoint courant — 06/12/2026 — admission durable et fencing
+
+L'opération canonique est enregistrée sur la commande du tour avant l'écriture. La transaction de version vérifie cette admission et la propriété du tour avant toute mutation. Une perte de propriété à cet endroit n'écrit pas. Un résultat déjà commité est retrouvé sans nouvelle version. La réserve D4 reste ouverte. N05 non reçu. N06 non autorisé. RECETTE non livrée. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
 ## Checkpoint courant — 06/12/2026 — complétion de la production contractuelle native

 Le candidat `a83b8a7d` laissait l'admission du tool dans le service et les anciennes conditions dans le bridge. La complétion retire ces conditions. L'appel typé est la seule admission de préparation. L'écriture suit la qualification durable du tour et sa propriété. L'investigation n'est pas requise. Le texte d'un seul contrat courant est relu. Plusieurs contrats ne sont pas choisis. La réserve D4 reste ouverte : une source consultée n'est pas une dépendance d'exécution, et aucune nouvelle liste n'est créée. Preuve intégratrice sur PostgreSQL isolé, transport substitué, SDK réel. N05 non reçu. N06 non autorisé. RECETTE non livrée. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/validation-qualite/contrats-acceptation/contrat-acceptation-cognition-et-realisation-gouvernee.md b/projects/sfia-studio-next/validation-qualite/contrats-acceptation/contrat-acceptation-cognition-et-realisation-gouvernee.md
index 48fdfee7..5b5ed03d 100644
--- a/projects/sfia-studio-next/validation-qualite/contrats-acceptation/contrat-acceptation-cognition-et-realisation-gouvernee.md
+++ b/projects/sfia-studio-next/validation-qualite/contrats-acceptation/contrat-acceptation-cognition-et-realisation-gouvernee.md
@@ -4,6 +4,8 @@
 VIS-01 à VIS-15 sont traités sur la surface existante. La comparaison pixel porte sur des contenus réels, distincts des textes fictifs des maquettes. La revue Morris reste ouverte.
 # SFIA Studio Next — Contrat d'acceptation intégré : cognition et réalisation gouvernée

+> **As-built 06/12/2026 — fencing D7.** L'écriture de version vérifie l'opération durable et la propriété du tour dans sa transaction. Une perte tardive n'ajoute ni contrat ni version. Une reprise après commit retrouve la même identité. Ce suivi ne crée pas de règle R2.
+
 > **As-built 06/12/2026 — préparation D7.** Le parcours nominal observé est : appel typé, admission durable du tour, contrat versionné, consultation, Exécuter, confirmer ou annuler. Une qualification READY n'est plus exigée pour ce parcours. Les clauses READY antérieures restent historiques pour les lignes déjà dans cet état. L'investigation n'est pas une porte de création. Ce suivi ne crée pas de règle R2.

 > **Document de construction candidat approuvé pour publication documentaire par Morris le 23/11/2026 — NON NORMATIF / NOT MERGED / NOT ADOPTED.** Il assemble des oracles de qualification, sans créer de nouvelles règles R2, d'autorités ni de gates autonomes. Une réception ML5 exige une décision Morris distincte.
diff --git a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
index 0e64a8b6..08a95bbc 100644
--- a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
+++ b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement

+## Checkpoint courant — 06/12/2026 — fencing de la préparation native
+
+Preuves ajoutées : opération durable avant mutation, perte de propriété dans la transaction, reprise après commit, sortie finale réellement rejetée. Les lignes historiques ne sont pas requalifiées. N05 non reçu. ML5 OPEN. NO RELEASE. NOT ADOPTED.
+
 ## Checkpoint courant — 06/12/2026 — complétion DEV de la préparation native

 Couverture ajoutée sur le chemin conversationnel isolé : tool sans intention globale, enveloppe finale invalide, intention seule, tool invalide, question historique non recopiée, perte de propriété, rejeu. Les lignes historiques du registre ne sont pas requalifiées. N05 non reçu. ML5 OPEN. NO RELEASE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index 277daab2..c663657d 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

+## Checkpoint courant — 06/12/2026 — fencing de la préparation native
+
+L'admission durable, le refus d'une écriture tardive et la reprise d'un contrat déjà commité sont démontrés sur PostgreSQL isolé. N05 n'est pas reçu. La réserve D4 reste ouverte.
+
 ## Checkpoint courant — 06/12/2026 — complétion DEV de la préparation native

 Le parcours nominal n'exige plus READY. La préparation est l'appel typé, admis durablement, puis matérialisé. N05 n'est pas reçu. N06 n'est pas autorisé. La réserve D4 reste ouverte. Les checkpoints READY ci-dessous sont historiques.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md
index 7b4e49bd..3cde9ee8 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Rapport de qualification N05 : préparation gouvernée d'une réalisation technique

+## Addendum courant — 06/12/2026 — fencing et reprise
+
+L'opération canonique est durable avant la mutation. La perte de propriété dans la transaction de version n'écrit rien. Après un commit suivi d'une perte du résultat terminal, la reprise UNKNOWN restitue le même contrat. Une sortie finale rejetée laisse le statut UNKNOWN. N05 non reçu. N06 non autorisé. Réserve D4 ouverte.
+
 ## Addendum courant — 06/12/2026 — complétion de l'admission native

 La revue du candidat `a83b8a7d` a jugé la convergence incomplète. La complétion retire la seconde admission, le chargement d'investigation sur le chemin d'écriture et la recopie du contenu historique. Le tool reste non mutatif. Le contrat est écrit après la qualification durable, si le tour est encore possédé. Un seul contrat courant est relu en entier dans le contexte de Nora. N05-R15 reste sans preuve naturelle : la relecture automatique d'un objet unique est en place, le choix entre plusieurs contrats n'est pas inventé. N05-R16 et N05-R17 restent ouverts : aucune qualification READY conversationnelle n'est ajoutée. Réserve D4 ouverte. N05 non reçu. N06 non autorisé.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
index c4c50477..be39e608 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
@@ -4,6 +4,7 @@
  * Tool observation is opposable; prose alone never creates the contract.
  */

+import { createHash } from "node:crypto";
 import { z } from "zod";
 import { tool } from "@openai/agents";

@@ -77,6 +78,24 @@ export function canonicalContractProduction(value: unknown): CursorContractProdu
   return parsed.success ? parsed.data : null;
 }

+function stableCanonicalJson(value: unknown): string {
+  if (Array.isArray(value)) return `[${value.map(stableCanonicalJson).join(",")}]`;
+  if (value && typeof value === "object") {
+    const record = value as Record<string, unknown>;
+    return `{${Object.keys(record)
+      .filter((key) => record[key] !== undefined)
+      .sort()
+      .map((key) => `${JSON.stringify(key)}:${stableCanonicalJson(record[key])}`)
+      .join(",")}}`;
+  }
+  return JSON.stringify(value);
+}
+
+/** Identity of one admitted tool call. The same arguments always yield the same fingerprint. */
+export function canonicalContractOperationFingerprint(value: CursorContractProductionArgs): string {
+  return createHash("sha256").update(stableCanonicalJson(value), "utf8").digest("hex");
+}
+
 export function buildCursorContractProductionTool(journal: CursorContractProductionJournal) {
   return tool({
     name: "submit_cursor_contract_production",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
index 36bbb8cd..de33fc72 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
@@ -4,11 +4,12 @@
  * The investigation is not loaded, evaluated, or saved for this write.
  */

+import { canonicalContractProduction } from "./cursor-contract-production-tool";
+import type { TurnOwnershipFence } from "./turn-command";
 import { prepareTechnicalContractFromNora } from "@/domains/execution/nora-contract-prepare";
 import type { TechnicalContractBody } from "@/domains/execution/types";
 import {
   createEmptyInvestigation,
-  type ContractContentConfirmation,
   type InvestigationSourceRef,
   type InvestigationState,
 } from "./investigation-state";
@@ -254,8 +255,12 @@ export type NoraContractBridgeInput = {
   assistantText?: string;
   /** C14 — conversational qualification. It does not admit the contract. */
   qualification?: NoraTurnQualification | null;
-  /** Valid tool call. The only admission of a contract preparation. */
+  /** Parsed tool call. The only admission of a contract preparation. */
   canonicalProduction?: import("./cursor-contract-production-tool").CursorContractProductionArgs | null;
+  /** Server fingerprint of the operation already stored on the turn command. */
+  admittedFingerprint?: string | null;
+  /** Ownership checked inside the version transaction. */
+  turnFence?: TurnOwnershipFence | null;
   observedSources?: InvestigationSourceRef[];
   attemptPrepare?: boolean;
   contractKey?: string | null;
@@ -319,119 +324,10 @@ export type NoraContractBridgeResult = {
   cursorRedispatch: false;
 };

-async function bindContractConfirmation(
-  input: NoraContractBridgeInput,
-  state: InvestigationState,
-): Promise<ContractContentConfirmation> {
-  const sourceRefs = state.sources
-    .filter((source) => source.coverage === "CONSULTED" || source.coverage === "VERIFIED")
-    .map((source) =>
-      source.versionOrSha ? `${source.kind}:${source.ref}@${source.versionOrSha}` : `${source.kind}:${source.ref}`,
-    );
-  const restrictionRefs = state.questions
-    .filter((question) => question.importance === "DETERMINANT")
-    .map((question) => question.id);
-  const refused = (result: ContractContentConfirmation["result"]): ContractContentConfirmation => ({
-    result,
-    projectId: input.projectId,
-    pilotId: input.pilotId,
-    contractId: "",
-    contractKey: "",
-    version: 0,
-    fingerprint: "",
-    workId: input.workId ?? "",
-    confirmationRevision: null,
-    sourceRefs,
-    restrictionRefs,
-  });
-  if (input.applicability !== "unchanged_applicable") return refused(input.applicability ?? "insufficient");
-  const { listTechnicalContracts } = await import("@/domains/execution/technical-contract");
-  const listed = await listTechnicalContracts({
-    pilotId: input.pilotId,
-    projectId: input.projectId,
-    ...(input.contractKey ? { contractKey: input.contractKey } : {}),
-  });
-  const inPreparation = input.contractKey
-    ? listed
-    : listed.filter((row) => row.preparationId === input.preparationId);
-  const keys = [...new Set(inPreparation.map((row) => row.contractKey))];
-  if (keys.length !== 1) return refused("insufficient");
-  const versions = inPreparation.filter((row) => row.contractKey === keys[0]);
-  const current = versions.reduce((best, row) => (row.version > best.version ? row : best));
-  const examined = input.contractId
-    ? versions.find((row) => row.id === input.contractId) ?? null
-    : current;
-  if (!examined) return refused("insufficient");
-  if (examined.cognitiveWorkId && input.workId && examined.cognitiveWorkId !== input.workId) {
-    return refused("insufficient");
-  }
-  return {
-    result: "unchanged_applicable",
-    projectId: input.projectId,
-    pilotId: input.pilotId,
-    contractId: examined.id,
-    contractKey: examined.contractKey,
-    version: examined.version,
-    fingerprint: examined.fingerprint,
-    workId: input.workId ?? examined.cognitiveWorkId ?? "",
-    confirmationRevision: null,
-    sourceRefs,
-    restrictionRefs,
-  };
-}
-
-/**
- * Persist investigation progress and optionally prepare a DRAFT contract.
- * READY is never granted here. A04 corrective drafts never dispatch Cursor.
- */
-function canonicalProductionFromExplicitFields(
-  input: NoraContractBridgeInput,
-): import("./cursor-contract-production-tool").CursorContractProductionArgs | null {
-  const productionInstruction = input.productionInstruction?.trim() ?? "";
-  const acceptanceCriteria = (input.acceptanceCriteria ?? []).map((item) => item.trim()).filter(Boolean);
-  const desiredOutcome = input.expectedResult?.trim() || input.userText.trim();
-  if (productionInstruction.length < 32 || acceptanceCriteria.length === 0 || desiredOutcome.length < 3) {
-    return null;
-  }
-  return {
-    productionInstruction,
-    acceptanceCriteria,
-    desiredOutcome,
-    title: input.mission?.trim() || undefined,
-    willDo: input.willDo ?? undefined,
-    willNotDo: input.willNotDo ?? undefined,
-    expectedResult: input.expectedResult ?? undefined,
-    pilotControl: input.pilotControl ?? undefined,
-    mission: input.mission ?? undefined,
-    perimeter: input.perimeter ?? undefined,
-    exclusions: input.productionExclusions ?? undefined,
-    risks: input.productionRisks ?? undefined,
-    expectedProofs: input.expectedProofs ?? undefined,
-    capabilitiesNeeded: input.capabilitiesNeeded ?? undefined,
-    permissionsNeeded: input.permissionsNeeded ?? undefined,
-    stopConditions: input.stopConditions ?? undefined,
-    reversibilityLimits: input.reversibilityLimits ?? undefined,
-    applicability: input.applicability ?? undefined,
-    gitNeed: input.gitNeed ?? undefined,
-    gitEffect: input.gitEffect ?? undefined,
-    repositoryFullName: input.repositoryFullName ?? undefined,
-    baseRef: input.baseRef ?? undefined,
-    workBranch: input.workBranch ?? undefined,
-    realizationOperation: input.realizationOperation ?? undefined,
-    contractKey: input.contractKey ?? undefined,
-    contractId: input.contractId ?? undefined,
-    originContractId: input.originContractId ?? undefined,
-    originAttemptId: input.originAttemptId ?? undefined,
-    interventionId: input.interventionId ?? undefined,
-  };
-}
-
 export async function bridgeNoraTurnToContractPreparation(
   input: NoraContractBridgeInput,
 ): Promise<NoraContractBridgeResult> {
-  const canonical =
-    input.canonicalProduction ??
-    canonicalProductionFromExplicitFields(input);
+  const canonical = canonicalContractProduction(input.canonicalProduction);
   const correctiveIntent = canonical?.realizationOperation === "corrective";
   const intentDetected = Boolean(canonical);
   if (!intentDetected || !canonical) {
@@ -445,48 +341,63 @@ export async function bridgeNoraTurnToContractPreparation(
     };
   }

-  const evaluated = createEmptyInvestigation(canonical.desiredOutcome);
-  evaluated.cognitiveWorkId = input.workId ?? null;
-  evaluated.cognitiveRevision = input.workRevision ?? null;
-  evaluated.productionInstruction = canonical.productionInstruction;
-  evaluated.acceptanceCriteria = canonical.acceptanceCriteria.filter((item) => item.trim());
-  if (input.applicability) {
-    evaluated.contractConfirmation = await bindContractConfirmation(input, evaluated);
-  }
-
-  // C16: DRAFT may be prepared incomplete (inspectable). READY stays blocked elsewhere.
-  // remainingWork is NOT acceptance criteria — never slice(0,8) into businessCriteria.
-  if (!input.attemptPrepare || canonical.applicability === "unchanged_applicable" || input.applicability === "unchanged_applicable") {
-    const blockedReason =
-      canonical.applicability === "unchanged_applicable" || input.applicability === "unchanged_applicable"
-        ? "Le contrat courant est confirmé inchangé — aucune nouvelle version."
-        : "Préparation non engagée.";
+  const unchanged =
+    canonical.applicability === "unchanged_applicable" || input.applicability === "unchanged_applicable";
+  if (!input.attemptPrepare || unchanged) {
+    if (!unchanged) {
+      return {
+        intentDetected,
+        correctiveIntent,
+        investigation: null,
+        prepared: null,
+        blockedReason: "Préparation non engagée.",
+        cursorRedispatch: false,
+      };
+    }
+    const { listTechnicalContracts } = await import("@/domains/execution/technical-contract");
+    const listed = await listTechnicalContracts({
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      ...(canonical.contractKey || input.contractKey
+        ? { contractKey: canonical.contractKey ?? input.contractKey ?? undefined }
+        : {}),
+    });
+    const inPreparation = canonical.contractKey || input.contractKey
+      ? listed
+      : listed.filter((row) => row.preparationId === input.preparationId);
+    const keys = [...new Set(inPreparation.map((row) => row.contractKey))];
+    const current = keys.length === 1
+      ? inPreparation
+          .filter((row) => row.contractKey === keys[0])
+          .reduce((best, row) => (row.version > best.version ? row : best))
+      : null;
+    if (!current) {
+      return {
+        intentDetected,
+        correctiveIntent,
+        investigation: null,
+        prepared: null,
+        blockedReason: "Contrat inchangé non identifié — aucune nouvelle version.",
+        cursorRedispatch: false,
+      };
+    }
     return {
       intentDetected,
       correctiveIntent,
-      investigation: evaluated,
-      prepared: null,
-      blockedReason,
+      investigation: null,
+      prepared: {
+        contractId: current.id,
+        contractKey: current.contractKey,
+        version: current.version,
+        fingerprint: current.fingerprint,
+        status: current.status,
+      },
+      blockedReason: null,
       cursorRedispatch: false,
     };
   }
-  // C18: acceptanceCriteria / productionInstruction only from structured production.
-  // No generic fallback criteria that could become READY. DRAFT may be incomplete.
-  const structuredCriteria =
-    (evaluated.acceptanceCriteria?.filter((c) => c.trim()).length
-      ? evaluated.acceptanceCriteria.filter((c) => c.trim())
-      : null) ??
-    (input.acceptanceCriteria?.filter((c) => c.trim()).length
-      ? input.acceptanceCriteria.filter((c) => c.trim())
-      : null);
-  const acceptanceCriteria = structuredCriteria ?? [];
-  const productionInstruction =
-    evaluated.productionInstruction?.trim() ||
-    input.productionInstruction?.trim() ||
-    "";
-  evaluated.acceptanceCriteria = acceptanceCriteria;
-  evaluated.productionInstruction =
-    productionInstruction || evaluated.productionInstruction || null;
+  const acceptanceCriteria = canonical.acceptanceCriteria.filter((item) => item.trim());
+  const productionInstruction = canonical.productionInstruction.trim();
   const body = draftBodyFromInvestigation(createEmptyInvestigation(canonical.desiredOutcome), {
     instructionFromNora: productionInstruction || undefined,
     instructionExtra: undefined,
@@ -526,7 +437,7 @@ export async function bridgeNoraTurnToContractPreparation(
     return {
       intentDetected,
       correctiveIntent,
-      investigation: evaluated,
+      investigation: null,
       prepared: null,
       blockedReason: message,
       cursorRedispatch: false,
@@ -538,7 +449,7 @@ export async function bridgeNoraTurnToContractPreparation(
     return {
       intentDetected,
       correctiveIntent,
-      investigation: evaluated,
+      investigation: null,
       prepared: null,
       blockedReason:
         "Rattachement contractuel ambigu — aucune création. Précisez le contrat à poursuivre.",
@@ -551,7 +462,7 @@ export async function bridgeNoraTurnToContractPreparation(
     return {
       intentDetected,
       correctiveIntent,
-      investigation: evaluated,
+      investigation: null,
       prepared: null,
       blockedReason:
         "Contrat correctif sans référence d'origine ni contrat courant — rattachement non inventé",
@@ -571,7 +482,7 @@ export async function bridgeNoraTurnToContractPreparation(
       return {
         intentDetected,
         correctiveIntent,
-        investigation: evaluated,
+        investigation: null,
         prepared: null,
         blockedReason: "Effet incertain ou réservé — réconcilier avant une nouvelle réalisation",
         cursorRedispatch: false,
@@ -581,7 +492,7 @@ export async function bridgeNoraTurnToContractPreparation(
       return {
         intentDetected,
         correctiveIntent,
-        investigation: evaluated,
+        investigation: null,
         prepared: null,
         blockedReason:
           "Contrat déjà réalisé — nouveau contrat correctif requis, aucune version ajoutée",
@@ -593,7 +504,7 @@ export async function bridgeNoraTurnToContractPreparation(
     return {
       intentDetected,
       correctiveIntent,
-      investigation: evaluated,
+      investigation: null,
       prepared: null,
       blockedReason: null,
       cursorRedispatch: false,
@@ -603,7 +514,7 @@ export async function bridgeNoraTurnToContractPreparation(
     return {
       intentDetected,
       correctiveIntent,
-      investigation: evaluated,
+      investigation: null,
       prepared: null,
       blockedReason: "Finalité ambiguë — aucune création avant clarification",
       cursorRedispatch: false,
@@ -613,7 +524,7 @@ export async function bridgeNoraTurnToContractPreparation(
     return {
       intentDetected,
       correctiveIntent,
-      investigation: evaluated,
+      investigation: null,
       prepared: null,
       blockedReason: "Une mission existe déjà — précisez révision, nouvelle mission ou même intervention",
       cursorRedispatch: false,
@@ -623,7 +534,7 @@ export async function bridgeNoraTurnToContractPreparation(
     return {
       intentDetected,
       correctiveIntent,
-      investigation: evaluated,
+      investigation: null,
       prepared: null,
       blockedReason: "Intervention non établie — aucune nouvelle mission rattachée par déduction",
       cursorRedispatch: false,
@@ -633,7 +544,7 @@ export async function bridgeNoraTurnToContractPreparation(
     return {
       intentDetected,
       correctiveIntent,
-      investigation: evaluated,
+      investigation: null,
       prepared: null,
       blockedReason: "Tentative d'origine requise — aucune filiation inventée",
       cursorRedispatch: false,
@@ -662,7 +573,7 @@ export async function bridgeNoraTurnToContractPreparation(
       return {
         intentDetected,
         correctiveIntent,
-        investigation: evaluated,
+        investigation: null,
         prepared: null,
         blockedReason: "Révision d'une clé inexistante — aucune création",
         cursorRedispatch: false,
@@ -695,9 +606,6 @@ export async function bridgeNoraTurnToContractPreparation(
     /* observational */
   }

-  const boundWorkId = evaluated.cognitiveWorkId ?? input.workId ?? null;
-  if (boundWorkId) evaluated.cognitiveWorkId = boundWorkId;
-
   try {
     const created = await prepareTechnicalContractFromNora({
       pilotId: input.pilotId,
@@ -706,10 +614,12 @@ export async function bridgeNoraTurnToContractPreparation(
       contractKey: key,
       body,
       sourceTurnCommandId: input.sourceTurnCommandId ?? input.turnCommandId,
-      investigationOverride: evaluated,
-      cognitiveWorkId: evaluated.cognitiveWorkId ?? input.workId ?? null,
-      cognitiveRevision: evaluated.cognitiveRevision ?? input.workRevision ?? null,
+      recordInvestigation: false,
+      cognitiveWorkId: input.workId ?? null,
+      cognitiveRevision: input.workRevision ?? null,
       continuityOperationId: input.turnCommandId,
+      turnFence: input.turnFence,
+      admittedFingerprint: input.admittedFingerprint,
       interventionId:
         operation === "new_mission" || input.originContractId
           ? null
@@ -736,7 +646,7 @@ export async function bridgeNoraTurnToContractPreparation(
       return {
         intentDetected,
         correctiveIntent,
-        investigation: evaluated,
+        investigation: null,
         prepared: null,
         blockedReason: `Opération déjà résolue par ${created.contractId} v${created.version}, qui n'est plus la version applicable`,
         cursorRedispatch: false,
@@ -745,7 +655,7 @@ export async function bridgeNoraTurnToContractPreparation(
     return {
       intentDetected,
       correctiveIntent,
-      investigation: evaluated,
+      investigation: null,
       prepared: {
         contractId: created.contractId,
         contractKey: created.contractKey,
@@ -775,7 +685,7 @@ export async function bridgeNoraTurnToContractPreparation(
     return {
       intentDetected,
       correctiveIntent,
-      investigation: evaluated,
+      investigation: null,
       prepared: null,
       blockedReason: msg,
       cursorRedispatch: false,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 8435bbc7..50a38a1d 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -1630,10 +1630,36 @@ export async function postUserMessageAndNora(
         resultJson: reserved.resultJson,
         fromJsonEffects: replayKnowledgeEffects,
       });
+      const { findPersistedContractByOperation } = await import("@/domains/execution/realization-continuity");
+      const recoveredContract = ctx.project?.id
+        ? await findPersistedContractByOperation({
+            pilotId,
+            projectId: ctx.project.id,
+            operationId: reserved.commandId,
+          })
+        : null;
       return presentReplay({
         operationId: reserved.operationId,
         requestId,
         status: reserved.status,
+        preparedContract: recoveredContract
+          ? {
+              contractId: recoveredContract.contractId,
+              contractKey: recoveredContract.contractKey,
+              version: recoveredContract.version,
+              fingerprint: recoveredContract.fingerprint,
+              status: recoveredContract.status,
+            }
+          : undefined,
+        contractPreparation: recoveredContract
+          ? {
+              recorded: true,
+              contractId: recoveredContract.contractId,
+              version: recoveredContract.version,
+              status: recoveredContract.status,
+              reason: null,
+            }
+          : undefined,
         idempotentReplay: true,
         generationId: reserved.generationId,
         userMessageId: reserved.userMessageId,
@@ -1825,6 +1851,8 @@ export async function postUserMessageAndNora(
   let preparedContract: TurnResult["preparedContract"] = null;
   let contractPreparation: TurnResult["contractPreparation"] = null;
   let pendingContractArgs: Record<string, unknown> | null = null;
+  let admittedContractFingerprint: string | null = null;
+  let admittedContractProduction: import("./cursor-contract-production-tool").CursorContractProductionArgs | null = null;
   let cognitiveWorkMeta: TurnResult["cognitiveWork"] = null;
   try {
     // C1 — announce Nora work (ANNOUNCED ≠ OBSERVED). Best-effort; never blocks the turn.
@@ -2071,13 +2099,19 @@ export async function postUserMessageAndNora(
         let structuredCriteria: string[] = [];
         let prepareRequested = false;
         try {
-          const { canonicalContractProduction } = await import("./cursor-contract-production-tool");
+          const { canonicalContractProduction, canonicalContractOperationFingerprint } = await import(
+            "./cursor-contract-production-tool"
+          );
           // The typed tool is the only preparation. A final-envelope intent
           // does not create a contract, and a failed envelope does not drop
           // a tool call that already satisfies its own schema.
           const canonical = canonicalContractProduction(reply.cursorContractProduction);
           const wantsPrepare = Boolean(canonical);
           prepareRequested = wantsPrepare;
+          if (canonical) {
+            admittedContractProduction = canonical;
+            admittedContractFingerprint = canonicalContractOperationFingerprint(canonical);
+          }
           const thisTurnInstruction = canonical?.productionInstruction.trim() ?? "";
           const thisTurnCriteriaRaw = canonical?.acceptanceCriteria ?? [];
           const thisTurnCriteria = Array.isArray(thisTurnCriteriaRaw)
@@ -2328,14 +2362,28 @@ export async function postUserMessageAndNora(
     commandId: reserved.commandId,
     ownerToken: reserved.ownerToken,
     qualificationJson: JSON.stringify(qualification),
+    canonicalContractOperation:
+      admittedContractProduction && admittedContractFingerprint
+        ? {
+            commandId: reserved.commandId,
+            fingerprint: admittedContractFingerprint,
+            production: admittedContractProduction,
+          }
+        : null,
   });
-  if (stashed.applied && pendingContractArgs && ctx.project?.id) {
+  if (stashed.applied && pendingContractArgs && admittedContractFingerprint && ctx.project?.id) {
     if (await requireTurnOwnership(reserved.commandId, reserved.ownerToken)) {
       try {
         const { bridgeNoraTurnToContractPreparation } = await import("./nora-contract-bridge");
-        const bridge = await bridgeNoraTurnToContractPreparation(
-          pendingContractArgs as Parameters<typeof bridgeNoraTurnToContractPreparation>[0],
-        );
+        const bridge = await bridgeNoraTurnToContractPreparation({
+          ...(pendingContractArgs as Parameters<typeof bridgeNoraTurnToContractPreparation>[0]),
+          admittedFingerprint: admittedContractFingerprint,
+          turnFence: {
+            commandId: reserved.commandId,
+            ownerToken: reserved.ownerToken,
+            beforeFenceCheck: turnRaceHooks.beforeContractFence,
+          },
+        });
         preparedContract = bridge.prepared;
         contractPreparation = {
           recorded: Boolean(preparedContract?.contractId),
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts b/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
index a2281f2d..f882b430 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
@@ -158,6 +158,11 @@ export const turnRaceHooks: {
    * May mutate the same TX (e.g. revoke token) to force CAS miss + rollback.
    */
   insideTerminalTxAfterInsert?: (tx: FenceTx) => Promise<void>;
+  /**
+   * Runs inside the contract write transaction, before the ownership lock.
+   * A revocation here must make the fence fail and roll back the version.
+   */
+  beforeContractFence?: () => Promise<void>;
 } = {};

 export function turnFingerprint(content: string, binding?: string): string {
@@ -638,10 +643,43 @@ export async function findUnresolvedSiblingTurns(args: {
  * Merges into resultJson without changing status. CAS under ownerToken.
  * Does not requalify: callers must pass the already-validated envelope.
  */
+export type CanonicalContractAdmission = {
+  commandId: string;
+  fingerprint: string;
+  production: unknown;
+};
+
+function preserveDurableAdmission(
+  prev: Record<string, unknown>,
+  next: Record<string, unknown>,
+) {
+  if (prev.canonicalContractOperation !== undefined && next.canonicalContractOperation === undefined) {
+    next.canonicalContractOperation = prev.canonicalContractOperation;
+    next.canonicalContractOperationStashedAt = prev.canonicalContractOperationStashedAt;
+  }
+}
+
+export function readCanonicalContractAdmission(
+  resultJson: string | null,
+): CanonicalContractAdmission | null {
+  if (!resultJson) return null;
+  try {
+    const parsed = JSON.parse(resultJson) as { canonicalContractOperation?: CanonicalContractAdmission };
+    const admission = parsed.canonicalContractOperation;
+    if (!admission || typeof admission.commandId !== "string" || typeof admission.fingerprint !== "string") {
+      return null;
+    }
+    return admission;
+  } catch {
+    return null;
+  }
+}
+
 export async function stashTurnQualification(args: {
   commandId: string;
   ownerToken: string;
   qualificationJson: string;
+  canonicalContractOperation?: CanonicalContractAdmission | null;
 }): Promise<{ applied: boolean }> {
   return db.transaction(async (tx) => {
     await tx.execute(
@@ -679,6 +717,12 @@ export async function stashTurnQualification(args: {
     let merged: Record<string, unknown> = {
       semanticQualification: qualification,
       semanticQualificationStashedAt: new Date(turnClock.nowMs()).toISOString(),
+      ...(args.canonicalContractOperation
+        ? {
+            canonicalContractOperation: args.canonicalContractOperation,
+            canonicalContractOperationStashedAt: new Date(turnClock.nowMs()).toISOString(),
+          }
+        : {}),
     };
     if (owned.resultJson) {
       try {
@@ -859,6 +903,7 @@ export async function commitTurnTerminal(args: {
               next.semanticQualification = prev.semanticQualification;
               next.semanticQualificationStashedAt = prev.semanticQualificationStashedAt;
             }
+            preserveDurableAdmission(prev, next);
             if (
               prev.documentCommandBindings !== undefined &&
               next.documentCommandBindings === undefined
@@ -1046,6 +1091,7 @@ export async function completeTurnCommand(args: {
             next.semanticQualification = prev.semanticQualification;
             next.semanticQualificationStashedAt = prev.semanticQualificationStashedAt;
           }
+          preserveDurableAdmission(prev, next);
           if (
             prev.pendingDocumentCandidates !== undefined &&
             next.pendingDocumentCandidates === undefined
diff --git a/projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts b/projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts
index 72a34278..461b91b1 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts
@@ -38,6 +38,10 @@ export type NoraContractPrepareInput = {
   interventionId?: string | null;
   correctsContractId?: string | null;
   originAttemptId?: string | null;
+  /** When false, the contract write does not load, evaluate or save an investigation. */
+  recordInvestigation?: boolean;
+  turnFence?: import("@/domains/conversation/turn-command").TurnOwnershipFence | null;
+  admittedFingerprint?: string | null;
 };

 /**
@@ -47,20 +51,24 @@ export type NoraContractPrepareInput = {
 export async function prepareTechnicalContractFromNora(
   input: NoraContractPrepareInput,
 ) {
-  const investigation =
-    input.investigationOverride ??
-    (await loadInvestigationSnapshot({
-      pilotId: input.pilotId,
-      preparationId: input.preparationId,
-      intentFallback: input.body.title || input.body.volets.mission,
-    }));
+  const recordInvestigation = input.recordInvestigation !== false;
+  const investigation = recordInvestigation
+    ? (input.investigationOverride ??
+      (await loadInvestigationSnapshot({
+        pilotId: input.pilotId,
+        preparationId: input.preparationId,
+        intentFallback: input.body.title || input.body.volets.mission,
+      })))
+    : null;

-  const evaluated = evaluateInvestigationReadiness(
-    investigation ?? createEmptyInvestigation(input.body.title || input.body.volets.mission),
-  );
+  const evaluated = recordInvestigation
+    ? evaluateInvestigationReadiness(
+        investigation ?? createEmptyInvestigation(input.body.title || input.body.volets.mission),
+      )
+    : null;
   // C19: when caller already persisted investigation (bridge), do not bump again.
   // Redundant saves previously advanced revision past contract filiation.
-  if (!input.investigationOverride) {
+  if (recordInvestigation && evaluated && !input.investigationOverride) {
     await saveInvestigationSnapshot({
       pilotId: input.pilotId,
       preparationId: input.preparationId,
@@ -73,7 +81,7 @@ export async function prepareTechnicalContractFromNora(
   // C16: incomplete DRAFT is allowed and inspectable; READY remains blocked.
   // contractReady=false → sourcesSufficient=false so status stays DRAFT.
   const unknownFromInvestigation =
-    evaluated.sufficiency === "BLOCKED_BY_UNKNOWN_RESTRICTION" ? ["UNKNOWN_RESTRICTION"] : [];
+    evaluated?.sufficiency === "BLOCKED_BY_UNKNOWN_RESTRICTION" ? ["UNKNOWN_RESTRICTION"] : [];

   const destination = await resolveAuthorizedRestitutionDestination({
     pilotId: input.pilotId,
@@ -99,20 +107,22 @@ export async function prepareTechnicalContractFromNora(
     unknownRestrictions: unknownFromInvestigation,
     sourcesSufficient: docReadiness.sourcesSufficient,
     cognitiveWorkId:
-      input.cognitiveWorkId ?? evaluated.cognitiveWorkId ?? null,
+      (input.cognitiveWorkId ?? evaluated?.cognitiveWorkId ?? "").trim() || null,
     cognitiveRevision:
-      input.cognitiveRevision ?? evaluated.cognitiveRevision ?? null,
+      input.cognitiveRevision ?? evaluated?.cognitiveRevision ?? null,
     continuityOperationId: input.continuityOperationId,
     basedOnContractId: input.basedOnContractId,
     interventionId: input.interventionId,
     correctsContractId: input.correctsContractId,
     originAttemptId: input.originAttemptId,
+    turnFence: input.turnFence,
+    admittedFingerprint: input.admittedFingerprint,
   });

   return {
     ...created,
-    investigationSufficiency: evaluated.sufficiency,
-    contractReady: evaluated.contractReady,
+    investigationSufficiency: evaluated?.sufficiency ?? null,
+    contractReady: evaluated?.contractReady ?? false,
     readiness: docReadiness,
   };
 }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts b/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
index 15388830..8d4e4f06 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
@@ -8,6 +8,7 @@ import { and, desc, eq, sql } from "drizzle-orm";
 import { db } from "@/db/client";
 import {
   cognitiveWorks,
+  conversationTurnCommands,
   effectAttempts,
   realizationContinuityOperations,
   realizationHandoffs,
@@ -15,7 +16,13 @@ import {
   realizationInterventions,
   technicalContracts,
 } from "@/db/schema";
+import { canonicalContractOperationFingerprint, canonicalContractProduction } from "@/domains/conversation/cursor-contract-production-tool";
 import { contractConfirmationApplies } from "@/domains/conversation/investigation-state";
+import {
+  assertTurnFenceInTx,
+  readCanonicalContractAdmission,
+  type TurnOwnershipFence,
+} from "@/domains/conversation/turn-command";
 import { insertHumanDecision } from "@/domains/decisions/service";
 import { StudioError } from "@/lib/http-errors";
 import { newId } from "@/lib/ids";
@@ -92,6 +99,43 @@ export const continuityTestHooks: {

 type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];

+/** Owner result of one command. Absent when that command never materialized a contract. */
+export async function findPersistedContractByOperation(input: {
+  pilotId: string;
+  projectId: string;
+  operationId: string;
+}) {
+  const recorded = (
+    await db
+      .select()
+      .from(realizationContinuityOperations)
+      .where(
+        and(
+          eq(realizationContinuityOperations.projectId, input.projectId),
+          eq(realizationContinuityOperations.pilotId, input.pilotId),
+          eq(realizationContinuityOperations.operationId, input.operationId),
+        ),
+      )
+      .limit(1)
+  )[0];
+  if (!recorded) return null;
+  const row = (
+    await db
+      .select()
+      .from(technicalContracts)
+      .where(eq(technicalContracts.id, recorded.contractId))
+      .limit(1)
+  )[0];
+  if (!row || row.projectId !== input.projectId || row.pilotId !== input.pilotId) return null;
+  return {
+    contractId: row.id,
+    contractKey: row.contractKey,
+    version: row.version,
+    fingerprint: row.fingerprint,
+    status: row.status,
+  };
+}
+
 /** One project lock orders versioning, closure, READY, prepare, authorization and claim. */
 export async function lockRealization(tx: Tx, projectId: string) {
   const key = `${projectId}:realization`;
@@ -670,6 +714,8 @@ export async function persistRealizationContractVersion(input: {
   interventionObjective?: string | null;
   correctsContractId?: string | null;
   originAttemptId?: string | null;
+  turnFence?: TurnOwnershipFence | null;
+  admittedFingerprint?: string | null;
 }): Promise<PersistedContractVersion> {
   if (continuityTestHooks.beforeVersionLock) await continuityTestHooks.beforeVersionLock();
   try {
@@ -700,9 +746,41 @@ async function writeVersion(
     interventionObjective?: string | null;
     correctsContractId?: string | null;
     originAttemptId?: string | null;
+    turnFence?: TurnOwnershipFence | null;
+    admittedFingerprint?: string | null;
   },
 ): Promise<PersistedContractVersion> {
   return db.transaction(async (tx) => {
+    if (input.turnFence) {
+      const owned = await assertTurnFenceInTx(tx, input.turnFence);
+      if (!owned) {
+        throw new StudioError("CONFLICT", "Propriété du tour perdue — aucune matérialisation", {
+          exposeMessage: true,
+        });
+      }
+      const admission = readCanonicalContractAdmission(
+        (
+          await tx
+            .select({ resultJson: conversationTurnCommands.resultJson })
+            .from(conversationTurnCommands)
+            .where(eq(conversationTurnCommands.id, input.turnFence.commandId))
+            .limit(1)
+        )[0]?.resultJson ?? null,
+      );
+      const production = canonicalContractProduction(admission?.production);
+      const durableFingerprint = production ? canonicalContractOperationFingerprint(production) : null;
+      if (
+        !admission ||
+        admission.commandId !== input.turnFence.commandId ||
+        !durableFingerprint ||
+        durableFingerprint !== admission.fingerprint ||
+        durableFingerprint !== input.admittedFingerprint
+      ) {
+        throw new StudioError("CONFLICT", "Opération contractuelle non admise durablement", {
+          exposeMessage: true,
+        });
+      }
+    }
     await lockRealization(tx, input.projectId);

     if (input.continuityOperationId) {
diff --git a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
index e5325ab0..13cb47e3 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
@@ -270,6 +270,8 @@ export async function createTechnicalContract(input: {
   /** Distinct contract being corrected. Not a version successor. */
   correctsContractId?: string | null;
   originAttemptId?: string | null;
+  turnFence?: import("@/domains/conversation/turn-command").TurnOwnershipFence | null;
+  admittedFingerprint?: string | null;
 }) {
   await assertProject(input.pilotId, input.projectId);
   assertContractBodyComplete(input.body);
@@ -308,6 +310,8 @@ export async function createTechnicalContract(input: {
     interventionObjective: input.interventionObjective,
     correctsContractId: input.correctsContractId,
     originAttemptId: input.originAttemptId,
+    turnFence: input.turnFence,
+    admittedFingerprint: input.admittedFingerprint,
   });
   return { ...stored, readiness: stored.readiness ?? readiness };
 }
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c1-restitution-destination.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c1-restitution-destination.pg.test.ts
index 67c8862e..e652128b 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c1-restitution-destination.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c1-restitution-destination.pg.test.ts
@@ -9,6 +9,7 @@ import { beforeAll, describe, expect, it } from "vitest";
 import { config } from "dotenv";
 config({ path: ".env.local" });

+import { canonicalContractProduction } from "@/domains/conversation/cursor-contract-production-tool";
 import { bridgeNoraTurnToContractPreparation } from "@/domains/conversation/nora-contract-bridge";
 import { qualifyTechnicalContractReadyServerSide } from "@/domains/execution/technical-contract-server-ready";
 import {
@@ -109,6 +110,19 @@ async function produce(
     gitNeed: git.gitNeed,
     gitEffect: git.gitEffect,
     repositoryFullName: repo.fullName,
+    canonicalProduction: canonicalContractProduction({
+      productionInstruction: `${git.mission}. Instruction technique assez longue pour le contrat.`,
+      acceptanceCriteria: ["le critère Nora reste présent"],
+      desiredOutcome: "Un résultat vérifiable",
+      realizationOperation: "first",
+      mission: git.mission,
+      willDo: git.mission,
+      expectedResult: "Un résultat vérifiable",
+      expectedProofs: [git.proof],
+      gitNeed: git.gitNeed,
+      gitEffect: git.gitEffect,
+      repositoryFullName: repo.fullName,
+    }),
   });
   expect(produced.prepared?.contractId).toBeTruthy();
   const contract = await getTechnicalContract({
@@ -195,6 +209,17 @@ describe("C1 nominal restitution destination", () => {
       realizationOperation: "first",
       gitNeed: "not_required",
       gitEffect: "none",
+      canonicalProduction: canonicalContractProduction({
+        productionInstruction: "Préparer sans dépôt. Instruction technique assez longue pour le contrat.",
+        acceptanceCriteria: ["le critère Nora reste présent"],
+        desiredOutcome: "Un constat",
+        realizationOperation: "first",
+        mission: "Préparer sans dépôt",
+        willDo: "Préparer sans dépôt",
+        expectedResult: "Un constat",
+        gitNeed: "not_required",
+        gitEffect: "none",
+      }),
     });
     const draft = await getTechnicalContract({
       pilotId: seeded.pilotId,
@@ -278,6 +303,19 @@ describe("C1 nominal restitution destination", () => {
       gitEffect: "mutate",
       workBranch: "main",
       repositoryFullName: attached.repo.fullName,
+      canonicalProduction: canonicalContractProduction({
+        productionInstruction: "Modifier sur main. Instruction technique assez longue pour le contrat.",
+        acceptanceCriteria: ["le critère Nora reste présent"],
+        desiredOutcome: "Un résultat vérifiable",
+        realizationOperation: "first",
+        mission: "Modifier sur main",
+        willDo: "Modifier sur main",
+        expectedResult: "Un résultat vérifiable",
+        gitNeed: "required",
+        gitEffect: "mutate",
+        workBranch: "main",
+        repositoryFullName: attached.repo.fullName,
+      }),
     });
     const protectedContract = await getTechnicalContract({
       pilotId: attached.seeded.pilotId,
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts
index 24fe8155..a3d12d65 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts
@@ -13,6 +13,7 @@ config({ path: ".env.local" });
 import { eq } from "drizzle-orm";
 import { db } from "@/db/client";
 import { effectAttempts, realizationHandoffs, realizationQualifications } from "@/db/schema";
+import { canonicalContractProduction } from "@/domains/conversation/cursor-contract-production-tool";
 import { bridgeNoraTurnToContractPreparation } from "@/domains/conversation/nora-contract-bridge";
 import { continuityTestHooks } from "@/domains/execution/realization-continuity";
 import {
@@ -144,6 +145,19 @@ async function readyContract(attached: Awaited<ReturnType<typeof attachedProject
     gitNeed: "required",
     gitEffect: "mutate",
     repositoryFullName: repo.fullName,
+    canonicalProduction: canonicalContractProduction({
+      productionInstruction: "Publier une note dans le dépôt autorisé. Instruction technique assez longue.",
+      acceptanceCriteria: ["la note est publiée"],
+      desiredOutcome: "Note consultable",
+      realizationOperation: "first",
+      mission: "Publier une note dans le dépôt autorisé",
+      willDo: "Publier la note",
+      expectedResult: "Note consultable",
+      expectedProofs: ["docs/note.md"],
+      gitNeed: "required",
+      gitEffect: "mutate",
+      repositoryFullName: repo.fullName,
+    }),
   });
   const contract = await getTechnicalContract({
     pilotId: seeded.pilotId,
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c5-qualification-gate.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c5-qualification-gate.pg.test.ts
index ae5c5cab..d38c9a16 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c5-qualification-gate.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c5-qualification-gate.pg.test.ts
@@ -11,6 +11,7 @@ import { eq } from "drizzle-orm";
 import { db } from "@/db/client";
 import { effectAttempts } from "@/db/schema";
 import { requireStudioSession } from "@/domains/identity/session";
+import { canonicalContractProduction } from "@/domains/conversation/cursor-contract-production-tool";
 import { bridgeNoraTurnToContractPreparation } from "@/domains/conversation/nora-contract-bridge";
 import {
   authorizeCursorExecution,
@@ -152,6 +153,19 @@ describe("C5 qualification gate", () => {
       gitNeed: "required",
       gitEffect: "mutate",
       repositoryFullName: repo.fullName,
+      canonicalProduction: canonicalContractProduction({
+        productionInstruction: "Produire une note technique de qualification. Instruction technique assez longue.",
+        acceptanceCriteria: ["la note est publiée"],
+        desiredOutcome: "Note consultable",
+        realizationOperation: "first",
+        mission: "Produire une note technique de qualification",
+        willDo: "Publier la note",
+        expectedResult: "Note consultable",
+        expectedProofs: ["docs/qualification-c5.md"],
+        gitNeed: "required",
+        gitEffect: "mutate",
+        repositoryFullName: repo.fullName,
+      }),
     });
     const contract = await getTechnicalContract({
       pilotId: seeded.pilotId,
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
index 32e975fb..78890ada 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
@@ -12,6 +12,7 @@ import { join } from "path";
 import { eq, sql } from "drizzle-orm";
 import { db } from "@/db/client";
 import { cognitiveWorks, effectAttempts, technicalContracts } from "@/db/schema";
+import { canonicalContractProduction } from "@/domains/conversation/cursor-contract-production-tool";
 import { bridgeNoraTurnToContractPreparation } from "@/domains/conversation/nora-contract-bridge";
 import { loadInvestigationSnapshot } from "@/domains/conversation/investigation-persistence";
 import {
@@ -73,6 +74,11 @@ async function turn(
   seeded: Awaited<ReturnType<typeof seedPilotProjectWithCognitiveFiliation>>,
   extra: Partial<Parameters<typeof bridgeNoraTurnToContractPreparation>[0]> = {},
 ) {
+  const productionInstruction =
+    extra.productionInstruction ?? "Construire une page locale autonome à partir des documents fictifs.";
+  const acceptanceCriteria = extra.acceptanceCriteria ?? ["la page s'ouvre hors ligne"];
+  const expectedResult = extra.expectedResult ?? "Une page locale autonome";
+  const mission = extra.mission ?? "Construire la page locale";
   return bridgeNoraTurnToContractPreparation({
     pilotId: seeded.pilotId,
     projectId: seeded.projectId,
@@ -82,6 +88,22 @@ async function turn(
     userText: "Préparer la réalisation locale",
     workId: seeded.cognitiveWorkId,
     workRevision: seeded.cognitiveRevision,
+    canonicalProduction: canonicalContractProduction({
+      productionInstruction,
+      acceptanceCriteria,
+      desiredOutcome: expectedResult,
+      realizationOperation: extra.realizationOperation ?? "revise",
+      mission,
+      willDo: extra.willDo ?? mission,
+      expectedResult,
+      contractKey: extra.contractKey ?? undefined,
+      applicability: extra.applicability ?? undefined,
+      originContractId: extra.originContractId ?? undefined,
+      originAttemptId: extra.originAttemptId ?? undefined,
+      interventionId: extra.interventionId ?? undefined,
+      gitNeed: extra.gitNeed ?? undefined,
+      gitEffect: extra.gitEffect ?? undefined,
+    }),
     qualification: {
       status: "QUALIFIED",
       goal: "Préparer la réalisation locale",
diff --git a/projects/sfia-studio-next/web/tests/integration/native-contract-production.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/native-contract-production.pg.test.ts
index 048a640d..0319ffcb 100644
--- a/projects/sfia-studio-next/web/tests/integration/native-contract-production.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/native-contract-production.pg.test.ts
@@ -6,7 +6,7 @@ import { createHash } from "node:crypto";
 import { eq } from "drizzle-orm";
 import { afterEach, describe, expect, it } from "vitest";
 import { db } from "@/db/client";
-import { conversationTurnCommands, technicalContracts } from "@/db/schema";
+import { conversationTurnCommands, realizationContinuityOperations, technicalContracts } from "@/db/schema";
 import {
   beginCampaignEnvelope,
   ensureFrontierOpenAIClientInstalled,
@@ -16,8 +16,12 @@ import {
 } from "@/domains/conversation/provider-emission-frontier";
 import { saveInvestigationSnapshot } from "@/domains/conversation/investigation-persistence";
 import { createEmptyInvestigation } from "@/domains/conversation/investigation-state";
+import {
+  canonicalContractOperationFingerprint,
+  canonicalContractProduction,
+} from "@/domains/conversation/cursor-contract-production-tool";
 import { postUserMessageAndNora } from "@/domains/conversation/service";
-import { turnRaceHooks } from "@/domains/conversation/turn-command";
+import { injectStaleRunningForTests, turnRaceHooks } from "@/domains/conversation/turn-command";
 import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";

 const TEST_KEY = "sk-test-native-contract-production-dddd";
@@ -73,7 +77,7 @@ async function installOnce() {
     const body = typeof init?.body === "string" ? init.body : "";
     const intentOnly = body.includes("sans outil");
     const invalidTool = body.includes("outil incomplet");
-    const invalidFinal = body.includes("malgré");
+    const invalidFinal = body.includes("sortie rejetée");
     if (invalidTool && !body.includes("function_call_output")) {
       return response("resp_bad_tool", [
         {
@@ -104,10 +108,7 @@ async function installOnce() {
             ],
           })
         : invalidFinal
-          ? JSON.stringify({
-              ...ENVELOPE,
-              resourceReferences: [{ kind: "document", label: "Note", revisionId: null }],
-            })
+          ? "{\"status\":"
           : JSON.stringify(ENVELOPE);
       return response("resp_final", [
         { type: "message", role: "assistant", content: [{ type: "output_text", text }] },
@@ -128,6 +129,8 @@ async function installOnce() {
 describe.sequential("native contract production", () => {
   afterEach(() => {
     turnRaceHooks.afterGenerateBeforeEffects = undefined;
+    turnRaceHooks.beforeContractFence = undefined;
+    turnRaceHooks.beforeTerminalCommit = undefined;
     __resetProviderEmissionFrontierForTests();
     __resetFrontierOpenAIClientInstallForTests();
     delete process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS;
@@ -187,22 +190,82 @@ describe.sequential("native contract production", () => {
       expect(rows).toHaveLength(1);
       expect(rows[0]?.instructionText).toContain("composant autonome");
       expect(rows[0]?.instructionText).not.toContain("Questions encore ouvertes");
+      const command = (
+        await db.select().from(conversationTurnCommands).where(eq(conversationTurnCommands.clientTurnKey, `turn_t1_${seeded.projectId}`))
+      )[0];
+      const stored = JSON.parse(command?.resultJson ?? "{}") as {
+        canonicalContractOperation?: { commandId?: string; fingerprint?: string; production?: unknown };
+      };
+      const admitted = canonicalContractProduction(stored.canonicalContractOperation?.production);
+      expect(admitted).not.toBeNull();
+      expect(stored.canonicalContractOperation?.commandId).toBe(command?.id);
+      expect(stored.canonicalContractOperation?.fingerprint).toBe(
+        canonicalContractOperationFingerprint(admitted!),
+      );
     });
   }, 40_000);

-  it("T2 keeps the admitted contract when the final envelope fails schema validation", async () => {
+  it("V4 keeps the contract when the final output is rejected and stays UNKNOWN", async () => {
     await withEnv(async () => {
       const seeded = await seedPilotProjectWithCognitiveFiliation();
-      const turn = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, "Prépare le contrat malgré la note.", {
+      const turn = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, "Prépare le contrat puis sortie rejetée.", {
         clientTurnKey: `turn_t2_${seeded.projectId}`,
       });
       const rows = await db.select().from(technicalContracts).where(eq(technicalContracts.projectId, seeded.projectId));
+      expect(turn.status).toBe("UNKNOWN");
+      expect(turn.contractPreparation?.reason ?? null).toBeNull();
       expect(rows).toHaveLength(1);
       expect(turn.contractPreparation?.recorded).toBe(true);
       expect(turn.preparedContract?.contractId).toBe(rows[0]?.id);
     });
   }, 40_000);

+  it("V2 does not write when ownership is lost inside the version transaction", async () => {
+    await withEnv(async () => {
+      turnRaceHooks.beforeContractFence = async () => {
+        await db.update(conversationTurnCommands).set({ ownerToken: null }).where(eq(conversationTurnCommands.status, "RUNNING"));
+      };
+      const seeded = await seedPilotProjectWithCognitiveFiliation();
+      await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, "Prépare le contrat puis perds le verrou.", {
+        clientTurnKey: `turn_v2_${seeded.projectId}`,
+      });
+      const rows = await db.select({ id: technicalContracts.id }).from(technicalContracts).where(eq(technicalContracts.projectId, seeded.projectId));
+      const ops = await db
+        .select({ id: realizationContinuityOperations.id })
+        .from(realizationContinuityOperations)
+        .where(eq(realizationContinuityOperations.projectId, seeded.projectId));
+      expect(rows).toHaveLength(0);
+      expect(ops).toHaveLength(0);
+    });
+  }, 40_000);
+
+  it("V3 recovers the persisted contract after the terminal result is lost", async () => {
+    await withEnv(async () => {
+      const seeded = await seedPilotProjectWithCognitiveFiliation();
+      const key = `turn_v3_${seeded.projectId}`;
+      turnRaceHooks.beforeTerminalCommit = async () => {
+        throw new Error("ack-lost");
+      };
+      await expect(
+        postUserMessageAndNora(seeded.pilotId, seeded.preparationId, "Prépare le contrat puis perds l'accusé.", { clientTurnKey: key }),
+      ).rejects.toThrow(/ack-lost/);
+      const command = (await db.select().from(conversationTurnCommands).where(eq(conversationTurnCommands.clientTurnKey, key)))[0];
+      expect(command?.status).toBe("RUNNING");
+      await injectStaleRunningForTests(command!.id);
+      turnRaceHooks.beforeTerminalCommit = undefined;
+      const recovered = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, "Prépare le contrat puis perds l'accusé.", {
+        clientTurnKey: key,
+      });
+      const rows = await db.select().from(technicalContracts).where(eq(technicalContracts.projectId, seeded.projectId));
+      expect(recovered.status).toBe("UNKNOWN");
+      expect(rows).toHaveLength(1);
+      expect(recovered.preparedContract?.contractId).toBe(rows[0]?.id);
+      expect(recovered.preparedContract?.version).toBe(rows[0]?.version);
+      expect(recovered.preparedContract?.fingerprint).toBe(rows[0]?.fingerprint);
+      expect(recovered.contractPreparation?.recorded).toBe(true);
+    });
+  }, 40_000);
+
   it("T4 records nothing when the tool arguments are not a valid production", async () => {
     await withEnv(async () => {
       const seeded = await seedPilotProjectWithCognitiveFiliation();
diff --git a/projects/sfia-studio-next/web/tests/integration/studio-realization-analysis-finalization.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/studio-realization-analysis-finalization.pg.test.ts
index 8c08f314..b2f80e34 100644
--- a/projects/sfia-studio-next/web/tests/integration/studio-realization-analysis-finalization.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/studio-realization-analysis-finalization.pg.test.ts
@@ -16,6 +16,7 @@ config({ path: ".env.local" });
 import { and, eq } from "drizzle-orm";
 import { db } from "@/db/client";
 import { effectAttempts, realizationQualifications } from "@/db/schema";
+import { canonicalContractProduction } from "@/domains/conversation/cursor-contract-production-tool";
 import { bridgeNoraTurnToContractPreparation } from "@/domains/conversation/nora-contract-bridge";
 import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
 import {
@@ -132,6 +133,19 @@ async function collectedProduction(fileText: string) {
     gitNeed: "required",
     gitEffect: "mutate",
     repositoryFullName: repo.fullName,
+    canonicalProduction: canonicalContractProduction({
+      productionInstruction: "Publier le traitement dans le dépôt autorisé. Instruction technique assez longue.",
+      acceptanceCriteria: ["le fichier contient processWidget"],
+      desiredOutcome: "Fichier consultable",
+      realizationOperation: "first",
+      mission: "Publier le traitement",
+      willDo: "Publier le fichier",
+      expectedResult: "Fichier consultable",
+      expectedProofs: ["docs/widget.md"],
+      gitNeed: "required",
+      gitEffect: "mutate",
+      repositoryFullName: repo.fullName,
+    }),
   });
   const contract = await getTechnicalContract({
     pilotId: seeded.pilotId,
