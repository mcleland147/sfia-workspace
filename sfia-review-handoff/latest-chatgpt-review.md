# Review Pack Full — finalisation A/B/C et livraison DEV

Date : 07/12/2026, 05:25 Europe/Paris
Cycle : 8 — Delivery / implémentation
Profil : Critical
Typologie : INC
Programme : SFIA Studio Next
Autorité : Morris
Réalisation : Cursor

Verdict : READY FOR MORRIS DEV QUALIFICATION — WITH RESERVES

NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
Macro-lot 1 non reçu. Axe D non corrigé. Macro-lot 2 non ouvert. N06 non autorisé. Aucune PR. Aucun merge.

## Arbitrage Morris — axe D

DEFERRED BY MORRIS — NO BUILD GO.

La restitution conversationnelle de Nora face aux résultats applicatifs de Studio est un chantier transverse, après les deux macro-lots de réserves N05. Ce cycle n'a pas modifié la finalisation, la continuation cognitive, l'ordre d'admission, ni les projections d'activité. `versionWritten: false` et la corrélation des activités déjà livrés dans `aa24112b` sont conservés. Les tests d'activité passent. Une contradiction conversationnelle peut encore être observée. Elle n'est ni corrigée ni acceptée.

Trajectoire : qualification du macro-lot 1, puis macro-lot 2, puis chantier transverse Nora / Studio sous mandat distinct.

## Git Truth Check

Workspace de construction : `/Users/morris/Projects/sfia-wt-next-contract-reliability`
Branche : `fix/next-contract-reliability-experience`
Base : `aa24112b81ceb8a0d978cb02ed8b76b233e89721`
Candidat : `1f803c0a212cad446e86c9371eda27db3845421d`
Parent vérifié : `aa24112b81ceb8a0d978cb02ed8b76b233e89721`
Arbre : `649530a33d6b9564531f1d7ab22b95ac78f4c1ad`
Arbre web : `3a775e1d7ed5784de9d6bfe34c710d74239522c2`
Arbre web/src : `31454065b09d3a75ea940b6d51840906ce1b7e2e`
Distant : le même SHA, fast-forward `aa24112b..1f803c0a`

Non déplacés : `origin/main` `48314eb3`, RECETTE `d7308336`, docs `62139df0`, handoff d'entrée `867a2d68`.

État initial propre. Aucun reset, stash, rebase ou merge.

## Environnements

Avant :
DEV processus 48688, répertoire du worktree de réalisation, build `TDo1EShahf-uUA7U2Rbd7`, SHA de démarrage `8180a721`, port 3100.
RECETTE processus 49313, build `9wEaE4oJwCrvn1ofMhYSS`, SHA `d7308336`, port 3200.

Build isolé dans le worktree détaché `/Users/morris/Projects/sfia-wt-next-dev-1f803c0a`, sans toucher le `.next` servi. `next build` exit 0. Nouveau BUILD_ID `U2vGdXMIPBxyi05vkIOog`. L'ancien build `TDo1EShahf-uUA7U2Rbd7` est resté dans le worktree de réalisation.

Après :
DEV processus 91378.
Répertoire : `/Users/morris/Projects/sfia-wt-next-dev-1f803c0a/projects/sfia-studio-next/web`
HEAD de ce worktree : `1f803c0a212cad446e86c9371eda27db3845421d`
BUILD_ID : `U2vGdXMIPBxyi05vkIOog`
SHA transmis au démarrage : `1f803c0a212cad446e86c9371eda27db3845421d`
Port 3100. Login 200. Portefeuille non authentifié 401.
Configuration DEV reprise du fichier d'environnement existant, sans modification des modes Nora, Cursor ou Git.
Base `sfia_next_dev`, port 5433. Table `technical_contracts` présente. Aucune migration.

RECETTE après : processus 49313, login 200. Non arrêtée, non reconstruite.

Rollback DEV : arrêter 91378, relancer `next start` depuis `/Users/morris/Projects/sfia-wt-next-contract-reliability/projects/sfia-studio-next/web`, build `TDo1EShahf-uUA7U2Rbd7`, SHA `8180a721`, même fichier d'environnement. Aucune restauration de base.

ENV ROUTING COMPLETE.

## Causes traitées

L'index de contexte, même porté à 24 titres, n'était pas une consultation. Aucun outil de lecture ordinaire n'existait en dehors de `read_authorized_contract`, réservé au contexte D8 d'une tentative autorisée.

`unchanged_applicable` filtrait par clé ou par préparation avant la résolution `contractId` vers `contractKey`. Un id valide parmi plusieurs contrats pouvait rester non identifié.

La phrase Git « la restitution est publiée dans ce dépôt » présentait une publication pour une mission qui ne la déclare pas.

## Corrections

`list_project_contracts` pagine les contrats du Pilote et du projet. Une page indique le total et le reste. `read_project_contract` lit une version par id, ou la version courante par clé, ou une version historique demandée. Au-dessus du budget, la lecture répond PARTIAL sans extrait silencieux et indique les parties demandables. Ces outils n'écrivent rien. Ils ne remplacent pas la lecture D8.

La résolution d'identité est unique et précède aussi la confirmation sans nouvelle version. Un id historique désigne la ligne logique. La confirmation renvoie la version courante. La version historique reste lisible et n'est pas écrasée.

L'index du tour reste court et dit qu'il n'est pas le registre. La consigne existante indique ces lectures avant une révision dont le texte n'est pas déjà connu. Aucune investigation n'est obligatoire. Aucune nouvelle série de consignes.

Le libellé Git distingue besoin, consultation, modification déclarée, opération autorisable et absence de dépôt. Une absence n'est pas une révocation. `publicationOps` et les chaînes `COMMON_RESTITUTION_OBLIGATIONS` ne changent pas.

## Audit de la rubrique 5

Les constantes canoniques restent comparées par `obligationsMatchCanonical`. Les changer invaliderait les contrats déjà enregistrés. Elles ne sont pas réécrites. Le collecteur D8 et les droits au point d'effet ne sont pas modifiés. R24 et le macro-lot 2 restent ouverts.

| Information | Producteur | Consommateur | Utilité | Problème | Correction | Protection |
|---|---|---|---|---|---|---|
| Critères d'acceptation | Nora | Pilote, transmission, Cursor | Mission | Déjà au premier niveau | Conservés | Corps transmis |
| Preuves attendues | Nora | Pilote, transmission | Mission | Déjà au premier niveau | Conservées | Corps transmis |
| Sources consultées | Nora, journal du tour | Rubrique et instruction | Distinguer une lecture d'une obligation | Phrase dans le volet | Conservée, paragraphes | Pas une restriction |
| Sources nécessaires | Nora, `volets.realizationSources` | Pilote, transmission | Ce que Cursor doit pouvoir lire | Répétées dans la phrase et la liste | La liste porte les références ; la phrase ne les répète plus sur les nouveaux contrats | Tableau optionnel, historiques intacts |
| Rapport SDK | Studio, texte canonique v1 | Collecteur, empreinte, détail | Résultat de réalisation | Texte long et générique | Reste dans Détails techniques | Chaîne canonique inchangée |
| Review Handoff produit | Studio, texte canonique v1 | Collecteur, revue de mission | Revue proportionnée | Distinct du handoff SFIA | Reste dans le détail | Chaîne canonique inchangée |
| Productions Git | Studio, texte canonique v1 | Collecteur, Git autorisé | Productions versionnables | Pouvait être lu comme une autorisation | Résumé Git séparé ; texte canonique dans le détail | `publicationOps` inchangé |
| Format et manifeste | `restitution-format` v1 | Collecteur, détail | Schéma machine | Méthode, pas la mission | Consultable, pas au premier niveau | Version v1 inchangée |
| Destination Git | Studio selon le rattachement | Libellé Pilote | Fait de dépôt | « publiée » même sans mutation | Libellé selon l'effet réel | Pas un changement d'autorité |
| Opérations autorisables | `applyCommonRestitution` | Ligne d'opérations | Possibilité, pas un feu vert | Déjà distinguées | Phrase conservée | Non exécutées d'office |
| Permissions | Nora déclare, Studio n'accorde pas | Rubrique 3 | Besoin, pas un droit | Inchangé | Aucune | Droit au point d'effet hors cycle |
| Identité et empreinte | Studio | Rubrique 6, transmission | Intégrité | Inchangé | Aucune | Empreintes historiques non recalculées |

Fond canonique : non modifié. Présentation : synthèse des trois restitutions et libellé Git corrigé. Aucun STOP de format : la rationalisation tient dans la projection.

## Fichier créé

`web/src/domains/conversation/contract-read-tools.ts` — découverte et lecture read-only. Le diff complet suit.

## Preuves

Répertoire `projects/sfia-studio-next/web`. Base de test réécrite vers `sfia_next_e2e` depuis le lane DEV, port 5433. Port 5434 non utilisé.

- `vitest` des suites de lecture, bridge, activité, fondation documentaire, production native et continuité : 69 tests, exit 0.
- Le nouveau scénario crée 21 contrats, pagine au-delà de 20, lit le contrat hors de la première page, révise le premier, relit sa version 1, confirme la version 2 sans nouvelle écriture, et refuse un id associé à une autre clé.
- `tsc -p tsconfig.continuous-integration.json --noEmit`, exit 0.
- `next build` dans le worktree isolé, exit 0. Avertissements de lint historiques, non traités.
- `git diff --check` sans écart avant commit.

Non exécuté : dispatch Cursor, publication Git métier, rejeu naturel, macro-lot 2, C6. Figma vivant non ouvert. REVIEW INCONCLUSIVE — RUNTIME SCREENSHOT REQUIRED pour une conformité Figma. Les captures du runtime servi existent pour la fixture synthétique `12.02`, pas pour le projet de Morris.

## Captures du runtime servi

Fixture `http://127.0.0.1:3100/dev/ml5-page12-visual/12.02`, build `U2vGdXMIPBxyi05vkIOog`.

Rubrique 2 : le périmètre de la fixture est une phrase ; les exclusions sont une liste distincte.
Rubrique 4 : conditions d'arrêt, risques et réversibilité séparés ; le texte canonique est replié.
Rubrique 5 : critères, preuves et sources au premier niveau ; la phrase des trois restitutions ; le détail technique replié contient le rapport SDK, le Review Handoff et les productions Git. Cette fixture n'a pas les obligations canoniques, donc ces lignes disent qu'elles ne sont pas au contrat.
Instruction : liste numérotée visible.

Ce n'est pas le projet de qualification de Morris. Aucune mutation.

## Retests Morris

Projet existant, sans ajouter d'identifiant dans la phrase :

« Concernant notre composant de vérification des habilitations, j'aimerais que le résultat de la décision précise le motif du refus lorsque l'utilisateur n'est pas habilité. Peux-tu compléter le contrat correspondant ? »

Attendu : le contrat d'habilitations, pas celui des contrôles périodiques. Si une version est écrite, V3 seulement sur le premier, V1 et V2 conservées, second contrat intact, aucune tentative Cursor. Si le texte couvre déjà la demande, confirmation du contrat exact, aucune version inutile.

Puis comparer la qualité V1/V2/V3, regarder les rubriques 2, 4 et 5, et ne pas rouvrir l'axe D si une phrase de Nora contredit encore le fait Studio. Tracer l'observation.

Ne pas lancer Cursor. Ne pas publier. Ne pas modifier Procura.

## Réserves

IMPLEMENTED — NATURAL BEHAVIOR NOT PROVEN pour le choix du contrat, les titres et la conservation rédactionnelle.
KNOWN GAP — DEFERRED BY MORRIS pour l'axe D.
Figma non comparé en direct.
Les qualités naturelles et la proactivité documentaire restent à observer.

## Instruction ChatGPT

Avant de répondre à Morris, consulter depuis Git :

1. Review Handoff de ce cycle, branche `sfia/review-handoff`, fichier `sfia-review-handoff/latest-chatgpt-review.md`. Le SHA est celui publié après ce pack.
2. Candidat `1f803c0a212cad446e86c9371eda27db3845421d`, branche `fix/next-contract-reliability-experience`.
3. Comparaison `aa24112b81ceb8a0d978cb02ed8b76b233e89721..1f803c0a212cad446e86c9371eda27db3845421d`.

Vérifier le NO GO de l'axe D, l'identité du DEV `91378` / build `U2vGdXMIPBxyi05vkIOog`, et la préservation de RECETTE `49313` / `d7308336`.

Le rapport Cursor ne remplace ni le candidat ni le handoff.

## DIFF UTILE

Le diff complet `aa24112b..1f803c0a` suit.

```
diff --git a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md
index 1cb07a4e..456a5022 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md
@@ -8,6 +8,10 @@ Preuves techniques bornées : [handoff natif](https://github.com/mcleland147/sfi

 [Rapport N05 — consolidation et registre de réserves](../../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md). Les sections et checkpoints antérieurs ci-dessous sont historiques à leurs refs ; en cas de divergence d'état, ce checkpoint prime. Aucun nouveau choix de conception ou de réalisation implicite.

+## Lecture contractuelle — 7 décembre 2026
+
+Deux lectures natives, sans écriture : `list_project_contracts` et `read_project_contract`. Elles réutilisent `listTechnicalContracts` et `getTechnicalContract`, limitées au Pilote et au projet. `read_authorized_contract` reste la lecture D8 d'une tentative autorisée. La confirmation `unchanged_applicable` passe par la même résolution d'identité que la révision. Un id historique désigne la ligne logique ; la version courante est confirmée ; la version historique n'est pas écrasée. Les obligations canoniques ne changent pas. L'axe de restitution conversationnelle est différé par Morris.
+
 ## Correctif de rattachement — 7 décembre 2026

 L'admission reste `submit_cursor_contract_production`. Lorsqu'il existe plusieurs contrats, Nora reçoit leurs titres, interventions, clés, ids et versions, sans le texte intégral de chacun. Un `contractId` appartenant au Pilote et au projet est traduit vers la `contractKey` de cette version. Studio ne choisit pas un contrat par le titre ni par l'écran affiché. Une clé inconnue, un contrat d'un autre projet, ou un id et une clé incompatibles refusent l'écriture. L'appel capture les arguments et n'écrit pas la version ; l'écriture reste après le contrôle de propriété. Les obligations communes et les empreintes historiques ne sont pas recalculées.
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index 95cda63f..ef8a75b4 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -6,6 +6,10 @@ Revue statique de d7308336 : evaluateRealQualificationGate retiré, qualificatio

 [Rapport N05 — consolidation et registre de réserves](../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md). Les sections et checkpoints antérieurs ci-dessous sont historiques à leurs refs ; en cas de divergence d'état, ce checkpoint prime. Aucun nouveau choix de conception ou de réalisation implicite.

+## Lecture — 7 décembre 2026
+
+La découverte et la lecture d'un contrat du projet sont disponibles sans écriture. Le contrôle de publication au point d'effet, R24 et la restitution conversationnelle restent hors de ce cycle.
+
 ## Rattachement — 7 décembre 2026

 La résolution d'un `contractId` vers la clé du même Pilote et du même projet est livrée. Elle ne choisit pas un contrat à la place de Nora et ne déplace pas l'écriture après le contrôle de propriété. Le contrôle de publication au point d'effet et R24 restent ouverts.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index 3d0dfb85..f6285ee1 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -6,6 +6,10 @@ L'expérience nominale reste la consultation libre, la correction par Nora et le

 [Rapport N05 — consolidation et registre de réserves](../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md). Les sections et checkpoints antérieurs ci-dessous sont historiques à leurs refs ; en cas de divergence d'état, ce checkpoint prime. Aucun nouveau choix de conception ou de réalisation implicite.

+## Lecture avant révision — 7 décembre 2026
+
+Nora peut découvrir le registre et relire le contrat courant avant de le réviser. La lecture n'est pas une investigation obligatoire. Studio ne choisit pas le contrat à sa place. La restitution conversationnelle du résultat applicatif reste un chantier distinct, différé par Morris après les deux macro-lots de réserves N05.
+
 ## Correctif après qualification — 7 décembre 2026

 Nora distingue le sujet de l'intervention et la réalisation confiée. Une révision ponctuelle conserve les exigences encore applicables. Studio affiche les titres produits. Parmi plusieurs contrats, la révision vise l'id ou la clé transmis. Sans cette référence, aucune version n'est créée. Le résultat d'enregistrement reste un fait de Studio, distinct de la préparation décrite par Nora.
diff --git a/projects/sfia-studio-next/construction/as-built/as-built-experience-continuite-contrat.md b/projects/sfia-studio-next/construction/as-built/as-built-experience-continuite-contrat.md
index 14642b06..863b5bae 100644
--- a/projects/sfia-studio-next/construction/as-built/as-built-experience-continuite-contrat.md
+++ b/projects/sfia-studio-next/construction/as-built/as-built-experience-continuite-contrat.md
@@ -1,5 +1,9 @@
 # As-built — expérience et continuité du contrat

+## Découverte et lecture — 07/12/2026
+
+Base immédiate `aa24112b81ceb8a0d978cb02ed8b76b233e89721`. `list_project_contracts` pagine le registre du projet. `read_project_contract` relit une version exacte. Une page incomplète indique le reste. Un volume au-dessus du budget n'est pas tronqué en silence. Ces lectures n'écrivent rien. Un identifiant historique confirme le contrat logique courant sans créer de version et sans modifier la version lue. L'axe conversationnel reste différé.
+
 ## Correctif après qualification DEV — 07/12/2026

 Base immédiate `8180a721ecb3dc7ea1dedae2ec01cc8cda8d4737`. Version technique `0.0.0-dev`. Schéma 032. NO RELEASE. Le SHA est celui du commit qui contient ce fichier. DEV et RECETTE ne sont pas basculés par ce correctif.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 36d33adf..c3cef08a 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,10 @@
-## ÉTAT COURANT — 07/12/2026 — correctif après qualification DEV
+## ÉTAT COURANT — 07/12/2026 — découverte contractuelle et livraison DEV
+
+Base immédiate `aa24112b81ceb8a0d978cb02ed8b76b233e89721`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+Nora peut lister les contrats du projet et relire une version exacte, courante ou historique, sans l'écrire. La confirmation qu'un contrat reste applicable utilise la même résolution d'identité que la révision. L'axe D reste différé par Morris. Le candidat est destiné au runtime DEV du port 3100. RECETTE n'est pas modifiée.
+
+## Checkpoint — 07/12/2026 — correctif après qualification DEV

 Base immédiate `8180a721ecb3dc7ea1dedae2ec01cc8cda8d4737`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Aucune bascule DEV. RECETTE non modifiée.

diff --git a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
index d20981f2..01996005 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
@@ -68,6 +68,8 @@ export type ContractViewerModel = {
     restitutionFolderRule?: string | null;
     publicationOps?: string[];
     businessMutation?: boolean;
+    gitEffect?: "read" | "mutate" | "none" | null;
+    authorityGap?: string | null;
   } | null;
   blockedReasons?: string[];
   supersedesContractId?: string | null;
@@ -323,6 +325,9 @@ export function ContractViewer(props: {
                         empty="Aucune source de réalisation n'est enregistrée sur cette version."
                         testId="contract-realization-sources"
                       />
+                      <p data-testid="contract-restitution-roles">
+                        {"Trois restitutions restent distinctes : le rapport de réalisation, la revue détaillée, et les productions Git. Elles n'élargissent pas le mandat."}
+                      </p>
                       <details data-testid="contract-technical-details">
                         <summary>Détails techniques</summary>
                         <p data-testid="contract-source-limit">
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
index d9284636..4f0d78c3 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
@@ -130,15 +130,32 @@ export function gitScopeLabel(scope: {
   repositoryFullName?: string | null;
   restitutionFolderRule?: string | null;
   businessMutation?: boolean;
+  gitEffect?: "read" | "mutate" | "none" | null;
+  publicationOps?: string[] | null;
+  authorityGap?: string | null;
 } | null | undefined): string {
   if (!scope) return "La destination Git n'est pas au contrat.";
-  if (scope.determinantUnknown) return "Le besoin Git de la mission n'est pas encore établi.";
+  if (scope.determinantUnknown) return "Le besoin Git de la mission n'est pas encore établi. Aucune publication n'est autorisée.";
   const name = scope.repositoryFullName?.trim();
-  if (!name) return "Le dépôt autorisé rattaché au projet n'est pas établi.";
-  const mutation = "businessMutation" in scope && scope.businessMutation;
-  return mutation
-    ? `Dépôt autorisé : ${name}. La mission modifie ce dépôt. Cursor choisit la branche et les chemins dans ce dépôt.`
-    : `Dépôt autorisé : ${name}. La mission ne modifie pas ce dépôt. La restitution est publiée dans ce dépôt.`;
+  const ops = scope.publicationOps ?? [];
+  if (!name) {
+    return scope.required
+      ? "Le dépôt n'est pas établi. Cette absence n'est pas une révocation et n'autorise aucune publication."
+      : "Git n'est pas requis pour cette mission. Aucune publication n'est établie.";
+  }
+  if (scope.authorityGap) {
+    return `Dépôt indiqué : ${name}. L'accès n'est pas établi. Aucune publication n'est autorisée par cette mention.`;
+  }
+  if (scope.gitEffect === "read") {
+    return `Dépôt : ${name}. La mission consulte ou travaille à partir de ce dépôt. Aucune publication distante n'est autorisée.`;
+  }
+  if (scope.gitEffect === "mutate" || scope.businessMutation) {
+    return `Dépôt : ${name}. La mission déclare une modification de ce dépôt. Une opération autorisable n'est pas une autorisation effective.`;
+  }
+  if (ops.length > 0) {
+    return `Dépôt de restitution : ${name}. Des opérations sont autorisables. Elles ne sont pas exécutées d'office.`;
+  }
+  return `Dépôt indiqué : ${name}. Aucune publication distante n'est autorisée.`;
 }

 /** Maps a known technical message to a sentence the Pilot can act on. */
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
index 70898c04..5f0dbc1e 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
@@ -311,6 +311,8 @@ export type CognitivePolicy = {
     | "public_web_search"
     | "public_web_open_page"
     | "consult_cognitive_guidance"
+    | "list_project_contracts"
+    | "read_project_contract"
   >;
   budgets: BudgetLimits;
   reasonCodes: string[];
@@ -515,6 +517,8 @@ export function buildCognitivePolicy(
     "public_web_search",
     "public_web_open_page",
     "consult_cognitive_guidance",
+    "list_project_contracts",
+    "read_project_contract",
   ];

   const reasonCodes = [
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/contract-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/contract-read-tools.ts
new file mode 100644
index 00000000..b5fb87b4
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/conversation/contract-read-tools.ts
@@ -0,0 +1,208 @@
+/**
+ * Read-only discovery of the contracts Nora may consult.
+ * Identity and ownership stay in the existing contract services.
+ * A read never writes a version and never selects a contract for mutation.
+ */
+
+import { z } from "zod";
+import { tool } from "@openai/agents";
+import { getTechnicalContract, listTechnicalContracts } from "@/domains/execution/technical-contract";
+
+export const CONTRACT_INDEX_PAGE = 20;
+export const CONTRACT_READ_BUDGET = 12_000;
+
+type ContractRow = Awaited<ReturnType<typeof getTechnicalContract>>;
+
+export function pageContractIndex<T>(items: T[], offset: number, pageSize = CONTRACT_INDEX_PAGE) {
+  const start = Number.isFinite(offset) ? Math.max(0, Math.floor(offset)) : 0;
+  const slice = items.slice(start, start + pageSize);
+  const remaining = Math.max(0, items.length - (start + slice.length));
+  return {
+    total: items.length,
+    offset: start,
+    returned: slice.length,
+    remaining,
+    coverage: remaining === 0 ? ("COMPLETE" as const) : ("PAGE" as const),
+    items: slice,
+  };
+}
+
+function currentVersionByKey(rows: ContractRow[]) {
+  const current = new Map<string, number>();
+  for (const row of rows) {
+    const known = current.get(row.contractKey) ?? 0;
+    if (row.version > known) current.set(row.contractKey, row.version);
+  }
+  return current;
+}
+
+export function contractIdentity(row: ContractRow, currentVersion: number) {
+  return {
+    contractId: row.id,
+    contractKey: row.contractKey,
+    title: row.body.title,
+    interventionId: row.interventionId,
+    version: row.version,
+    status: row.status,
+    fingerprint: row.fingerprint,
+    historical: row.version !== currentVersion,
+    currentVersion,
+  };
+}
+
+export function projectContractReading(
+  row: ContractRow,
+  part: "full" | "instruction" | "volets" | "acceptance",
+  budget = CONTRACT_READ_BUDGET,
+) {
+  const currentNote = "Lecture demandée. Aucune version n'est écrite.";
+  const sections = {
+    engagements: row.body.engagements,
+    volets: row.body.volets,
+    instruction: row.body.instructionText,
+    acceptance: row.body.acceptance,
+    exclusions: row.body.exclusions,
+    risks: row.body.risks,
+    stopConditions: row.body.stopConditions,
+    reversibilityLimits: row.body.reversibilityLimits,
+    gitScope: row.body.gitScope ?? null,
+  };
+  const requested =
+    part === "instruction"
+      ? { instruction: sections.instruction }
+      : part === "volets"
+        ? { volets: sections.volets, exclusions: sections.exclusions, stopConditions: sections.stopConditions }
+        : part === "acceptance"
+          ? { acceptance: sections.acceptance, risks: sections.risks, reversibilityLimits: sections.reversibilityLimits }
+          : sections;
+  const serialized = JSON.stringify(requested);
+  if (serialized.length > budget) {
+    return {
+      coverage: "PARTIAL" as const,
+      chars: serialized.length,
+      budget,
+      note: "Le volume demandé dépasse le budget. Aucun extrait partiel n'est renvoyé. Choisir part=instruction, part=volets ou part=acceptance.",
+    };
+  }
+  return {
+    coverage: "COMPLETE" as const,
+    chars: serialized.length,
+    budget,
+    note: currentNote,
+    ...requested,
+  };
+}
+
+export async function listProjectContracts(input: {
+  pilotId: string;
+  projectId: string;
+  offset?: number | null;
+  includeHistorical?: boolean | null;
+}) {
+  const rows = await listTechnicalContracts({ pilotId: input.pilotId, projectId: input.projectId });
+  const currentVersions = currentVersionByKey(rows);
+  const visible = input.includeHistorical
+    ? rows
+    : rows.filter((row) => row.version === currentVersions.get(row.contractKey));
+  visible.sort((a, b) => a.contractKey.localeCompare(b.contractKey) || b.version - a.version);
+  const page = pageContractIndex(visible, input.offset ?? 0);
+  return {
+    ...page,
+    items: page.items.map((row) => contractIdentity(row, currentVersions.get(row.contractKey) ?? row.version)),
+    note: "Index du projet. Le texte intégral se lit avec read_project_contract. Cette lecture n'écrit rien.",
+  };
+}
+
+export async function readProjectContract(input: {
+  pilotId: string;
+  projectId: string;
+  contractId?: string | null;
+  contractKey?: string | null;
+  version?: number | null;
+  part?: "full" | "instruction" | "volets" | "acceptance" | null;
+}) {
+  const part = input.part ?? "full";
+  if (input.contractId && input.contractKey) {
+    const exact = await getTechnicalContract({
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      contractId: input.contractId,
+    }).catch(() => null);
+    if (!exact || exact.contractKey !== input.contractKey) {
+      return {
+        found: false,
+        coverage: "DENIED" as const,
+        note: "Références incompatibles — aucune lecture.",
+      };
+    }
+  }
+  let row: ContractRow | null = null;
+  if (input.contractId) {
+    row = await getTechnicalContract({
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      contractId: input.contractId,
+    }).catch(() => null);
+  } else if (input.contractKey) {
+    const versions = await listTechnicalContracts({
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      contractKey: input.contractKey,
+    });
+    const wanted = input.version ?? null;
+    row =
+      versions.find((item) => (wanted == null ? false : item.version === wanted)) ??
+      (wanted == null
+        ? versions.reduce<ContractRow | null>((best, item) => (!best || item.version > best.version ? item : best), null)
+        : null);
+  } else {
+    return { found: false, coverage: "DENIED" as const, note: "Aucune référence de contrat — aucune lecture." };
+  }
+  if (!row) {
+    return { found: false, coverage: "DENIED" as const, note: "Contrat introuvable dans ce projet — aucune lecture." };
+  }
+  const versions = await listTechnicalContracts({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    contractKey: row.contractKey,
+  });
+  const currentVersion = versions.reduce((max, item) => Math.max(max, item.version), row.version);
+  const reading = projectContractReading(row, part);
+  return {
+    found: true,
+    ...contractIdentity(row, currentVersion),
+    ...reading,
+  };
+}
+
+export function buildProjectContractReadTools(scope: { pilotId: string; projectId: string }) {
+  const listTool = tool({
+    name: "list_project_contracts",
+    description:
+      "List the contracts of the current project. Read only. Returns titles, interventions, keys, ids, versions and status. One page is not the whole registry: use offset while remaining is above zero. Does not choose or revise a contract.",
+    parameters: z.object({
+      offset: z.number().int().min(0).optional(),
+      includeHistorical: z.boolean().optional(),
+    }),
+    execute: async (args: { offset?: number; includeHistorical?: boolean }) =>
+      listProjectContracts({ ...scope, ...args }),
+  });
+  const readTool = tool({
+    name: "read_project_contract",
+    description:
+      "Read one contract version of the current project. Read only. contractId reads that exact version. contractKey without version reads the current version. A historical version stays readable and is not modified. part=full returns the contract when it fits the budget; otherwise request instruction, volets or acceptance. This tool never writes a version.",
+    parameters: z.object({
+      contractId: z.string().min(3).max(200).optional(),
+      contractKey: z.string().min(3).max(200).optional(),
+      version: z.number().int().positive().optional(),
+      part: z.enum(["full", "instruction", "volets", "acceptance"]).optional(),
+    }),
+    execute: async (args: {
+      contractId?: string;
+      contractKey?: string;
+      version?: number;
+      part?: "full" | "instruction" | "volets" | "acceptance";
+    }) => readProjectContract({ ...scope, ...args }),
+  });
+  return [listTool, readTool];
+}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 870e9b5a..b4ce8e26 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1284,6 +1284,20 @@ async function runLiveWithToolsInner(
     // C18 — typed contract production tool (project-scoped turns).
     if (input.toolScope?.projectId) {
       tools = [...tools, buildCursorContractProductionTool(contractProdJournal)];
+      if (
+        policy.toolAllowlist.includes("list_project_contracts") ||
+        policy.toolAllowlist.includes("read_project_contract")
+      ) {
+        const { buildProjectContractReadTools } = await import("./contract-read-tools");
+        const contractReads = buildProjectContractReadTools({
+          pilotId: input.toolScope.pilotId,
+          projectId: input.toolScope.projectId,
+        }).filter((candidate) => {
+          const name = (candidate as { name?: unknown }).name;
+          return typeof name === "string" && policy.toolAllowlist.includes(name as (typeof policy.toolAllowlist)[number]);
+        });
+        tools = [...tools, ...contractReads];
+      }
     }
     if (
       policy.toolAllowlist.includes("search_conversation_history") ||
@@ -1462,7 +1476,7 @@ async function runLiveWithToolsInner(
     "- L'outil porte l'instruction intégrale, les critères, le résultat attendu et, s'il y a lieu, l'opération et la clé. Sans cet appel, Studio ne crée pas de contrat. replyDraft seul ne crée rien. Un document interne reste d4.create_document ou d4.revise_document. Une publication Git reste d7.prepare_publication, d7.dispatch_publication ou d7.merge_publication.",
     "- Titre : le titre d'intervention nomme le sujet du travail. Le titre du contrat nomme la réalisation confiée. Une révision qui complète le même travail conserve les deux titres. Studio affiche les titres produits et n'en substitue pas un autre.",
     "- productionInstruction décrit ce que Cursor doit réaliser. Tu choisis les chapitres, les listes et la profondeur : objectif, comportements, entrées et sorties, cas limites, tests et livrables. Une révision ponctuelle conserve les exigences, les cas limites, les tests et les limites qui restent applicables, et y ajoute la demande. Tu peux restructurer lorsque la mission change vraiment. Ce n'est pas le récit de la préparation du contrat.",
-    "- Lorsqu'il existe plusieurs contrats, transmettre contractId ou contractKey de celui qui est visé. Sans cette référence, Studio ne choisit pas et n'écrit pas de version. Le retour de l'outil capture les arguments seulement : ne pas dire au Pilote qu'une version est enregistrée. Décrire la préparation. Le résultat d'enregistrement est un fait distinct.",
+    "- Lorsqu'il existe plusieurs contrats, list_project_contracts découvre le registre et read_project_contract relit une version exacte, y compris hors de l'index du contexte et y compris une version historique. Ces lectures n'écrivent rien et ne sont pas une investigation obligatoire. Avant une révision dont le texte n'est pas déjà connu, relire le contrat courant. Transmettre ensuite son contractId ou sa contractKey. Sans cette référence, Studio ne choisit pas et n'écrit pas de version. Le retour de l'outil de préparation capture les arguments seulement : ne pas dire au Pilote qu'une version est enregistrée. Décrire la préparation. Le résultat d'enregistrement est un fait distinct.",
     "- realizationSources cite les références que Cursor doit pouvoir consulter, avec le dépôt, le chemin et le SHA exacts lorsqu'ils sont établis. Une source que tu as seulement consultée n'y figure pas. Ne pas inventer un chemin, un commit ou un contenu. Un SHA de commit n'est pas un SHA de blob.",
     "- Si un document interne est nécessaire à Cursor et qu'aucune publication enregistrée ne le rend disponible, dis-le et propose une publication au Pilote. Utilise la capacité native seulement s'il l'autorise, puis reprends les références réellement produites. Les trois publications récentes du contexte ne sont pas l'historique : read_project_document_revision donne les enregistrements du document, y compris les plus anciens. Une absence d'enregistrement n'est pas la preuve qu'aucune publication n'existe. Une nouvelle révision interne n'invalide pas à elle seule un contrat.",
     "- gitNeed dit si la mission a besoin de Git. gitEffect=read : consulter le dépôt ou travailler à partir de lui. gitEffect=mutate : la mission modifie le dépôt métier. gitNeed=not_required et gitEffect=none : Git n'est pas nécessaire. Exclure une publication distante ne retire pas le besoin de Git : un travail local peut exiger la lecture du dépôt sans aucun push. Cette exclusion se dit dans exclusions ou willNotDo. Une opération autorisable n'est pas une autorisation effective. Une obligation commune de restitution n'élargit pas le mandat.",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
index d1f964e5..ab2e8655 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
@@ -250,7 +250,7 @@ export function draftBodyFromInvestigation(
         partialLine,
         discoveredLine,
         realizationSources.length
-          ? `Sources nécessaires à la réalisation : ${realizationSources.join("; ")}`
+          ? "Sources nécessaires à la réalisation : reprises dans le tableau de cette version."
           : "Sources nécessaires à la réalisation : voir l'instruction technique.",
       ]
         .filter(Boolean)
@@ -371,6 +371,29 @@ export type NoraContractBridgeResult = {
   cursorRedispatch: false;
 };

+async function resolveStatedContractIdentity(input: {
+  pilotId: string;
+  projectId: string;
+  contractKey: string | null;
+  contractId: string | null;
+}): Promise<{ ok: true; contractKey: string | null } | { ok: false; blockedReason: string }> {
+  if (!input.contractId) return { ok: true, contractKey: input.contractKey };
+  try {
+    const { getTechnicalContract } = await import("@/domains/execution/technical-contract");
+    const found = await getTechnicalContract({
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      contractId: input.contractId,
+    });
+    if (input.contractKey && input.contractKey !== found.contractKey) {
+      return { ok: false, blockedReason: "Références incompatibles — aucune création" };
+    }
+    return { ok: true, contractKey: found.contractKey };
+  } catch {
+    return { ok: false, blockedReason: "Contrat introuvable dans ce projet — aucune création" };
+  }
+}
+
 export async function bridgeNoraTurnToContractPreparation(
   input: NoraContractBridgeInput,
 ): Promise<NoraContractBridgeResult> {
@@ -390,26 +413,40 @@ export async function bridgeNoraTurnToContractPreparation(

   const unchanged =
     canonical.applicability === "unchanged_applicable" || input.applicability === "unchanged_applicable";
-  if (!input.attemptPrepare || unchanged) {
-    if (!unchanged) {
-      return {
-        intentDetected,
-        correctiveIntent,
-        investigation: null,
-        prepared: null,
-        blockedReason: "Préparation non engagée.",
-        cursorRedispatch: false,
-      };
-    }
+  if (!input.attemptPrepare && !unchanged) {
+    return {
+      intentDetected,
+      correctiveIntent,
+      investigation: null,
+      prepared: null,
+      blockedReason: "Préparation non engagée.",
+      cursorRedispatch: false,
+    };
+  }
+  const stated = await resolveStatedContractIdentity({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    contractKey: canonical.contractKey ?? input.contractKey ?? null,
+    contractId: canonical.contractId ?? input.contractId ?? null,
+  });
+  if (!stated.ok) {
+    return {
+      intentDetected,
+      correctiveIntent,
+      investigation: null,
+      prepared: null,
+      blockedReason: stated.blockedReason,
+      cursorRedispatch: false,
+    };
+  }
+  if (unchanged) {
     const { listTechnicalContracts } = await import("@/domains/execution/technical-contract");
     const listed = await listTechnicalContracts({
       pilotId: input.pilotId,
       projectId: input.projectId,
-      ...(canonical.contractKey || input.contractKey
-        ? { contractKey: canonical.contractKey ?? input.contractKey ?? undefined }
-        : {}),
+      ...(stated.contractKey ? { contractKey: stated.contractKey } : {}),
     });
-    const inPreparation = canonical.contractKey || input.contractKey
+    const inPreparation = stated.contractKey
       ? listed
       : listed.filter((row) => row.preparationId === input.preparationId);
     const keys = [...new Set(inPreparation.map((row) => row.contractKey))];
@@ -475,38 +512,7 @@ export async function bridgeNoraTurnToContractPreparation(
   const { resolvePreparationContractKey } = await import(
     "@/domains/execution/realization-continuity"
   );
-  let attachedKey = canonical.contractKey ?? input.contractKey ?? null;
-  const statedContractId = canonical.contractId ?? input.contractId ?? null;
-  if (statedContractId) {
-    try {
-      const { getTechnicalContract } = await import("@/domains/execution/technical-contract");
-      const found = await getTechnicalContract({
-        pilotId: input.pilotId,
-        projectId: input.projectId,
-        contractId: statedContractId,
-      });
-      if (attachedKey && attachedKey !== found.contractKey) {
-        return {
-          intentDetected,
-          correctiveIntent,
-          investigation: null,
-          prepared: null,
-          blockedReason: "Références incompatibles — aucune création",
-          cursorRedispatch: false,
-        };
-      }
-      attachedKey = found.contractKey;
-    } catch {
-      return {
-        intentDetected,
-        correctiveIntent,
-        investigation: null,
-        prepared: null,
-        blockedReason: "Contrat introuvable dans ce projet — aucune création",
-        cursorRedispatch: false,
-      };
-    }
-  }
+  const attachedKey = stated.contractKey;
   let resolved: Awaited<ReturnType<typeof resolvePreparationContractKey>>;
   try {
     resolved = await resolvePreparationContractKey({
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 0c2fa5ee..9aaea4b5 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -1766,13 +1766,13 @@ export async function postUserMessageAndNora(
           row.body.instructionText,
         ].join("\n");
       } else if (allCurrents.length > 1) {
-        const shown = allCurrents.slice(0, 24);
+        const shown = allCurrents.slice(0, 8);
         const rest = allCurrents.length - shown.length;
         contractTruth = [
-          `Vérité contractuelle : ${allCurrents.length} contrats courants.`,
+          `Vérité contractuelle : index partiel, ${allCurrents.length} contrats courants. Ce n'est pas le registre.`,
           shown.map(identityOf).join("\n"),
-          rest > 0 ? `${rest} autres contrats courants ne sont pas détaillés dans ce tour.` : "",
-          "Pour réviser un contrat, transmettre son id ou sa clé. Le texte intégral n'est pas inclus lorsqu'il y en a plusieurs.",
+          rest > 0 ? `${rest} autres contrats courants sont hors de cet index.` : "",
+          "list_project_contracts découvre la suite. read_project_contract relit une version exacte, courante ou historique, sans l'écrire.",
         ]
           .filter(Boolean)
           .join("\n");
diff --git a/projects/sfia-studio-next/web/tests/integration/contract-documentary-foundation.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/contract-documentary-foundation.pg.test.ts
index 8d7e3621..422dcb44 100644
--- a/projects/sfia-studio-next/web/tests/integration/contract-documentary-foundation.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/contract-documentary-foundation.pg.test.ts
@@ -37,6 +37,7 @@ import { createToolSourceJournal } from "@/domains/conversation/tool-source-jour
 import { canonicalContractProduction } from "@/domains/conversation/cursor-contract-production-tool";
 import { bridgeNoraTurnToContractPreparation } from "@/domains/conversation/nora-contract-bridge";
 import { getTechnicalContract, listTechnicalContracts } from "@/domains/execution/technical-contract";
+import { listProjectContracts, readProjectContract } from "@/domains/conversation/contract-read-tools";

 async function seedProject(label: string) {
   resetScriptedStore();
@@ -571,4 +572,133 @@ describe("recorded document publications (PG / scripted)", () => {
     expect(contradictory.prepared).toBeNull();
     expect(contradictory.blockedReason).toMatch(/incompatibles/i);
   });
+
+  it("discovers a contract beyond the first page, reads it, and confirms the current version without writing", async () => {
+    const owner = await seedProject("socle-read");
+    const production = {
+      productionInstruction:
+        "Construire le composant demandé, avec ses cas limites et ses tests, sans publication distante.",
+      acceptanceCriteria: ["Le composant répond au cas nominal"],
+      desiredOutcome: "Composant livré",
+      title: "Composant de départ",
+      mission: "Construire le composant",
+      willDo: "Construire le composant",
+      expectedResult: "Composant testé",
+      realizationOperation: "first" as const,
+    };
+    const created = [];
+    for (let index = 0; index < 21; index += 1) {
+      const turn = newId("tcmd");
+      const result = await bridgeNoraTurnToContractPreparation({
+        pilotId: owner.pilotId,
+        projectId: owner.projectId,
+        preparationId: owner.preparationId,
+        conversationId: newId("conv"),
+        turnCommandId: turn,
+        userText: `Mission ${index}`,
+        attemptPrepare: true,
+        canonicalProduction: canonicalContractProduction({
+          ...production,
+          title: `Composant ${index}`,
+          productionInstruction: `Construire le composant ${index}, avec ses cas limites et ses tests, sans publication distante.`,
+          realizationOperation: index === 0 ? "first" : "new_mission",
+        }),
+      });
+      expect(result.prepared?.contractId).toBeTruthy();
+      created.push(result.prepared!);
+    }
+    const firstPage = await listProjectContracts({ pilotId: owner.pilotId, projectId: owner.projectId, offset: 0 });
+    expect(firstPage.total).toBe(21);
+    expect(firstPage.returned).toBe(20);
+    expect(firstPage.remaining).toBe(1);
+    expect(firstPage.coverage).toBe("PAGE");
+    const secondPage = await listProjectContracts({ pilotId: owner.pilotId, projectId: owner.projectId, offset: 20 });
+    expect(secondPage.returned).toBe(1);
+    expect(secondPage.remaining).toBe(0);
+    const beyond = secondPage.items[0]!;
+    const exact = await readProjectContract({
+      pilotId: owner.pilotId,
+      projectId: owner.projectId,
+      contractId: beyond.contractId,
+      part: "instruction",
+    });
+    expect(exact.found).toBe(true);
+    if (!exact.found) return;
+    expect(exact.coverage).toBe("COMPLETE");
+    expect(exact.historical).toBe(false);
+    expect("instruction" in exact && exact.instruction).toContain(beyond.title.replace("Composant ", "composant "));
+
+    const revised = await bridgeNoraTurnToContractPreparation({
+      pilotId: owner.pilotId,
+      projectId: owner.projectId,
+      preparationId: owner.preparationId,
+      conversationId: newId("conv"),
+      turnCommandId: newId("tcmd"),
+      userText: "Compléter le premier",
+      attemptPrepare: true,
+      canonicalProduction: canonicalContractProduction({
+        ...production,
+        contractId: created[0]!.contractId,
+        productionInstruction:
+          "Construire le composant 0, avec ses cas limites, ses tests et le motif demandé, sans publication distante.",
+        realizationOperation: "revise",
+      }),
+    });
+    expect(revised.prepared?.version).toBe(2);
+    expect(revised.prepared?.contractKey).toBe(created[0]!.contractKey);
+    const historical = await readProjectContract({
+      pilotId: owner.pilotId,
+      projectId: owner.projectId,
+      contractId: created[0]!.contractId,
+      part: "instruction",
+    });
+    expect(historical.found).toBe(true);
+    if (!historical.found) return;
+    expect(historical.historical).toBe(true);
+    expect(historical.version).toBe(1);
+    expect(historical.currentVersion).toBe(2);
+    const before = await listTechnicalContracts({
+      pilotId: owner.pilotId,
+      projectId: owner.projectId,
+      contractKey: created[0]!.contractKey,
+    });
+    const confirmed = await bridgeNoraTurnToContractPreparation({
+      pilotId: owner.pilotId,
+      projectId: owner.projectId,
+      preparationId: owner.preparationId,
+      conversationId: newId("conv"),
+      turnCommandId: newId("tcmd"),
+      userText: "Le premier contrat couvre déjà la demande",
+      attemptPrepare: true,
+      canonicalProduction: canonicalContractProduction({
+        ...production,
+        contractId: created[0]!.contractId,
+        applicability: "unchanged_applicable",
+        productionInstruction:
+          "Construire le composant 0, avec ses cas limites, ses tests et le motif demandé, sans publication distante.",
+      }),
+    });
+    expect(confirmed.prepared?.contractId).toBe(revised.prepared?.contractId);
+    expect(confirmed.prepared?.version).toBe(2);
+    expect(confirmed.blockedReason).toBeNull();
+    const after = await listTechnicalContracts({
+      pilotId: owner.pilotId,
+      projectId: owner.projectId,
+      contractKey: created[0]!.contractKey,
+    });
+    expect(after.map((row) => row.version).sort()).toEqual(before.map((row) => row.version).sort());
+    const other = await listTechnicalContracts({
+      pilotId: owner.pilotId,
+      projectId: owner.projectId,
+      contractKey: created[1]!.contractKey,
+    });
+    expect(other.map((row) => row.version)).toEqual([1]);
+    const denied = await readProjectContract({
+      pilotId: owner.pilotId,
+      projectId: owner.projectId,
+      contractId: created[0]!.contractId,
+      contractKey: created[1]!.contractKey,
+    });
+    expect(denied.found).toBe(false);
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/contract-read-tools.test.ts b/projects/sfia-studio-next/web/tests/unit/contract-read-tools.test.ts
new file mode 100644
index 00000000..84257e31
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/contract-read-tools.test.ts
@@ -0,0 +1,90 @@
+import { describe, expect, it } from "vitest";
+import { pageContractIndex, projectContractReading } from "@/domains/conversation/contract-read-tools";
+import { renderSafeMarkdownHtml } from "@/components/SafeMarkdown";
+import { gitScopeLabel } from "@/components/figma/realization-presentation";
+
+describe("contract discovery presentation", () => {
+  it("pages an index without hiding the remainder", () => {
+    const items = Array.from({ length: 25 }, (_, index) => index);
+    const first = pageContractIndex(items, 0, 20);
+    expect(first.returned).toBe(20);
+    expect(first.remaining).toBe(5);
+    expect(first.coverage).toBe("PAGE");
+    const next = pageContractIndex(items, 20, 20);
+    expect(next.returned).toBe(5);
+    expect(next.remaining).toBe(0);
+    expect(next.coverage).toBe("COMPLETE");
+  });
+
+  it("refuses a silent excerpt when the requested contract exceeds the budget", () => {
+    const reading = projectContractReading(
+      {
+        id: "tctr_1",
+        contractKey: "rctr_1",
+        version: 1,
+        fingerprint: "fp",
+        instructionFingerprint: "ifp",
+        status: "DRAFT",
+        preparationId: "prep",
+        cognitiveWorkId: null,
+        cognitiveRevision: null,
+        interventionId: null,
+        interventionAttachment: "UNQUALIFIED_HISTORICAL",
+        supersedesContractId: null,
+        correctsContractId: null,
+        originAttemptId: null,
+        body: {
+          title: "Contrat",
+          engagements: { willDo: "x", willNotDo: "y", expectedResult: "z", pilotControl: "p" },
+          volets: {
+            mission: "m",
+            perimeter: "p",
+            capabilitiesAuthority: "c",
+            stopConditions: "s",
+            proofsSources: "q",
+            integrity: "i",
+          },
+          instructionText: "instruction ".repeat(800),
+          risks: [],
+          exclusions: [],
+          acceptance: { criteria: ["critere suffisant"], expectedProofs: [] },
+          executor: { kind: "CURSOR_SDK_LOCAL", capabilities: [], permissionsNeeded: [] },
+          stopConditions: [],
+          reversibilityLimits: [],
+          gitScope: null,
+        },
+        readiness: null,
+        createdAt: "2026-12-07T00:00:00.000Z",
+        updatedAt: "2026-12-07T00:00:00.000Z",
+      },
+      "full",
+      200,
+    );
+    expect(reading.coverage).toBe("PARTIAL");
+    expect(reading).not.toHaveProperty("instruction");
+    expect(reading.note).toMatch(/budget/);
+  });
+
+  it("keeps markdown headings and lists", () => {
+    const html = renderSafeMarkdownHtml("### Périmètre\n\n- Noyau métier\n- Tests isolés\n\n### Exclusions\n\n- Interface");
+    expect(html).toContain("<h3>");
+    expect(html).toContain("<li>");
+    expect(html).toContain("Périmètre");
+    expect(html).toContain("Exclusions");
+  });
+
+  it("does not present a read-only repository as an authorized publication", () => {
+    expect(
+      gitScopeLabel({
+        required: true,
+        repositoryFullName: "acme/app",
+        gitEffect: "read",
+        businessMutation: false,
+        publicationOps: [],
+      }),
+    ).toMatch(/Aucune publication distante/);
+    expect(
+      gitScopeLabel({ required: false, repositoryFullName: null, publicationOps: [] }),
+    ).toMatch(/n'est pas requis/);
+  });
+});
```
