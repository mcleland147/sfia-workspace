# Review Pack FULL — finalisation intégrée du lot C

Date : 2026-12-03 18:44 CET
Cycle : 8 — Delivery / implémentation
Profil : CRITICAL
Typologie : INC
Repository : mcleland147/sfia-workspace
Branche : fix/next-cognitive-investigation-efficiency
Base main : d0544f44d8d9676dbe04682948f6daf90ec3a6a7
HEAD initial : 65fc7aa43d299193114b953c90d7e5495d76c697
Construction : 822bead2eb1a6bdf8b8593737f28eacf2835d259
HEAD publié : 7391b90ae93b25e12daae7383029458054b1a7f4
Arbre web commun à la construction et au commit documentaire : 35d997da9a083c39a8d2fe50eff27a2abb09a1d8
Build DEV : WbRA397NzCIeK0Hi_0fLt
URL DEV : http://127.0.0.1:3100
PID DEV : 94226
Login DEV : 200
DB : sfia_next_dev, port 5433, schéma 031, aucune migration
Tests PostgreSQL : sfia_next_e2e, port 5433
Version : 0.0.0-dev
NO RELEASE. NOT ADOPTED.
RECETTE : http://127.0.0.1:3200, PID 96312, non modifiée
Synthesis only : NO

## Verdict

READY WITH RESERVES

Checkpoint : B RESIDUAL REGULARIZATION VERIFIED — DETERMINISTIC INTEGRATION.

## Régularisation B

Un chemin listé n'est couvert que par une seule identité : dépôt, chemin exact, version. Deux dépôts, deux versions ou une différence de casse ne se couvrent pas. Deux fichiers du même dépôt, lus à la version applicable, couvrent l'inventaire et n'ajoutent pas un reste artificiel.

Une restriction web acquise après l'ouverture bloque la lecture progressive et ne restitue pas l'ancien extrait. Une note de journal ajoutée sans session valable n'est pas une autorisation d'ouverture.

## CT-10

Les marqueurs entrants sont conservés avec la corrélation HTTP. Le rattachement du probe cherche le marqueur PARENT_GENERATION exact, puis vérifie l'identité en mémoire. Le segment durable est reporté sur les lignes encore vides. Le rejeu avec le travail connu retrouve la clé d'émission initiale et n'insère pas une seconde ligne. Un autre projet est refusé.

Preuve PostgreSQL : attaches a probe and two child web searches once, then keeps the partial cost. PASS. Quatre observations, un segment, couverture partielle, 0,16 USD simulés. Ce n'est pas une facture.

## CT-11

Les recherches refusées avant émission ne comptent pas comme une recherche exécutée. Les lectures Git et internes exécutées incrémentent leur compteur. Un groupe sans segment n'entre pas dans le nombre de segments et n'est pas affiché comme le segment 00. L'entrée cumulée et l'entrée maximale observée sont distinctes. Une durée de génération est conservée sur une ligne dédiée, pas recopiée sur chaque requête. Les frais web non tarifés laissent le montant token connu en couverture partielle.

L'inspection existante affiche Estimation Studio, la couverture, les tokens cumulés, l'entrée maximale observée, la durée des générations observées et les observations non attribuées.

## Validations

- Inventaire, projection, comptabilité, conduite, frontière web : PASS.
- Attribution PostgreSQL, y compris le nouveau scénario parent et deux enfants : PASS.
- tsc --noEmit : 18 erreurs, toutes historiques, aucune dans les fichiers de cette finalisation.
- Build de production réussi. Login DEV 200. RECETTE inchangée.
- Navigateur : la page Consommation et coûts s'ouvre sur le build. L'API répond Session invalide pour le profil de l'agent. Les nouveaux libellés de l'inspection n'ont donc pas été vus avec des données. La projection est prouvée par le service et le test PostgreSQL.

## Réserves

Pas de campagne LIVE. Les neuf usages historiques non rattachés ne sont pas réécrits. Le tarif hosted web_search reste non inventé. La durée d'attente du Pilote n'est pas présentée comme du calcul. Deux tests unitaires historiques restent hors de ce diff. La conformité visuelle forte n'est pas déclarée.

## Décision attendue

Morris statue sur la réception du lot C. La qualification intégrée DEV demande un GO distinct. Aucun GO LIVE n'est demandé.

## Diff 65fc7aa4..7391b90a

diff --git a/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md b/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
index cba04f49..5e6a9c55 100644
--- a/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
+++ b/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
@@ -271,4 +271,4 @@ Réserves d'exit : disponibilité compte/efforts et SDK réel NON OBSERVÉS ; co

 **Verdict : TECHNICAL DESIGN DOCUMENTED — CORE OPTIONS VALIDATED — READY FOR BOUNDED DELIVERY CONTRACT PREPARATION — NO RUNTIME EFFECT.**

-As-built 03/12/2026, lot C. Les outils web, Git et documentaires écrivent l'empreinte, les plages et le résultat réellement observés. Une session expirée peut être rouverte. Une restriction de document reste opposable à ses révisions. Les compteurs web comptent les exécutions. Une observation sans segment n'est pas rangée dans le premier segment. Un frais de recherche web non tarifé laisse l'estimation en couverture partielle : le montant token connu est conservé et n'est pas présenté comme un total complet. Aucune seconde comptabilité. Aucun appel Admin API.
+As-built 03/12/2026, finalisation du lot C. L'inventaire Git ne couvre un chemin que si le dépôt, le chemin exact et la version forment une seule identité. Une restriction acquise après l'ouverture bloque la lecture suivante. L'inspection FinOps distingue l'estimation connue, la couverture partielle et les frais web non déterminés. Les outils web, Git et documentaires écrivent l'empreinte, les plages et le résultat réellement observés. Une session expirée peut être rouverte. Une restriction de document reste opposable à ses révisions. Les compteurs web comptent les exécutions. Une observation sans segment n'est pas rangée dans le premier segment. Un frais de recherche web non tarifé laisse l'estimation en couverture partielle : le montant token connu est conservé et n'est pas présenté comme un total complet. Aucune seconde comptabilité. Aucun appel Admin API.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md b/projects/sfia-studio-next/conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md
index 622a9f7d..1a1fdd94 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md
@@ -1,6 +1,6 @@
 # SFIA Studio Next — Allocation cognitive adaptative, recherche WEB sécurisée et FinOps

-> **Suivi fonctionnel — 03/12/2026, lot C.** Le Pilote voit une estimation Studio, sa couverture, et les frais web lorsqu'ils restent non déterminés. Une page déjà observée peut être rouverte si la session n'est plus valable. Les objectifs 120 s et 360 s restent indicatifs et non mesurés en LIVE. Ce suivi ne modifie pas le contrat validé.
+> **Suivi fonctionnel — 03/12/2026, finalisation du lot C.** Le Pilote voit l'estimation Studio, sa couverture, la durée des générations observées, l'entrée cumulée et l'entrée maximale observée. Les frais web non tarifés restent non déterminés. Une page déjà observée peut être rouverte si la session n'est plus valable. Les objectifs 120 s et 360 s restent indicatifs et non mesurés en LIVE. Ce suivi ne modifie pas le contrat validé.

 > **Addendum validé en contenu — 03/12/2026 : efficience des investigations.** Le [contrat d'efficience v1.0](../architecture-technique/nora/contrat-efficience-investigations-cognitives.md) et la [décision Morris](../governance/decisions/2026-12-03-efficience-investigations-cognitives.md) précisent ce contrat sans changer l'allocation admise ni la doctrine. Baseline main d0544f44 ; candidat RECETTE 50c4bce3 ; documentation candidate non mergée. Suffisance cognitive relative à l'objectif, progression par valeur utile, continuation autonome et restitution proportionnée s'appliquent aux consultations internes, Git, WEB et mixtes. Couverture, readiness contractuelle et achèvement restent distincts ; aucune source découverte ne devient obligation automatique de lecture. Préserver acquis et provenance ; relectures justifiées possibles. FinOps : attribution par travail, compteurs de frontières distincts, charge cumulée et fenêtre distinguées, coût connu/UNKNOWN. Enveloppes et protections maintenues. Trois lots/cycles distincts séquentiels : A — conduite, progression et terminaison ; B — consultations, réutilisation et provenance ; C — observabilité et FinOps. Revue et gate Morris entre lots ; candidat DEV publié par lot sous GO Git borné + FULL handoff ; qualification commune DEV après C. Objectifs indicatifs validés : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable, jamais des limites d'exécution. Aucun mandat de delivery encore autorisé. Le contrat détaillé prévaut pour ce chantier sur propositions historiques incompatibles. Pas de nouvelle preuve ni implémentation.

diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md b/projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md
index 912dfff0..082d3f6e 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md
@@ -2,7 +2,7 @@

 ## Checkpoint courant — 03/12/2026 : correction d'efficience, trois lots validés

-Le lot C est livré pour revue, construction `c2882324`, build DEV `zzCzthHdSTnrHbr_edw9j`, après la régularisation déterministe de B sur la base `314b827f`. Les appels web sont comptés à part des sources, et un frais web non tarifé ne transforme pas le coût token connu en total complet. La première livraison B reste `ffa9999e`, à partir du candidat `4fbae98e`. Lot A est reçu avec réserves. Le lot C n'est pas commencé. Lot A a une correction résiduelle pour revue (construction `a468e06f`, build DEV `2z6tr3HFzUsY8UE00S-L1`) après le candidat `1f110132`. La finalisation précédente reste (construction `30495bf0`, build `0dKMLHXJ1teiSK_XbWhhN`) : la continuation réutilise la qualification applicable, et un objectif insuffisant n'est plus déclaré achevé. Ce n'est pas une acceptation Morris. Le lot C FinOps n'est pas commencé. La première construction reste `f10b5b41`. Diagnostic accepté avec réserves, [handoff FULL](https://github.com/mcleland147/sfia-workspace/blob/dfd8ce89b93a4cdc418195f17bd8174ed806df99/sfia-review-handoff/latest-chatgpt-review.md). Durées rapportées : N02-06 92 s, N02-07 438 s, MaintiPlan T08 13 min 34 s ; dossier interne v1 68 s. Continuation synthétique démontrée, recherches Terra répétées, charge cumulée distincte d'une fenêtre, usages Terra orphelins et frais hébergés non valorisés. Les 34 requêtes/922798 tokens/0,23 USD couvrent le travail repris, pas la seule relance ; nombre exact de recherches et latence Nora incomplets. Neuf usages non rattachés sur les deux tours, 0,186 USD estimé ; coût complet et rapprochement Analytics 0,84 USD journée restent incomplets. Aucune erreur de facturation fournisseur établie.
+La finalisation du lot C est soumise, construction `822bead2`, build DEV `WbRA397NzCIeK0Hi_0fLt`, à partir du candidat `65fc7aa4`. Le premier delivery C reste `c2882324`. Les appels web sont comptés à part des sources, et un frais web non tarifé ne transforme pas le coût token connu en total complet. La première livraison B reste `ffa9999e`, à partir du candidat `4fbae98e`. Lot A est reçu avec réserves. Le lot C n'est pas commencé. Lot A a une correction résiduelle pour revue (construction `a468e06f`, build DEV `2z6tr3HFzUsY8UE00S-L1`) après le candidat `1f110132`. La finalisation précédente reste (construction `30495bf0`, build `0dKMLHXJ1teiSK_XbWhhN`) : la continuation réutilise la qualification applicable, et un objectif insuffisant n'est plus déclaré achevé. Ce n'est pas une acceptation Morris. Le lot C FinOps n'est pas commencé. La première construction reste `f10b5b41`. Diagnostic accepté avec réserves, [handoff FULL](https://github.com/mcleland147/sfia-workspace/blob/dfd8ce89b93a4cdc418195f17bd8174ed806df99/sfia-review-handoff/latest-chatgpt-review.md). Durées rapportées : N02-06 92 s, N02-07 438 s, MaintiPlan T08 13 min 34 s ; dossier interne v1 68 s. Continuation synthétique démontrée, recherches Terra répétées, charge cumulée distincte d'une fenêtre, usages Terra orphelins et frais hébergés non valorisés. Les 34 requêtes/922798 tokens/0,23 USD couvrent le travail repris, pas la seule relance ; nombre exact de recherches et latence Nora incomplets. Neuf usages non rattachés sur les deux tours, 0,186 USD estimé ; coût complet et rapprochement Analytics 0,84 USD journée restent incomplets. Aucune erreur de facturation fournisseur établie.

 Morris valide le [contrat d'efficience v1.0](../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md) et son séquencement. Trois lots/cycles distincts séquentiels : A — conduite, progression et terminaison ; B — consultations, réutilisation et provenance ; C — observabilité et FinOps. Revue et gate Morris entre lots ; candidat DEV publié par lot sous GO Git borné + FULL handoff ; qualification commune DEV après C. Objectifs indicatifs validés : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable, jamais des limites d'exécution. Aucun mandat de delivery encore autorisé. Les anciens travaux allocation/WEB/FinOps conservent leurs décisions et réserves ; le nouveau découpage ne remplace pas les macro-jalons ML5. Lot A à préparer après GO Morris ; B/C planifiés ; N03 ON HOLD, R5 IN PROGRESS, ML5 OPEN, R6 NOT STARTED. Pas de modification runtime.

diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md b/projects/sfia-studio-next/construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md
index 0dbd8b0f..521e8323 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md
@@ -2,7 +2,7 @@

 ## Checkpoint courant — 03/12/2026 : pause de qualification après N02

-Le lot C est livré pour revue, construction `c2882324`, build DEV `zzCzthHdSTnrHbr_edw9j`. La régularisation B est vérifiée de façon déterministe sur la base `314b827f`. La correction d'intégration précédente reste `986101cc`, après `ef419bb8`. La première livraison reste `ffa9999e`, à partir du candidat `4fbae98e`. Lot A est reçu avec réserves. Le lot C n'est pas commencé. Lot A (conduite, progression, terminaison) a une correction résiduelle pour revue, construction `a468e06f`, à partir du candidat `1f110132`. La finalisation `30495bf0` reste dans l'historique. Ce n'est pas une acceptation Morris, ni le début des lots B ou C, ni une qualification intégrée. La première construction `f10b5b41` reste dans l'historique. Les deux fichiers d'exécution modifiés dès cette première construction sont désormais explicitement autorisés ; le dépassement de périmètre constaté alors n'est pas effacé. N01 et N02 reçus avec réserves ; diagnostic d'efficience accepté avec réserves. Le [contrat d'efficience v1.0](../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md) et la [décision Morris](../../governance/decisions/2026-12-03-efficience-investigations-cognitives.md) fixent la correction avant N03. Trois lots/cycles distincts séquentiels : A — conduite, progression et terminaison ; B — consultations, réutilisation et provenance ; C — observabilité et FinOps. Revue et gate Morris entre lots ; candidat DEV publié par lot sous GO Git borné + FULL handoff ; qualification commune DEV après C. Objectifs indicatifs validés : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable, jamais des limites d'exécution. Aucun mandat de delivery encore autorisé. Le cadrage métier Intervenio reste actif. Réserves historiques L1/L2, C4-R01/R04, REAL et conditions propres de réception inchangées. Les tableaux du 02/12 ci-dessous sont historiques pour le checkpoint de campagne ; aucun nouveau delivery, aucune clôture ML5 ou réalisation externe autorisée.
+La finalisation du lot C est soumise, construction `822bead2`, build DEV `WbRA397NzCIeK0Hi_0fLt`. Le premier delivery C reste `c2882324`. La régularisation B est vérifiée de façon déterministe sur la base `314b827f`. La correction d'intégration précédente reste `986101cc`, après `ef419bb8`. La première livraison reste `ffa9999e`, à partir du candidat `4fbae98e`. Lot A est reçu avec réserves. Le lot C n'est pas commencé. Lot A (conduite, progression, terminaison) a une correction résiduelle pour revue, construction `a468e06f`, à partir du candidat `1f110132`. La finalisation `30495bf0` reste dans l'historique. Ce n'est pas une acceptation Morris, ni le début des lots B ou C, ni une qualification intégrée. La première construction `f10b5b41` reste dans l'historique. Les deux fichiers d'exécution modifiés dès cette première construction sont désormais explicitement autorisés ; le dépassement de périmètre constaté alors n'est pas effacé. N01 et N02 reçus avec réserves ; diagnostic d'efficience accepté avec réserves. Le [contrat d'efficience v1.0](../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md) et la [décision Morris](../../governance/decisions/2026-12-03-efficience-investigations-cognitives.md) fixent la correction avant N03. Trois lots/cycles distincts séquentiels : A — conduite, progression et terminaison ; B — consultations, réutilisation et provenance ; C — observabilité et FinOps. Revue et gate Morris entre lots ; candidat DEV publié par lot sous GO Git borné + FULL handoff ; qualification commune DEV après C. Objectifs indicatifs validés : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable, jamais des limites d'exécution. Aucun mandat de delivery encore autorisé. Le cadrage métier Intervenio reste actif. Réserves historiques L1/L2, C4-R01/R04, REAL et conditions propres de réception inchangées. Les tableaux du 02/12 ci-dessous sont historiques pour le checkpoint de campagne ; aucun nouveau delivery, aucune clôture ML5 ou réalisation externe autorisée.

 | Champ | Valeur |
 |---|---|
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 8fc67abe..779ffa80 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,22 @@
+## delivery_id: DELIV-2026-12-03-STUDIO-NEXT-FINOPS-OBSERVABILITY-FINALIZATION
+
+- **date_local**: 2026-12-03 (Europe/Paris)
+- **lane**: DEV `127.0.0.1:3100`, base `sfia_next_dev` port 5433. RECETTE PID 96312 non modifiée.
+- **branch**: `fix/next-cognitive-investigation-efficiency`
+- **base_main**: `d0544f44d8d9676dbe04682948f6daf90ec3a6a7`
+- **head_initial**: `65fc7aa43d299193114b953c90d7e5495d76c697`
+- **construction_sha**: `822bead2eb1a6bdf8b8593737f28eacf2835d259`
+- **web_tree**: identique entre ce commit documentaire et `822bead2`
+- **build_id**: `WbRA397NzCIeK0Hi_0fLt`
+- **schema_revision**: inchangé, `031`. Aucune migration.
+- **checkpoint_b**: B RESIDUAL REGULARIZATION VERIFIED — DETERMINISTIC INTEGRATION. Un chemin listé n'est couvert que par une identité unique de dépôt, de chemin exact et de version. Une restriction web postérieure bloque la lecture de la session.
+- **ct10**: la filiation parent/enfant est un marqueur exact. Le rejeu après attribution ne crée pas une seconde observation. Un autre projet est refusé.
+- **ct11**: deux segments identifiés ne deviennent pas trois. L'entrée cumulée reste distincte de l'entrée maximale. Les frais web non tarifés laissent l'estimation en couverture partielle. L'inspection affiche Estimation Studio, la durée des générations observées et les observations non attribuées.
+- **preuves**: consultation, projection, frontière web, attribution PostgreSQL sur `sfia_next_e2e`. Exemple simulé : 0,10 + 0,025 + 0,025 + 0,01 = 0,16 USD, couverture partielle, frais web non déterminés. Ce n'est pas une facture.
+- **reserves**: dix-huit erreurs TypeScript historiques. Deux échecs unitaires historiques hors diff. Aucune campagne LIVE. Les usages historiques non rattachés ne sont pas réécrits. NO RELEASE. NOT ADOPTED.
+- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED
+- **note_sha**: le SHA de ce commit documentaire n'est pas le SHA du build. Le build correspond à `822bead2`.
+
 ## delivery_id: DELIV-2026-12-03-STUDIO-NEXT-INVESTIGATION-OBSERVABILITY-FINOPS

 - **date_local**: 2026-12-03 (Europe/Paris)
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 41317b77..cc464fb3 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,6 +1,6 @@
 # SFIA Studio Next — Living Roadmap

-## ÉTAT COURANT — 3 DÉCEMBRE 2026 : lot C livré pour revue
+## ÉTAT COURANT — 3 DÉCEMBRE 2026 : finalisation du lot C livrée pour revue

 **Nature :** Morris a reçu le lot A avec réserves et a ouvert le lot B dans le même cycle, avec la régularisation de continuité. Les consultations conservent leurs preuves et ne présentent pas une découverte comme une lecture. Le lot C reste fermé. Pas de LIVE, pas de RECETTE, pas de release.

@@ -8,12 +8,12 @@
 |---|---|
 | Branche | `fix/next-cognitive-investigation-efficiency` depuis main d0544f44 |
 | HEAD initial de ce lot | `4fbae98e38c0dc0141af968029b5734f5f29b80f` |
-| Construction | `c2882324b795df68b967a3325119a8bd01374664` |
-| Arbre web | `8a8c10fa0f3736d2ceb32387f7f0a039fb7301ce` |
-| Build DEV | `zzCzthHdSTnrHbr_edw9j` |
+| Construction | `822bead2eb1a6bdf8b8593737f28eacf2835d259` |
+| Arbre web | celui de `822bead2`, inchangé par la note documentaire |
+| Build DEV | `WbRA397NzCIeK0Hi_0fLt` |
 | Lot A | ACCEPTED WITH RESERVES — FOR CONSTRUCTION CONTINUATION |
-| Lot B | ACCEPTED WITH RESERVES — régularisation déterministe vérifiée |
-| Lot C | LIVRÉ POUR REVUE — pas de réception |
+| Lot B | ACCEPTED WITH RESERVES — régularisation résiduelle vérifiée |
+| Lot C | FINALISATION SOUMISE — REVUE EN ATTENTE |

 ## ÉTAT PRÉCÉDENT — correction résiduelle du lot A

diff --git a/projects/sfia-studio-next/web/src/components/finops/FinOpsConsumptionPanel.tsx b/projects/sfia-studio-next/web/src/components/finops/FinOpsConsumptionPanel.tsx
index 0c4c96b9..e0ec1b5f 100644
--- a/projects/sfia-studio-next/web/src/components/finops/FinOpsConsumptionPanel.tsx
+++ b/projects/sfia-studio-next/web/src/components/finops/FinOpsConsumptionPanel.tsx
@@ -261,7 +261,7 @@ export function FinOpsConsumptionPanel() {
           <>
             <div className="finops-1306-kpis" data-testid="finops-kpis">
               <article className="finops-1306-kpi">
-                <p className="finops-1306-kpi-label">Coût estimé</p>
+                <p className="finops-1306-kpi-label">Estimation Studio</p>
                 <p className="finops-1306-kpi-value">
                   {formatMeasuredUsd(summary.kpis.estimatedCostUsd)}
                 </p>
@@ -461,7 +461,7 @@ function WorksTable({ works }: { works: FinOpsWorkListItem[] }) {
               <th>Projet</th>
               <th>Modèles</th>
               <th>Tokens</th>
-              <th>Coût estimé</th>
+              <th>Estimation Studio</th>
               <th>Statut</th>
               <th>Détail</th>
             </tr>
diff --git a/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx b/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx
index 35251bf1..1bf3c1d3 100644
--- a/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx
+++ b/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx
@@ -102,18 +102,22 @@ export function FinOpsWorkDetailPanel({ workId }: { workId: string }) {

             <div className="finops-1306-kpis" data-testid="finops-detail-kpis">
               <article className="finops-1306-kpi">
-                <p className="finops-1306-kpi-label">Coût estimé</p>
+                <p className="finops-1306-kpi-label">Estimation Studio</p>
                 <p className="finops-1306-kpi-value">
                   {formatMeasuredUsd(detail.kpis.estimatedCostUsd)}
                 </p>
-                <p className="finops-1306-kpi-sub">USD · frais outils inclus si connus</p>
+                <p className="finops-1306-kpi-sub">{detail.measures.coverageLabel}</p>
               </article>
               <article className="finops-1306-kpi">
-                <p className="finops-1306-kpi-label">Tokens</p>
+                <p className="finops-1306-kpi-label">Tokens cumulés</p>
                 <p className="finops-1306-kpi-value">
                   {formatMeasuredTokens(detail.kpis.totalTokens)}
                 </p>
-                <p className="finops-1306-kpi-sub">Entrée + sortie · cache inclus dans l&apos;entrée</p>
+                <p className="finops-1306-kpi-sub">
+                  Entrée {formatMeasuredTokens(detail.measures.inputTokens)} · sortie{" "}
+                  {formatMeasuredTokens(detail.measures.outputTokens)} · entrée maximale observée{" "}
+                  {formatMeasuredTokens(detail.measures.maxRequestInputTokens)}
+                </p>
               </article>
               <article className="finops-1306-kpi">
                 <p className="finops-1306-kpi-label">Requêtes</p>
@@ -123,7 +127,15 @@ export function FinOpsWorkDetailPanel({ workId }: { workId: string }) {
               <article className="finops-1306-kpi">
                 <p className="finops-1306-kpi-label">Segments</p>
                 <p className="finops-1306-kpi-value">{segmentsDisplay}</p>
-                <p className="finops-1306-kpi-sub">Même travail cognitif</p>
+                <p className="finops-1306-kpi-sub">
+                  Durée des générations{" "}
+                  {detail.measures.generationDurationMs.kind === "known"
+                    ? `${formatIntegerFr(Math.round(detail.measures.generationDurationMs.value / 1000))} s`
+                    : "non observée"}
+                  {detail.measures.unattributedObservations > 0
+                    ? ` · Observations non attribuées : ${formatIntegerFr(detail.measures.unattributedObservations)}`
+                    : ""}
+                </p>
               </article>
             </div>

@@ -139,7 +151,11 @@ export function FinOpsWorkDetailPanel({ workId }: { workId: string }) {
                       className="finops-1306-segment-row"
                       data-testid={`finops-segment-${s.segmentIndex}`}
                     >
-                      <span>{String(s.segmentIndex + 1).padStart(2, "0")}</span>
+                      <span>
+                        {s.segmentIndex < 0
+                          ? "—"
+                          : String(s.segmentIndex + 1).padStart(2, "0")}
+                      </span>
                       <span>{s.label}</span>
                       <span>
                         {finOpsShortModelLabel(s.model) ?? "—"}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
index 29a94bce..9c13de23 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
@@ -18,7 +18,7 @@ import { filterAcquisForConsultation } from "@/domains/knowledge/derived-consult
 import { emitObs } from "@/lib/observability";

 import type { ToolSourceJournal } from "./tool-source-journal";
-import { recordToolSource } from "./tool-source-journal";
+import { noteToolOperation, recordToolSource } from "./tool-source-journal";

 export type D4ToolScope = {
   pilotId: string;
@@ -80,6 +80,7 @@ export async function searchProjectResources(scope: D4ToolScope, input: SearchPr
     };
   }
   scope.budget.remainingCalls -= 1;
+  noteToolOperation(scope.sourceJournal, "internalRead");

   await assertScope(scope);
   const requested = new Set(
@@ -532,6 +533,7 @@ export async function readProjectDocumentRevision(
     };
   }
   scope.budget.remainingCalls -= 1;
+  noteToolOperation(scope.sourceJournal, "internalRead");

   await assertScope(scope);

@@ -787,6 +789,7 @@ export async function compareDocumentProposal(
     };
   }
   scope.budget.remainingCalls -= 1;
+  noteToolOperation(scope.sourceJournal, "internalRead");
   await assertScope(scope);

   const owned = await db
@@ -920,6 +923,7 @@ export async function readSubjectKnowledge(
     };
   }
   scope.budget.remainingCalls -= 1;
+  noteToolOperation(scope.sourceJournal, "internalRead");
   await assertScope(scope);
   const subjectId = input.subjectId.trim();
   const subject = (
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts
index 68aea300..9f89cad1 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts
@@ -18,7 +18,7 @@ import { StudioError, isStudioError, toStudioError } from "@/lib/http-errors";
 import { emitObs } from "@/lib/observability";
 import type { ToolCoverage } from "./d4-read-tools";
 import { noteGitToolSource } from "./git-activity-note";
-import type { ToolSourceJournal } from "./tool-source-journal";
+import { noteToolOperation, type ToolSourceJournal } from "./tool-source-journal";

 export type GitToolScope = {
   pilotId: string;
@@ -49,11 +49,10 @@ function gitCallsRemaining(scope: GitToolScope): number {
 function consumeGitCall(scope: GitToolScope): void {
   if (typeof scope.budget.remainingGitCalls === "number") {
     scope.budget.remainingGitCalls = Math.max(0, scope.budget.remainingGitCalls - 1);
-    return;
-  }
-  if (typeof scope.budget.remainingCalls === "number") {
+  } else if (typeof scope.budget.remainingCalls === "number") {
     scope.budget.remainingCalls = Math.max(0, scope.budget.remainingCalls - 1);
   }
+  noteToolOperation(scope.sourceJournal, "gitRead");
 }

 function budgetExhaustedPayload() {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts b/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
index 8475d1dd..7e496aed 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
@@ -247,39 +247,92 @@ export function canonicalSourcePathKey(ref: string): string {
   return stripSha(raw).replace(/\\/g, "/").toLowerCase();
 }

+/** Listed path kept with its case. A lowercased path is not the same document. */
+export function exactListedPathKey(ref: string): string {
+  return (ref || "").trim().replace(/\\/g, "/");
+}
+
+function gitProofParts(source: {
+  ref: string;
+  versionOrSha?: string | null;
+}): { repo: string; path: string; version: string } | null {
+  if (!/^git-(?:file|pdf):/i.test(source.ref)) return null;
+  const parts = source.ref.split(":");
+  const repo = parts[1] ?? "";
+  const pathAndSha = parts.slice(2).join(":");
+  const at = pathAndSha.lastIndexOf("@");
+  const path = (at > 0 ? pathAndSha.slice(0, at) : pathAndSha).replace(/\\/g, "/");
+  const version = (source.versionOrSha ?? (at > 0 ? pathAndSha.slice(at + 1) : "")).trim();
+  return { repo, path, version };
+}
+
+function coverageOfOneIdentity(
+  matches: InvestigationSourceRef[],
+): SourceCoverage | undefined {
+  if (matches.length === 0) return undefined;
+  const identities = new Set(matches.map((source) => sourceProofIdentity(source)));
+  if (identities.size !== 1) return undefined;
+  return matches[0]?.coverage;
+}
+
 /**
  * A listed path is covered only by one repository, one exact path and one version.
- * Another repository or another version does not satisfy it.
+ * A bare path is covered only when the tools resolved exactly one such identity.
+ * Another repository, another version or another case does not satisfy it.
  */
 export function coverageForListedKey(
   key: string,
   sources: InvestigationSourceRef[],
 ): SourceCoverage | undefined {
-  const matches = sources.filter((source) => {
-    if (/^git-(?:file|pdf):/i.test(source.ref)) {
-      const pathAndSha = source.ref.split(":").slice(2).join(":");
-      const at = pathAndSha.lastIndexOf("@");
-      const path = (at > 0 ? pathAndSha.slice(0, at) : pathAndSha).replace(/\\/g, "/");
-      return path.toLowerCase() === key.toLowerCase();
-    }
-    return canonicalSourcePathKey(source.ref) === key;
-  });
-  if (matches.length === 0) return undefined;
-  if (matches.some((source) => /^git-(?:file|pdf):/i.test(source.ref)) && !/^git-(?:file|pdf):/i.test(key)) {
-    return undefined;
+  const trimmed = key.trim();
+  if (!trimmed) return undefined;
+  if (trimmed.includes("\n")) {
+    const parts = trimmed.split("\n");
+    const repo = parts[1] ?? "";
+    const path = parts[2] ?? "";
+    const version = (parts[3] ?? "").trim();
+    return coverageOfOneIdentity(
+      sources.filter((source) => {
+        const proof = gitProofParts(source);
+        return (
+          proof != null &&
+          proof.repo === repo &&
+          proof.path === path &&
+          proof.version === version
+        );
+      }),
+    );
+  }
+  if (/^git-(?:file|pdf):/i.test(trimmed)) {
+    const wanted = gitProofParts({ ref: trimmed });
+    if (!wanted) return undefined;
+    return coverageOfOneIdentity(
+      sources.filter((source) => {
+        const proof = gitProofParts(source);
+        if (!proof || proof.repo !== wanted.repo || proof.path !== wanted.path) return false;
+        return !wanted.version || proof.version === wanted.version;
+      }),
+    );
   }
-  const repos = new Set(matches.map((source) => source.ref.split(":")[1] ?? source.ref));
-  const paths = new Set(
-    matches.map((source) => {
-      if (!/^git-(?:file|pdf):/i.test(source.ref)) return source.ref;
-      const pathAndSha = source.ref.split(":").slice(2).join(":");
-      const at = pathAndSha.lastIndexOf("@");
-      return at > 0 ? pathAndSha.slice(0, at) : pathAndSha;
+  return coverageOfOneIdentity(
+    sources.filter((source) => {
+      const proof = gitProofParts(source);
+      if (proof) return proof.path === trimmed;
+      return exactListedPathKey(source.ref) === trimmed;
     }),
   );
-  const versions = new Set(matches.map((source) => (source.versionOrSha ?? "").trim()));
-  if (repos.size > 1 || paths.size > 1 || versions.size > 1) return undefined;
-  return matches[0]?.coverage;
+}
+
+/** Replace a bare path by its unique resolved proof. An ambiguous path stays bare. */
+export function bindResolvedInventoryKey(
+  key: string,
+  sources: InvestigationSourceRef[],
+): string {
+  if (key.includes("\n") || /^git-(?:file|pdf):/i.test(key)) return key;
+  const matches = sources.filter((source) => gitProofParts(source)?.path === key);
+  const identities = new Set(matches.map((source) => sourceProofIdentity(source)));
+  if (identities.size !== 1) return key;
+  return sourceProofIdentity(matches[0]!);
 }

 /** Cheap consolidation key — reformulations of the same finding collapse. */
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 5e64864f..96e76c8a 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1496,6 +1496,18 @@ async function runLiveWithToolsInner(
       },
     });

+    const generationStarted = Date.now();
+    const toolOperationLimits = () => {
+      const ops = sourceJournal.operations;
+      return [
+        `TOOL_WEB_SEARCH:${ops.webSearch}`,
+        `TOOL_WEB_OPEN:${ops.webOpen}`,
+        `TOOL_WEB_READ:${ops.webRead}`,
+        `TOOL_WEB_REUSE:${ops.webReuse}`,
+        `TOOL_GIT_READ:${ops.gitRead}`,
+        `TOOL_INTERNAL_READ:${ops.internalRead}`,
+      ];
+    };
     try {
       // Invoking run() → provider contact becomes at least UNCERTAIN.
       // Real HTTP attempts (incl. retries) are reserved/committed in frontier fetch.
@@ -1540,6 +1552,8 @@ async function runLiveWithToolsInner(
         modelApplied: "UNVERIFIED",
         effortApplied: "UNVERIFIED",
         callOrdinal: 0,
+        durationMs: Date.now() - generationStarted,
+        correlationLimits: toolOperationLimits(),
       }).catch(() => {
         /* persistence failure must not break cognitive path; coverage=uncertain via OBS */
       });
@@ -1775,9 +1789,13 @@ async function runLiveWithToolsInner(
           effortApplied: "UNVERIFIED",
           errorCategory: cat.category,
           callOrdinal: 0,
-          correlationLimits: measured
-            ? ["FAILED_EMISSION_USAGE_MEASURED"]
-            : ["FAILED_EMISSION_USAGE_UNKNOWN"],
+          durationMs: Date.now() - generationStarted,
+          correlationLimits: [
+            ...(measured
+              ? ["FAILED_EMISSION_USAGE_MEASURED"]
+              : ["FAILED_EMISSION_USAGE_UNKNOWN"]),
+            ...toolOperationLimits(),
+          ],
         }).catch(() => {
           /* persistence failure must not hide the cognitive failure */
         });
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/public-web-search-frontier.ts b/projects/sfia-studio-next/web/src/domains/conversation/public-web-search-frontier.ts
index e39ca2c6..fe60975a 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/public-web-search-frontier.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/public-web-search-frontier.ts
@@ -1505,6 +1505,12 @@ export async function buildPublicWebFrontierTools(input: {
     }
   }
   // T1.3 — do NOT auto-seed pilot URL mentions into discovery (mention ≠ authorization).
+  function webCurrentlyRestricted(url: string): boolean {
+    return (input.sourceJournal?.entries ?? []).some((entry) => {
+      if (entry.kind !== "WEB" || entry.coverage !== "DENIED") return false;
+      return normalizeDiscoveredWebUrl(entry.ref) === url;
+    });
+  }

 function webReadObservation(input: {
   coverage: string;
@@ -1568,7 +1574,9 @@ function webReadObservation(input: {
           privateContextMarkers: markers,
           finops: input.finops,
         });
-        noteToolOperation(input.sourceJournal, "webSearch");
+        if (result.status === "AVAILABLE" || result.status === "ERROR") {
+          noteToolOperation(input.sourceJournal, "webSearch");
+        }
         if (result.status === "AVAILABLE") {
           input.budget.remainingCalls -= 1;
         }
@@ -1687,7 +1695,13 @@ function webReadObservation(input: {
         const { getWebPageSession } = await import("./public-web-page-session");
         const live = scope ? getWebPageSession(scope, preview) : null;
         const sessionUsable = Boolean(live && Date.parse(live.expiresAt) > Date.now());
-        if (already && sessionUsable && args.pilotExplicitOpen !== true) {
+        const sessionFingerprint = live?.contentFingerprint?.trim() || "";
+        const observedFingerprint = already?.versionOrSha?.trim() || "";
+        const sameVersion =
+          !sessionFingerprint ||
+          !observedFingerprint ||
+          sessionFingerprint === observedFingerprint;
+        if (already && sessionUsable && sameVersion && args.pilotExplicitOpen !== true) {
           noteToolOperation(input.sourceJournal, "webReuse");
           return {
             status: "AVAILABLE",
@@ -1753,6 +1767,15 @@ function webReadObservation(input: {
             limits: ["URL_NOT_IN_AUTHORIZED_DISCOVERY"],
           };
         }
+        if (webCurrentlyRestricted(preview)) {
+          return {
+            status: "DENIED",
+            coverage: "DENIED",
+            url: preview,
+            excerpt: "",
+            limits: ["SOURCE_RESTRICTION_CURRENT"],
+          };
+        }
         const scope = resolveOpenSessionScope({
           cognitiveWorkId: input.finops?.cognitiveWorkId,
           projectId: input.finops?.projectId,
@@ -1843,6 +1866,15 @@ function webReadObservation(input: {
             limits: ["URL_NOT_IN_AUTHORIZED_DISCOVERY"],
           };
         }
+        if (webCurrentlyRestricted(preview)) {
+          return {
+            status: "DENIED",
+            coverage: "DENIED",
+            url: preview,
+            excerpt: "",
+            limits: ["SOURCE_RESTRICTION_CURRENT"],
+          };
+        }
         const scope = resolveOpenSessionScope({
           cognitiveWorkId: input.finops?.cognitiveWorkId,
           projectId: input.finops?.projectId,
@@ -1928,6 +1960,16 @@ function webReadObservation(input: {
             limits: ["URL_NOT_IN_AUTHORIZED_DISCOVERY"],
           };
         }
+        if (webCurrentlyRestricted(preview)) {
+          return {
+            status: "DENIED",
+            coverage: "DENIED",
+            url: preview,
+            excerpt: "",
+            hits: [],
+            limits: ["SOURCE_RESTRICTION_CURRENT"],
+          };
+        }
         const scope = resolveOpenSessionScope({
           cognitiveWorkId: input.finops?.cognitiveWorkId,
           projectId: input.finops?.projectId,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
index 99aa709d..99a60a3c 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
@@ -21,9 +21,11 @@ import {
   type CognitiveWorkRow,
 } from "./cognitive-work";
 import {
+  bindResolvedInventoryKey,
   canonicalSourcePathKey,
   createEmptyInvestigation,
   evaluateContractReadiness,
+  exactListedPathKey,
   isSyntheticTechnicalQuestion,
   mergeSourceObservations,
   coverageForListedKey,
@@ -393,7 +395,7 @@ export function mergeInvestigationFromReply(
     .map((m) => m[1]!.trim())
     .filter((p) => p.length > 2 && !/\s{3,}/.test(p) && !/^https?:/i.test(p));
   const uniqueListedKeys = [
-    ...new Set(listedPaths.map((p) => canonicalSourcePathKey(p)).filter(Boolean)),
+    ...new Set(listedPaths.map((p) => exactListedPathKey(p)).filter(Boolean)),
   ];
   let inventoryKeys = [...(prior.inventoryKeys ?? [])];
   if (inventoryKeys.length === 0 && uniqueListedKeys.length >= 2) {
@@ -431,6 +433,8 @@ export function mergeInvestigationFromReply(
     ).size;
   }

+  inventoryKeys = inventoryKeys.map((key) => bindResolvedInventoryKey(key, sources));
+
   const coverageByProof = new Map<string, InvestigationState["sources"][number]["coverage"]>();
   for (const s of sources) {
     const key = sourceProofIdentity(s);
@@ -1823,6 +1827,7 @@ export async function runNoraCognitiveTurn(
             conversationId: input.conversationId ?? null,
             turnId: input.turnCommandId ?? null,
             cognitiveWorkId: work.id,
+            segmentIndex: work.resources.segmentCalls ?? 0,
           });
         } catch {
           /* a missed attribution must not cancel the consumed reply */
@@ -2016,10 +2021,11 @@ export async function runNoraCognitiveTurn(
           modelApplied: reply.modelApplied,
           effortRequested: reply.effortRequested,
           effortApplied: reply.effortApplied,
-          webCalls:
-            (reply.toolOperations?.webSearch ?? 0) +
-            (reply.toolOperations?.webOpen ?? 0) +
-            (reply.toolOperations?.webRead ?? 0),
+          webCalls: reply.toolOperations
+            ? reply.toolOperations.webSearch +
+              reply.toolOperations.webOpen +
+              reply.toolOperations.webRead
+            : undefined,
           limits: [
             ...(usage.inputTokens == null ? ["USAGE_TOKENS_UNKNOWN"] : []),
             ...(usage.reasoningTokens == null
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts b/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
index 0e89d27c..e1f39e8a 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
@@ -1,5 +1,5 @@
 import { createHash, randomUUID } from "node:crypto";
-import { and, eq, isNull, sql } from "drizzle-orm";
+import { and, eq, inArray, isNull, sql } from "drizzle-orm";
 import { db } from "@/db/client";
 import { cognitiveWorks, providerUsageObservations } from "@/db/schema";
 import type { CognitiveModelId } from "./cognitive-resources/resource-catalog";
@@ -109,6 +109,53 @@ export function buildIdempotencyKey(input: IdempotencyKeyInput): string {
   return createHash("sha256").update(canonical, "utf8").digest("hex");
 }

+/**
+ * A replay that learns the work or the segment must update the original row.
+ * The historical key formula stays unchanged, so an already attributed row is not rewritten.
+ */
+async function reuseStableEmission(
+  keyInput: IdempotencyKeyInput,
+  patch: { cognitiveWorkId?: string | null; segmentIndex?: number | null },
+): Promise<{ id: string } | null> {
+  const attributedKey = buildIdempotencyKey(keyInput);
+  const stableKey = buildIdempotencyKey({
+    ...keyInput,
+    cognitiveWorkId: null,
+    segmentIndex: null,
+  });
+  const keys = attributedKey === stableKey ? [attributedKey] : [stableKey, attributedKey];
+  const existing = (
+    await db
+      .select({
+        id: providerUsageObservations.id,
+        cognitiveWorkId: providerUsageObservations.cognitiveWorkId,
+        segmentIndex: providerUsageObservations.segmentIndex,
+      })
+      .from(providerUsageObservations)
+      .where(inArray(providerUsageObservations.idempotencyKey, keys))
+      .limit(1)
+  )[0];
+  if (!existing) return null;
+  const nextWork = existing.cognitiveWorkId ?? patch.cognitiveWorkId ?? null;
+  const nextSegment = existing.segmentIndex ?? patch.segmentIndex ?? null;
+  if (nextWork !== existing.cognitiveWorkId || nextSegment !== existing.segmentIndex) {
+    await db
+      .update(providerUsageObservations)
+      .set({ cognitiveWorkId: nextWork, segmentIndex: nextSegment })
+      .where(
+        and(
+          eq(providerUsageObservations.id, existing.id),
+          isNull(providerUsageObservations.cognitiveWorkId),
+        ),
+      );
+  }
+  return { id: existing.id };
+}
+
+function uniqueLimits(limits: readonly string[]): string[] {
+  return [...new Set(limits.map((item) => item.trim()).filter(Boolean))];
+}
+
 function isCognitiveModelId(value: string): value is CognitiveModelId {
   return getTariffEntry(value as CognitiveModelId) != null;
 }
@@ -293,8 +340,21 @@ export type ProbeUsageClaim = {
   conversationId?: string | null;
   turnId?: string | null;
   cognitiveWorkId: string;
+  segmentIndex?: number | null;
 };

+export function parentGenerationMarker(generationId: string): string {
+  return `PARENT_GENERATION:${generationId.trim()}`;
+}
+
+export function exactParentGenerationId(limits: readonly string[] | null | undefined): string | null {
+  const marker = (limits ?? []).find((item) => item.startsWith("PARENT_GENERATION:"));
+  if (!marker) return null;
+  const id = marker.slice("PARENT_GENERATION:".length).trim();
+  if (!id || id.includes("%") || id.includes('"')) return null;
+  return id;
+}
+
 const probeClaims = new Map<string, ProbeUsageClaim>();
 const usageWriteInflight = new Map<string, Promise<void>>();
 const probeClaimReleases = new Map<string, ReturnType<typeof setTimeout>>();
@@ -375,13 +435,25 @@ function claimMatchesObservation(
 }

 /** Apply a validated claim onto a row that is still unattributed. The idempotency key stays unchanged. */
+function claimForObservation(input: ProviderUsageObservationInput): ProbeUsageClaim | null {
+  const ownId = textOrEmpty(input.generationId);
+  const parentId = exactParentGenerationId(input.limits);
+  const claim =
+    (ownId ? probeClaims.get(ownId) : undefined) ??
+    (parentId ? probeClaims.get(parentId) : undefined) ??
+    null;
+  if (!claim || !claimMatchesObservation(claim, input)) return null;
+  return claim;
+}
+
 function claimedWorkId(input: ProviderUsageObservationInput): string | null {
   if (textOrEmpty(input.cognitiveWorkId)) return null;
-  const generationId = textOrEmpty(input.generationId);
-  if (!generationId) return null;
-  const claim = probeClaims.get(generationId);
-  if (!claim || !claimMatchesObservation(claim, input)) return null;
-  return claim.cognitiveWorkId;
+  return claimForObservation(input)?.cognitiveWorkId ?? null;
+}
+
+function claimedSegmentIndex(input: ProviderUsageObservationInput): number | null {
+  if (input.segmentIndex != null) return input.segmentIndex;
+  return claimForObservation(input)?.segmentIndex ?? null;
 }

 /**
@@ -406,6 +478,7 @@ export async function attributeConsumedProbeUsage(
     projectId: textOrEmpty(claim.projectId) || null,
     conversationId: textOrEmpty(claim.conversationId) || null,
     turnId: textOrEmpty(claim.turnId) || null,
+    segmentIndex: claim.segmentIndex ?? null,
   };
   const work = (
     await db
@@ -443,6 +516,8 @@ export async function attributeConsumedProbeUsage(
           projectId: providerUsageObservations.projectId,
           conversationId: providerUsageObservations.conversationId,
           turnId: providerUsageObservations.turnId,
+          segmentIndex: providerUsageObservations.segmentIndex,
+          limitsJson: providerUsageObservations.limitsJson,
         })
         .from(providerUsageObservations)
         .where(
@@ -463,23 +538,29 @@ export async function attributeConsumedProbeUsage(
         found = await readRows();
       }
     }
-    const children = await db
+    const marker = parentGenerationMarker(generationId).replace(/[\\%_]/g, (char) => `\\${char}`);
+    const childCandidates = await db
         .select({
           id: providerUsageObservations.id,
           cognitiveWorkId: providerUsageObservations.cognitiveWorkId,
           projectId: providerUsageObservations.projectId,
           conversationId: providerUsageObservations.conversationId,
           turnId: providerUsageObservations.turnId,
+          segmentIndex: providerUsageObservations.segmentIndex,
+          limitsJson: providerUsageObservations.limitsJson,
         })
         .from(providerUsageObservations)
         .where(
           and(
             eq(providerUsageObservations.ownerPilotId, ownerPilotId),
             eq(providerUsageObservations.preparationId, preparationId),
-            sql`${providerUsageObservations.limitsJson}::text LIKE ${`%PARENT_GENERATION:${generationId}%`}`,
+            sql`${providerUsageObservations.limitsJson}::text LIKE ${`%"${marker}"%`} ESCAPE '\\'`,
             sql`(${providerUsageObservations.lane} IS NULL OR ${providerUsageObservations.lane} = ${lane})`,
           ),
         );
+    const children = childCandidates.filter(
+      (row) => exactParentGenerationId(row.limitsJson) === generationId,
+    );
     const seen = new Set(found.map((row) => row.id));
     for (const child of children) {
       if (!seen.has(child.id)) found.push(child);
@@ -519,7 +600,13 @@ export async function attributeConsumedProbeUsage(
       if (row.cognitiveWorkId) continue;
       const written = await db
         .update(providerUsageObservations)
-        .set({ cognitiveWorkId })
+        .set({
+          cognitiveWorkId,
+          segmentIndex: row.segmentIndex ?? normalized.segmentIndex ?? null,
+          turnId: row.turnId ?? normalized.turnId,
+          conversationId: row.conversationId ?? normalized.conversationId,
+          projectId: row.projectId ?? normalized.projectId,
+        })
         .where(
           and(
             eq(providerUsageObservations.id, row.id),
@@ -576,6 +663,7 @@ export async function recordProviderUsageObservation(
       : cost.costCoverage;
   const id = randomUUID();
   const cognitiveWorkId = claimedWorkId(input) ?? input.cognitiveWorkId ?? null;
+  const segmentIndex = claimedSegmentIndex(input);

   const inserted = await db
     .insert(providerUsageObservations)
@@ -591,7 +679,7 @@ export async function recordProviderUsageObservation(
       conversationId: input.conversationId ?? null,
       turnId: input.turnId ?? null,
       cognitiveWorkId,
-      segmentIndex: input.segmentIndex ?? null,
+      segmentIndex,
       generationId: input.generationId ?? null,
       operation: input.operation ?? null,
       attemptId: input.attemptId ?? null,
@@ -711,16 +799,24 @@ async function recordPerRequestUsages(
   for (let i = 0; i < entries.length; i++) {
     const entry = entries[i]!;
     const callOrdinal = baseOrdinal + i;
-    const idempotencyKey = buildIdempotencyKey({
+    const keyInput = {
       ...scope,
-      granularity: "REQUEST",
+      granularity: "REQUEST" as const,
       operation: input.operation,
       attemptId: input.attemptId,
       generationId: input.generationId,
       segmentIndex: input.segmentIndex,
       providerResponseId: input.providerResponseId,
       callOrdinal,
+    };
+    const existing = await reuseStableEmission(keyInput, {
+      cognitiveWorkId: input.cognitiveWorkId,
+      segmentIndex: input.segmentIndex,
     });
+    if (existing) {
+      last = { inserted: false, id: existing.id };
+      continue;
+    }
     last = await recordProviderUsageObservation({
       ...observationCommon(input),
       inputTokens: entry.inputTokens,
@@ -730,11 +826,44 @@ async function recordPerRequestUsages(
       reasoningTokens: entry.reasoningTokens,
       providerRequests: 1,
       granularity: "REQUEST",
-      idempotencyKey,
+      idempotencyKey: buildIdempotencyKey(keyInput),
       limits: baseLimits,
       durationMs: null,
     });
   }
+  if (input.durationMs != null) {
+    const durationKey = {
+      ...scope,
+      granularity: "GENERATION_AGGREGATE" as const,
+      operation: input.operation,
+      attemptId: input.attemptId,
+      generationId: input.generationId,
+      segmentIndex: input.segmentIndex,
+      providerResponseId: input.providerResponseId,
+      callOrdinal: null,
+    };
+    const existingDuration = await reuseStableEmission(durationKey, {
+      cognitiveWorkId: input.cognitiveWorkId,
+      segmentIndex: input.segmentIndex,
+    });
+    if (!existingDuration) {
+      await recordProviderUsageObservation({
+        ...observationCommon(input),
+        inputTokens: null,
+        outputTokens: null,
+        totalTokens: null,
+        cachedInputTokens: null,
+        reasoningTokens: null,
+        providerRequests: null,
+        granularity: "GENERATION_AGGREGATE",
+        costCoverage: "UNKNOWN",
+        estimatedCostUsd: null,
+        idempotencyKey: buildIdempotencyKey(durationKey),
+        limits: uniqueLimits([...baseLimits, "GENERATION_DURATION_ONLY"]),
+        durationMs: input.durationMs,
+      });
+    }
+  }
   return last;
 }

@@ -792,7 +921,7 @@ export async function recordNoraProviderUsageFromRunResult(
   }

   const scope = idempotencyScope(input);
-  const idempotencyKey = buildIdempotencyKey({
+  const keyInput = {
     ...scope,
     granularity,
     operation: input.operation,
@@ -801,7 +930,12 @@ export async function recordNoraProviderUsageFromRunResult(
     segmentIndex: input.segmentIndex,
     providerResponseId: input.providerResponseId,
     callOrdinal: input.callOrdinal,
+  };
+  const existing = await reuseStableEmission(keyInput, {
+    cognitiveWorkId: input.cognitiveWorkId,
+    segmentIndex: input.segmentIndex,
   });
+  if (existing) return { inserted: false, id: existing.id };

   return recordProviderUsageObservation({
     ...observationCommon(input),
@@ -812,7 +946,7 @@ export async function recordNoraProviderUsageFromRunResult(
     reasoningTokens: snapshot.reasoningTokens,
     providerRequests: snapshot.providerRequests,
     granularity,
-    idempotencyKey,
+    idempotencyKey: buildIdempotencyKey(keyInput),
     limits: aggregateLimits,
   });
 }
@@ -850,12 +984,16 @@ async function recordNoraProviderUsageWithHttpCorrelationBody(
     return recordNoraProviderUsageFromRunResult(input);
   }

+  const incoming = input.correlationLimits ?? [];
   if (httpAttempts.length === 1) {
     const http = httpAttempts[0]!;
-    const correlationLimits = [httpAttemptLimitMarker(http.attemptId)];
-    if (sdkAttemptId && sdkAttemptId !== http.attemptId) {
-      correlationLimits.push(`SDK_ATTEMPT:${sdkAttemptId}`);
-    }
+    const correlationLimits = uniqueLimits([
+      ...incoming,
+      httpAttemptLimitMarker(http.attemptId),
+      ...(sdkAttemptId && sdkAttemptId !== http.attemptId
+        ? [`SDK_ATTEMPT:${sdkAttemptId}`]
+        : []),
+    ]);
     return recordNoraProviderUsageFromRunResult({
       ...input,
       attemptId: http.attemptId,
@@ -863,11 +1001,12 @@ async function recordNoraProviderUsageWithHttpCorrelationBody(
     });
   }

-  const correlationLimits = [
+  const correlationLimits = uniqueLimits([
+    ...incoming,
     "MULTI_HTTP_ATTEMPT_AGGREGATE",
     ...httpAttempts.map((h) => httpAttemptLimitMarker(h.attemptId)),
-  ];
-  if (sdkAttemptId) correlationLimits.push(`SDK_ATTEMPT:${sdkAttemptId}`);
+    ...(sdkAttemptId ? [`SDK_ATTEMPT:${sdkAttemptId}`] : []),
+  ]);

   const primary = await recordNoraProviderUsageFromRunResult({
     ...input,
@@ -878,16 +1017,21 @@ async function recordNoraProviderUsageWithHttpCorrelationBody(
   // Per-HTTP companion rows are correlation markers only — not billable request increments.
   for (let i = 0; i < httpAttempts.length; i++) {
     const http = httpAttempts[i]!;
-    const idempotencyKey = buildIdempotencyKey({
+    const keyInput = {
       ...scope,
-      granularity: "REQUEST",
+      granularity: "REQUEST" as const,
       operation: input.operation,
       attemptId: http.attemptId,
       generationId: input.generationId,
       segmentIndex: input.segmentIndex,
       providerResponseId: input.providerResponseId,
       callOrdinal: 900 + i,
+    };
+    const existing = await reuseStableEmission(keyInput, {
+      cognitiveWorkId: input.cognitiveWorkId,
+      segmentIndex: input.segmentIndex,
     });
+    if (existing) continue;
     await recordProviderUsageObservation({
       ...observationCommon(input),
       attemptId: http.attemptId,
@@ -901,13 +1045,14 @@ async function recordNoraProviderUsageWithHttpCorrelationBody(
       providerRequests: null,
       costCoverage: "PARTIAL",
       estimatedCostUsd: null,
-      idempotencyKey,
-      limits: [
+      idempotencyKey: buildIdempotencyKey(keyInput),
+      limits: uniqueLimits([
+        ...incoming,
         "HTTP_ATTEMPT_CORRELATION_ONLY",
         "HTTP_ATTEMPT_USAGE_UNKNOWN",
         httpAttemptLimitMarker(http.attemptId),
         ...(sdkAttemptId ? [`SDK_ATTEMPT:${sdkAttemptId}`] : []),
-      ],
+      ]),
     });
   }

diff --git a/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts b/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
index 2d18be8e..9e42c86b 100644
--- a/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
@@ -305,7 +305,9 @@ export function tokenTotalForRow(row: TokenRow): number | null {
 }

 export function aggregateEstimatedCost(rows: CostRow[]): MeasuredValue<number> {
-  const billable = filterBillableFinOpsRows(rows);
+  const billable = filterBillableFinOpsRows(rows).filter(
+    (row) => !row.limitsJson?.includes("GENERATION_DURATION_ONLY"),
+  );
   if (billable.length === 0) return { kind: "empty" };
   let sum = 0;
   let hasKnown = false;
@@ -341,7 +343,9 @@ export function aggregateEstimatedCost(rows: CostRow[]): MeasuredValue<number> {
 }

 export function aggregateTokenTotal(rows: TokenRow[]): MeasuredValue<number> {
-  const billable = filterBillableFinOpsRows(rows);
+  const billable = filterBillableFinOpsRows(rows).filter(
+    (row) => !row.limitsJson?.includes("GENERATION_DURATION_ONLY"),
+  );
   if (billable.length === 0) return { kind: "empty" };
   let sum = 0;
   let hasUnknown = false;
@@ -362,6 +366,174 @@ export function aggregateTokenTotal(rows: TokenRow[]): MeasuredValue<number> {
   return { kind: "known", value: sum };
 }

+export type FinOpsMeasureRow = {
+  segmentIndex?: number | null;
+  granularity?: string | null;
+  operation?: string | null;
+  generationId?: string | null;
+  inputTokens?: number | null;
+  outputTokens?: number | null;
+  cachedInputTokens?: number | null;
+  totalTokens?: number | null;
+  durationMs?: number | null;
+  providerRequests?: number | null;
+  costCoverage?: string | null;
+  estimatedCostUsd?: string | null;
+  limitsJson?: string[] | null;
+  createdAt?: Date | null;
+};
+
+function measuredNumericSum(
+  values: Array<number | null | undefined>,
+  unknownReason: string,
+): MeasuredValue<number> {
+  const present = values.filter((value): value is number => value != null && Number.isFinite(value));
+  if (present.length === 0) {
+    return values.length === 0
+      ? { kind: "empty" }
+      : { kind: "unknown", reason: unknownReason };
+  }
+  const value = present.reduce((sum, item) => sum + item, 0);
+  if (present.length < values.length) return { kind: "partial", value, note: unknownReason };
+  return { kind: "known", value };
+}
+
+function markerSumByGeneration(rows: FinOpsMeasureRow[], prefix: string): MeasuredValue<number> {
+  const byGeneration = new Map<string, number>();
+  rows.forEach((row, index) => {
+    const key = row.generationId?.trim() || `row-${index}`;
+    for (const limit of row.limitsJson ?? []) {
+      if (!limit.startsWith(prefix)) continue;
+      const value = Number(limit.slice(prefix.length));
+      if (!Number.isFinite(value)) continue;
+      byGeneration.set(key, Math.max(byGeneration.get(key) ?? 0, value));
+    }
+  });
+  if (byGeneration.size === 0) return { kind: "unknown", reason: "Compteur non observé" };
+  return {
+    kind: "known",
+    value: [...byGeneration.values()].reduce((sum, value) => sum + value, 0),
+  };
+}
+
+/** Projection of one work. An unattributed observation is not a segment. */
+export function projectFinOpsWorkMeasures(rows: FinOpsMeasureRow[]) {
+  const priced = filterBillableFinOpsRows(rows).filter(
+    (row) => !row.limitsJson?.includes("GENERATION_DURATION_ONLY"),
+  );
+  const detailedGenerations = new Set(
+    priced
+      .filter((row) => row.granularity === "REQUEST" && row.generationId)
+      .map((row) => row.generationId as string),
+  );
+  const tokenRows = priced.filter(
+    (row) =>
+      !(
+        row.granularity === "GENERATION_AGGREGATE" &&
+        row.generationId &&
+        detailedGenerations.has(row.generationId)
+      ),
+  );
+  const requestInputs = tokenRows.filter(
+    (row) => row.granularity === "REQUEST" && row.inputTokens != null,
+  );
+  const maxRequestInputTokens: MeasuredValue<number> = requestInputs.length
+    ? { kind: "known", value: Math.max(...requestInputs.map((row) => row.inputTokens ?? 0)) }
+    : tokenRows.some((row) => row.granularity === "GENERATION_AGGREGATE")
+      ? { kind: "unknown", reason: "Détail par requête absent" }
+      : { kind: "empty" };
+  const lastRequest = [...requestInputs].sort(
+    (a, b) => (a.createdAt?.getTime() ?? 0) - (b.createdAt?.getTime() ?? 0),
+  ).at(-1);
+  const durationRows = rows.filter(
+    (row) => row.limitsJson?.includes("GENERATION_DURATION_ONLY") && row.durationMs != null,
+  );
+  const hostedKnown = markerSumByGeneration(priced, "WEB_SEARCH_NUM_REQUESTS:");
+  const hostedUnverified = priced.some((row) =>
+    row.limitsJson?.includes("WEB_SEARCH_NUM_REQUESTS_UNVERIFIED"),
+  );
+  const hostedWebSearches: MeasuredValue<number> =
+    hostedKnown.kind === "known"
+      ? {
+          kind: hostedUnverified ? "partial" : "known",
+          value: hostedKnown.value,
+          note: hostedUnverified ? "Certaines recherches WEB ne sont pas quantifiées" : undefined,
+        }
+      : hostedUnverified
+        ? { kind: "unknown", reason: "Recherches WEB non quantifiées" }
+        : { kind: "empty" };
+  const cost = aggregateEstimatedCost(
+    tokenRows.map((row) => ({
+      estimatedCostUsd: row.estimatedCostUsd ?? null,
+      costCoverage: row.costCoverage ?? "UNKNOWN",
+      limitsJson: row.limitsJson,
+    })),
+  );
+  const webFeesUndetermined = priced.some((row) =>
+    row.limitsJson?.includes("WEB_SEARCH_FEE_NOT_IN_TOKEN_TARIFF"),
+  );
+  const coverageLabel = webFeesUndetermined
+    ? "Couverture partielle. Frais WEB non déterminés."
+    : cost.kind === "known"
+      ? "Estimation connue"
+      : cost.kind === "partial"
+        ? "Couverture partielle"
+        : cost.kind === "unknown"
+          ? "Estimation indisponible"
+          : "Aucune observation";
+  return {
+    identifiedSegments: new Set(
+      priced.map((row) => row.segmentIndex).filter((index): index is number => index != null),
+    ).size,
+    unattributedObservations: priced.filter((row) => row.segmentIndex == null).length,
+    inputTokens: measuredNumericSum(
+      tokenRows.map((row) => row.inputTokens),
+      "Entrée partiellement recensée",
+    ),
+    outputTokens: measuredNumericSum(
+      tokenRows.map((row) => row.outputTokens),
+      "Sortie partiellement recensée",
+    ),
+    cachedInputTokens: measuredNumericSum(
+      tokenRows.map((row) => row.cachedInputTokens),
+      "Cache non observé",
+    ),
+    maxRequestInputTokens,
+    lastRequestInputTokens:
+      lastRequest?.inputTokens != null
+        ? { kind: "known" as const, value: lastRequest.inputTokens }
+        : maxRequestInputTokens.kind === "unknown"
+          ? maxRequestInputTokens
+          : { kind: "empty" as const },
+    generationDurationMs: durationRows.length
+      ? {
+          kind: "known" as const,
+          value: durationRows.reduce((sum, row) => sum + (row.durationMs ?? 0), 0),
+        }
+      : { kind: "unknown" as const, reason: "Durée de génération non observée" },
+    coverageLabel,
+    webFeesUndetermined,
+    cost,
+    tokens: aggregateTokenTotal(
+      tokenRows.map((row) => ({
+        totalTokens: row.totalTokens ?? null,
+        inputTokens: row.inputTokens ?? null,
+        outputTokens: row.outputTokens ?? null,
+        limitsJson: row.limitsJson,
+      })),
+    ),
+    operations: {
+      webSearches: markerSumByGeneration(priced, "TOOL_WEB_SEARCH:"),
+      webOpens: markerSumByGeneration(priced, "TOOL_WEB_OPEN:"),
+      webReads: markerSumByGeneration(priced, "TOOL_WEB_READ:"),
+      webReuses: markerSumByGeneration(priced, "TOOL_WEB_REUSE:"),
+      gitReads: markerSumByGeneration(priced, "TOOL_GIT_READ:"),
+      internalReads: markerSumByGeneration(priced, "TOOL_INTERNAL_READ:"),
+      hostedWebSearches,
+    },
+  };
+}
+
 /**
  * Observation coverage: share of *recorded* provider requests that have *some*
  * cost observation (KNOWN or PARTIAL). PARTIAL still counts as observed — not as
diff --git a/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts b/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
index 68e502e5..52d87e2c 100644
--- a/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
@@ -16,6 +16,7 @@ import {
   effectiveFinOpsProjectId,
   effectiveFinOpsProjectIdForWork,
   filterBillableFinOpsRows,
+  projectFinOpsWorkMeasures,
   finOpsConfirmedValueLabel,
   finOpsModelDisplayLabel,
   isFinOpsWorkAttributionConflict,
@@ -816,6 +817,7 @@ export type FinOpsWorkDetailDto = {
     providerRequests: MeasuredValue<number>;
     segmentCount: MeasuredValue<number>;
   };
+  measures: ReturnType<typeof projectFinOpsWorkMeasures>;
   segments: FinOpsWorkSegment[];
   timeline: Array<{
     id: string;
@@ -891,8 +893,7 @@ export async function loadFinOpsWorkDetail(
     list.push(r);
     bySegment.set(r.segmentIndex, list);
   }
-  if (unattributed.length > 0) bySegment.set(-1, unattributed);
-
+  const measures = projectFinOpsWorkMeasures(billableRows);
   const segments: FinOpsWorkSegment[] = [...bySegment.entries()]
     .sort(([a], [b]) => a - b)
     .map(([segmentIndex, slice]) => {
@@ -926,11 +927,13 @@ export async function loadFinOpsWorkDetail(
         : { kind: "unknown", reason: "Requêtes non observées" };

   const segmentCount: MeasuredValue<number> =
-    segments.length > 0
-      ? { kind: "known", value: segments.length }
-      : billableRows.length > 0
+    measures.identifiedSegments > 0
+      ? { kind: "known", value: measures.identifiedSegments }
+      : measures.unattributedObservations > 0
         ? { kind: "unknown", reason: "Segments non délimités" }
-        : { kind: "empty" };
+        : billableRows.length > 0
+          ? { kind: "empty" }
+          : { kind: "empty" };

   return {
     cognitiveWorkId: work.id,
@@ -944,6 +947,10 @@ export async function loadFinOpsWorkDetail(
       providerRequests,
       segmentCount,
     },
+    measures: {
+      ...measures,
+      unattributedObservations: unattributed.length,
+    },
     segments,
     timeline: billableRows.map((r) => ({
       id: r.id,
diff --git a/projects/sfia-studio-next/web/tests/integration/finops-probe-attribution.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/finops-probe-attribution.pg.test.ts
index cf6f3c2c..86c171b4 100644
--- a/projects/sfia-studio-next/web/tests/integration/finops-probe-attribution.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/finops-probe-attribution.pg.test.ts
@@ -24,10 +24,11 @@ import {
   failNextProbeClaimReadForTests,
   PROBE_CLAIM_GRACE_MS,
   probeUsageClaimHeld,
+  recordNoraProviderUsageFromRunResult,
   recordNoraProviderUsageWithHttpCorrelation,
   recordProviderUsageObservation,
 } from "@/domains/conversation/usage-accounting";
-import { loadFinOpsSummary, loadFinOpsWorks } from "@/domains/finops/usage-read-service";
+import { loadFinOpsSummary, loadFinOpsWorkDetail, loadFinOpsWorks } from "@/domains/finops/usage-read-service";

 async function seedPilot() {
   const pilotId = newId("pilot");
@@ -686,4 +687,194 @@ describe("FinOps probe attribution (PG)", () => {
       await pgSql`DELETE FROM cognitive_works WHERE id = ANY(${[workCompanion, workMixed, workUnknown]})`;
     }
   });
+
+  it("attaches a probe and two child web searches once, then keeps the partial cost", async () => {
+    const parentGeneration = newId("gen");
+    const firstChild = newId("web");
+    const secondChild = newId("web");
+    const workId = newId("cgw");
+    await db.insert(cognitiveWorks).values({
+      id: workId,
+      ownerPilotId: pilotId,
+      preparationId,
+      projectId: projectA,
+      status: "OPEN",
+      objective: "filiation web",
+      revision: 1,
+    });
+    const marker = `PARENT_GENERATION:${parentGeneration}`;
+    const parentKey = buildIdempotencyKey({
+      lane: "DEV",
+      granularity: "REQUEST",
+      projectId: projectA,
+      preparationId,
+      cognitiveWorkId: null,
+      operation: "nora.generate_reply",
+      generationId: parentGeneration,
+      attemptId: "parent-attempt",
+      callOrdinal: 0,
+    });
+    await recordProviderUsageObservation({
+      ownerPilotId: pilotId,
+      preparationId,
+      projectId: projectA,
+      conversationId: null,
+      turnId: null,
+      generationId: parentGeneration,
+      operation: "nora.generate_reply",
+      attemptId: "parent-attempt",
+      cognitiveWorkId: null,
+      modelRequested: "gpt-test",
+      inputTokens: 10_000,
+      outputTokens: 100,
+      totalTokens: 10_100,
+      cachedInputTokens: 0,
+      providerRequests: 1,
+      estimatedCostUsd: 0.1,
+      costCoverage: "KNOWN",
+      status: "succeeded",
+      granularity: "REQUEST",
+      idempotencyKey: parentKey,
+      lane: "DEV",
+      limits: ["TOOL_WEB_SEARCH:2"],
+      durationMs: 2500,
+    });
+    for (const [generationId, ordinal] of [
+      [firstChild, 0],
+      [secondChild, 1],
+    ] as const) {
+      await recordProviderUsageObservation({
+        ownerPilotId: pilotId,
+        preparationId,
+        projectId: projectA,
+      conversationId: null,
+      turnId: null,
+        generationId,
+        operation: "public_web.isolated_search",
+        attemptId: `web-attempt-${ordinal}`,
+        cognitiveWorkId: null,
+        modelRequested: "terra",
+        inputTokens: 100,
+        outputTokens: 10,
+        totalTokens: 110,
+        providerRequests: 1,
+        estimatedCostUsd: 0.025,
+        costCoverage: "KNOWN",
+        status: "succeeded",
+        granularity: "REQUEST",
+        idempotencyKey: buildIdempotencyKey({
+          granularity: "REQUEST",
+          projectId: projectA,
+          preparationId,
+          cognitiveWorkId: null,
+          operation: "public_web.isolated_search",
+          generationId,
+          attemptId: `web-attempt-${ordinal}`,
+          callOrdinal: 0,
+        }),
+        lane: "DEV",
+        limits: [marker, "WEB_SEARCH_FEE_NOT_IN_TOKEN_TARIFF", "WEB_SEARCH_NUM_REQUESTS_UNVERIFIED"],
+      });
+    }
+    const lateChild = newId("web");
+    const attached = await attributeConsumedProbeUsage({
+      generationId: parentGeneration,
+      ownerPilotId: pilotId,
+      preparationId,
+      projectId: projectA,
+      conversationId: null,
+      turnId: null,
+      cognitiveWorkId: workId,
+      segmentIndex: 4,
+    });
+    expect(attached.refused).toBe(false);
+    expect(attached.updated).toBe(3);
+    await recordProviderUsageObservation({
+      ownerPilotId: pilotId,
+      preparationId,
+      projectId: projectA,
+      conversationId: null,
+      turnId: null,
+      generationId: lateChild,
+      operation: "public_web.isolated_search",
+      attemptId: "web-attempt-late",
+      cognitiveWorkId: null,
+      inputTokens: 50,
+      outputTokens: 5,
+      totalTokens: 55,
+      providerRequests: 1,
+      estimatedCostUsd: 0.01,
+      costCoverage: "KNOWN",
+      status: "succeeded",
+      granularity: "REQUEST",
+      idempotencyKey: buildIdempotencyKey({
+        granularity: "REQUEST",
+        projectId: projectA,
+        preparationId,
+        cognitiveWorkId: null,
+        operation: "public_web.isolated_search",
+        generationId: lateChild,
+        attemptId: "web-attempt-late",
+        callOrdinal: 0,
+      }),
+      lane: "DEV",
+      limits: [marker, "WEB_SEARCH_FEE_NOT_IN_TOKEN_TARIFF"],
+    });
+    const late = await attributeConsumedProbeUsage({
+      generationId: parentGeneration,
+      ownerPilotId: pilotId,
+      preparationId,
+      projectId: projectA,
+      conversationId: null,
+      turnId: null,
+      cognitiveWorkId: workId,
+      segmentIndex: 4,
+    });
+    expect(late.updated).toBe(1);
+    const replay = await recordNoraProviderUsageFromRunResult({
+      runResult: {
+        usage: { inputTokens: 10_000, outputTokens: 100, totalTokens: 10_100, requests: 1 },
+      },
+      status: "succeeded",
+      operation: "nora.generate_reply",
+      attemptId: "parent-attempt",
+      generationId: parentGeneration,
+      ownerPilotId: pilotId,
+      preparationId,
+      projectId: projectA,
+      cognitiveWorkId: workId,
+      segmentIndex: 4,
+      callOrdinal: 0,
+    });
+    expect(replay.inserted).toBe(false);
+    const stored = await db
+      .select()
+      .from(providerUsageObservations)
+      .where(eq(providerUsageObservations.cognitiveWorkId, workId));
+    expect(stored).toHaveLength(4);
+    expect(stored.every((row) => row.segmentIndex === 4)).toBe(true);
+    expect(stored.every((row) => (row.limitsJson ?? []).includes(marker) || row.generationId === parentGeneration)).toBe(true);
+    const detail = await loadFinOpsWorkDetail(pilotId, workId);
+    expect(detail.kpis.segmentCount).toMatchObject({ kind: "known", value: 1 });
+    expect(detail.measures.unattributedObservations).toBe(0);
+    expect(detail.measures.coverageLabel).toContain("Frais WEB non déterminés");
+    expect(detail.kpis.estimatedCostUsd.kind).toBe("partial");
+    if (detail.kpis.estimatedCostUsd.kind === "partial") {
+      expect(detail.kpis.estimatedCostUsd.value).toBeCloseTo(0.16);
+    }
+    const foreign = await attributeConsumedProbeUsage({
+      generationId: parentGeneration,
+      ownerPilotId: pilotId,
+      preparationId,
+      projectId: projectB,
+      conversationId: null,
+      turnId: null,
+      cognitiveWorkId: workOther,
+      segmentIndex: 0,
+    });
+    expect(foreign.refused).toBe(true);
+    await pgSql`DELETE FROM provider_usage_observations WHERE cognitive_work_id = ${workId}`;
+    await pgSql`DELETE FROM cognitive_works WHERE id = ${workId}`;
+    await remember(parentGeneration);
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/consultation-evidence-integration.test.ts b/projects/sfia-studio-next/web/tests/unit/consultation-evidence-integration.test.ts
index b00d738e..7ed47376 100644
--- a/projects/sfia-studio-next/web/tests/unit/consultation-evidence-integration.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/consultation-evidence-integration.test.ts
@@ -208,7 +208,7 @@ describe("consultation evidence reaches the producers", () => {
       attestedDiscoveredUrls: [URL],
       finops,
     });
-    const open = tools.find((tool) => tool.name === "public_web_open_page") as {
+    const open = tools.find((tool) => tool.name === "public_web_open_page") as unknown as {
       invoke: (ctx: unknown, raw: string) => Promise<{ status: string; limits?: string[] }>;
     };
     await open.invoke(undefined, JSON.stringify({ url: URL }));
@@ -281,4 +281,81 @@ describe("consultation evidence reaches the producers", () => {
       cognitiveProgressFingerprint({ ...createEmptyInvestigation("x"), sources: once }),
     );
   });
+
+  it("covers two files of one repository and refuses another repository, version or case", () => {
+    const userText = ["docs/alpha/readme.md", "docs/beta/readme.md"].join("\n");
+    const prior = createEmptyInvestigation(userText);
+    prior.investigationMode = "EXHAUSTIVE";
+    const covered = mergeInvestigationFromReply(
+      prior,
+      {
+        content: "Les deux fichiers sont lus.",
+        status: "COMPLETE",
+        qualification: {
+          status: "READY",
+          investigationMode: "EXHAUSTIVE",
+          workDisposition: "COMPLETE",
+          investigationSufficiency: "SUFFICIENT",
+          goal: "Lire les deux fichiers",
+          desiredOutcome: "Les deux fichiers sont couverts",
+          remainingWorkItems: [],
+        },
+        observedToolSources: [
+          { kind: "GIT", ref: "git-file:org/repo:docs/alpha/readme.md@new", coverage: "CONSULTED", versionOrSha: "new" },
+          { kind: "GIT", ref: "git-file:org/repo:docs/beta/readme.md@new", coverage: "CONSULTED", versionOrSha: "new" },
+        ],
+      } as never,
+      userText,
+    );
+    expect(covered.inventoryExamined).toBe(2);
+    expect(covered.remainingWork.some((item) => /couverture périmètre/i.test(item))).toBe(false);
+    expect(coverageForListedKey("docs/alpha/readme.md", [
+      { kind: "GIT", ref: "git-file:org/other:docs/alpha/readme.md@new", coverage: "CONSULTED", versionOrSha: "new" },
+      { kind: "GIT", ref: "git-file:org/repo:docs/alpha/readme.md@new", coverage: "CONSULTED", versionOrSha: "new" },
+    ])).toBeUndefined();
+    expect(coverageForListedKey("GIT\norg/repo\ndocs/alpha/readme.md\nnew", [
+      { kind: "GIT", ref: "git-file:org/repo:docs/alpha/readme.md@old", coverage: "CONSULTED", versionOrSha: "old" },
+    ])).toBeUndefined();
+    expect(coverageForListedKey("docs/Alpha/readme.md", [
+      { kind: "GIT", ref: "git-file:org/repo:docs/alpha/readme.md@new", coverage: "CONSULTED", versionOrSha: "new" },
+    ])).toBeUndefined();
+    expect(coverageForListedKey("docs/ambiguous.md", [
+      { kind: "GIT", ref: "git-file:org/a:docs/ambiguous.md@1", coverage: "CONSULTED", versionOrSha: "1" },
+      { kind: "GIT", ref: "git-file:org/b:docs/ambiguous.md@1", coverage: "CONSULTED", versionOrSha: "1" },
+    ])).toBeUndefined();
+  });
+
+  it("does not return a stored page after a later restriction", async () => {
+    const previous = process.env.SFIA_WEB_SEARCH_ENABLED;
+    process.env.SFIA_WEB_SEARCH_ENABLED = "1";
+    delete process.env.SFIA_WEB_SEARCH_LIVE;
+    const journal = createToolSourceJournal();
+    const tools = await buildPublicWebFrontierTools({
+      budget: { remainingCalls: 4, remainingChars: 8000 },
+      sourceJournal: journal,
+      attestedDiscoveredUrls: [URL],
+      finops: { cognitiveWorkId: "cgw_restrict", projectId: "proj", ownerPilotId: "pilot" },
+    });
+    const open = tools.find((tool) => tool.name === "public_web_open_page") as unknown as {
+      invoke: (ctx: unknown, raw: string) => Promise<{ status: string }>;
+    };
+    const read = tools.find((tool) => tool.name === "public_web_read_more") as unknown as {
+      invoke: (ctx: unknown, raw: string) => Promise<{ status: string; excerpt?: string; limits?: string[] }>;
+    };
+    await open.invoke(undefined, JSON.stringify({ url: URL }));
+    journal.entries = mergeSourceObservations(journal.entries, {
+      kind: "WEB",
+      ref: URL,
+      coverage: "DENIED",
+      notes: "SOURCE_RESTRICTION",
+    });
+    const readsBefore = journal.operations.webRead;
+    const refused = await read.invoke(undefined, JSON.stringify({ url: URL, from: 0, maxChars: 400 }));
+    expect(refused.status).toBe("DENIED");
+    expect(refused.limits).toContain("SOURCE_RESTRICTION_CURRENT");
+    expect(refused.excerpt ?? "").toBe("");
+    expect(journal.operations.webRead).toBe(readsBefore);
+    if (previous === undefined) delete process.env.SFIA_WEB_SEARCH_ENABLED;
+    else process.env.SFIA_WEB_SEARCH_ENABLED = previous;
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/finops-observability-finalization.test.ts b/projects/sfia-studio-next/web/tests/unit/finops-observability-finalization.test.ts
new file mode 100644
index 00000000..5ca68bae
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/finops-observability-finalization.test.ts
@@ -0,0 +1,130 @@
+import { describe, expect, it } from "vitest";
+import { projectFinOpsWorkMeasures } from "@/domains/finops/usage-projection";
+
+describe("FinOps work measures", () => {
+  it("keeps cumulative input distinct from the largest request and does not invent a segment", () => {
+    const measures = projectFinOpsWorkMeasures([
+      {
+        generationId: "nora-1",
+        granularity: "REQUEST",
+        operation: "nora.generate_reply",
+        segmentIndex: 0,
+        inputTokens: 10_000,
+        outputTokens: 100,
+        cachedInputTokens: 1_000,
+        totalTokens: 10_100,
+        providerRequests: 1,
+        costCoverage: "KNOWN",
+        estimatedCostUsd: "0.10",
+        createdAt: new Date("2026-12-03T10:00:00Z"),
+        limitsJson: ["TOOL_WEB_SEARCH:1", "TOOL_GIT_READ:1", "TOOL_INTERNAL_READ:0"],
+      },
+      {
+        generationId: "nora-1",
+        granularity: "REQUEST",
+        operation: "nora.generate_reply",
+        segmentIndex: 0,
+        inputTokens: 20_000,
+        outputTokens: 100,
+        cachedInputTokens: 0,
+        totalTokens: 20_100,
+        providerRequests: 1,
+        costCoverage: "KNOWN",
+        estimatedCostUsd: "0.00",
+        createdAt: new Date("2026-12-03T10:01:00Z"),
+        limitsJson: ["TOOL_WEB_SEARCH:1", "TOOL_GIT_READ:1", "TOOL_INTERNAL_READ:0"],
+      },
+      {
+        generationId: "nora-1",
+        granularity: "REQUEST",
+        operation: "nora.generate_reply",
+        segmentIndex: 1,
+        inputTokens: 30_000,
+        outputTokens: 100,
+        cachedInputTokens: 0,
+        totalTokens: 30_100,
+        providerRequests: 1,
+        costCoverage: "KNOWN",
+        estimatedCostUsd: "0.00",
+        createdAt: new Date("2026-12-03T10:02:00Z"),
+        limitsJson: ["TOOL_WEB_SEARCH:1", "TOOL_GIT_READ:1", "TOOL_INTERNAL_READ:0"],
+      },
+      {
+        generationId: "nora-1",
+        granularity: "GENERATION_AGGREGATE",
+        operation: "nora.generate_reply",
+        segmentIndex: null,
+        durationMs: 4_000,
+        inputTokens: null,
+        outputTokens: null,
+        totalTokens: null,
+        costCoverage: "UNKNOWN",
+        estimatedCostUsd: null,
+        limitsJson: ["GENERATION_DURATION_ONLY"],
+      },
+      {
+        generationId: "web-1",
+        granularity: "REQUEST",
+        operation: "public_web.isolated_search",
+        segmentIndex: null,
+        inputTokens: 500,
+        outputTokens: 50,
+        totalTokens: 550,
+        providerRequests: 1,
+        costCoverage: "PARTIAL",
+        estimatedCostUsd: "0.05",
+        limitsJson: [
+          "WEB_SEARCH_FEE_NOT_IN_TOKEN_TARIFF",
+          "WEB_SEARCH_NUM_REQUESTS_UNVERIFIED",
+        ],
+      },
+      {
+        generationId: "web-2",
+        granularity: "REQUEST",
+        operation: "public_web.isolated_search",
+        segmentIndex: null,
+        inputTokens: null,
+        outputTokens: null,
+        totalTokens: null,
+        providerRequests: null,
+        costCoverage: "UNKNOWN",
+        estimatedCostUsd: null,
+        limitsJson: ["HTTP_ATTEMPT_CORRELATION_ONLY"],
+      },
+    ]);
+    expect(measures.identifiedSegments).toBe(2);
+    expect(measures.unattributedObservations).toBe(1);
+    expect(measures.inputTokens).toMatchObject({ kind: "known", value: 60_500 });
+    expect(measures.maxRequestInputTokens).toMatchObject({ kind: "known", value: 30_000 });
+    expect(measures.lastRequestInputTokens).toMatchObject({ kind: "known", value: 30_000 });
+    expect(measures.generationDurationMs).toMatchObject({ kind: "known", value: 4_000 });
+    expect(measures.operations.webSearches).toMatchObject({ kind: "known", value: 1 });
+    expect(measures.operations.gitReads).toMatchObject({ kind: "known", value: 1 });
+    expect(measures.operations.internalReads).toMatchObject({ kind: "known", value: 0 });
+    expect(measures.operations.hostedWebSearches.kind).toBe("unknown");
+    expect(measures.cost.kind).toBe("partial");
+    if (measures.cost.kind === "partial") expect(measures.cost.value).toBeCloseTo(0.15);
+    expect(measures.coverageLabel).toContain("Frais WEB non déterminés");
+    expect(measures.tokens.kind === "known" || measures.tokens.kind === "partial").toBe(true);
+  });
+
+  it("does not turn an absent maximum into zero when only an aggregate exists", () => {
+    const measures = projectFinOpsWorkMeasures([
+      {
+        generationId: "agg",
+        granularity: "GENERATION_AGGREGATE",
+        segmentIndex: 3,
+        inputTokens: 60_000,
+        outputTokens: 300,
+        totalTokens: 60_300,
+        costCoverage: "KNOWN",
+        estimatedCostUsd: "0.10",
+        limitsJson: ["PER_REQUEST_USAGE_UNAVAILABLE"],
+      },
+    ]);
+    expect(measures.maxRequestInputTokens.kind).toBe("unknown");
+    expect(measures.inputTokens).toMatchObject({ kind: "known", value: 60_000 });
+    expect(measures.identifiedSegments).toBe(1);
+    expect(measures.unattributedObservations).toBe(0);
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-public-web-frontier.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-public-web-frontier.test.ts
index 96870480..f233bdd9 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-public-web-frontier.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-public-web-frontier.test.ts
@@ -294,7 +294,7 @@ describe("ordinary public search", () => {
     expect(__getPublicWebOutboundLogForTests()).toHaveLength(0);
   });

-  it("keeps a search snippet and does not reopen a page already read", async () => {
+  it("keeps a search snippet and does not treat a later journal note as an open session", async () => {
     process.env.SFIA_WEB_SEARCH_ENABLED = "1";
     process.env.SFIA_WEB_SEARCH_LIVE = "0";
     const { buildPublicWebFrontierTools } = await import(
@@ -338,8 +338,8 @@ describe("ordinary public search", () => {
       undefined,
       JSON.stringify({ url: "https://nodejs.org/en/download/current/" }),
     );
-    expect(again.limits).toContain("ALREADY_OBSERVED");
-    expect(again.excerpt).toMatch(/LTS until 2027/);
+    expect(again.limits).toContain("URL_NOT_IN_AUTHORIZED_DISCOVERY");
+    expect(again.excerpt ?? "").toBe("");
     expect(__getPublicWebOutboundLogForTests().some((row) => row.action === "open")).toBe(
       false,
     );
