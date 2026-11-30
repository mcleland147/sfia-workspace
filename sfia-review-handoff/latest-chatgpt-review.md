# Review Pack — SFIA Studio Next — C5 phase 1

Date locale : 2026-11-30 15:37 CET
GO : Morris, phase 1 de préparation C5. Corrections ciblées, tests SCRIPTED, qualification sans effet métier, commit et push DEV, runtime DEV, Review Handoff.
Cycle : 8 — Delivery projet. Profil : Critical. Typologie : INC. Gouvernance SEF : D3.
Environnement : DEV SCRIPTED. Review Pack : FULL. Handoff : required / publish-in-cycle.
Aucun GO Cursor LIVE. Aucun GO Nora LIVE. Aucun GO C5 phase 2. Aucun GO lot 3 ou lot 4.

Verdict de ce pack :
C5 PHASE 1 — TECHNICAL PREPARATION COMPLETE — READY FOR CRITICAL REVIEW.

C5 PHASE 2 LIVE/REAL NON AUTORISÉ.
DETERMINISTIC PROVEN n'implique pas READY FOR REAL.
Aucune preuve LIVE/REAL dans cette phase.

## Git Truth

Initial, vérifié avant modification :
- Dépôt : mcleland147/sfia-workspace
- Worktree : /Users/morris/Projects/sfia-wt-next-ml5-20261123
- Branche : sfia/next-ml5-integrated-delivery-20261123
- HEAD : 6eb19a5255d18641a29b440b8678be07e07e8ac1
- Tree : 7d6d3624be78b0a7f36e883eb744b356aaf77d2f
- origin/main : 997897fd7cf914771e7d08e8030dc7123fab7d25
- Branche documentaire distante : docs/next-openai-studio-convergence-20261126 à f9223c898d2726ac9c218fff4082a24f0005be36
- Handoff précédent : 8b3936b9543b0992a69f447834e6f2d8ce716595
- Blob précédent : 57ab4105799c43b95081da27bbc903e2692eb640
- Aucune PR ouverte. Aucun reset, clean, rebase ou force-push.

Final, après push fast-forward :
- HEAD : 7febd238ac93df115e8bc9ec8ba797626ef174f6
- Tree : 0c0a707456bbc576c8f85990ebf57f0efbae5844
- Parent : 6eb19a5255d18641a29b440b8678be07e07e8ac1
- Remote : 7febd238ac93df115e8bc9ec8ba797626ef174f6 refs/heads/sfia/next-ml5-integrated-delivery-20261123
- Push : 6eb19a52..7febd238, fast-forward
- Message : fix(next): close pre-live access, correlation and stop gaps
- Aucune PR. Aucun merge. Aucun push de main. CI NOT RUN — BY MANDATE.
- Fichiers temporaires historiques non commités : .tmp-sfia-review/, projects/construction/, projects/sfia-studio-next/web/.tmp-sfia-review/
- La branche documentaire n'a pas été modifiée.

## Sources lues

Depuis main, lues dans ce cycle :
- method/sfia-fast-track/core/sfia-cycle-routing-guide.md, blob 3315bbae4757ad42255d16cba47d9e32be2a7842. Titres, §4.2 cycles projet, §4.3 et §4.3.1–4.3.2. Le cycle retenu est Delivery projet.
- prompts/templates/sfia-cycle-execution-template.md, blob f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1. §8 conditions de STOP et §9.1 champs du rapport.
- method/sfia-fast-track/core/sfia-rules-and-guardrails.md. En-tête, statut et §1 objectif. Les STOP opérationnels appliqués sont ceux du template §8.
- docs/architecture/2026-06-27-sfia-decision-engine.md. En-tête, statut et périmètre. Pas une relecture intégrale du moteur.
- projects/sfia-studio-next/governance/SEF.md §4.3–4.5. Non modifié.
- projects/sfia-studio-next/governance/environnements-recette-et-promotions.md §3–4. Politique citée 14b61f0d1265cf85fcca09b028dd09bd8c71597f. Non modifié.
- projects/sfia-studio-next/governance/product-versioning.md §1–2. Versioning cité 8bc93e0fafac0f981c446e978a37f5f93d183875. Non modifié.

Conception v0.13, commit f9223c898d2726ac9c218fff4082a24f0005be36, blob 8f89b6adf24b04dcc46f01485ccd49fa34937605 :
- construction/convergence-realisation-gouvernee-et-resultats.md, §5.10 à §5.16, y compris A1 à A4, invariants et critères de sortie. C5 reste une qualification bornée sous GO distinct.

Suivi, blob d98eb48a4b0b8eeec10be0dddc6ec643b4dcc47f :
- construction/suivi-realisation-gouvernee-et-resultats-ml5.md, §7.5, §7.6, §7.7 et §§8–11. C1, C2 et C3 restent acceptés en DEV avec réserves. Les réserves du lot 1 restent ouvertes.

Sources propriétaires à 6eb19a52, relues pour les sections de finalisation C4 :
- conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md, complément C4 et finalisation.
- architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md, §18.14.14 et §18.14.15.
- construction/ml5-as-built-cursor-realization.md, section Finalisation C4.
- construction/ml5-registre-couverture-et-revue-developpement.md, §§15–16.
- construction/contrat-acceptation-cognition-et-realisation-gouvernee.md, §§10–11.
- construction/delivery-history.md, entrée DELIV-2026-11-30-ML5-C4-PRELIVE-SAFEGUARDS.

SDK 1.4.2 installé, sans appel fournisseur :
- package.json version 1.4.2, engines node >= 22.13.
- dist/esm/agent.d.ts : Agent.send, idempotencyKey optionnelle, getUsage, summarize, listArtifacts.
- dist/esm/run.d.ts : RunStatus running, finished, error, cancelled ; Run.cancel, status, stream, wait.
- dist/esm/options.d.ts : idempotencyKey optionnelle, sans garantie documentée contre un second effet.
- README, section Limits : contraintes de système de fichiers, aucun plafond de message.
- stubs.d.ts : Agent.getRun.

Le handoff précédent 8b3936b9 a été identifié par SHA et blob. Il n'a pas été relu ligne à ligne. Les frames Figma n'ont pas été rouverts. La comparaison graphique reste une réserve de RECETTE.

## Créations

Aucun fichier nouveau. Les helpers ajoutés sont dans les propriétaires existants. Le diff complet depuis 6eb19a52 est en fin de pack.

## Runtime DEV

- URL : http://127.0.0.1:3100
- Listener : PID 58464, parent 58452
- Build : bYMrRReHm7YlYs15MZrgL
- Source : 7febd238ac93df115e8bc9ec8ba797626ef174f6
- Diagnostic de boot, émis par les résolveurs effectifs : SFIA_EFFECTIVE_MODE cursor=SCRIPTED github=SCRIPTED lane=DEV
- GET /login : 200
- PostgreSQL DEV : 5433. Schéma 031 inchangé. Aucune migration.
- Le processus précédent, PID 46144, build wjD0o0OzXGvT7KEW2aVEo, source 6eb19a52, a été arrêté.
- RECETTE : http://127.0.0.1:3200, PID 68594, build jPuqiNPLoh9eKUdBF_ttz, source 61976b98, PostgreSQL 5434. Non modifié.
- Lancement : env -i, STUDIO_LANE=DEV, SFIA_CURSOR_EFFECT_MODE=SCRIPTED, STUDIO_GITHUB_PROVIDER=scripted, workspace /tmp/sfia-next-contract-qualification-ws. .env.local n'est pas la source du mode effectif de ce processus.
- Version produit : 0.0.0-dev. NO RELEASE. STABLE NOT AVAILABLE. Version officielle candidate NOT AVAILABLE. NOT ADOPTED.

## Preuves

Cibles de la phase, 16 tests du fichier C4 plus les fichiers de format et de transmission : passés, y compris les cinq scénarios absents du cycle précédent.

1. Secret dans le manifeste : le texte n'est pas stocké.
2. Entrée de manifeste d'un autre dépôt : la pièce n'est pas lue localement.
3. Empreinte de pièce divergente : la pièce est incohérente.
4. Consultation après révocation : GET handoff et la projection masquent le contenu, la ligne stockée reste.
5. Pièce inaccessible puis accessible : la collecte suivante relit la même référence sans nouvel envoi.

Négatifs P01 à P05 également passés :
- GET /handoff après détachement.
- Révocation après collecte réussie.
- Production sensible non rendue.
- Handoff avec identité obligatoire manquante, consultable et non corrélé.
- Handoff avec projectId dupliqué et contradictoire, refusé comme corrélation.
- Format global non réinjecté dans un corps sans texte figé.
- Empreinte de transmission absente refusée. Empreinte divergente refusée.
- STOP pendant la prise en charge, une seule tentative, un seul engagement.
- Reprise de collecte sans nouvel envoi.

Suites rejouées, 20 fichiers, 106 tests, tous passés :
- C4 triple restitution et format.
- Transmission intégrale.
- Obligations de restitution.
- Supervision et observation.
- C9, C12, C13, C21, C22, C24 fencing.
- C1 destination et continuité du contrat.
- Option Git A, dispatch, invariants.
- Lecture Git et présentation.

Lint des fichiers touchés : 0 erreur. L'avertissement historique `_contractKey` reste. TypeScript : 16 diagnostics historiques, aucun dans les fichiers de ce cycle. Build Next : compilé. git diff --check : propre.

Les compteurs d'adaptateur utilisés par la reprise comparent l'état avant et après. Le champ constant dispatchCalls n'est pas la preuve.

## Matrice P01 à P09

| Point | Statut | Fichier et symbole | Preuve | Limite | Action restante | Sortie |
|---|---|---|---|---|---|---|
| P01 | SCRIPTED PROVEN | cursor-handoff.ts repositoryReadCurrentlyAllowed, getRealizationHandoff ; cursor-attempt-service.ts presentLiveForConsultation | Consultation après révocation, contenu masqué, ligne conservée | Pas une nouvelle politique d'accès | Observer les droits réels de l'identité Cursor | Avant tout effet réel |
| P02 | SCRIPTED PROVEN | restitution-format.ts restrictIncomingContent, appliqué au rapport, au handoff, au manifeste et aux productions | Manifeste secret non stocké, production sensible non rendue | L'expression régulière n'est pas exhaustive. Une clé JSON entre guillemets peut ne pas correspondre | Aucun moteur DLP nouveau | Avant tout effet réel |
| P03 | SCRIPTED PROVEN | triple-restitution.ts assessHandoffIdentity ; restitution-format.ts readHandoffIdentity | Identité absente, incomplète, dupliquée, autre dépôt, empreinte divergente | Un commit accessible n'est pas une publication. Aucune qualification D8 | Conserver le diagnostic | Avant tout effet réel |
| P04 | SCRIPTED PROVEN | restitution-obligations.ts applyCommonRestitution ; technical-contract.ts projectIntegralContract ; cursor-sdk-adapter.ts transmissionFingerprint | Format figé, corps ancien non reconstruit, empreinte absente et divergente refusées | Les empreintes historiques ne sont pas réécrites | Révision explicite avant un nouvel effet sur un contrat ancien | Avant tout effet réel |
| P05 | SCRIPTED PROVEN | cursor-sdk-adapter.ts onRunIdentified ; cursor-attempt-service.ts relecture de stopRequestedAt | STOP pendant la prise en charge, terminal déjà finished ou error conservé | Aucune annulation fournisseur. Mode SCRIPTED seulement | Qualifier la transmission réelle du STOP | Phase 2 sous GO distinct |
| P06 | REAL PROOF REQUIRED | dispatchCursorRun, collectTripleRestitution, observation et STOP | Les refus LIVE et REAL sont toujours atteints avant un appel utile | Aucun raccordement réel préparé au-delà des refus existants | Ne pas lever les refus pour un test | GO Morris et dépôt validé |
| P07 | CONTROL NOT OBSERVED | SDK 1.4.2 local, Agent.send, Run.cancel, Run.status, getRun | Inspection statique, aucun appel | Pas de garantie d'idempotence. Pas de plafond de message documenté | Borne de mission proposée : 8 000 caractères, ce n'est pas une limite SDK | Phase 2 |
| P08 | REAL PROOF REQUIRED | cursor-git-option-a.ts, mandat sans branche imposée | mutationAuthorized false, limites non observées conservées | Une consigne, une lecture Studio ou un chemin local ne confinent pas | Contrôles read-only après validation du dépôt | Arbitrage Morris |
| P09 | REAL PROOF REQUIRED | Dossier de cette section | Proposition écrite, mission non exécutée | Le dépôt exact n'est pas validé | Décision Morris avant tout effet | GO phase 2 séparé |

## A. Écarts C4

Résolus en SCRIPTED : accès commun, contenus persistés, corrélation stricte, format figé, empreinte obligatoire, STOP pendant la prise en charge, les cinq scénarios manquants.
Ouverts pour le réel : protection des branches, droits d'écriture Cursor, confinement, idempotence, plafond de message, run scripté non restauré après perte du processus, comparaison graphique.

## B. Préconditions avant tout effet LIVE

- Dépôt de qualification isolé du dépôt de construction, validé par Morris.
- Identité Cursor nommée, droits effectifs et périmètre lus sans mutation.
- Branche par défaut, branches protégées et rulesets observés.
- Workspace dédié, sans donnée métier et sans secret.
- Une seule tentative autorisée pour la première mission.
- STOP opposable et conservation des effets partiels.
- Les refus LIVE actuels ne sont pas un mode permissif. Les lever exigera le GO de phase 2, pas une variable d'environnement.

## C. Garanties qualifiables seulement en C5 réel

Réception du résultat SDK original, identifiants agent et run, observation d'un run existant, annulation réelle, réconciliation après ACK perdu, droits GitHub effectifs, confinement réseau, coût et durée, idempotence réelle.

## D. Arbitrages Morris

- Valider ou refuser ce candidat.
- Choisir le dépôt de qualification et l'identité Cursor.
- Valider la mission proposée ou la remplacer.
- Décider si un contrat ancien sans format figé doit être révisé avant tout nouvel effet.
- Aucun GO phase 2 n'est consommé ici.

## Proposition de mission C5 phase 2

Mission recommandée, non exécutée : produire un seul fichier Markdown technique, sans donnée métier et sans modification de l'application, dans un dépôt de qualification isolé.

- Objectif : vérifier qu'un effet réel minimal est observable de bout en bout.
- Livrable : un fichier, par exemple docs/qualification-c5.md, contenant l'identité du projet, du contrat, de la tentative et l'empreinte transmise.
- Acceptation : un commit accessible dans le dépôt autorisé, un handoff corrélé, un manifeste cohérent, une lecture distante indépendante du même commit, une seule tentative, aucun second envoi.
- Permissions : écriture limitée à ce dépôt et à une branche non protégée choisie par Cursor. Aucune écriture sur le dépôt de construction, main, ou une branche protégée.
- Tentatives : une. Durée et coût : une borne décidée par Morris avant l'envoi. Taille de mission proposée : au plus 8 000 caractères. Cette taille n'est pas une limite documentée du SDK.
- STOP : une demande du Pilote, une identité incohérente, un dépôt inattendu, ou une absence d'ACK. Les effets partiels déjà publiés sont conservés et signalés.
- Échec ou ACK perdu : ne pas renvoyer automatiquement. Qualifier l'état observé avant toute décision humaine.
- Triple restitution attendue : rapport SDK original, Review Handoff Git, productions au commit indiqué.

## Réserves

C1 ACCEPTED IN DEV WITH DOCUMENTED RESERVES.
C2 ACCEPTED IN DEV WITH DOCUMENTED RESERVES.
C3 ACCEPTED IN DEV WITH DOCUMENTED RESERVES.
C4 soumis à décision Morris.
LOT 1 NOT ACCEPTED.
LOT 2 IN PROGRESS.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.
Fake / Real Qualification : REQUIRED.

Les 99 exigences ML5 ne sont pas requalifiées. T-07, T-08 et T-09 ne sont pas qualifiés. A4.14 n'est pas un dossier D8.

## Diff complet depuis 6eb19a5255d18641a29b440b8678be07e07e8ac1

```
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index 2ecb65eb..599cb7f8 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1660,3 +1660,7 @@ Le mandat Git de restitution n'est plus nul seulement parce que la branche et le
 `restrictIncomingContent` centralise le refus d'un secret ou d'un contenu au-dessus des plafonds. Le texte brut n'est ni tronqué ni renvoyé. `presentLiveForConsultation` relit `listProjectGitSources` et `readGitFile` à chaque lecture. `parseHandoffIdentity` ne corrèle que des lignes exactes. L'empreinte insérée dans `realization_handoffs` porte sur le JSON de manifeste réellement stocké. Les lignes anciennes ne sont pas réécrites.

 `afterProviderEngagement` permet de prouver un STOP après `commitProviderCall` et avant la création du run. Le run scripté est alors créé annulé. La réconciliation SCRIPTED accepte `unknown`. Un run absent de la mémoire ne produit pas de restauration. `boundObservations` retire les répétitions quand la place restante est zéro. La fusion des productions se fait par `commitSha:path`. Le rapport scripté gouverné dépose ses objets dans le fournisseur en mémoire. Ce dépôt n'est pas une publication distante.
+
+## 18.14.16. C5 phase 1 — chemin réel maintenu fermé
+
+`dispatchCursorRun` refuse LIVE avant le contrôle d'empreinte. `collectTripleRestitution` refuse un fournisseur GitHub REAL avant lecture. L'observation et le STOP réels restent refusés. Le SDK 1.4.2, inspecté localement, expose `Agent.send`, `Run.cancel`, `Run.status` et `idempotencyKey` optionnelle. Aucune garantie d'idempotence ni aucun plafond de message n'y sont documentés. Aucune variable d'environnement ne lève ces refus. Un futur effet réel exige un dépôt de qualification isolé, une identité Cursor aux droits observés et un GO distinct.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index a775bc18..8363a3b6 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -815,3 +815,9 @@ Après une fin, un arrêt confirmé ou un échec établi, Studio conserve le ret
 **Constat de construction du 30 novembre 2026, sur la branche produit.**

 Studio transmet le contrat intégral autorisé. L'instruction seule ne le remplace pas. Un arrêt demandé après l'engagement reste opposable quand l'identité du run apparaît. Il ne lance pas une seconde réalisation. Une observation incertaine reste incertaine. Le Pilote consulte le rapport original, le Review Handoff et les productions tant que les droits courants l'autorisent. Une révocation retire l'accès nouveau sans effacer le fait historique de réception. Une pièce absente peut devenir consultable à l'actualisation suivante. Cette actualisation ne produit aucun nouvel effet. La conformité métier reste hors de ce constat.
+
+## 19.14. Préparation du premier effet réel
+
+**Constat de construction du 30 novembre 2026, sur la branche produit.**
+
+Le Pilote voit l'inaccessibilité actuelle sans perte de l'historique. Un document incomplet reste consultable et n'est pas présenté comme un handoff corrélé. Le format inspecté est celui qui sera transmis. Une demande d'arrêt survenue pendant la prise en charge reste enregistrée. Ces conditions préparent la qualification réelle. Elles ne l'autorisent pas. La mission, le dépôt isolé et l'identité Cursor restent à valider par Morris.
diff --git a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
index 2ef57bd3..af608509 100644
--- a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
+++ b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
@@ -189,3 +189,7 @@ CA-06, CA-09 et CA-10 couvrent la réception SCRIPTED des trois objets, leurs di
 ## 11. Fait de finalisation C4 du 30 novembre 2026

 Le candidat `8f2560b9` ne suffit pas. La finalisation rend le payload intégral obligatoire, rattache le STOP persisté à l'apparition du run, borne la rétention nulle, relit les droits à chaque consultation et corrèle le handoff par identités explicites. CA-04, CA-05, CA-06, CA-09 et CA-10 restent couverts en SCRIPTED. T-05 et T-06 ne sont pas REAL PROVEN. T-07, T-08 et T-09 ne sont pas qualifiés. La protection des branches, les droits d'écriture Cursor, le confinement et l'idempotence réelle restent des contrôles sans effet. C5 n'est pas autorisé. La conformité ML5 n'est pas déclarée.
+
+## 12. Fait C5 phase 1 du 30 novembre 2026
+
+P01 à P05 sont prouvés en SCRIPTED. CA-04, CA-05, CA-06, CA-09 et CA-10 restent couverts sans devenir REAL PROVEN. T-05 et T-06 ne sont pas qualifiés sur un fournisseur réel. T-07, T-08 et T-09 ne sont pas qualifiés. P06 à P09 identifient les contrôles encore requis : identité Cursor, droits effectifs, branches protégées, dépôt isolé, workspace, absence de donnée métier, arrêt et préservation des effets partiels. C5 phase 2 n'est pas autorisée. La conformité ML5 n'est pas déclarée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 90579417..0e143b43 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,16 @@
+## delivery_id: DELIV-2026-11-30-ML5-C5-PHASE1-PRELIVE-GATE
+
+- **date_local**: 2026-11-30 (Europe/Paris)
+- **lane**: DEV only — préparation technique C5 phase 1, sans effet LIVE
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `6eb19a5255d18641a29b440b8678be07e07e8ac1`
+- **commit**: `fix(next): close pre-live access, correlation and stop gaps` — SHA exact consigné dans le Review Pack
+- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration. SDK `@cursor/sdk` 1.4.2 inchangé.
+- **runtime**: DEV `127.0.0.1:3100`, build consigné dans le Review Pack. Cursor et GitHub SCRIPTED par surcharge de processus. RECETTE inchangée.
+- **scope**: accès commun à la restitution Git, protection des contenus persistés, corrélation stricte, format figé par contrat, empreinte de transmission obligatoire, STOP pendant la prise en charge SCRIPTED, cartographie du chemin réel encore fermé
+- **reserves**: droits Cursor, protection des branches, confinement, idempotence réelle et plafond de message non prouvés. C5 phase 2 non autorisée. Lot 1 non accepté.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-11-30-ML5-C4-PRELIVE-SAFEGUARDS

 - **date_local**: 2026-11-30 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index 6dec658b..6200f470 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -241,3 +241,15 @@ Le format demandé et le validateur partagent les mêmes formes. Un champ obliga

 C5 LIVE/REAL n'est pas autorisé. Les permissions Cursor, le confinement et l'idempotence réelle restent à prouver hors SCRIPTED.

+## Préparation C5 phase 1 — 30 novembre 2026
+
+`repositoryReadCurrentlyAllowed` est le contrôle commun de consultation. `getRealizationHandoff` ne rend plus le rapport et le manifeste sans droit Git courant. Après révocation, la ligne, son empreinte et le fait de réception restent. Le texte est masqué.
+
+`presentLiveForConsultation` repasse le rapport, le handoff, le manifeste et les productions déjà lus par `restrictIncomingContent`. Un secret ou un contenu trop grand n'est ni exposé ni tronqué. La détection reste l'expression régulière existante.
+
+`assessHandoffIdentity` distingue une identité absente, incomplète, contradictoire ou dupliquée, et cohérente. Une identité partielle n'est pas une corrélation. Le document incomplet peut rester consultable avec le statut incomplet.
+
+`applyCommonRestitution` fige `restitutionFormatText` dans le corps. `projectIntegralContract` projette ce texte, pas le format courant. Un corps sans texte figé exige une révision avant un nouvel effet. `dispatchCursorRun` exige `transmissionFingerprint` égal au SHA-256 du payload.
+
+`onRunIdentified` relit le STOP persisté quand l'identité du run est connue, avant le choix du terminal scripté. Un terminal déjà `finished` ou `error` n'est pas écrasé. Aucune annulation fournisseur n'est fabriquée. Les refus LIVE et REAL restent en place.
+
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index 9ea3a726..35ac9ea2 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -694,3 +694,18 @@ Les lignes de la section 15 décrivent le candidat `8f2560b9`, refusé ensuite.
 | Rétention room 0 | TENU | `boundObservations` | répétitions retirées, faits déterminants conservés | Pas un nouveau système de rétention. | — |
 | Mandat Git | LIMITE NOMMÉE | précontrôle | dépôt autorisé, mutation non autorisée | Branches, droits Cursor, confinement non observés. | Arbitrage avant C5 |
 | A4.1 à A4.14 | inchangés dans leur qualification globale | mêmes propriétaires | réception SCRIPTED seulement | A4.14 n'est pas un dossier D8. | Lots 3 et 4 pour A4.14 |
+
+## 17. C5 phase 1 — préparation pré-LIVE, 30 novembre 2026
+
+Les sections 15 et 16 ne sont pas réécrites. Cette section corrige les écarts que la revue a maintenus ouverts sur le candidat `6eb19a52`.
+
+| Point | Statut | Propriétaire | Preuve | Limite | Sortie |
+|---|---|---|---|---|---|
+| P01 accès commun | SCRIPTED PROVEN | `repositoryReadCurrentlyAllowed`, `getRealizationHandoff` | GET handoff après détachement | Pas une nouvelle politique d'accès | Avant tout effet réel |
+| P02 contenus | SCRIPTED PROVEN | `restrictIncomingContent` sur consultation | manifeste secret, production sensible | Détection non exhaustive | Avant tout effet réel |
+| P03 corrélation | SCRIPTED PROVEN | `assessHandoffIdentity` | identité incomplète, identité dupliquée, autre dépôt, empreinte divergente | Aucune qualification D8 | Avant tout effet réel |
+| P04 format | SCRIPTED PROVEN | `restitutionFormatText`, empreinte obligatoire | format courant changé, empreinte absente | Contrat ancien non réécrit | Révision avant nouvel effet |
+| P05 STOP | SCRIPTED PROVEN | `onRunIdentified` | STOP pendant la prise en charge | Pas d'annulation fournisseur | Contrôle réel en phase 2 |
+| P06 à P09 | REAL PROOF REQUIRED | chemins existants encore refusés | cartographie, SDK 1.4.2 inspecté | Aucune preuve LIVE | GO Morris distinct |
+
+Les réserves C2 et C3 restent ouvertes pour le mode réel. Les réserves du lot 1 restent ouvertes. Les 99 exigences ne sont pas requalifiées.
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index 7ff787e9..6cdc9d49 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -14,6 +14,8 @@ import {
 import { isClaimActive, readClaim } from "./claim-lease";
 import { continuityTestHooks } from "./realization-continuity";
 import { mergeAttemptProjection, type AttemptObservation } from "./attempt-observation";
+import { restrictIncomingContent } from "./handoff-integrity";
+import { HANDOFF_MAX_BYTES, MANIFEST_MAX_BYTES, PRODUCTION_MAX_BYTES, SDK_REPORT_MAX_BYTES } from "./restitution-format";
 import { sdkOriginalFromAdapterText } from "./triple-restitution";
 import { instructionFingerprint, transmissionFingerprint } from "./technical-contract-fingerprint";
 import { projectCursorTransmission, projectIntegralContract, technicalContractFromRow } from "./technical-contract";
@@ -1287,6 +1289,21 @@ export async function dispatchCursorExecution(input: {
       transmissionText,
       transmissionFingerprint: transmissionFp,
       stopAlreadyRequested: Boolean(pendingStopAt),
+      onRunIdentified: async () => {
+        if (continuityTestHooks.duringProviderHandling) {
+          await continuityTestHooks.duringProviderHandling();
+        }
+        const fresh = (
+          await db.select().from(effectAttempts).where(eq(effectAttempts.id, row.id)).limit(1)
+        )[0];
+        const freshLive = parseLive(fresh?.resultJson);
+        if (freshLive.terminalStatus === "finished" || freshLive.terminalStatus === "error") return "continue";
+        if (freshLive.stopRequestedAt) {
+          pendingStopAt = freshLive.stopRequestedAt;
+          return "stop";
+        }
+        return "continue";
+      },
       instructionFingerprint: plan.instructionFingerprint,
       workspaceCwd: plan.workspaceCwd,
       idempotencyKey: row.id,
@@ -1882,10 +1899,23 @@ export async function reconcileCursorExecution(input: {
       nextLive.terminalStatus === "error" ||
       nextLive.terminalStatus === "cancelled";
     if (terminal) {
+      const observedOriginal = observed.resultText
+        ? sdkOriginalFromAdapterText({
+            text: observed.resultText,
+            attemptId: row.id,
+            mode: "LIVE",
+            agentId: nextLive.agentId,
+            runId: nextLive.runId,
+          })
+        : null;
+      const observedReport =
+        observedOriginal?.secretRestricted || observedOriginal?.parseStatus === "too_large"
+          ? null
+          : observed.resultText ?? null;
       const payload = {
         ...nextLive,
         ...(observed.resultText
-          ? { reportMarkdown: observed.resultText }
+          ? { reportMarkdown: observedReport, sdkOriginalReport: observedOriginal }
           : {}),
       };
       if (claim && isClaimActive(claim)) {
@@ -1927,7 +1957,7 @@ export async function reconcileCursorExecution(input: {
         status: "COMPLETED" as const,
         live: nextLive,
         limits: nextLive.limits ?? [],
-        scriptedReportMarkdown: observed.resultText,
+        scriptedReportMarkdown: observedReport,
       };
     }
     // Non-terminal observation — persist activity, stay DISPATCHED.
@@ -2063,11 +2093,30 @@ async function presentLiveForConsultation(
   live: CursorLiveProjection,
   includeContent: boolean,
 ): Promise<CursorLiveProjection> {
-  const secret = live.sdkOriginalReport?.secretRestricted || live.sdkOriginalReport?.parseStatus === "too_large";
-  const base = secret ? { ...live, reportMarkdown: null } : live;
+  const guardedReport = live.reportMarkdown
+    ? restrictIncomingContent(live.reportMarkdown, SDK_REPORT_MAX_BYTES)
+    : null;
+  const base = {
+    ...live,
+    reportMarkdown:
+      guardedReport && !guardedReport.restricted && !guardedReport.tooLarge ? guardedReport.text : null,
+  };
   const triple = base.tripleRestitution;
   if (!triple) return base;
-  const repository = triple.handoff.repository ?? triple.productions.repository ?? null;
+  const guardedHandoff = triple.handoffMarkdown
+    ? restrictIncomingContent(triple.handoffMarkdown, HANDOFF_MAX_BYTES)
+    : null;
+  const guardedManifest = triple.manifestText
+    ? restrictIncomingContent(triple.manifestText, MANIFEST_MAX_BYTES)
+    : null;
+  const visibleTriple = {
+    ...triple,
+    handoffMarkdown:
+      guardedHandoff && !guardedHandoff.restricted && !guardedHandoff.tooLarge ? guardedHandoff.text : null,
+    manifestText:
+      guardedManifest && !guardedManifest.restricted && !guardedManifest.tooLarge ? guardedManifest.text : null,
+  };
+  const repository = visibleTriple.handoff.repository ?? visibleTriple.productions.repository ?? null;
   const { listProjectGitSources, readGitFile } = await import("@/domains/integrations/resource-service");
   const sources = repository ? await listProjectGitSources(pilotId, projectId) : [];
   const source = sources.find((item) => item.fullName === repository);
@@ -2075,12 +2124,12 @@ async function presentLiveForConsultation(
     return {
       ...base,
       tripleRestitution: {
-        ...triple,
+        ...visibleTriple,
         handoffMarkdown: null,
         manifestText: null,
         handoff: { ...triple.handoff, currentAccess: "inaccessible" },
         productions: { ...triple.productions, currentAccess: "inaccessible" },
-        productionRefs: (triple.productionRefs ?? []).map((item) => ({
+        productionRefs: (visibleTriple.productionRefs ?? []).map((item) => ({
           ...item,
           currentAccess: "inaccessible" as const,
           content: null,
@@ -2089,7 +2138,7 @@ async function presentLiveForConsultation(
     };
   }
   const productionRefs = [];
-  for (const item of (triple.productionRefs ?? []).slice(0, 12)) {
+  for (const item of (visibleTriple.productionRefs ?? []).slice(0, 12)) {
     if (!includeContent || !item.commitSha || !item.path || item.availability !== "accessible") {
       productionRefs.push({ ...item, currentAccess: "authorized" as const, content: null });
       continue;
@@ -2102,7 +2151,13 @@ async function presentLiveForConsultation(
         path: item.path,
         ref: item.commitSha,
       });
-      productionRefs.push({ ...item, currentAccess: "authorized" as const, content: file.content });
+      const guardedFile = restrictIncomingContent(file.content, PRODUCTION_MAX_BYTES);
+      productionRefs.push({
+        ...item,
+        currentAccess: "authorized" as const,
+        content: guardedFile.restricted || guardedFile.tooLarge ? null : guardedFile.text,
+        reason: guardedFile.restricted || guardedFile.tooLarge ? guardedFile.reason : item.reason,
+      });
     } catch {
       productionRefs.push({
         ...item,
@@ -2115,8 +2170,8 @@ async function presentLiveForConsultation(
   return {
     ...base,
     tripleRestitution: {
-      ...triple,
-      handoff: { ...triple.handoff, currentAccess: "authorized" },
+      ...visibleTriple,
+      handoff: { ...visibleTriple.handoff, currentAccess: "authorized" },
       productions: { ...triple.productions, currentAccess: "authorized" },
       productionRefs,
     },
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-handoff.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-handoff.ts
index ad577ad2..13ac5acc 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-handoff.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-handoff.ts
@@ -1,13 +1,16 @@
 import { and, eq, sql } from "drizzle-orm";
 import { db } from "@/db/client";
 import { effectAttempts, realizationHandoffs } from "@/db/schema";
+import { listProjectGitSources } from "@/domains/integrations/resource-service";
 import { StudioError } from "@/lib/http-errors";
 import { newId } from "@/lib/ids";
 import {
   handoffIntegrityHash,
   inventoryComplete,
+  restrictIncomingContent,
   type HandoffManifest,
 } from "./handoff-integrity";
+import { HANDOFF_MAX_BYTES, MANIFEST_MAX_BYTES } from "./restitution-format";
 import type { CursorExecutionPlan, CursorLiveProjection } from "./types";

 export type { HandoffManifest } from "./handoff-integrity";
@@ -271,6 +274,20 @@ export async function ingestRealizationHandoff(input: {
   };
 }

+export async function repositoryReadCurrentlyAllowed(input: {
+  pilotId: string;
+  projectId: string;
+  repositoryFullName: string | null;
+}): Promise<boolean> {
+  if (!input.repositoryFullName) return false;
+  try {
+    const sources = await listProjectGitSources(input.pilotId, input.projectId);
+    return sources.some((item) => item.fullName === input.repositoryFullName);
+  } catch {
+    return false;
+  }
+}
+
 export async function getRealizationHandoff(input: {
   pilotId: string;
   projectId: string;
@@ -296,8 +313,50 @@ export async function getRealizationHandoff(input: {
       limits: ["REPORT_MISSING"],
     };
   }
+  const attempt = (
+    await db
+      .select()
+      .from(effectAttempts)
+      .where(
+        and(
+          eq(effectAttempts.id, input.attemptId),
+          eq(effectAttempts.projectId, input.projectId),
+          eq(effectAttempts.pilotId, input.pilotId),
+        ),
+      )
+      .limit(1)
+  )[0];
+  let repository: string | null = null;
+  try {
+    const plan = JSON.parse(attempt?.planJson || "{}") as CursorExecutionPlan;
+    const live = JSON.parse(attempt?.resultJson || "{}") as CursorLiveProjection;
+    repository =
+      plan.gitScope?.repositoryFullName ??
+      live.tripleRestitution?.handoff.repository ??
+      live.tripleRestitution?.productions.repository ??
+      null;
+  } catch {
+    repository = null;
+  }
+  const allowed = await repositoryReadCurrentlyAllowed({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    repositoryFullName: repository,
+  });
+  const report = allowed ? restrictIncomingContent(row.reportMarkdown ?? "", HANDOFF_MAX_BYTES) : null;
+  const manifestRaw = allowed ? restrictIncomingContent(row.manifestJson || "{}", MANIFEST_MAX_BYTES) : null;
+  const reportExposed = report && !report.restricted && !report.tooLarge ? report.text : null;
+  let manifest = {} as HandoffManifest;
+  if (manifestRaw && !manifestRaw.restricted && !manifestRaw.tooLarge && manifestRaw.text) {
+    try {
+      manifest = JSON.parse(manifestRaw.text) as HandoffManifest;
+    } catch {
+      manifest = {} as HandoffManifest;
+    }
+  }
   return {
     status: row.status,
+    currentAccess: allowed && reportExposed ? "authorized" : "inaccessible",
     handoff: {
       id: row.id,
       attemptId: row.attemptId,
@@ -305,12 +364,18 @@ export async function getRealizationHandoff(input: {
       contractVersion: row.contractVersion,
       contractFingerprint: row.contractFingerprint,
       status: row.status,
-      reportMarkdown: row.reportMarkdown,
-      manifest: JSON.parse(row.manifestJson || "{}") as HandoffManifest,
+      reportMarkdown: reportExposed,
+      manifest,
       integrityHash: row.integrityHash,
+      contentFingerprint: report?.fingerprint ?? null,
       limits: JSON.parse(row.limitsJson || "[]") as string[],
       createdAt: row.createdAt.toISOString(),
     },
-    limits: JSON.parse(row.limitsJson || "[]") as string[],
+    limits: [
+      ...(JSON.parse(row.limitsJson || "[]") as string[]),
+      ...(allowed ? [] : ["ACCESS_NOT_CURRENT"]),
+      ...(report?.restricted ? ["SECRET_RESTRICTED"] : []),
+      ...(report?.tooLarge ? ["CONTENT_TOO_LARGE"] : []),
+    ],
   };
 }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
index afdc867c..881773d5 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
@@ -29,6 +29,8 @@ export type CursorDispatchInput = {
   transmissionFingerprint?: string;
   /** Persisted STOP already requested when the run identity appears. */
   stopAlreadyRequested?: boolean;
+  /** Called once the scripted run identity exists and before its terminal status is chosen. */
+  onRunIdentified?: (identity: { agentId: string; runId: string }) => Promise<"continue" | "stop">;
   scriptedRestitution?: {
     pilotId: string;
     projectId: string;
@@ -494,11 +496,12 @@ export async function dispatchCursorRun(
   if (!payload) {
     throw new Error("INTEGRAL_TRANSMISSION_REQUIRED — l'instruction seule n'est pas le contrat");
   }
-  if (input.transmissionFingerprint) {
-    const actual = createHash("sha256").update(payload, "utf8").digest("hex");
-    if (actual !== input.transmissionFingerprint) {
-      throw new Error("TRANSMISSION_FINGERPRINT_DIVERGED");
-    }
+  if (!input.transmissionFingerprint) {
+    throw new Error("TRANSMISSION_FINGERPRINT_REQUIRED — l'empreinte de transmission est obligatoire");
+  }
+  const actualFingerprint = createHash("sha256").update(payload, "utf8").digest("hex");
+  if (actualFingerprint !== input.transmissionFingerprint) {
+    throw new Error("TRANSMISSION_FINGERPRINT_DIVERGED");
   }
   if (mode === "SCRIPTED") {
     scriptedTransmissions.set(input.attemptId, payload);
@@ -527,14 +530,20 @@ export async function dispatchCursorRun(
           agentId,
         })
       : buildScriptedReport(input, runId);
+    const handling = input.onRunIdentified ? await input.onRunIdentified({ agentId, runId }) : "continue";
     const terminalOverride = (process.env.SFIA_CURSOR_SCRIPTED_TERMINAL || "").trim();
+    const providerFailure = terminalOverride === "error";
     const scriptedTerminal =
-      input.stopAlreadyRequested
+      input.stopAlreadyRequested || (handling === "stop" && !providerFailure)
         ? "cancelled"
         : terminalOverride === "error" || terminalOverride === "cancelled"
           ? terminalOverride
           : "finished";
-    const phased = !input.stopAlreadyRequested && (isScriptedPhasedMode() || input.waitForTerminal === false);
+    const phased =
+      !input.stopAlreadyRequested &&
+      handling !== "stop" &&
+      !providerFailure &&
+      (isScriptedPhasedMode() || input.waitForTerminal === false);
     scriptedRuns.set(input.idempotencyKey, {
       agentId,
       runId,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts b/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
index d7d869de..0aaa13e8 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
@@ -66,6 +66,7 @@ export const continuityTestHooks: {
   afterClaimBeforeRecheck: null | (() => Promise<void>);
   beforeProviderCall: null | (() => Promise<void>);
   afterProviderEngagement: null | (() => Promise<void>);
+  duringProviderHandling: null | (() => Promise<void>);
   beforeStopOutcomeWrite: null | (() => Promise<void>);
 } = {
   beforeReadyLock: null,
@@ -76,6 +77,7 @@ export const continuityTestHooks: {
   afterClaimBeforeRecheck: null,
   beforeProviderCall: null,
   afterProviderEngagement: null,
+  duringProviderHandling: null,
   beforeStopOutcomeWrite: null,
 };

diff --git a/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
index 114d2b36..6f7b00f1 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
@@ -7,6 +7,7 @@
 export const SDK_REPORT_MAX_BYTES = 256_000;
 export const MANIFEST_MAX_BYTES = 256_000;
 export const HANDOFF_MAX_BYTES = 512_000;
+export const PRODUCTION_MAX_BYTES = 256_000;

 export const RESTITUTION_SDK_REPORT_SHAPE = {
   format: "sfia.cursor.sdk-report",
@@ -384,17 +385,29 @@ const HANDOFF_IDENTITY_KEYS = [

 export type HandoffIdentity = Partial<Record<(typeof HANDOFF_IDENTITY_KEYS)[number], string>>;

-/** Exact `key: value` lines inside Identification. No prose search. */
-export function parseHandoffIdentity(markdown: string): HandoffIdentity | null {
+export type HandoffIdentityRead = {
+  identity: HandoffIdentity;
+  duplicateKeys: string[];
+};
+
+/** Exact `key: value` lines inside Identification. A repeated key with another value is a duplicate. */
+export function readHandoffIdentity(markdown: string): HandoffIdentityRead | null {
   const section = markdown.split(/^## /m).find((part) => part.startsWith("Identification"));
   if (!section) return null;
   const found: HandoffIdentity = {};
+  const duplicateKeys: string[] = [];
   for (const line of section.split("\n")) {
-    const match = /^(projectId|interventionId|contractId|contractVersion|contractFingerprint|attemptId|sdkRunId|repository): (\S.*)$/.exec(
-      line.trim(),
-    );
+    const match = new RegExp(`^(${HANDOFF_IDENTITY_KEYS.join("|")}): (\\S.*)$`).exec(line.trim());
     if (!match) continue;
-    found[match[1] as keyof HandoffIdentity] = match[2].trim();
+    const key = match[1] as keyof HandoffIdentity;
+    const value = match[2].trim();
+    if (found[key] !== undefined && found[key] !== value) duplicateKeys.push(key);
+    else if (found[key] === undefined) found[key] = value;
   }
-  return Object.keys(found).length > 0 ? found : null;
+  if (Object.keys(found).length === 0) return null;
+  return { identity: found, duplicateKeys };
+}
+
+export function parseHandoffIdentity(markdown: string): HandoffIdentity | null {
+  return readHandoffIdentity(markdown)?.identity ?? null;
 }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/restitution-obligations.ts b/projects/sfia-studio-next/web/src/domains/execution/restitution-obligations.ts
index ffb9b3bd..5b1031c5 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/restitution-obligations.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/restitution-obligations.ts
@@ -1,4 +1,5 @@
 import { listGitRefs, listProjectGitSources } from "@/domains/integrations/resource-service";
+import { restitutionFormatMarkdown } from "./restitution-format";
 import type { TechnicalContractBody } from "./types";

 /**
@@ -103,6 +104,7 @@ export function applyCommonRestitution(
       commonObligations: {
         formatVersion: RESTITUTION_FORMAT_VERSION,
         ...COMMON_RESTITUTION_OBLIGATIONS,
+        restitutionFormatText: restitutionFormatMarkdown(),
       },
     },
     gitScope: scope,
@@ -113,6 +115,8 @@ export function restitutionBlockedReasons(body: TechnicalContractBody): string[]
   const reasons: string[] = [];
   if (!obligationsMatchCanonical(body.acceptance.commonObligations)) {
     reasons.push("COMMON_OBLIGATIONS_ABSENT");
+  } else if (!body.acceptance.commonObligations?.restitutionFormatText?.trim()) {
+    reasons.push("RESTITUTION_FORMAT_NOT_FROZEN");
   }
   const git = body.gitScope;
   const repo = git?.repositoryFullName?.trim() ?? "";
diff --git a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
index ccd37e89..2f033b76 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
@@ -9,7 +9,6 @@ import {
 } from "./technical-contract-fingerprint";
 import { persistRealizationContractVersion } from "./realization-continuity";
 import { restitutionBlockedReasons } from "./restitution-obligations";
-import { restitutionFormatMarkdown } from "./restitution-format";

 export {
   instructionFingerprint,
@@ -128,7 +127,9 @@ export function projectIntegralContract(input: {
           `- ${input.body.acceptance.commonObligations.sdkReport}`,
           `- ${input.body.acceptance.commonObligations.reviewHandoff}`,
           `- ${input.body.acceptance.commonObligations.gitProductions}`,
-          restitutionFormatMarkdown(),
+          input.body.acceptance.commonObligations.restitutionFormatText?.trim()
+            ? input.body.acceptance.commonObligations.restitutionFormatText
+            : "Format de restitution : non figé sur cette version. Une révision est requise avant un nouvel effet.",
         ]
       : ["- Aucune obligation commune n'est enregistrée sur cette version."]),
     "",
diff --git a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
index 82bd0795..53729e4a 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
@@ -25,7 +25,7 @@ import {
   MANIFEST_MAX_BYTES,
   SDK_REPORT_MAX_BYTES,
   handoffHeadingGaps,
-  parseHandoffIdentity,
+  readHandoffIdentity,
   validateManifestText,
   validateSdkReportText,
   type ManifestV1,
@@ -40,8 +40,8 @@ import type {
   TripleRestitution,
 } from "./types";

-function handoffIdentityMismatch(
-  identity: ReturnType<typeof parseHandoffIdentity>,
+function assessHandoffIdentity(
+  markdown: string,
   expected: {
     attemptId: string;
     projectId: string;
@@ -52,31 +52,50 @@ function handoffIdentityMismatch(
     runId: string | null;
     repository: string | null;
   },
-): string | null {
-  if (!identity) return null;
-  if (identity.attemptId && identity.attemptId !== expected.attemptId) return "HANDOFF_ATTEMPT_MISMATCH";
-  if (identity.projectId && identity.projectId !== expected.projectId) return "HANDOFF_PROJECT_MISMATCH";
-  if (identity.contractId && identity.contractId !== expected.contractId) return "HANDOFF_CONTRACT_MISMATCH";
+): { kind: "absent" | "incomplete" | "contradictory" | "coherent"; reason: string | null } {
+  const read = readHandoffIdentity(markdown);
+  if (!read) return { kind: "absent", reason: "HANDOFF_IDENTITY_ABSENT" };
+  if (read.duplicateKeys.length > 0) return { kind: "contradictory", reason: "HANDOFF_IDENTITY_DUPLICATED" };
+  const identity = read.identity;
+  if (identity.attemptId && identity.attemptId !== expected.attemptId) {
+    return { kind: "contradictory", reason: "HANDOFF_ATTEMPT_MISMATCH" };
+  }
+  if (identity.projectId && identity.projectId !== expected.projectId) {
+    return { kind: "contradictory", reason: "HANDOFF_PROJECT_MISMATCH" };
+  }
+  if (identity.contractId && identity.contractId !== expected.contractId) {
+    return { kind: "contradictory", reason: "HANDOFF_CONTRACT_MISMATCH" };
+  }
   if (identity.contractVersion && identity.contractVersion !== String(expected.contractVersion)) {
-    return "HANDOFF_VERSION_MISMATCH";
+    return { kind: "contradictory", reason: "HANDOFF_VERSION_MISMATCH" };
   }
   if (identity.contractFingerprint && identity.contractFingerprint !== expected.contractFingerprint) {
-    return "HANDOFF_FINGERPRINT_MISMATCH";
+    return { kind: "contradictory", reason: "HANDOFF_FINGERPRINT_MISMATCH" };
   }
-  if (expected.interventionId && identity.interventionId && identity.interventionId !== expected.interventionId) {
-    return "HANDOFF_INTERVENTION_MISMATCH";
+  if (identity.interventionId && expected.interventionId && identity.interventionId !== expected.interventionId) {
+    return { kind: "contradictory", reason: "HANDOFF_INTERVENTION_MISMATCH" };
   }
-  if (expected.runId && identity.sdkRunId && identity.sdkRunId !== expected.runId) return "HANDOFF_SDK_MISMATCH";
-  if (expected.repository && identity.repository && identity.repository !== expected.repository) {
-    return "HANDOFF_REPOSITORY_MISMATCH";
+  if (identity.sdkRunId && expected.runId && identity.sdkRunId !== expected.runId) {
+    return { kind: "contradictory", reason: "HANDOFF_SDK_MISMATCH" };
   }
-  const required = ["projectId", "contractId", "contractVersion", "contractFingerprint", "attemptId", "repository"] as const;
-  if (required.some((key) => identity[key] && identity[key] !== undefined)) return null;
-  return null;
+  if (identity.repository && expected.repository && identity.repository !== expected.repository) {
+    return { kind: "contradictory", reason: "HANDOFF_REPOSITORY_MISMATCH" };
+  }
+  const missing = ["projectId", "contractId", "contractVersion", "contractFingerprint", "attemptId", "repository"].filter(
+    (key) => !identity[key as keyof typeof identity],
+  );
+  if (expected.interventionId && !identity.interventionId) missing.push("interventionId");
+  if (expected.runId && !identity.sdkRunId) missing.push("sdkRunId");
+  if (missing.length > 0) return { kind: "incomplete", reason: "HANDOFF_IDENTITY_INCOMPLETE" };
+  return { kind: "coherent", reason: null };
 }

-export const tripleRestitutionTestHooks: { beforeGitRead: (() => Promise<void> | void) | null } = {
+export const tripleRestitutionTestHooks: {
+  beforeGitRead: (() => Promise<void> | void) | null;
+  failPieceReads: number;
+} = {
   beforeGitRead: null,
+  failPieceReads: 0,
 };

 function fingerprint(text: string): string {
@@ -396,8 +415,7 @@ export async function collectTripleRestitution(input: {
               reason: guarded.reason,
             });
           } else {
-          const identity = parseHandoffIdentity(guarded.text);
-          const identityMismatch = handoffIdentityMismatch(identity, {
+          const assessment = assessHandoffIdentity(guarded.text, {
             attemptId: row.id,
             projectId: row.projectId,
             contractId: plan.contractId,
@@ -407,20 +425,21 @@ export async function collectTripleRestitution(input: {
             runId: fresh.runId ?? null,
             repository,
           });
-          if (identityMismatch) {
+          if (assessment.kind === "contradictory") {
             handoff = state("incoherent", "GIT", {
               mode: "SCRIPTED",
               repository,
               commitSha: parsed.handoffCommitSha,
               path: parsed.handoffPath,
               contentFingerprint: guarded.fingerprint,
-              reason: identityMismatch,
+              reason: assessment.reason,
               observedAt: new Date().toISOString(),
             });
           } else {
           const gaps = handoffHeadingGaps(guarded.text);
+          const incomplete = assessment.kind !== "coherent" || gaps.length > 0;
           handoffMarkdown = guarded.text;
-          handoff = state(!identity || gaps.length > 0 ? "format_incomplete" : "accessible", "GIT", {
+          handoff = state(incomplete ? "format_incomplete" : "accessible", "GIT", {
             mode: "SCRIPTED",
             repository,
             commitSha: parsed.handoffCommitSha,
@@ -428,12 +447,12 @@ export async function collectTripleRestitution(input: {
             path: parsed.handoffPath,
             contentFingerprint: guarded.fingerprint,
             observedAt: new Date().toISOString(),
-            reason: !identity ? "HANDOFF_IDENTITY_ABSENT" : gaps.length ? `MISSING_${gaps[0]}` : null,
+            reason: assessment.reason ?? (gaps.length ? `MISSING_${gaps[0]}` : null),
           });
           handoffInsert = {
             markdown: guarded.text,
             manifest: null,
-            status: !identity || gaps.length > 0 ? "INCOMPLETE" : "RECEIVED",
+            status: incomplete ? "INCOMPLETE" : "RECEIVED",
           };
           }
           }
@@ -526,6 +545,16 @@ export async function collectTripleRestitution(input: {
                 });
                 continue;
               }
+              if (tripleRestitutionTestHooks.failPieceReads > 0) {
+                tripleRestitutionTestHooks.failPieceReads -= 1;
+                productionRefs.push({
+                  path: entry.path,
+                  commitSha: entry.commit,
+                  availability: "inaccessible",
+                  reason: "READ_FAILED",
+                });
+                continue;
+              }
               const piece = await readExact({
                 pilotId: input.pilotId,
                 projectId: input.projectId,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/types.ts b/projects/sfia-studio-next/web/src/domains/execution/types.ts
index 02b112c7..07fa7e66 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/types.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/types.ts
@@ -49,6 +49,8 @@ export type TechnicalContractBody = {
       sdkReport: string;
       reviewHandoff: string;
       gitProductions: string;
+      /** Format text frozen for this version. Absent means a revision is required before a new effect. */
+      restitutionFormatText?: string;
     };
   };
   executor: {
diff --git a/projects/sfia-studio-next/web/src/instrumentation.ts b/projects/sfia-studio-next/web/src/instrumentation.ts
index f2270781..86f72b95 100644
--- a/projects/sfia-studio-next/web/src/instrumentation.ts
+++ b/projects/sfia-studio-next/web/src/instrumentation.ts
@@ -6,6 +6,15 @@

 export async function register() {
   if (process.env.NEXT_RUNTIME === "edge") return;
+  try {
+    const { resolveCursorAdapterMode } = await import("@/domains/execution/cursor-sdk-adapter");
+    const { resolveConfiguredEffectProviderMode } = await import("@/domains/integrations/github-provider");
+    console.info(
+      `SFIA_EFFECTIVE_MODE cursor=${resolveCursorAdapterMode()} github=${resolveConfiguredEffectProviderMode()} lane=${process.env.STUDIO_LANE ?? "unset"}`,
+    );
+  } catch {
+    /* diagnostic must not crash boot */
+  }
   try {
     const { ensureLiveSupervisorsResumedOnce } = await import(
       "@/domains/execution/cursor-live-supervisor"
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts
index 03a0b6ed..4346a0d0 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts
@@ -2,6 +2,7 @@
  * C4 — three restitution objects, SCRIPTED Cursor and SCRIPTED Git.
  * Collection does not dispatch again and does not qualify D8 or call Nora.
  */
+import { createHash } from "node:crypto";
 import { mkdtempSync } from "node:fs";
 import { tmpdir } from "node:os";
 import { join } from "node:path";
@@ -17,9 +18,11 @@ import { continuityTestHooks } from "@/domains/execution/realization-continuity"
 import {
   authorizeCursorExecution,
   dispatchCursorExecution,
+  getCursorAttempt,
   prepareCursorExecution,
   requestStopCursorExecution,
 } from "@/domains/execution/cursor-attempt-service";
+import { getRealizationHandoff } from "@/domains/execution/cursor-handoff";
 import {
   __resetScriptedCursorRunsForTests,
   __setScriptedResultFactoryForTests,
@@ -225,6 +228,8 @@ describe("C4 triple restitution", () => {
     delete process.env.SFIA_CURSOR_SCRIPTED_PHASED;
     continuityTestHooks.beforeProviderCall = null;
     continuityTestHooks.afterProviderEngagement = null;
+    continuityTestHooks.duringProviderHandling = null;
+    tripleRestitutionTestHooks.failPieceReads = 0;
   });

   it("applies a persisted STOP when the run identity appears", async () => {
@@ -607,4 +612,484 @@ describe("C4 triple restitution", () => {
       .where(eq(realizationQualifications.attemptId, ready.attemptId));
     expect(quals).toHaveLength(0);
   });
+
+  function manifestEntry(
+    attemptId: string,
+    repository: string,
+    commit: string,
+    path: string,
+    contentFingerprint: string | null,
+  ) {
+    return {
+      kind: "file",
+      role: "production",
+      attemptId,
+      repository,
+      branch: "qualif/c4",
+      commit,
+      path,
+      nativeRef: null,
+      availability: "declared",
+      contentFingerprint,
+      absenceReason: null,
+    };
+  }
+
+  it("rejects a secret manifest without storing it", async () => {
+    const attached = await attachedProject();
+    const ready = await readyContract(attached);
+    const handoffSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
+      "docs/handoff.md": handoffMarkdown(handoffIdentity(ready, attached.repo.fullName)),
+      "docs/manifest.json": "api_key=supersecretvalue",
+    });
+    __setScriptedResultFactoryForTests(({ attemptId, runId }) =>
+      JSON.stringify({
+        format: "sfia.cursor.sdk-report",
+        version: "v1",
+        projectId: ready.seeded.projectId,
+        interventionId: ready.contract.interventionId,
+        contractId: ready.contract.id,
+        contractVersion: ready.contract.version,
+        contractFingerprint: ready.contract.fingerprint,
+        attemptId,
+        summary: "Note publiée.",
+        done: [],
+        notDone: [],
+        declaredVerdict: "terminé",
+        expectedResult: "note",
+        testsRun: [],
+        testsFailed: [],
+        testsNotRun: [],
+        blockers: [],
+        reserves: [],
+        limits: [],
+        repository: attached.repo.fullName,
+        branchUsed: "qualif/c4",
+        workSha: handoffSha,
+        handoffCommitSha: handoffSha,
+        handoffPath: "docs/handoff.md",
+        manifestPath: "docs/manifest.json",
+        absences: [],
+        sdkRunId: runId,
+      }),
+    );
+    await dispatchCursorExecution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: ready.attemptId,
+    });
+    const live = JSON.parse(
+      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!.resultJson,
+    ) as CursorLiveProjection;
+    expect(live.tripleRestitution?.manifestAvailability).toBe("rejected");
+    expect(live.tripleRestitution?.manifestReason).toBe("SECRET_RESTRICTED");
+    expect(live.tripleRestitution?.manifestText ?? null).toBeNull();
+    expect(JSON.stringify(live)).not.toContain("supersecretvalue");
+  });
+
+  it("does not read a manifest entry from another repository", async () => {
+    const attached = await attachedProject();
+    const ready = await readyContract(attached);
+    const note = "note du dépôt autorisé";
+    const workSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
+      "docs/note.md": note,
+    });
+    const handoffSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
+      "docs/handoff.md": handoffMarkdown(handoffIdentity(ready, attached.repo.fullName)),
+      "docs/manifest.json": JSON.stringify({
+        format: "sfia.cursor.collection-manifest",
+        version: "v1",
+        entries: [manifestEntry(ready.attemptId, "autre/depot", workSha, "docs/note.md", null)],
+      }),
+    });
+    __setScriptedResultFactoryForTests(({ attemptId, runId }) =>
+      JSON.stringify({
+        format: "sfia.cursor.sdk-report",
+        version: "v1",
+        projectId: ready.seeded.projectId,
+        interventionId: ready.contract.interventionId,
+        contractId: ready.contract.id,
+        contractVersion: ready.contract.version,
+        contractFingerprint: ready.contract.fingerprint,
+        attemptId,
+        summary: "Note publiée.",
+        done: ["docs/note.md"],
+        notDone: [],
+        declaredVerdict: "terminé",
+        expectedResult: "note",
+        testsRun: [],
+        testsFailed: [],
+        testsNotRun: [],
+        blockers: [],
+        reserves: [],
+        limits: [],
+        repository: attached.repo.fullName,
+        branchUsed: "qualif/c4",
+        workSha,
+        handoffCommitSha: handoffSha,
+        handoffPath: "docs/handoff.md",
+        manifestPath: "docs/manifest.json",
+        absences: [],
+        sdkRunId: runId,
+      }),
+    );
+    await dispatchCursorExecution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: ready.attemptId,
+    });
+    const live = JSON.parse(
+      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!.resultJson,
+    ) as CursorLiveProjection;
+    expect(live.tripleRestitution?.productionRefs?.[0]?.reason).toBe("OTHER_REPOSITORY");
+    expect(live.tripleRestitution?.productionRefs?.[0]?.availability).toBe("rejected");
+  });
+
+  it("rejects a piece whose fingerprint does not match the received bytes", async () => {
+    const attached = await attachedProject();
+    const ready = await readyContract(attached);
+    const workSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
+      "docs/note.md": "note scripted",
+    });
+    const handoffSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
+      "docs/handoff.md": handoffMarkdown(handoffIdentity(ready, attached.repo.fullName)),
+      "docs/manifest.json": JSON.stringify({
+        format: "sfia.cursor.collection-manifest",
+        version: "v1",
+        entries: [manifestEntry(ready.attemptId, attached.repo.fullName, workSha, "docs/note.md", "0".repeat(64))],
+      }),
+    });
+    __setScriptedResultFactoryForTests(({ attemptId, runId }) =>
+      JSON.stringify({
+        format: "sfia.cursor.sdk-report",
+        version: "v1",
+        projectId: ready.seeded.projectId,
+        interventionId: ready.contract.interventionId,
+        contractId: ready.contract.id,
+        contractVersion: ready.contract.version,
+        contractFingerprint: ready.contract.fingerprint,
+        attemptId,
+        summary: "Note publiée.",
+        done: ["docs/note.md"],
+        notDone: [],
+        declaredVerdict: "terminé",
+        expectedResult: "note",
+        testsRun: [],
+        testsFailed: [],
+        testsNotRun: [],
+        blockers: [],
+        reserves: [],
+        limits: [],
+        repository: attached.repo.fullName,
+        branchUsed: "qualif/c4",
+        workSha,
+        handoffCommitSha: handoffSha,
+        handoffPath: "docs/handoff.md",
+        manifestPath: "docs/manifest.json",
+        absences: [],
+        sdkRunId: runId,
+      }),
+    );
+    await dispatchCursorExecution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: ready.attemptId,
+    });
+    const live = JSON.parse(
+      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!.resultJson,
+    ) as CursorLiveProjection;
+    expect(live.tripleRestitution?.productionRefs?.[0]?.reason).toBe("PIECE_FINGERPRINT_MISMATCH");
+    expect(live.tripleRestitution?.productionRefs?.[0]?.availability).toBe("incoherent");
+  });
+
+  it("withholds the handoff after revocation and keeps the stored row", async () => {
+    const attached = await attachedProject();
+    const { ready } = await dispatchedNominal(attached);
+    await dispatchCursorExecution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: ready.attemptId,
+    });
+    const before = await getRealizationHandoff({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: ready.attemptId,
+    });
+    expect(before.handoff?.reportMarkdown).toContain("Identification");
+    await detachProjectLink(ready.seeded.pilotId, ready.seeded.projectId, attached.linkId);
+    const after = await getRealizationHandoff({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: ready.attemptId,
+    });
+    expect(after.currentAccess).toBe("inaccessible");
+    expect(after.handoff?.reportMarkdown).toBeNull();
+    expect(after.handoff?.integrityHash).toBe(before.handoff?.integrityHash);
+    const stored = (
+      await db.select().from(realizationHandoffs).where(eq(realizationHandoffs.attemptId, ready.attemptId))
+    )[0]!;
+    expect(stored.reportMarkdown).toContain("Identification");
+    const consulted = await getCursorAttempt({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: ready.attemptId,
+    });
+    expect(consulted.live.tripleRestitution?.handoffMarkdown ?? null).toBeNull();
+    expect(consulted.live.sdkOriginalReport?.originalText).toContain(ready.attemptId);
+  });
+
+  it("reads a previously inaccessible piece on the next collection", async () => {
+    const attached = await attachedProject();
+    const { ready, workSha } = await dispatchedNominal(attached);
+    const noteFingerprint = createHash("sha256").update("note scripted", "utf8").digest("hex");
+    const handoffSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
+      "docs/handoff.md": handoffMarkdown(handoffIdentity(ready, attached.repo.fullName)),
+      "docs/manifest.json": JSON.stringify({
+        format: "sfia.cursor.collection-manifest",
+        version: "v1",
+        entries: [manifestEntry(ready.attemptId, attached.repo.fullName, workSha, "docs/note.md", noteFingerprint)],
+      }),
+    });
+    __setScriptedResultFactoryForTests(({ attemptId, runId }) =>
+      JSON.stringify({
+        format: "sfia.cursor.sdk-report",
+        version: "v1",
+        projectId: ready.seeded.projectId,
+        interventionId: ready.contract.interventionId,
+        contractId: ready.contract.id,
+        contractVersion: ready.contract.version,
+        contractFingerprint: ready.contract.fingerprint,
+        attemptId,
+        summary: "Note publiée.",
+        done: ["docs/note.md"],
+        notDone: [],
+        declaredVerdict: "terminé",
+        expectedResult: "note",
+        testsRun: [],
+        testsFailed: [],
+        testsNotRun: [],
+        blockers: [],
+        reserves: [],
+        limits: [],
+        repository: attached.repo.fullName,
+        branchUsed: "qualif/c4",
+        workSha,
+        handoffCommitSha: handoffSha,
+        handoffPath: "docs/handoff.md",
+        manifestPath: "docs/manifest.json",
+        absences: [],
+        sdkRunId: runId,
+      }),
+    );
+    tripleRestitutionTestHooks.failPieceReads = 1;
+    await dispatchCursorExecution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: ready.attemptId,
+    });
+    const first = JSON.parse(
+      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!.resultJson,
+    ) as CursorLiveProjection;
+    expect(first.tripleRestitution?.productionRefs?.some((item) => item.availability === "inaccessible")).toBe(true);
+    const callsBefore = getScriptedMutationCounts();
+    const second = await collectTripleRestitution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: ready.attemptId,
+    });
+    expect(second.dispatchCalls).toBe(0);
+    expect(getScriptedMutationCounts()).toEqual(callsBefore);
+    const live = JSON.parse(
+      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!.resultJson,
+    ) as CursorLiveProjection;
+    expect(live.tripleRestitution?.productionRefs?.some((item) => item.path === "docs/note.md" && item.availability === "accessible")).toBe(true);
+  });
+
+  it("keeps an incomplete identity consultable and refuses a duplicated identity", async () => {
+    const attached = await attachedProject();
+    const ready = await readyContract(attached);
+    const identity = handoffIdentity(ready, attached.repo.fullName);
+    delete identity.projectId;
+    const handoffSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
+      "docs/handoff.md": handoffMarkdown(identity),
+      "docs/manifest.json": JSON.stringify({ format: "sfia.cursor.collection-manifest", version: "v1", entries: [] }),
+    });
+    __setScriptedResultFactoryForTests(({ attemptId, runId }) =>
+      JSON.stringify({
+        format: "sfia.cursor.sdk-report",
+        version: "v1",
+        projectId: ready.seeded.projectId,
+        interventionId: ready.contract.interventionId,
+        contractId: ready.contract.id,
+        contractVersion: ready.contract.version,
+        contractFingerprint: ready.contract.fingerprint,
+        attemptId,
+        summary: "Note publiée.",
+        done: [],
+        notDone: [],
+        declaredVerdict: "terminé",
+        expectedResult: "note",
+        testsRun: [],
+        testsFailed: [],
+        testsNotRun: [],
+        blockers: [],
+        reserves: [],
+        limits: [],
+        repository: attached.repo.fullName,
+        branchUsed: "qualif/c4",
+        workSha: handoffSha,
+        handoffCommitSha: handoffSha,
+        handoffPath: "docs/handoff.md",
+        manifestPath: "docs/manifest.json",
+        absences: [],
+        sdkRunId: runId,
+      }),
+    );
+    await dispatchCursorExecution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: ready.attemptId,
+    });
+    const incomplete = JSON.parse(
+      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!.resultJson,
+    ) as CursorLiveProjection;
+    expect(incomplete.tripleRestitution?.handoff.availability).toBe("format_incomplete");
+    expect(incomplete.tripleRestitution?.handoff.reason).toBe("HANDOFF_IDENTITY_INCOMPLETE");
+    expect(incomplete.tripleRestitution?.handoffMarkdown).toContain("contractId:");
+
+    const otherAttached = await attachedProject();
+    const other = await readyContract(otherAttached);
+    const duplicated = handoffMarkdown(handoffIdentity(other, otherAttached.repo.fullName)).replace(
+      `projectId: ${other.seeded.projectId}`,
+      `projectId: autre-projet\nprojectId: ${other.seeded.projectId}`,
+    );
+    const duplicatedSha = scriptedPutTree(other.seeded.pilotId, otherAttached.repo.fullName, "qualif/c4", {
+      "docs/handoff.md": duplicated,
+      "docs/manifest.json": JSON.stringify({ format: "sfia.cursor.collection-manifest", version: "v1", entries: [] }),
+    });
+    __setScriptedResultFactoryForTests(({ attemptId, runId }) =>
+      JSON.stringify({
+        format: "sfia.cursor.sdk-report",
+        version: "v1",
+        projectId: other.seeded.projectId,
+        interventionId: other.contract.interventionId,
+        contractId: other.contract.id,
+        contractVersion: other.contract.version,
+        contractFingerprint: other.contract.fingerprint,
+        attemptId,
+        summary: "Note publiée.",
+        done: [],
+        notDone: [],
+        declaredVerdict: "terminé",
+        expectedResult: "note",
+        testsRun: [],
+        testsFailed: [],
+        testsNotRun: [],
+        blockers: [],
+        reserves: [],
+        limits: [],
+        repository: otherAttached.repo.fullName,
+        branchUsed: "qualif/c4",
+        workSha: duplicatedSha,
+        handoffCommitSha: duplicatedSha,
+        handoffPath: "docs/handoff.md",
+        manifestPath: "docs/manifest.json",
+        absences: [],
+        sdkRunId: runId,
+      }),
+    );
+    await dispatchCursorExecution({
+      pilotId: other.seeded.pilotId,
+      projectId: other.seeded.projectId,
+      attemptId: other.attemptId,
+    });
+    const contradicted = JSON.parse(
+      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, other.attemptId)).limit(1))[0]!.resultJson,
+    ) as CursorLiveProjection;
+    expect(contradicted.tripleRestitution?.handoff.availability).toBe("incoherent");
+    expect(contradicted.tripleRestitution?.handoff.reason).toBe("HANDOFF_IDENTITY_DUPLICATED");
+    expect(contradicted.tripleRestitution?.handoffMarkdown ?? null).toBeNull();
+  });
+
+  it("applies a STOP that arrives while the run identity is being handled", async () => {
+    const attached = await attachedProject();
+    const ready = await readyContract(attached);
+    continuityTestHooks.duringProviderHandling = async () => {
+      await requestStopCursorExecution({
+        pilotId: ready.seeded.pilotId,
+        projectId: ready.seeded.projectId,
+        attemptId: ready.attemptId,
+      });
+    };
+    const dispatched = await dispatchCursorExecution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: ready.attemptId,
+    });
+    expect(dispatched.live.terminalStatus).toBe("cancelled");
+    expect(dispatched.live.stopObservedAt).toBeTruthy();
+    const rows = await db.select().from(effectAttempts).where(eq(effectAttempts.projectId, ready.seeded.projectId));
+    expect(rows.filter((row) => row.kind === "CURSOR_EXECUTION")).toHaveLength(1);
+  });
+
+  it("does not return a sensitive production to the pilot", async () => {
+    const attached = await attachedProject();
+    const ready = await readyContract(attached);
+    const workSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
+      "docs/note.md": "api_key=supersecretvalue",
+    });
+    const handoffSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
+      "docs/handoff.md": handoffMarkdown(handoffIdentity(ready, attached.repo.fullName)),
+      "docs/manifest.json": JSON.stringify({
+        format: "sfia.cursor.collection-manifest",
+        version: "v1",
+        entries: [manifestEntry(ready.attemptId, attached.repo.fullName, workSha, "docs/note.md", createHash("sha256").update("api_key=supersecretvalue", "utf8").digest("hex"))],
+      }),
+    });
+    __setScriptedResultFactoryForTests(({ attemptId, runId }) =>
+      JSON.stringify({
+        format: "sfia.cursor.sdk-report",
+        version: "v1",
+        projectId: ready.seeded.projectId,
+        interventionId: ready.contract.interventionId,
+        contractId: ready.contract.id,
+        contractVersion: ready.contract.version,
+        contractFingerprint: ready.contract.fingerprint,
+        attemptId,
+        summary: "Note publiée.",
+        done: ["docs/note.md"],
+        notDone: [],
+        declaredVerdict: "terminé",
+        expectedResult: "note",
+        testsRun: [],
+        testsFailed: [],
+        testsNotRun: [],
+        blockers: [],
+        reserves: [],
+        limits: [],
+        repository: attached.repo.fullName,
+        branchUsed: "qualif/c4",
+        workSha,
+        handoffCommitSha: handoffSha,
+        handoffPath: "docs/handoff.md",
+        manifestPath: "docs/manifest.json",
+        absences: [],
+        sdkRunId: runId,
+      }),
+    );
+    await dispatchCursorExecution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: ready.attemptId,
+    });
+    const consulted = await getCursorAttempt({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: ready.attemptId,
+    });
+    const piece = consulted.live.tripleRestitution?.productionRefs?.find((item) => item.path === "docs/note.md");
+    expect(piece?.content ?? null).toBeNull();
+    expect(piece?.reason).toBe("SECRET_RESTRICTED");
+    expect(JSON.stringify(consulted)).not.toContain("supersecretvalue");
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-c12-ack-drop-fault.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-c12-ack-drop-fault.test.ts
index 21585276..723d5f13 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-c12-ack-drop-fault.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-c12-ack-drop-fault.test.ts
@@ -20,6 +20,7 @@ describe("ML5 C12 T-04 DROP_ACK fault injection (SCRIPTED)", () => {
           attemptId: "efx_c12_ack",
           instructionText: "touch x",
           transmissionText: "contrat intégral de qualification",
+          transmissionFingerprint: "86dfedd6751f4e49701710c206bfc609daf7b27255f49cfaf2be6f6b89c426d9",
           instructionFingerprint: "fp",
           workspaceCwd: "/tmp",
           idempotencyKey: "efx_c12_ack",
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-c9-d6-refuse-phased.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-c9-d6-refuse-phased.test.ts
index 1cbd15c0..ed804d4c 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-c9-d6-refuse-phased.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-c9-d6-refuse-phased.test.ts
@@ -28,6 +28,7 @@ describe("ML5 C9 SCRIPTED phased + D6 refuse helpers", () => {
         attemptId: "efx_test_phased",
         instructionText: "noop",
         transmissionText: "contrat intégral de qualification",
+        transmissionFingerprint: "86dfedd6751f4e49701710c206bfc609daf7b27255f49cfaf2be6f6b89c426d9",
         instructionFingerprint: "fp",
         workspaceCwd: "/tmp",
         idempotencyKey: "efx_test_phased",
@@ -50,6 +51,7 @@ describe("ML5 C9 SCRIPTED phased + D6 refuse helpers", () => {
         attemptId: "efx_test_immediate",
         instructionText: "noop",
         transmissionText: "contrat intégral de qualification",
+        transmissionFingerprint: "86dfedd6751f4e49701710c206bfc609daf7b27255f49cfaf2be6f6b89c426d9",
         instructionFingerprint: "fp",
         workspaceCwd: "/tmp",
         idempotencyKey: "efx_test_immediate",
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-cursor-attempt-invariants.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-cursor-attempt-invariants.test.ts
index 4d544efe..d8597d28 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-cursor-attempt-invariants.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-cursor-attempt-invariants.test.ts
@@ -25,6 +25,7 @@ describe("ML5 E — Cursor SDK adapter invariants (SCRIPTED)", () => {
       attemptId: "efx_test_1",
       instructionText: "do thing",
       transmissionText: "contrat intégral de qualification",
+      transmissionFingerprint: "86dfedd6751f4e49701710c206bfc609daf7b27255f49cfaf2be6f6b89c426d9",
       instructionFingerprint: "fp1",
       workspaceCwd: "/tmp",
       idempotencyKey: "efx_test_1",
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-integral-transmission.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-integral-transmission.test.ts
index c478f98e..18e8b36a 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-integral-transmission.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-integral-transmission.test.ts
@@ -5,6 +5,7 @@ import {
   readScriptedTransmission,
   __resetScriptedCursorRunsForTests,
 } from "@/domains/execution/cursor-sdk-adapter";
+import { restitutionFormatMarkdown } from "@/domains/execution/restitution-format";
 import { transmissionFingerprint } from "@/domains/execution/technical-contract-fingerprint";
 import {
   projectCursorTransmission,
@@ -51,6 +52,7 @@ function body(): TechnicalContractBody {
         sdkReport: "Rapport SDK",
         reviewHandoff: "Review Handoff",
         gitProductions: "Productions Git",
+        restitutionFormatText: restitutionFormatMarkdown(),
       },
     },
     executor: { kind: "CURSOR_SDK_LOCAL", capabilities: ["lire"], permissionsNeeded: ["dépôt"] },
@@ -133,7 +135,12 @@ describe("integral transmission", () => {
     expect(readScriptedTransmission("efx_mode")).toBeNull();
     process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
     const accepted = await dispatchCursorRun(
-      { ...input, attemptId: "efx_ok", idempotencyKey: "efx_ok" },
+      {
+        ...input,
+        attemptId: "efx_ok",
+        idempotencyKey: "efx_ok",
+        transmissionFingerprint: "d3c831f60adadb53b98c025bfcb43b83ad5b65c7a1d5844d7bee6ef7ab533741",
+      },
       "SCRIPTED",
     );
     expect(accepted.mode).toBe("SCRIPTED");
@@ -155,6 +162,12 @@ describe("integral transmission", () => {
         "SCRIPTED",
       ),
     ).rejects.toThrow(/TRANSMISSION_FINGERPRINT_DIVERGED/);
+    await expect(
+      dispatchCursorRun(
+        { ...input, attemptId: "efx_nofp", idempotencyKey: "efx_nofp" },
+        "SCRIPTED",
+      ),
+    ).rejects.toThrow(/TRANSMISSION_FINGERPRINT_REQUIRED/);
   });

   it("does not present an incomplete contract as executable", () => {
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-restitution-obligations.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-restitution-obligations.test.ts
index db950600..fa0b2bfe 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-restitution-obligations.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-restitution-obligations.test.ts
@@ -1,7 +1,8 @@
 import { describe, expect, it } from "vitest";
 import { dispatchCursorRun } from "@/domains/execution/cursor-sdk-adapter";
 import { buildCursorGitMandateFromScope } from "@/domains/execution/cursor-git-option-a";
-import { evaluateContractReadiness } from "@/domains/execution/technical-contract";
+import { evaluateContractReadiness, projectIntegralContract } from "@/domains/execution/technical-contract";
+import { restitutionFormatMarkdown } from "@/domains/execution/restitution-format";
 import { technicalContractFingerprint } from "@/domains/execution/technical-contract-fingerprint";
 import {
   applyCommonRestitution,
@@ -50,6 +51,7 @@ describe("C1 restitution obligations", () => {
     expect(enriched.acceptance.commonObligations).toEqual({
       formatVersion: "v1",
       ...COMMON_RESTITUTION_OBLIGATIONS,
+      restitutionFormatText: restitutionFormatMarkdown(),
     });
     expect(enriched.gitScope?.businessMutation).toBe(false);
     expect(enriched.gitScope?.restitutionFolderRule).toBeNull();
@@ -230,4 +232,45 @@ describe("C1 restitution obligations", () => {
     expect(technicalContractFingerprint(moved)).not.toBe(technicalContractFingerprint(enriched));
     expect(technicalContractFingerprint(enriched)).toBe(technicalContractFingerprint(withScriptedRestitution(noraBody())));
   });
+
+  it("keeps the inspected format frozen when the current format function would differ", () => {
+    const enriched = applyCommonRestitution(noraBody(), null, "rctr_audit");
+    const frozen = enriched.acceptance.commonObligations?.restitutionFormatText ?? "";
+    expect(frozen).toBe(restitutionFormatMarkdown());
+    const projected = projectIntegralContract({
+      contractId: "ctr_format",
+      contractKey: "rctr_audit",
+      version: 1,
+      fingerprint: "fp",
+      status: "READY",
+      interventionId: null,
+      body: enriched,
+    });
+    expect(projected).toContain(frozen);
+    const historical = {
+      ...enriched,
+      acceptance: {
+        ...enriched.acceptance,
+        commonObligations: {
+          formatVersion: enriched.acceptance.commonObligations!.formatVersion,
+          sdkReport: enriched.acceptance.commonObligations!.sdkReport,
+          reviewHandoff: enriched.acceptance.commonObligations!.reviewHandoff,
+          gitProductions: enriched.acceptance.commonObligations!.gitProductions,
+        },
+      },
+    };
+    const historicalProjection = projectIntegralContract({
+      contractId: "ctr_format",
+      contractKey: "rctr_audit",
+      version: 1,
+      fingerprint: "fp",
+      status: "READY",
+      interventionId: null,
+      body: historical,
+    });
+    expect(historicalProjection).toContain("non figé");
+    expect(historicalProjection).not.toContain("Champs obligatoires");
+    expect(restitutionBlockedReasons(historical)).toContain("RESTITUTION_FORMAT_NOT_FROZEN");
+    expect(technicalContractFingerprint(enriched)).not.toBe(technicalContractFingerprint(historical));
+  });
 });

```
