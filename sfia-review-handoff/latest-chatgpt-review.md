# Review Pack Full — correctif après qualification DEV

Date : 07/12/2026
Cycle : 8 — Delivery / implémentation
Profil : Critical
Typologie : INC
Programme : SFIA Studio Next
Jalon : R5 — Construction
Macro-lot : ML5, fiabilité et expérience du contrat
Autorité : Morris
Réalisation : Cursor

Verdict du cycle : READY WITH RESERVES

NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
Aucune bascule DEV. Aucune intervention RECETTE. Aucun GO N06. Aucune PR. Aucun merge.

## Git Truth Check

Workspace de construction : `/Users/morris/Projects/sfia-wt-next-contract-reliability`
Remote : `mcleland147/sfia-workspace`
Branche : `fix/next-contract-reliability-experience`
Base immédiate : `8180a721ecb3dc7ea1dedae2ec01cc8cda8d4737`
Candidat publié : `aa24112b81ceb8a0d978cb02ed8b76b233e89721`
Parent vérifié : `8180a721ecb3dc7ea1dedae2ec01cc8cda8d4737`
Arbre : `5542307d4973857340609d423c481bb80eb8b7b5`
Arbre web : `b168c7b2000827f016b37b95abe685369c9fb4a4`
Arbre web/src : `2d90825dc0822cdcce6f4b76e89b37c613616b6a`
Push : fast-forward `8180a721..aa24112b`
Distant relu : `origin/fix/next-contract-reliability-experience` = `aa24112b81ceb8a0d978cb02ed8b76b233e89721`

Non déplacés :
- `origin/main` `48314eb3f66ce4df7d1b7736196da12d78991cce`
- `origin/fix/next-recette-operational-authority` `d73083369d622f2b01e1cd879d8fe8a784e7c33f`
- `origin/docs/next-n05-qualification-consolidated` `62139df0ac75c22e68c2b24c7d0c8b5453179dba`
- `origin/sfia/review-handoff` au moment du push projet : `b5bec746dc16c01b69642b1fa7a3b570f97040c1`

Le suivi v0.3 a été lu comme référence distante. Il n'a pas été mergé ni modifié.

État initial : worktree propre sur `8180a721`. Aucun reset, stash, rebase ou nettoyage.

## Environnements

DEV toujours servi par le processus 48688.
Répertoire : `/Users/morris/Projects/sfia-wt-next-contract-reliability/projects/sfia-studio-next/web`
Build servi : `TDo1EShahf-uUA7U2Rbd7`
SHA de démarrage : `8180a721ecb3dc7ea1dedae2ec01cc8cda8d4737`
Port : 127.0.0.1:3100, réponse login 200.
Le candidat `aa24112b` n'est pas le build servi. Aucun `next build` n'a été lancé dans ce répertoire. Aucune bascule.

RECETTE toujours servie par le processus 49313.
Répertoire : `/Users/morris/Projects/sfia-wt-next-recette-d7308336/projects/sfia-studio-next/web`
SHA : `d73083369d622f2b01e1cd879d8fe8a784e7c33f`
Port : 127.0.0.1:3200, réponse login 200.
Non arrêtée, non reconstruite, non reconnectée.

Tests PostgreSQL : `DATABASE_URL` du lane DEV, hôte 5433, base `sfia_next_dev`, réécrite par le setup vers `sfia_next_e2e`. Port 5434 non utilisé. Aucune donnée de qualification Morris modifiée par ce cycle. Les tests créent leurs propres projets.

## Sources lues pour le delta

Code courant à `8180a721` : injection de vérité contractuelle, résolution de clé, bridge, retour d'outil, événement `nora.objective`, projection d'activité, registre, visionneuse.
Suivi v0.3 distant `62139df0`, blob `46d341550b6bc0ec5eb910bbd06ff54ac7ae887f`, utilisé comme checkpoint, non recopié ici.
Les arguments d'outil réellement émis par Nora pendant les tours DEV de Morris n'ont pas été relus. Cette limite est déclarée. La cause statique suffit à expliquer le double refus observé.

## Cause établie

A. Avec un seul contrat, Nora recevait la clé, l'id, la version et l'instruction intégrale. Avec plusieurs contrats, elle recevait au plus trois courants, sans titre métier, et la phrase « Le texte intégral n'est pas choisi. »

B. `resolvePreparationContractKey` n'accepte qu'une clé. Le bridge l'appelait avec `input.contractKey` seulement. Un `contractId` valide n'était pas traduit. Sans clé, toutes les clés de la préparation étaient réunies. Plus d'une clé produisait `ambiguous`. Le refus « Rattachement contractuel ambigu — aucune création » suivait. Une clarification en prose ne changeait pas ce chemin.

C. L'outil répondait `RECORDED` avant l'écriture. Le message terminal `nora.objective` était écrit avant la matérialisation. Nora pouvait donc annoncer un contrat complété. Studio affichait ensuite le refus. Les deux phrases coexistaient.

D. L'annonce et le résultat de `nora.contract.prepare` ne partageaient pas d'identifiant d'opération. L'annonce restait courante à côté du résultat. Un refus ambigu n'écrivait pas d'événement limité, donc le badge pouvait rester « Terminé ».

E. Le registre remplaçait un titre de contrat identique à celui de l'intervention par « Mandat de cette intervention ».

F. Les corps de rubriques étaient rendus dans un paragraphe. Les trois restitutions longues étaient au premier niveau de la rubrique 5. Les chaînes canoniques `COMMON_RESTITUTION_OBLIGATIONS` n'ont pas été modifiées.

## Solution retenue

Nora reçoit jusqu'à vingt-quatre contrats courants, avec titre, intervention, clé, id et version. Le reste est compté, pas caché. L'instruction intégrale n'est incluse que s'il n'y a qu'un contrat.

Un `contractId` du même Pilote et du même projet devient la `contractKey` de cette version. Un id et une clé qui ne désignent pas la même ligne sont refusés : « Références incompatibles — aucune création ». Un id hors projet est refusé : « Contrat introuvable dans ce projet — aucune création ». Une clé explicite absente reste « Révision d'une clé inexistante — aucune création ». Sans référence parmi plusieurs contrats, le refus d'ambiguïté est conservé. Aucune nouvelle mission n'est créée pour contourner l'ambiguïté. Le contrat affiché n'est pas substitué au contrat désigné.

Le titre affiché est le titre produit. Les consignes distinguent le sujet de l'intervention et la réalisation du contrat, et demandent de conserver les exigences encore applicables lors d'un enrichissement. Ce n'est pas une preuve du comportement naturel.

Les rubriques passent par le Markdown sûr déjà utilisé pour l'instruction. La rubrique 4 montre les listes structurées et range le paragraphe canonique dans un détail. La rubrique 5 garde critères, preuves et sources de réalisation au premier niveau. Rapport SDK, Review Handoff produit, productions Git et format sont dans « Détails techniques ». Les nouvelles compositions de périmètre, d'arrêt et de sources utilisent des paragraphes. Les contrats déjà enregistrés ne sont pas réécrits. Les obligations canoniques et `publicationOps` ne changent pas.

L'annonce, le succès, l'échec et le refus ambigu d'une préparation portent `operation: contract-prepare:<tour>`. L'activité annoncée est réconciliée avec le résultat. Un refus ambigu est `LIMITED`. Le badge d'un tour clos avec une étape limitée reste « Partiel ».

L'outil répond `versionWritten: false`. La consigne interdit d'annoncer qu'une version est enregistrée. L'écriture reste après le contrôle de propriété. L'admission durable et le fencing ne sont pas déplacés.

## Alternative écartée

Déplacer la matérialisation dans l'appel d'outil, ou ajouter un second appel de modèle après le résultat, aurait fait connaître le refus à Nora avant sa phrase finale. Cela déplace l'admission ou ajoute une continuation cognitive sur le parcours nominal. Ce déplacement n'a pas été fait. Le fait d'enregistrement reste la projection Studio. Nora est instruite de ne pas le devancer.

## Invariants conservés

Admission unique `submit_cursor_contract_production`. Fencing, empreinte, idempotence, versionnement, non-duplication. Refus d'une clé absente. Refus d'une mutation ambiguë. Transmission intégrale. `COMMON_RESTITUTION_OBLIGATIONS` inchangé. `publicationOps` inchangé. `volets.realizationSources` inchangé dans son rôle. R24 ouverte. C6 et la condition `UNQUALIFIED` non touchés. Aucune migration. Aucune réécriture d'empreinte historique.

## Preuves

Commande, répertoire `projects/sfia-studio-next/web`, exit 0 :

- `vitest run tests/unit/activity-labels.test.ts tests/unit/ml5-nora-contract-bridge.test.ts tests/integration/contract-documentary-foundation.pg.test.ts`
  34 tests PASS, dont le nouveau scénario : deux contrats, refus sans référence, version 2 seulement sur le contrat nommé par id, second contrat resté en version 1, clé absente refusée, id d'un autre projet refusé, id et clé contradictoires refusés.
- `vitest run tests/integration/native-contract-production.pg.test.ts tests/integration/realization-contract-continuity.pg.test.ts tests/integration/realization-continuity-corrective.pg.test.ts`
  30 tests PASS.
- `tsc -p tsconfig.continuous-integration.json --noEmit` exit 0.
- `git diff --check` sans écart avant commit.

Non exécuté : `next build`, captures navigateur du candidat, rejeu naturel avec Nora, suites historiques du macro-lot 2, C6. Le build servi n'a pas été recompilé.

## Limites

Les arguments réellement émis par Nora sur les tours DEV ne sont pas relus.
Le choix naturel du bon contrat, la stabilité des titres et la conservation qualitative d'une instruction V1 vers V2 ne sont pas prouvés. Les consignes ont été précisées. IMPLEMENTED — NATURAL BEHAVIOR NOT PROVEN.
La phrase finale de Nora est encore produite avant l'écriture. Le faux succès d'activité et le retour d'outil qui laissait croire à une version écrite sont corrigés. La contradiction conversationnelle reste possible si Nora annonce malgré la consigne.
Aucune capture du candidat. Le runtime DEV sert encore `8180a721`. REVIEW INCONCLUSIVE — RUNTIME SCREENSHOT REQUIRED.
Comparaison Figma non refaite. La géométrie des écrans n'est pas modifiée. La mise en forme interne l'est.

## Retests Morris

Sans contrainte artificielle ajoutée au prompt :

1. Premier contrat V1 dans un projet neuf. Titre d'intervention et titre de contrat distincts si Nora les choisit ainsi.
2. Lire l'instruction : chapitres, cas limites, tests, selon la mission.
3. Révision ponctuelle V1 vers V2. Les exigences encore utiles restent. Le titre ne change que si la réalisation change.
4. Seconde mission indépendante. Deux contrats, deux clés.
5. Revenir au premier contrat en le nommant, même si l'autre est affiché.
6. Si Studio demande une précision, répondre avec le contrat et la version. La version suivante doit porter sur ce contrat seul.
7. Lire la réponse et l'activité. Un refus ne doit pas apparaître comme un contrat enregistré ni comme une production terminée.
8. Ouvrir les rubriques 2, 4 et 5, puis l'instruction. Listes, paragraphes, détail technique replié.

## Décision Morris

Le candidat est publié. Il n'est pas servi. La prochaine décision est la revue ChatGPT, puis, si elle est acceptée, un GO explicite de mise à disposition DEV. Pas de GO N06. Pas de macro-lot 2.

## Instruction ChatGPT

Avant de répondre à Morris, consulter depuis Git :

1. Review Handoff de ce cycle, branche `sfia/review-handoff`, fichier `sfia-review-handoff/latest-chatgpt-review.md`. Le SHA de handoff est celui publié après ce pack.
2. Candidat `aa24112b81ceb8a0d978cb02ed8b76b233e89721`, branche `fix/next-contract-reliability-experience`.
3. Comparaison `8180a721ecb3dc7ea1dedae2ec01cc8cda8d4737..aa24112b81ceb8a0d978cb02ed8b76b233e89721`.

Le rapport Cursor ne remplace ni le candidat ni le handoff.

## DIFF UTILE

Le diff complet `8180a721..aa24112b` suit.

```
diff --git a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md
index 0164842d..1cb07a4e 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md
@@ -8,6 +8,10 @@ Preuves techniques bornées : [handoff natif](https://github.com/mcleland147/sfi

 [Rapport N05 — consolidation et registre de réserves](../../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md). Les sections et checkpoints antérieurs ci-dessous sont historiques à leurs refs ; en cas de divergence d'état, ce checkpoint prime. Aucun nouveau choix de conception ou de réalisation implicite.

+## Correctif de rattachement — 7 décembre 2026
+
+L'admission reste `submit_cursor_contract_production`. Lorsqu'il existe plusieurs contrats, Nora reçoit leurs titres, interventions, clés, ids et versions, sans le texte intégral de chacun. Un `contractId` appartenant au Pilote et au projet est traduit vers la `contractKey` de cette version. Studio ne choisit pas un contrat par le titre ni par l'écran affiché. Une clé inconnue, un contrat d'un autre projet, ou un id et une clé incompatibles refusent l'écriture. L'appel capture les arguments et n'écrit pas la version ; l'écriture reste après le contrôle de propriété. Les obligations communes et les empreintes historiques ne sont pas recalculées.
+
 ## Socle — 7 décembre 2026

 L'admission reste l'appel `submit_cursor_contract_production`. Le corps distingue l'instruction de Nora, les repères Studio, les six volets, les obligations communes et les métadonnées de lancement. `projectIntegralContract` compose le contrat. `projectCursorTransmission` ajoute le lancement sans modifier la mission. Les empreintes du corps, de l'instruction et de la transmission restent distinctes. Les conditions STOP ne portent plus la chaîne interne « claim fence invalid » ; le fencing transactionnel est inchangé. `read_project_document_revision` joint les enregistrements `documentPublicationRefs` du document, avec la branche de publication enregistrée et sans affirmer l'accès courant. Les sources observées du tour sont reprises dans le contrat natif. `realizationSources` est un tableau du corps, distinct d'une restriction opposable. R24 n'est pas close.
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index 4b2652e1..95cda63f 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -6,6 +6,10 @@ Revue statique de d7308336 : evaluateRealQualificationGate retiré, qualificatio

 [Rapport N05 — consolidation et registre de réserves](../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md). Les sections et checkpoints antérieurs ci-dessous sont historiques à leurs refs ; en cas de divergence d'état, ce checkpoint prime. Aucun nouveau choix de conception ou de réalisation implicite.

+## Rattachement — 7 décembre 2026
+
+La résolution d'un `contractId` vers la clé du même Pilote et du même projet est livrée. Elle ne choisit pas un contrat à la place de Nora et ne déplace pas l'écriture après le contrôle de propriété. Le contrôle de publication au point d'effet et R24 restent ouverts.
+
 ## Socle contractuel — 7 décembre 2026

 La composition du contrat et la lecture ciblée des publications enregistrées sont livrées sur le candidat de ce cycle. Aucune preuve Nora LIVE ni aucun dispatch Cursor LIVE n'est ajouté. R24 reste ouverte : les sources consultées ne redeviennent pas un blocage global, et le contrôle des restrictions explicitement opposables au point d'effet n'est pas réalisé ici.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index 8f748e2b..3d0dfb85 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -6,6 +6,10 @@ L'expérience nominale reste la consultation libre, la correction par Nora et le

 [Rapport N05 — consolidation et registre de réserves](../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md). Les sections et checkpoints antérieurs ci-dessous sont historiques à leurs refs ; en cas de divergence d'état, ce checkpoint prime. Aucun nouveau choix de conception ou de réalisation implicite.

+## Correctif après qualification — 7 décembre 2026
+
+Nora distingue le sujet de l'intervention et la réalisation confiée. Une révision ponctuelle conserve les exigences encore applicables. Studio affiche les titres produits. Parmi plusieurs contrats, la révision vise l'id ou la clé transmis. Sans cette référence, aucune version n'est créée. Le résultat d'enregistrement reste un fait de Studio, distinct de la préparation décrite par Nora.
+
 ## Socle contractuel et documentaire — 7 décembre 2026

 Nora choisit le titre et l'instruction technique. Le titre nomme le travail. L'instruction décrit ce que Cursor doit réaliser. Studio la conserve telle quelle, puis ajoute des repères distincts : sources consultées, lectures partielles, découvertes, sources nécessaires à la réalisation, et le besoin Git. Un besoin de Git pour lire ou travailler localement n'autorise pas une publication distante. Une source consultée n'oblige pas Cursor. Le texte affiché comme instruction exacte est le champ d'instruction, pas le contrat intégral ni les métadonnées de lancement. La rubrique des preuves lit le tableau `volets.realizationSources` lorsqu'il existe. Une version historique sans ce tableau ne reçoit pas de liste inventée.
diff --git a/projects/sfia-studio-next/construction/as-built/as-built-experience-continuite-contrat.md b/projects/sfia-studio-next/construction/as-built/as-built-experience-continuite-contrat.md
index 3a27c639..14642b06 100644
--- a/projects/sfia-studio-next/construction/as-built/as-built-experience-continuite-contrat.md
+++ b/projects/sfia-studio-next/construction/as-built/as-built-experience-continuite-contrat.md
@@ -1,6 +1,18 @@
 # As-built — expérience et continuité du contrat

-Date : 07/12/2026. Cycle 2. Base immédiate `8767c39ae39c7244a3adf2c8d88965d6330d70b0`. Version technique `0.0.0-dev`. Schéma 032. NO RELEASE. Le SHA est celui du commit qui contient ce fichier.
+## Correctif après qualification DEV — 07/12/2026
+
+Base immédiate `8180a721ecb3dc7ea1dedae2ec01cc8cda8d4737`. Version technique `0.0.0-dev`. Schéma 032. NO RELEASE. Le SHA est celui du commit qui contient ce fichier. DEV et RECETTE ne sont pas basculés par ce correctif.
+
+Plusieurs contrats courants sont présentés à Nora avec leur titre, leur intervention, leur clé, leur id et leur version. La liste n'est plus coupée aux trois premiers. Le texte intégral reste inclus lorsqu'un seul contrat existe. Un `contractId` du même Pilote et du même projet est résolu vers la clé de ce contrat. Une clé absente, une référence d'un autre projet, ou un id et une clé qui ne désignent pas le même contrat n'écrivent rien. Sans référence parmi plusieurs contrats, le refus d'ambiguïté est conservé.
+
+Le registre affiche le titre produit. Le libellé « Mandat de cette intervention » n'est plus substitué. Les rubriques s'affichent en Markdown sûr. La rubrique 4 montre les listes distinctes et place le texte canonique dans un détail. La rubrique 5 laisse les critères, les preuves et les sources au premier niveau, et les trois restitutions dans « Détails techniques ». Les chaînes canoniques des obligations ne sont pas réécrites.
+
+L'annonce et le résultat d'une même préparation portent le même identifiant d'opération. Une préparation non identifiée est limitée, pas réussie. L'outil répond que la version n'est pas écrite par l'appel. La réponse de Nora est toujours produite avant la matérialisation : ce correctif ne déplace pas l'admission. La phrase naturelle de Nora après un refus reste à rejouer.
+
+## Cycle 2
+
+Date : 07/12/2026. Base immédiate `8767c39ae39c7244a3adf2c8d88965d6330d70b0`. Version technique `0.0.0-dev`. Schéma 032. NO RELEASE.

 ## Fidélité documentaire

@@ -8,7 +20,7 @@ Après réduction du budget, la couverture, les plages, les notes et les métriq

 ## Présentation

-Le registre nomme l'intervention et le contrat. Quand les deux portent le même titre, le contrat affiche « Mandat de cette intervention » et conserve le titre complet en info-bulle. Les versions et les tentatives gardent leurs libellés.
+Le registre nomme l'intervention et le contrat par leurs titres produits. Les versions et les tentatives gardent leurs libellés. La substitution « Mandat de cette intervention » appartient au cycle 2 et n'est plus le comportement courant.

 La rubrique 5 affiche les critères, les preuves, les sources de réalisation persistées dans `volets.realizationSources`, et les trois restitutions. Une version sans ce tableau ne reçoit pas de liste inventée. L'instruction reste le texte canonique, distinct du contrat intégral.

diff --git a/projects/sfia-studio-next/construction/as-built/as-built-socle-contractuel-documentaire.md b/projects/sfia-studio-next/construction/as-built/as-built-socle-contractuel-documentaire.md
index e8d6f74e..19cab3ee 100644
--- a/projects/sfia-studio-next/construction/as-built/as-built-socle-contractuel-documentaire.md
+++ b/projects/sfia-studio-next/construction/as-built/as-built-socle-contractuel-documentaire.md
@@ -1,5 +1,7 @@
 # As-built — socle contractuel et documentaire

+Correctif du 07/12/2026, base `8180a721ecb3dc7ea1dedae2ec01cc8cda8d4737` : un id de contrat du même projet est résolu vers sa clé. Le socle d'admission, de fencing et d'empreinte décrit ci-dessous reste celui du cycle 1.
+
 Date : 07/12/2026. Cycle 1 seulement. Branche `fix/next-contract-reliability-experience`. Base `aa467df5a4a704340d5e4a3e260cd33167409ade`. Version technique `0.0.0-dev`. Schéma 032. NO RELEASE. Le SHA du candidat est celui du commit qui contient ce fichier.

 ## Ce qui est livré
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 13f2384a..36d33adf 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,10 @@
-## ÉTAT COURANT — 07/12/2026 — finalisation du cycle 2 et mise à disposition DEV
+## ÉTAT COURANT — 07/12/2026 — correctif après qualification DEV
+
+Base immédiate `8180a721ecb3dc7ea1dedae2ec01cc8cda8d4737`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Aucune bascule DEV. RECETTE non modifiée.
+
+Un contrat nommé par son id, parmi plusieurs, est révisé sur sa clé. Une référence absente, étrangère ou contradictoire n'écrit rien. L'ambiguïté sans référence est conservée. Le titre affiché est le titre produit. Les rubriques 4 et 5 séparent la lecture courante et le détail technique, sans changer les obligations canoniques. L'activité d'une préparation non identifiée n'est plus un succès. La réponse conversationnelle précède toujours la matérialisation.
+
+## Checkpoint — 07/12/2026 — finalisation du cycle 2 et mise à disposition DEV

 Base immédiate `71cf03cf631db259ba6d8caa41778bb3d1804d12`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. RECETTE non modifiée.

diff --git a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
index 0a177fb9..d20981f2 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
@@ -238,13 +238,22 @@ export function ContractViewer(props: {
               </button>
               {open ? (
                 <div className="fig-cv-volet-body">
-                  <p>{presentPilotProse(body) || "Cette rubrique n'est pas encore établie."}</p>
-                  {body && presentPilotProse(body) !== body ? (
+                  {v.key === "stopConditions" ? (
                     <details data-testid={`contract-volet-exact-${v.key}`}>
-                      <summary>Texte exact de la rubrique</summary>
-                      <p>{body}</p>
+                      <summary>Texte canonique de la rubrique</summary>
+                      <SafeMarkdown content={presentPilotProse(body) || "Cette rubrique n'est pas encore établie."} />
                     </details>
-                  ) : null}
+                  ) : (
+                    <>
+                      <SafeMarkdown content={presentPilotProse(body) || "Cette rubrique n'est pas encore établie."} />
+                      {body && presentPilotProse(body) !== body ? (
+                        <details data-testid={`contract-volet-exact-${v.key}`}>
+                          <summary>Texte exact de la rubrique</summary>
+                          <p>{body}</p>
+                        </details>
+                      ) : null}
+                    </>
+                  )}
                   {v.key === "perimeter" ? (
                     <Lines
                       title="Exclusions"
@@ -314,32 +323,35 @@ export function ContractViewer(props: {
                         empty="Aucune source de réalisation n'est enregistrée sur cette version."
                         testId="contract-realization-sources"
                       />
-                      <p data-testid="contract-source-limit">
-                        {"Une source consultée par Nora n'est pas une obligation de lecture pour Cursor. Une source nécessaire n'est pas une restriction opposable."}
-                      </p>
-                      <Lines
-                        title="Rapport SDK"
-                        items={c.acceptance?.commonObligations ? [c.acceptance.commonObligations.sdkReport] : []}
-                        empty="Le rapport SDK n'est pas au contrat."
-                        testId="contract-restitution-sdk"
-                      />
-                      <Lines
-                        title="Review Handoff"
-                        items={c.acceptance?.commonObligations ? [c.acceptance.commonObligations.reviewHandoff] : []}
-                        empty="Le Review Handoff n'est pas au contrat."
-                        testId="contract-restitution-handoff"
-                      />
-                      <Lines
-                        title="Productions Git"
-                        items={c.acceptance?.commonObligations ? [c.acceptance.commonObligations.gitProductions] : []}
-                        empty="Les productions Git ne sont pas au contrat."
-                        testId="contract-restitution"
-                      />
-                      {c.acceptance?.commonObligations ? (
-                        <p data-testid="contract-restitution-format">
-                          {inspectedRestitutionFormat(c.acceptance.commonObligations.restitutionFormatText)}
+                      <details data-testid="contract-technical-details">
+                        <summary>Détails techniques</summary>
+                        <p data-testid="contract-source-limit">
+                          {"Une source consultée par Nora n'est pas une obligation de lecture pour Cursor. Une source nécessaire n'est pas une restriction opposable."}
                         </p>
-                      ) : null}
+                        <Lines
+                          title="Rapport SDK"
+                          items={c.acceptance?.commonObligations ? [c.acceptance.commonObligations.sdkReport] : []}
+                          empty="Le rapport SDK n'est pas au contrat."
+                          testId="contract-restitution-sdk"
+                        />
+                        <Lines
+                          title="Review Handoff"
+                          items={c.acceptance?.commonObligations ? [c.acceptance.commonObligations.reviewHandoff] : []}
+                          empty="Le Review Handoff n'est pas au contrat."
+                          testId="contract-restitution-handoff"
+                        />
+                        <Lines
+                          title="Productions Git"
+                          items={c.acceptance?.commonObligations ? [c.acceptance.commonObligations.gitProductions] : []}
+                          empty="Les productions Git ne sont pas au contrat."
+                          testId="contract-restitution"
+                        />
+                        {c.acceptance?.commonObligations ? (
+                          <p data-testid="contract-restitution-format">
+                            {inspectedRestitutionFormat(c.acceptance.commonObligations.restitutionFormatText)}
+                          </p>
+                        ) : null}
+                      </details>
                       <p data-testid="contract-git">{gitScopeLabel(c.gitScope)}</p>
                       <p data-testid="contract-git-ops">
                         {c.gitScope?.publicationOps?.length
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index ecc93c01..8e8d886b 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -1666,9 +1666,7 @@ export function CursorRealizationSurface(props: {
                               <span className="fig-tree-chevron" aria-hidden="true" />
                               <span className="fig-tree-body">
                               <span className="fig-tree-title" title={current?.body.title || "Contrat"}>
-                                {intervention?.title && current?.body.title === intervention.title
-                                  ? "Mandat de cette intervention"
-                                  : current?.body.title || "Contrat"}
+                                {current?.body.title || "Contrat"}
                               </span>
                               <span className="fig-tree-meta">Contrat</span>
                               <span className="fig-tree-meta-line">
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 73102d38..487e588e 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -6944,6 +6944,23 @@
 .fig-cv-volet-body li + li {
   margin-top: 4px;
 }
+.fig-cv-volet-body .safe-md p,
+.fig-cv-volet-body .safe-md h3 {
+  margin: 0 0 8px;
+}
+.fig-cv-volet-body .safe-md h3 {
+  margin-top: 12px;
+  font-size: 12px;
+  font-weight: 600;
+  color: #d5deee;
+}
+.fig-cv-volet-body details {
+  margin-top: 10px;
+}
+.fig-cv-volet-body summary {
+  cursor: pointer;
+  color: #d5deee;
+}
 .fig-cv-instruction {
   padding: 12px;
   border-radius: 10px;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
index 4c043b7d..2d77f398 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
@@ -375,6 +375,9 @@ function identityKey(ev: ActivityLabelInput & { sequence: number; nature: string
   const kind = kindFromDetail(ev.detail) || ev.phase || "step";
   const ref = (ev.sourceRef || detailString(ev.detail, "ref") || "").trim();
   const operation = detailString(ev.detail, "operation") || "";
+  if (/nora\.contract\.prepare/i.test(ev.phase || "") && operation) {
+    return `${kind}:op:${operation}`;
+  }
   // RB-23 — distinct consultations of the same source stay distinct operations.
   if (
     (ev.nature === "OBSERVED" || ev.nature === "COMPLETED") &&
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
index 3e064e89..fc8a3c18 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
@@ -102,7 +102,7 @@ export function buildCursorContractProductionTool(journal: CursorContractProduct
   return tool({
     name: "submit_cursor_contract_production",
     description:
-      "Record the technical mission for Cursor. This call is the only preparation. Do not also emit intent d7.prepare_cursor_contract. title names the work in a few words; the detailed mission stays in mission and productionInstruction. Keep the same title when revising the same work. productionInstruction states what Cursor must do, with the chapters you choose. It is not a summary of preparing this contract. realizationSources lists references Cursor must consult; documents you only read do not belong there. An internal project document uses documentProposal and d4.create_document or d4.revise_document, not this tool. A file an external executor must create in a repository is a technical mission, distinct from that internal document and from a Git publication. Restate the whole applicable mission, including on an enrichment, not only the delta and not the act of editing this contract. Also record the verifiable result, proofs, needed capabilities, needed permissions, mission-specific stop and reversibility, and whether Git is required. A needed permission is not a granted permission. gitNeed says whether the mission needs Git. gitEffect=read consults or works from the repository. gitEffect=mutate changes the business repository. gitNeed=not_required means Git is not needed. Excluding a remote publication does not set gitNeed=not_required: state that exclusion in exclusions or willNotDo. An authorizable operation is not an effective authorization. Set realizationOperation to revise when the mission should be recorded or updated. If no contract exists yet, do not invent an identifier: Studio records version 1. An explicit key that does not exist is not turned into a new mission. Use new_mission for an independent mission and same_intervention for a distinct contract in the current intervention. applicability=unchanged_applicable confirms the exact current contract remains applicable and does not create a version. Studio records a DRAFT after it still owns the turn. This call does not authorize or dispatch.",
+      "Record the technical mission for Cursor. This call is the only preparation. Do not also emit intent d7.prepare_cursor_contract. The intervention title names the subject. The contract title names the realization. Keep both titles when the same work is only enriched. productionInstruction states what Cursor must do, with the chapters you choose. On a punctual revision, keep the applicable requirements, limits, tests and sources, and add the new demand. It is not a summary of preparing this contract. realizationSources lists references Cursor must consult; documents you only read do not belong there. An internal project document uses documentProposal and d4.create_document or d4.revise_document, not this tool. A file an external executor must create in a repository is a technical mission, distinct from that internal document and from a Git publication. Restate the whole applicable mission, including on an enrichment, not only the delta and not the act of editing this contract. Also record the verifiable result, proofs, needed capabilities, needed permissions, mission-specific stop and reversibility, and whether Git is required. A needed permission is not a granted permission. gitNeed says whether the mission needs Git. gitEffect=read consults or works from the repository. gitEffect=mutate changes the business repository. gitNeed=not_required means Git is not needed. Excluding a remote publication does not set gitNeed=not_required: state that exclusion in exclusions or willNotDo. An authorizable operation is not an effective authorization. When more than one contract exists, pass contractId or contractKey of the one to revise. Without that reference Studio does not choose a contract. Set realizationOperation to revise when the mission should be recorded or updated. If no contract exists yet, do not invent an identifier: Studio records version 1. An explicit key that does not exist is not turned into a new mission. Use new_mission for an independent mission and same_intervention for a distinct contract in the current intervention. applicability=unchanged_applicable confirms the exact current contract remains applicable and does not create a version. This call captures arguments only and does not write the version. Do not tell the pilot that a version was recorded. Studio records a DRAFT after it still owns the turn. This call does not authorize or dispatch.",
     parameters: CursorContractProductionArgsSchema,
     execute: async (args: CursorContractProductionArgs) => {
       journal.submissions.push({
@@ -113,7 +113,8 @@ export function buildCursorContractProductionTool(journal: CursorContractProduct
         status: "RECORDED",
         criteriaCount: args.acceptanceCriteria.length,
         instructionChars: args.productionInstruction.length,
-        note: "Arguments captured. Studio records the contract after the turn is still owned. Not an authorization.",
+        versionWritten: false,
+        note: "Arguments captured. No version was written by this call. Studio records the contract after it still owns the turn. Not an authorization.",
       };
     },
   });
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 23e36a5b..870e9b5a 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1460,8 +1460,9 @@ async function runLiveWithToolsInner(
     "- Merge documentaire : capabilityId=d7.merge_publication uniquement sur demande positive explicite de fusionner une PR Studio déjà publiée. Renseigner parameters.prNumber ; parameters.repositoryFullName si le Pilote nomme un dépôt. Paraphrases autorisées (fusionner / intégrer / finaliser la fusion) — le routage métier est sémantique, pas une liste de verbes. Jamais d7.merge_publication pour négation, how-to, hypothèse, citation, question d'état, ou publication seule. Publication ≠ merge.",
     "- Contrat technique Cursor : appeler submit_cursor_contract_production lorsque le Pilote demande de préparer ou d'actualiser un contrat d'exécution. Ne pas répéter cette demande comme intent d7.prepare_cursor_contract. Pas pour une discussion, une explication, une négation, un conseil ou un document interne. Préparer n'autorise pas et ne lance pas Cursor.",
     "- L'outil porte l'instruction intégrale, les critères, le résultat attendu et, s'il y a lieu, l'opération et la clé. Sans cet appel, Studio ne crée pas de contrat. replyDraft seul ne crée rien. Un document interne reste d4.create_document ou d4.revise_document. Une publication Git reste d7.prepare_publication, d7.dispatch_publication ou d7.merge_publication.",
-    "- Titre : quelques mots qui nomment le travail. La mission détaillée reste dans mission et productionInstruction. Une simple révision conserve le même titre. Studio ne tronque pas le titre et n'en invente pas un à partir de la mission.",
-    "- productionInstruction décrit ce que Cursor doit réaliser. Tu choisis les chapitres, les listes et la profondeur : objectif, comportements, entrées et sorties, cas limites, tests et livrables. Ce n'est pas le récit de la préparation du contrat, et ce n'est pas une architecture imposée au-delà du mandat.",
+    "- Titre : le titre d'intervention nomme le sujet du travail. Le titre du contrat nomme la réalisation confiée. Une révision qui complète le même travail conserve les deux titres. Studio affiche les titres produits et n'en substitue pas un autre.",
+    "- productionInstruction décrit ce que Cursor doit réaliser. Tu choisis les chapitres, les listes et la profondeur : objectif, comportements, entrées et sorties, cas limites, tests et livrables. Une révision ponctuelle conserve les exigences, les cas limites, les tests et les limites qui restent applicables, et y ajoute la demande. Tu peux restructurer lorsque la mission change vraiment. Ce n'est pas le récit de la préparation du contrat.",
+    "- Lorsqu'il existe plusieurs contrats, transmettre contractId ou contractKey de celui qui est visé. Sans cette référence, Studio ne choisit pas et n'écrit pas de version. Le retour de l'outil capture les arguments seulement : ne pas dire au Pilote qu'une version est enregistrée. Décrire la préparation. Le résultat d'enregistrement est un fait distinct.",
     "- realizationSources cite les références que Cursor doit pouvoir consulter, avec le dépôt, le chemin et le SHA exacts lorsqu'ils sont établis. Une source que tu as seulement consultée n'y figure pas. Ne pas inventer un chemin, un commit ou un contenu. Un SHA de commit n'est pas un SHA de blob.",
     "- Si un document interne est nécessaire à Cursor et qu'aucune publication enregistrée ne le rend disponible, dis-le et propose une publication au Pilote. Utilise la capacité native seulement s'il l'autorise, puis reprends les références réellement produites. Les trois publications récentes du contexte ne sont pas l'historique : read_project_document_revision donne les enregistrements du document, y compris les plus anciens. Une absence d'enregistrement n'est pas la preuve qu'aucune publication n'existe. Une nouvelle révision interne n'invalide pas à elle seule un contrat.",
     "- gitNeed dit si la mission a besoin de Git. gitEffect=read : consulter le dépôt ou travailler à partir de lui. gitEffect=mutate : la mission modifie le dépôt métier. gitNeed=not_required et gitEffect=none : Git n'est pas nécessaire. Exclure une publication distante ne retire pas le besoin de Git : un travail local peut exiger la lecture du dépôt sans aucun push. Cette exclusion se dit dans exclusions ou willNotDo. Une opération autorisable n'est pas une autorisation effective. Une obligation commune de restitution n'élargit pas le mandat.",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
index 490e2b60..d1f964e5 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
@@ -234,7 +234,7 @@ export function draftBodyFromInvestigation(
     },
     volets: {
       mission: canonicalMission || "Non établi",
-      perimeter: opts?.perimeter?.trim() || inv.constraints.join("; ") || "Non établi",
+      perimeter: `### Périmètre\n\n${opts?.perimeter?.trim() || inv.constraints.join("\n") || "Non établi"}`,
       capabilitiesAuthority:
         capabilityNeeds.length > 0
           ? `Besoins techniques déclarés : ${capabilityNeeds.join(", ")}. Une capacité déclarée n'est pas une permission accordée.`
@@ -242,7 +242,7 @@ export function draftBodyFromInvestigation(
       stopConditions: [
         "STOP demandé ou observé. Une interruption avec effet possible reste AMBIGUOUS.",
         ...missionStops,
-      ].join(" "),
+      ].join("\n\n"),
       proofsSources: [
         sources
           ? `Sources consultées par Nora : ${sources}. Une consultation n'oblige pas l'exécuteur.`
@@ -254,7 +254,7 @@ export function draftBodyFromInvestigation(
           : "Sources nécessaires à la réalisation : voir l'instruction technique.",
       ]
         .filter(Boolean)
-        .join(" "),
+        .join("\n\n"),
       ...(realizationSources.length ? { realizationSources } : {}),
       integrity: "Empreinte du contenu canonique. Les métadonnées ne sont pas dans cette empreinte.",
     },
@@ -475,13 +475,45 @@ export async function bridgeNoraTurnToContractPreparation(
   const { resolvePreparationContractKey } = await import(
     "@/domains/execution/realization-continuity"
   );
+  let attachedKey = canonical.contractKey ?? input.contractKey ?? null;
+  const statedContractId = canonical.contractId ?? input.contractId ?? null;
+  if (statedContractId) {
+    try {
+      const { getTechnicalContract } = await import("@/domains/execution/technical-contract");
+      const found = await getTechnicalContract({
+        pilotId: input.pilotId,
+        projectId: input.projectId,
+        contractId: statedContractId,
+      });
+      if (attachedKey && attachedKey !== found.contractKey) {
+        return {
+          intentDetected,
+          correctiveIntent,
+          investigation: null,
+          prepared: null,
+          blockedReason: "Références incompatibles — aucune création",
+          cursorRedispatch: false,
+        };
+      }
+      attachedKey = found.contractKey;
+    } catch {
+      return {
+        intentDetected,
+        correctiveIntent,
+        investigation: null,
+        prepared: null,
+        blockedReason: "Contrat introuvable dans ce projet — aucune création",
+        cursorRedispatch: false,
+      };
+    }
+  }
   let resolved: Awaited<ReturnType<typeof resolvePreparationContractKey>>;
   try {
     resolved = await resolvePreparationContractKey({
       pilotId: input.pilotId,
       projectId: input.projectId,
       preparationId: input.preparationId,
-      contractKey: input.contractKey,
+      contractKey: attachedKey,
     });
   } catch (error) {
     const message = error instanceof Error ? error.message : "Rattachement refusé";
@@ -496,7 +528,22 @@ export async function bridgeNoraTurnToContractPreparation(
   }
   const operation = canonical.realizationOperation ?? input.realizationOperation ?? null;
   const mintedMission = operation === "new_mission" || operation === "same_intervention" || operation === "first";
-  if (resolved.ambiguous && !input.originContractId && !input.contractKey && !mintedMission) {
+  if (resolved.ambiguous && !input.originContractId && !attachedKey && !mintedMission) {
+    try {
+      await appendActivityEvent({
+        conversationId: input.conversationId,
+        turnCommandId: input.turnCommandId,
+        ownerPilotId: input.pilotId,
+        phase: "nora.contract.prepare",
+        nature: "UNCERTAIN",
+        status: "LIMITED",
+        summary: "Contrat non identifié — aucune version écrite",
+        detail: { operation: `contract-prepare:${input.turnCommandId}` },
+        ownerToken: input.ownerToken,
+      });
+    } catch {
+      /* observational */
+    }
     return {
       intentDetected,
       correctiveIntent,
@@ -602,8 +649,8 @@ export async function bridgeNoraTurnToContractPreparation(
     };
   }
   const mintedKey = `rctr_${input.turnCommandId}`;
-  let key = input.contractKey
-    ? input.contractKey
+  let key = attachedKey
+    ? attachedKey
     : operation === "corrective"
       ? mintedKey
       : input.originAttemptId && (correctiveIntent || input.originContractId)
@@ -620,7 +667,7 @@ export async function bridgeNoraTurnToContractPreparation(
       projectId: input.projectId,
       contractKey: key,
     });
-    if (versions.length === 0 && input.contractKey?.trim()) {
+    if (versions.length === 0 && attachedKey?.trim()) {
       return {
         intentDetected,
         correctiveIntent,
@@ -651,6 +698,7 @@ export async function bridgeNoraTurnToContractPreparation(
       nature: "ANNOUNCED",
       status: "RUNNING",
       summary: "Nora prépare un contrat technique DRAFT",
+      detail: { operation: `contract-prepare:${input.turnCommandId}` },
       ownerToken: input.ownerToken,
     });
   } catch {
@@ -688,6 +736,7 @@ export async function bridgeNoraTurnToContractPreparation(
         status: "COMPLETED",
         summary: `Contrat DRAFT ${created.contractKey} v${created.version} préparé`,
         sourceRef: created.contractId,
+        detail: { operation: `contract-prepare:${input.turnCommandId}` },
         ownerToken: input.ownerToken,
       });
     } catch {
@@ -728,6 +777,7 @@ export async function bridgeNoraTurnToContractPreparation(
         nature: "UNCERTAIN",
         status: "FAILED",
         summary: msg.slice(0, 200),
+        detail: { operation: `contract-prepare:${input.turnCommandId}` },
         ownerToken: input.ownerToken,
       });
     } catch {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 237f1bdc..0c2fa5ee 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -1756,18 +1756,26 @@ export async function postUserMessageAndNora(
         if (!known || row.version > known.version) currents.set(row.contractKey, row);
       }
       const allCurrents = [...currents.values()];
-      const listed = allCurrents.slice(0, 3);
+      const identityOf = (row: (typeof allCurrents)[number]) =>
+        `titre « ${row.body.title} » intervention ${row.interventionId ?? "non établie"} clé ${row.contractKey} id ${row.id} version ${row.version} ${row.status}`;
       if (allCurrents.length === 1) {
-        const row = listed[0]!;
+        const row = allCurrents[0]!;
         contractTruth = [
-          `Vérité contractuelle : ${row.contractKey} id ${row.id} version ${row.version} statut ${row.status} empreinte ${row.fingerprint}.`,
+          `Vérité contractuelle : ${identityOf(row)} empreinte ${row.fingerprint}.`,
           "Dernier résultat propriétaire persisté pour cet objet. Le texte ci-dessous est le contrat courant, pas une annonce du fil.",
           row.body.instructionText,
         ].join("\n");
       } else if (allCurrents.length > 1) {
-        contractTruth = `Vérité contractuelle : ${allCurrents.length} contrats courants (${listed
-          .map((row) => `${row.contractKey} id ${row.id} version ${row.version} ${row.status} empreinte ${row.fingerprint}`)
-          .join(" ; ")}). Le texte intégral n'est pas choisi.`;
+        const shown = allCurrents.slice(0, 24);
+        const rest = allCurrents.length - shown.length;
+        contractTruth = [
+          `Vérité contractuelle : ${allCurrents.length} contrats courants.`,
+          shown.map(identityOf).join("\n"),
+          rest > 0 ? `${rest} autres contrats courants ne sont pas détaillés dans ce tour.` : "",
+          "Pour réviser un contrat, transmettre son id ou sa clé. Le texte intégral n'est pas inclus lorsqu'il y en a plusieurs.",
+        ]
+          .filter(Boolean)
+          .join("\n");
       }
     } catch {
       contractTruth = "Vérité contractuelle : non relue pendant ce tour.";
@@ -2227,6 +2235,7 @@ export async function postUserMessageAndNora(
               status: "FAILED",
               summary: "Échec bridge contrat DRAFT — exception propriétaire",
               detail: {
+                operation: `contract-prepare:${reserved.commandId}`,
                 errorName:
                   bridgeErr instanceof Error ? bridgeErr.name : "unknown",
                 errorMessage:
diff --git a/projects/sfia-studio-next/web/tests/integration/contract-documentary-foundation.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/contract-documentary-foundation.pg.test.ts
index 35f4da1f..8d7e3621 100644
--- a/projects/sfia-studio-next/web/tests/integration/contract-documentary-foundation.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/contract-documentary-foundation.pg.test.ts
@@ -422,4 +422,153 @@ describe("recorded document publications (PG / scripted)", () => {
     });
     expect(listed.map((row) => row.version).sort()).toEqual([1, 2]);
   });
+
+  it("revises the named contract among several and refuses an unnamed or foreign reference", async () => {
+    const owner = await seedProject("socle-attach");
+    const other = await seedProject("socle-attach-other");
+    const production = {
+      productionInstruction:
+        "Construire le composant de vérification des habilitations, avec le motif de refus.",
+      acceptanceCriteria: ["Le refus indique son motif"],
+      desiredOutcome: "Habilitations vérifiées",
+      title: "Composant autonome de vérification des habilitations",
+      mission: "Vérifier les habilitations",
+      willDo: "Vérifier les habilitations",
+      expectedResult: "Décision et motif",
+      realizationOperation: "first" as const,
+    };
+    const first = await bridgeNoraTurnToContractPreparation({
+      pilotId: owner.pilotId,
+      projectId: owner.projectId,
+      preparationId: owner.preparationId,
+      conversationId: newId("conv"),
+      turnCommandId: newId("tcmd"),
+      userText: "Premier contrat",
+      attemptPrepare: true,
+      canonicalProduction: canonicalContractProduction(production),
+    });
+    const second = await bridgeNoraTurnToContractPreparation({
+      pilotId: owner.pilotId,
+      projectId: owner.projectId,
+      preparationId: owner.preparationId,
+      conversationId: newId("conv"),
+      turnCommandId: newId("tcmd"),
+      userText: "Second contrat",
+      attemptPrepare: true,
+      canonicalProduction: canonicalContractProduction({
+        ...production,
+        title: "Composant de calcul des échéances",
+        mission: "Calculer les échéances",
+        productionInstruction:
+          "Construire le composant de calcul des échéances des contrôles périodiques.",
+        realizationOperation: "new_mission",
+      }),
+    });
+    expect(first.prepared?.contractKey).toBeTruthy();
+    expect(second.prepared?.contractKey).toBeTruthy();
+    expect(second.prepared?.contractKey).not.toBe(first.prepared?.contractKey);
+
+    const unnamed = await bridgeNoraTurnToContractPreparation({
+      pilotId: owner.pilotId,
+      projectId: owner.projectId,
+      preparationId: owner.preparationId,
+      conversationId: newId("conv"),
+      turnCommandId: newId("tcmd"),
+      userText: "Compléter le contrat",
+      attemptPrepare: true,
+      canonicalProduction: canonicalContractProduction({
+        ...production,
+        productionInstruction:
+          "Construire le composant de vérification des habilitations, avec le motif de refus explicite.",
+        realizationOperation: "revise",
+      }),
+    });
+    expect(unnamed.prepared).toBeNull();
+    expect(unnamed.blockedReason).toMatch(/ambigu/i);
+
+    const revised = await bridgeNoraTurnToContractPreparation({
+      pilotId: owner.pilotId,
+      projectId: owner.projectId,
+      preparationId: owner.preparationId,
+      conversationId: newId("conv"),
+      turnCommandId: newId("tcmd"),
+      userText: "Compléter le premier contrat",
+      attemptPrepare: true,
+      contractId: first.prepared!.contractId,
+      canonicalProduction: canonicalContractProduction({
+        ...production,
+        contractId: first.prepared!.contractId,
+        productionInstruction:
+          "Construire le composant de vérification des habilitations, avec le motif de refus explicite.",
+        realizationOperation: "revise",
+      }),
+    });
+    expect(revised.prepared?.contractKey).toBe(first.prepared?.contractKey);
+    expect(revised.prepared?.version).toBe(2);
+    const untouched = await listTechnicalContracts({
+      pilotId: owner.pilotId,
+      projectId: owner.projectId,
+      contractKey: second.prepared!.contractKey,
+    });
+    expect(untouched.map((row) => row.version)).toEqual([1]);
+
+    const missing = await bridgeNoraTurnToContractPreparation({
+      pilotId: owner.pilotId,
+      projectId: owner.projectId,
+      preparationId: owner.preparationId,
+      conversationId: newId("conv"),
+      turnCommandId: newId("tcmd"),
+      userText: "Clé absente",
+      attemptPrepare: true,
+      canonicalProduction: canonicalContractProduction({
+        ...production,
+        contractKey: "rctr_absent",
+        productionInstruction:
+          "Construire le composant de vérification des habilitations, avec le motif de refus explicite.",
+        realizationOperation: "revise",
+      }),
+    });
+    expect(missing.prepared).toBeNull();
+    expect(missing.blockedReason).toMatch(/inexistante/i);
+
+    const foreign = await bridgeNoraTurnToContractPreparation({
+      pilotId: other.pilotId,
+      projectId: other.projectId,
+      preparationId: other.preparationId,
+      conversationId: newId("conv"),
+      turnCommandId: newId("tcmd"),
+      userText: "Référence étrangère",
+      attemptPrepare: true,
+      canonicalProduction: canonicalContractProduction({
+        ...production,
+        contractId: first.prepared!.contractId,
+        productionInstruction:
+          "Construire le composant de vérification des habilitations, avec le motif de refus explicite.",
+        realizationOperation: "revise",
+      }),
+    });
+    expect(foreign.prepared).toBeNull();
+    expect(foreign.blockedReason).toMatch(/introuvable/i);
+
+    const contradictory = await bridgeNoraTurnToContractPreparation({
+      pilotId: owner.pilotId,
+      projectId: owner.projectId,
+      preparationId: owner.preparationId,
+      conversationId: newId("conv"),
+      turnCommandId: newId("tcmd"),
+      userText: "Références contradictoires",
+      attemptPrepare: true,
+      contractKey: second.prepared!.contractKey,
+      canonicalProduction: canonicalContractProduction({
+        ...production,
+        contractId: first.prepared!.contractId,
+        contractKey: second.prepared!.contractKey,
+        productionInstruction:
+          "Construire le composant de vérification des habilitations, avec le motif de refus explicite.",
+        realizationOperation: "revise",
+      }),
+    });
+    expect(contradictory.prepared).toBeNull();
+    expect(contradictory.blockedReason).toMatch(/incompatibles/i);
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
index 1c47183e..588f6997 100644
--- a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
@@ -447,4 +447,53 @@ describe("projectNoraActivityBadge", () => {
       }),
     ).toBe("Partiel");
   });
+
+  it("reconciles a contract announcement with its recorded result", () => {
+    const operation = "contract-prepare:tcmd_1";
+    const groups = buildActivityGroups([
+      {
+        sequence: 1,
+        phase: "nora.contract.prepare",
+        nature: "ANNOUNCED",
+        status: "RUNNING",
+        summary: "Nora prépare un contrat technique DRAFT",
+        detail: { operation },
+      },
+      {
+        sequence: 2,
+        phase: "nora.contract.prepare",
+        nature: "COMPLETED",
+        status: "COMPLETED",
+        summary: "Contrat DRAFT préparé",
+        sourceRef: "tctr_1",
+        detail: { operation },
+      },
+    ]);
+    const produce = groups.find((group) => group.key === "produce");
+    expect(produce?.state).toBe("done");
+    expect(produce?.details).toHaveLength(1);
+    expect(produce?.details[0]?.coverage).toBe("DONE");
+  });
+
+  it("does not present an unidentified contract as a completed production", () => {
+    const groups = buildActivityGroups([
+      {
+        sequence: 1,
+        phase: "nora.contract.prepare",
+        nature: "UNCERTAIN",
+        status: "LIMITED",
+        summary: "Contrat non identifié — aucune version écrite",
+        detail: { operation: "contract-prepare:tcmd_2" },
+      },
+    ]);
+    const produce = groups.find((group) => group.key === "produce");
+    expect(produce?.state).toBe("limited");
+    expect(
+      projectNoraActivityBadge({
+        active: false,
+        events: [{ phase: "nora.objective", nature: "COMPLETED", status: "COMPLETED" }],
+        groups,
+      }),
+    ).toBe("Partiel");
+  });
 });
```
