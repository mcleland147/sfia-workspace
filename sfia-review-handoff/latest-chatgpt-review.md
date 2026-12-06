# Review Pack FULL — correctif de convergence — 06/12/2026

Cycle 8 — Delivery / implémentation. Profil Critical. Mono-cycle. Ce pack n'est pas une synthèse : le diff intégral depuis `76f6095b3f059bc6b54411a007c2542633eb1302` est inclus ci-dessous.

Verdict de cycle : READY FOR CHATGPT TECHNICAL REVIEW.

## Local Git Truth Check

Worktree produit : `/Users/morris/Projects/sfia-wt-next-structured-output-20261205`.
Remote : `mcleland147/sfia-workspace`.
Branche : `fix/next-structured-output-isolation`.
HEAD initial et parent : `76f6095b3f059bc6b54411a007c2542633eb1302`.
Parent de ce parent : `bc8aad187627e1b4d91bc1d51953d65277e48ecd`.
`origin/main` et merge-base : `c767ec60d52e0dedc6943fc278eb8dc25150f9cb`.
Avant le commit : 11 commits d'avance, 0 de retard, arbre propre.
HEAD livré, local et distant : `18d4618c34318338e0924c22ae408fd1737993f1`.
Après publication : 12 commits d'avance, 0 de retard. Push fast-forward `76f6095b..18d4618c`. Aucun force push.

Arbres de `18d4618c` :

- dépôt : `9db5033b6b0d2030519a1b644e2b6075868579cd`
- Next : `3fcdcf7daa14d2a5d422d0a6be37c47fcc0cc5e6`
- web : `1fd5ac1dc372b6088021bee5f632e041a20a6444`
- web/src : `24dfe60c3fa93b3fa034d9ae20dc726cd4bafc7e`

Lien commit : https://github.com/mcleland147/sfia-workspace/commit/18d4618c34318338e0924c22ae408fd1737993f1
Lien diff : https://github.com/mcleland147/sfia-workspace/compare/76f6095b3f059bc6b54411a007c2542633eb1302...18d4618c34318338e0924c22ae408fd1737993f1

31 fichiers. 507 insertions, 1088 suppressions. Aucun fichier créé. Aucun fichier supprimé. Aucun fichier temporaire de revue dans le commit.

## Décision appliquée

Précision Morris du 06/12/2026 : Nora qualifie l'autorisation, sa portée, sa cible et les conditions. Studio contrôle les préconditions applicatives et les conditions objectivement vérifiables. Aucune seconde confirmation systématique. Les gates sensibles existants restent. Une préparation de publication n'entre pas dans le chemin d'effet. La levée conversationnelle d'une restriction reste refusée.

## Clôture des écarts

- E01 : le module de confrontation lexicale est retiré. `divergence-assist.ts` ne conserve que les faits de décisions applicables et le libellé de résultat de commande. `levelASignals` et `potentialDivergenceCount` sont retirés. Les routeurs lexicaux dormants de révision sont retirés de `conversation-authority.ts`.
- E02 : `fragments` n'est plus un champ du contrat courant ni de l'ancre écrite. Un objet ancien qui le contient encore est lu après retrait du champ, sans redevenir une condition d'admission.
- E03 : le motif `HUMAN_ACT_UNANCHORED` et la phrase sur l'étayage du message sont retirés. Le refus restitue le code réel.
- E04 : publication et merge exigent un statut de condition explicite. Seul `NONE` autorise l'effet immédiat. `OPEN`, `UNVERIFIABLE`, `SATISFIED`, un statut absent ou incohérent bloquent au point d'admission. Le message USER persisté et son empreinte prouvent la provenance. Le préfixe de phrase n'est plus comparé. PREPARE ne crée ni plan ni mandat, gate existant conservé.
- E05 : le contexte porte les trajectoires proposées et retenue, leurs versions et leurs étapes dans l'ordre. Au-delà de 12 propositions, la liste est annoncée incomplète. Un texte tronqué est annoncé.
- R01 : une présentation absente reste absente. Une présentation nulle ou non conforme est retirée par `DecisionPresentationSchema` et n'invalide pas la décision.
- R02 : la provenance courante est relue sous `FOR UPDATE` dans la transaction, puis fusionnée sans doublon. Une cible non applicable n'est pas annoncée conservée.

## Contrôles conservés

Droits, propriétaire, projet, tour, message USER complet, empreinte, plan, chemin et branche structurés, PR demandée, restrictions, geste explicite de levée, idempotence, préparation distincte de l'autorisation, publication distincte du merge. `selectOpenPointCandidates` cherche des candidats et ne réactive pas. `qualifyCognitiveProfile` choisit le budget technique par défaut, sans lire le texte.

## Validations

`npx tsc --noEmit` : 39 erreurs, toutes sous `tests/`, aucune sous `src/`. Même niveau que `76f6095b`.
`git diff --check` : propre.
Tests PostgreSQL sur `sfia_next_e2e` uniquement.

- `human-act-sensitive-referent.pg.test.ts` : 10 passés.
- `journal-editorial-quality.pg.test.ts` : 5 passés.
- `knowledge-semantic-consistency.pg.test.ts` : 6 passés, dont deux équivalences concurrentes conservant `msg_origin`, `msg_left` et `msg_right`.
- `conversation-merge-security.pg.test.ts` : 5 passés.
- `structured-output-isolation.pg.test.ts` : 4 passés.
- `e2-unified-intent-conduction.pg.test.ts` : 4 passés.
- `human-decision-formalization.pg.test.ts` : 3 passés.
- `ml3-pilotage.pg.test.ts` filtré sur le contexte, le fil et la fenêtre cognitive : 3 passés, 46 non relancés.
- Unitaires : publication 5, merge 3, admission 9, éditorial 7, divergence 2, budget cognitif 6.

## Fake / Real

Les qualifications sont injectées. Elles ne prouvent pas la compréhension de Nora. Aucun effet GitHub REAL n'a été exécuté pour qualifier ce correctif. Le journal de démarrage DEV indique `github=REAL` : c'est la configuration héritée de la lane, pas une campagne d'effet. DETERMINISTIC PROVEN sur les contrats exercés. Pas BEHAVIOR PROVEN. Pas READY FOR REAL.

## DEV

URL `http://127.0.0.1:3100`. SHA `18d4618c34318338e0924c22ae408fd1737993f1`. Build `coOJKWKxgpMGAyo-X6-Rt`. PID 23237. CWD du worktree candidat `web/`. Login HTTP 200. Base et rôle `sfia_next_dev` sur 5433. Documents DEV imposés au démarrage. Version technique `0.0.0-dev`. NO RELEASE. Rollback du candidat précédent : `/tmp/sfia-dev-rollback-76f6095b-next`, build `g16qJfNSizYkLdNnRvSDI`. Le rollback `/tmp/sfia-dev-rollback-7c67913e-next` reste `aSNBE7hJ8uxFilQRelKpa`.

## RECETTE

PID 19349. URL `http://127.0.0.1:3200`. Login HTTP 200. Build `0okhoVe3MrL9ZDTdYWAYr`. SHA rapporté `2fcf4c71`. Base `sfia_next_recette_ml4`. Colonne `human_expression_anchor` absente, compte 0. Aucune action sur cette lane.

## Réserves

Les 39 erreurs TypeScript historiques de tests restent. Deux assertions de source historiquement rouges restent : `resolveLiftRestrictionTarget` absent parce que la levée conversationnelle est refusée avant tout résolveur, et `statusForOwnedProject` absent de la page portefeuille. Le mode PREPARE d'une publication ne prépare pas de plan : le gate existant qui limite les effets aux intentions `REQUEST_EFFECT` est conservé. La qualification Equipéo, DEV-03C et DEV-04 ne sont pas rejoués. Aucun mécanisme linguistique interdit n'est conservé à l'état désactivé.

## Diff intégral depuis 76f6095b

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index 6f673589..514c5a40 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -2,6 +2,8 @@

 **VALIDATED IN CONTENT BY MORRIS.** Construction livrée après `89e6f207`. Voir [décision](../governance/decisions/2026-12-05-exclusivite-cognitive-nora.md) et [cartographie et contrat technique](nora/cartographie-et-contrat-neutralite-linguistique-studio.md).

+**Suivi as-built — 06/12/2026.** Le correctif après `76f6095b` retire la confrontation lexicale, les signaux vides et les fragments du contrat courant. Le contexte initial donne à Nora les trajectoires proposées et retenue, leurs identifiants, versions, étapes dans l'ordre et objectifs. Une liste bornée ou un texte tronqué est annoncé. Nora qualifie elle-même confirmation, contradiction, complément, révision, autorisation et conditions. Studio n'ajoute pas de seconde confirmation lorsque cette qualification est claire et que les règles permettent l'exécution conversationnelle.
+
 Nora est seule responsable de comprendre et qualifier le langage naturel, y compris posture, choix, motivations, conditions et référents. Studio consomme la qualification structurée liée au tour authentifié, contrôle droits, contrats, objets, états, versions, restrictions, dépendances, ownership et exécute les effets propriétaires. Aucun fragment ou extrait obligatoire, contrôle lexical, requalification, veto linguistique ni fallback ; supprimer effectivement les mécanismes et stubs concernés, non les désactiver. La traçabilité serveur ne constitue pas une interprétation. Les décisions restent humaines. Préserver gestes explicites sensibles, mandats et gates D7/D9 ; pas d'affaiblissement ni d'autorisation inventée. Exposer le contexte D5 durable à Nora. Ne pas ajouter de moteur ni boucle cognitive systématique. La qualification de motivation D4 reste distincte de l'autorité D6. Les notes ci-dessous décrivent des états historiques as-built ; les exigences d'ancrage textuel sont supersédées pour la cible, pas déclarées déjà supprimées du code.

 # Note factuelle — 05/12/2026 — attribution de la motivation
diff --git a/projects/sfia-studio-next/architecture-technique/nora/cartographie-et-contrat-neutralite-linguistique-studio.md b/projects/sfia-studio-next/architecture-technique/nora/cartographie-et-contrat-neutralite-linguistique-studio.md
index 0ffd8c25..93e4bdb1 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/cartographie-et-contrat-neutralite-linguistique-studio.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/cartographie-et-contrat-neutralite-linguistique-studio.md
@@ -103,3 +103,9 @@ Tests existants à adapter selon impacts : human-act-admission, human-act-sensit
 Cycle de construction à router SFIA v2.6 au GO technique ; profil Critical justifié par frontières d'autorité. DEV uniquement 3100 / sfia_next_dev / schéma 032 / documents DEV, rollback du build aSNBE7hJ8uxFilQRelKpa ; vérifier état local, fast-forward du commit documentaire et concordance arbre web. RECETTE 3200 / sfia_next_recette_ml4 / schéma 031 protégée ; pas de migration ni action externe. Tests PG uniquement base sfia_next_e2e. Build et tsc (39 erreurs historiques rapportées, isoler nouvelles). Commit et publication du code exact du runtime DEV sur branche autorisée, SHA/parent/arbres dépôt/Next/web/web/src, build, diff et relecture distante. Review Pack FULL mono-cycle et handoff required/publish-in-cycle, commit mono-fichier FF, relecture distante et retour branche. ChatGPT revoit le code distant au-delà du handoff ; une insuffisance formelle reste signalée, pas de republication inutile si les preuves et sources sont disponibles.

 STOP si changement non autorisé, besoin de migration ou changement de gate, impossibilité de conserver une garantie sensible, défaut d'ownership, régression significative, divergence Git ou contamination DEV/RECETTE. Aucun GO technique dans ce document. Aucun ADOPTED ni BEHAVIOR PROVEN anticipé. Suite : revue de conception et GO distinct, construction intégrée, revue ChatGPT, qualification Morris, clôture, réception, GO RECETTE distinct, reprise N04.
+
+## 8. As-built du correctif après la revue du candidat 76f6095b
+
+Précision Morris du 06/12/2026, consignée ici sans nouvelle décision : Nora qualifie l'autorisation humaine, sa portée, sa cible et les conditions exprimées. Studio ne relit pas la phrase pour savoir si l'autorisation existe. Studio contrôle les préconditions applicatives et les conditions objectivement vérifiables, puis exécute seulement les effets admissibles. Une condition déclarée satisfaite n'est pas une preuve. Les gates sensibles déjà exigés restent opposables. Aucune seconde confirmation humaine systématique n'est ajoutée.
+
+Livré sur le commit de ce correctif, parent `76f6095b` : suppression du module de confrontation lexicale et de ses signaux ; retrait de `fragments` du contrat courant, avec lecture tolérante des objets anciens ; motifs de refus réels ; conditions structurées contrôlées à l'admission de publication et de merge ; contexte de trajectoire avec étapes et objectifs, liste bornée annoncée ; isolation d'une présentation nulle ; fusion de provenance sous verrou de ligne. Le mode PREPARE d'une publication reste hors du chemin d'effet, comme le gate existant le prévoyait : pas de plan et pas de mandat. La qualification naturelle Equipéo n'est pas rejouée par ce correctif.
diff --git a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
index af0df032..d9915a00 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Contrat technique : qualification sémantique et mobilisation gouvernée

+> **Suivi as-built — 06/12/2026.** Nora qualifie l'autorisation, sa portée, sa cible et les conditions. Studio vérifie les préconditions applicatives et les conditions objectivement vérifiables. `NONE` est une absence de condition explicitement qualifiée. `OPEN`, `UNVERIFIABLE`, `SATISFIED`, un statut absent ou incohérent sur un effet sensible ne deviennent pas une autorisation. Une préparation n'est pas une autorisation. Une publication n'est pas un merge. Ce suivi ne modifie pas SEM-01–08.
+
 > **Suivi as-built — 03/12/2026, continuité du lot B.** La révision transmise avec une qualification est celle qui l'a produite. Un échec technique ne crée pas `AWAIT_PILOT`. Une attente déjà établie reste opposable à une relance autonome, et un nouvel acte du Pilote peut la lever. Ce suivi ne modifie pas SEM-01–08.

 > **Suivi as-built — 03/12/2026.** La réutilisation d'une qualification après une frontière technique dépend de la filiation du travail courant (`proposedCognitiveWorkId`, relation structurée, révision du checkpoint). L'inclusion entre formulations n'est plus une preuve. Ce suivi ne modifie pas SEM-01–08 ni le contrat validé.
diff --git a/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-journal.md b/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-journal.md
index fdaff717..ce335392 100644
--- a/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-journal.md
+++ b/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-journal.md
@@ -2,6 +2,8 @@

 **VALIDATED IN CONTENT BY MORRIS.** Construction livrée après `89e6f207`. Voir [décision](../../governance/decisions/2026-12-05-exclusivite-cognitive-nora.md) et [cartographie et contrat](../nora/cartographie-et-contrat-neutralite-linguistique-studio.md).

+**Suivi as-built — 06/12/2026.** Une présentation de décision absente reste absente. Une présentation nulle ou non conforme au schéma est retirée et n'invalide pas la décision. La fusion d'une provenance supplémentaire relit la ligne courante sous verrou, dans la même transaction que l'écriture. Une cible qui n'est plus applicable n'est pas annoncée comme conservée. L'équivalence ne devient pas une révision.
+
 Nora qualifie motivation exprimée par le Pilote, analyse propre et absence de motivation ; Studio persiste la catégorie structurée, la lie à la source humaine authentifiée et à la décision D6, sans exiger de fragments ni vérifier la formulation. Ce rattachement trace l'origine, ne démontre pas à lui seul la fidélité sémantique. Titre/résumé et explication D4 facultatifs ne modifient jamais l'énoncé officiel D6 ni son autorité ; préserver versionnement, idempotence, propriété, provenance, isolation d'une proposition invalide et correction humaine sous règles applicables. Ne pas réécrire les anciennes données. Aucun backfill ou migration présumé. Les notes factuelles historiques ci-dessous restent valables pour leur SHA, non pour la nouvelle cible lorsqu'elles exigent des extraits.

 # Note factuelle — 05/12/2026 — motivation attribuée ou lecture de Nora
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 186703e2..66c8fb0d 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,9 @@
+## Complément DEV — 06/12/2026 — convergence linguistique et autorisations structurées
+
+Parent `76f6095b`. Précision Morris du 06/12 : Nora qualifie l'autorisation, sa portée, sa cible et les conditions. Studio contrôle les préconditions applicatives et les conditions objectivement vérifiables. Une demande conditionnelle, une préparation, une publication et une condition déclarée satisfaite ne sont pas des autorisations immédiates. Aucune seconde confirmation systématique. Les gates sensibles existants restent, dont le refus conversationnel de lever une restriction.
+
+La confrontation lexicale des décisions, les signaux de niveau A et le champ `fragments` du contrat courant sont retirés. L'ancre nouvelle référence le message, l'intention et le référent, sans extrait. Un refus d'acte restitue son motif réel. Publication et merge exigent un statut de condition explicite `NONE` au point d'admission pour un effet immédiat. Une préparation seule ne crée pas de mandat. Le texte transmis n'est plus comparé comme preuve ; le message USER persisté et son empreinte le sont. Le contexte de Nora porte les trajectoires proposées et retenue, leurs étapes dans l'ordre, et signale une liste bornée ou un texte tronqué. Une présentation explicitement nulle est isolée. La fusion de provenance relit la ligne verrouillée dans la transaction. Aucune migration. NO RELEASE. `0.0.0-dev`. RECETTE non touchée. Le SHA servi est celui du commit de cette note, vérifié dans le handoff. Qualification Equipéo non rejouée.
+
 ## Complément DEV — 05/12/2026 — exclusivité cognitive de Nora

 Base documentaire `89e6f207`. Nora qualifie la posture, la motivation, la cible et les opérations. Studio n'exige plus d'extrait, ne choisit plus une trajectoire non désignée, et ne lit plus la phrase pour admettre une publication ou un merge. Les gates de plan, d'empreinte, de PR, de condition structurée, de restriction et de geste explicite restent. Une présentation éditoriale invalide est isolée par son schéma. La provenance d'équivalence passe par le fence du tour. Aucune migration. NO RELEASE. RECETTE non touchée. Le SHA servi est celui du commit de cette note, vérifié dans le handoff.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index b8a81c01..6fa923e8 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Living Roadmap

+## ÉTAT COURANT — 06/12/2026 — correctif de convergence après revue du candidat 76f6095b
+
+Morris précise que Nora qualifie l'autorisation, sa portée, sa cible et les conditions, et que Studio contrôle les préconditions applicatives et les conditions vérifiables. Le correctif retire les mécanismes lexicaux encore présents, les fragments du contrat courant, l'ancien motif d'ancrage, et fait contrôler les conditions au point d'admission. Le contexte de trajectoire porte les étapes. La présentation nulle est isolée. La provenance concurrente est fusionnée sous verrou. Les gates sensibles existants ne sont pas élargis : une préparation de publication ne crée toujours pas de mandat, et la levée conversationnelle d'une restriction reste refusée. NO RELEASE. `0.0.0-dev`. Parent `76f6095b`. Le SHA servi est celui du commit de cette note. Qualification Equipéo non rejouée. RECETTE protégée. R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. N01 ACCEPTED WITH MINOR RESERVES. N02/N03 ACCEPTED WITH RESERVES. N04-01 BLOCKED PENDING RECEPTION. N04-02 EXERCÉ — NON QUALIFIÉ. N04-03/04 NOT RUN. V01–V12 DEFERRED. STABLE NOT AVAILABLE. NOT ADOPTED. Suite : revue technique ChatGPT, puis qualification naturelle Equipéo par Morris.
+
 ## ÉTAT COURANT — 05/12/2026 — convergence exclusivité cognitive Nora / neutralité linguistique Studio

 Morris valide le principe et la suppression effective (pas de désactivation) de toute interprétation du langage naturel du Pilote par Studio. [Décision](decisions/2026-12-05-exclusivite-cognitive-nora.md) · [Cartographie et contrat technique](../architecture-technique/nora/cartographie-et-contrat-neutralite-linguistique-studio.md). Candidat technique 7c67913e, handoff a1d57ca3, DEV 3100, build aSNBE7hJ8uxFilQRelKpa rapporté. DEV-03A proposition conversationnelle observée ; DEV-03B actualisation 2→9 cycles prévisionnels observée avec réserves (contexte autonome, libellé, activités) ; DEV-03C FAIL sur résultat attendu : deux refus affichés après une demande naturelle de rétention et ouverture, aucun cycle ouvert visible. Cause exacte et effets partiels en base NON OBSERVÉS. DEV-04 NOT RUN. DEV-01/02 verdicts historiques préservés. Réception DEV suspendue.
diff --git a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
index 211c281f..36f9efa4 100644
--- a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
+++ b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement

+## Checkpoint 06/12/2026 — correctif de convergence après 76f6095b
+
+IMPLEMENTED pour le retrait de la confrontation lexicale, des fragments du contrat courant, de l'ancien motif d'ancrage, et pour le contrôle des conditions structurées à l'admission de publication et de merge. Le contexte de trajectoire expose les étapes. Une présentation nulle est isolée. La fusion de provenance est transactionnelle. COVERAGE VERIFIED sur les tests ciblés de ce correctif, dont une double équivalence concurrente sur `sfia_next_e2e`. DETERMINISTIC PROVEN sur ces contrats exercés. Pas de qualification LIVE. Pas d'effet GitHub REAL. BEHAVIOR PROVEN non déclaré. READY FOR REAL non déclaré. DEV-03C non rejoué. DEV-04 NOT RUN. Réception DEV non prononcée. Les 39 erreurs TypeScript historiques de tests restent. Le mode PREPARE d'une publication reste hors effet, gate existant préservé.
+
 ## Checkpoint 05/12/2026 — construction de la neutralité linguistique

 IMPLEMENTED sur la branche candidate après `89e6f207`. Admission sans extrait. Rétention seulement sur la cible désignée. Motivation selon la catégorie de Nora. Publication et merge sans lecture de la phrase, avec plan, empreinte, PR et condition structurée. Présentation éditoriale invalide isolée. Provenance d'équivalence sous fence. COVERAGE VERIFIED sur les tests ciblés exécutés. BEHAVIOR PROVEN non déclaré. DEV-03C non rejoué. DEV-04 NOT RUN. Réception DEV non prononcée.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
index 7b13cbf5..70898c04 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
@@ -419,7 +419,7 @@ export function resolveProfileType(override?: PolicyProfileType): PolicyProfileT
  * depth semantically via tools and structured qualification — never via length.
  * `userText` is retained for API stability / future semantic override wiring only.
  */
-export function qualifyCognitiveProfile(_userText: string): {
+export function qualifyCognitiveProfile(): {
   profile: CognitiveProfile;
   effort: ReasoningEffort;
   reasonCodes: string[];
@@ -460,7 +460,7 @@ export function buildCognitivePolicy(
   },
 ): CognitivePolicy {
   const profileType = resolveProfileType(overrideType);
-  const q = qualifyCognitiveProfile(userText);
+  const q = qualifyCognitiveProfile();
   const profile = opts?.profileHint ?? q.profile;
   // Profile (nature of work) ≠ effort (mobilized depth). When only a profile
   // hint is set, derive a proportional effort default — never leave
@@ -686,7 +686,7 @@ export function resolveContinuityCognitivePolicy(input: {
 }): CognitivePolicy {
   const mode = admissionModeFromEnv();
   const profile =
-    input.profileHint ?? qualifyCognitiveProfile(input.seed).profile;
+    input.profileHint ?? qualifyCognitiveProfile().profile;
   const proposedModel = (input.proposal?.modelId ?? "").trim() || null;
   const proposedEffort = (input.proposal?.effort ?? "").trim() || null;
   const heldModel = (input.held?.modelId ?? "").trim() || null;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/conversation-merge-authority.ts b/projects/sfia-studio-next/web/src/domains/conversation/conversation-merge-authority.ts
index f2e349bf..bb71b8f0 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/conversation-merge-authority.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/conversation-merge-authority.ts
@@ -408,29 +408,26 @@ export async function admitConversationalMergeMandate(input: {
   conditionText?: string | null;
   autoDispatch?: boolean;
 }): Promise<ConversationalMergeMandateOutcome> {
-  const statement = input.userStatement.trim().slice(0, 500);
-  if (!input.userMessageId?.trim() || !statement) {
+  if (!input.userMessageId?.trim()) {
     return emptyOutcome({ reasonCode: "MISSING_USER_ACT", reason: "Acte USER durable requis" });
   }
-
-  // Structured condition from Nora. A declared SATISFIED is not a proof.
-  const conditionStatus = input.conditionStatus ?? null;
-  if (conditionStatus === "OPEN" || conditionStatus === "UNVERIFIABLE") {
+  if (!input.wantsMergeFromQual) {
     return emptyOutcome({
       attempted: true,
-      reasonCode: "CONDITION_OPEN",
-      reason:
-        input.conditionText?.trim() ||
-        "Condition de merge ouverte ou non vérifiable — aucun effet immédiat",
+      reasonCode: "NO_MERGE_QUAL",
+      reason: "Qualification durable sans intention merge explicite",
     });
   }
-  // SATISFIED in qualification alone is never enough — no invented satisfaction proof.
-  if (conditionStatus === "SATISFIED") {
+  const conditionStatus = input.conditionStatus ?? null;
+  if (conditionStatus !== "NONE") {
     return emptyOutcome({
       attempted: true,
-      reasonCode: "CONDITION_UNPROVEN",
+      reasonCode: conditionStatus === "SATISFIED" ? "CONDITION_UNPROVEN" : "CONDITION_OPEN",
       reason:
-        "Condition déclarée satisfaite sans preuve applicable — aucun effet (pas d'invention de preuve)",
+        conditionStatus === "SATISFIED"
+          ? "Condition déclarée satisfaite sans preuve applicable — aucun effet (pas d'invention de preuve)"
+          : input.conditionText?.trim() ||
+            "Condition de merge absente, ouverte ou non vérifiable — aucun effet immédiat",
     });
   }

@@ -438,21 +435,13 @@ export async function admitConversationalMergeMandate(input: {
     pilotId: input.pilotId,
     projectId: input.projectId,
     userMessageId: input.userMessageId,
-    userStatement: statement,
+    userStatement: input.userStatement,
     clientTurnKey: input.clientTurnKey ?? null,
   });
   if (!provenance.ok) {
     return emptyOutcome({ reasonCode: provenance.reasonCode, reason: provenance.reason });
   }
-
-  // E08-S02 — durable qualification owns métier routing; lexical verb lists are not required.
-  if (!input.wantsMergeFromQual) {
-    return emptyOutcome({
-      attempted: true,
-      reasonCode: "NO_MERGE_QUAL",
-      reason: "Qualification durable sans intention merge explicite",
-    });
-  }
+  const statement = provenance.officialStatement;

   // P0-M02 — resolve exact documentary target; never "latest COMPLETED" for a named PR.
   const target = await resolveDocumentaryMergeTarget({
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/conversation-publication-authority.ts b/projects/sfia-studio-next/web/src/domains/conversation/conversation-publication-authority.ts
index 4d17d479..e2d9cbca 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/conversation-publication-authority.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/conversation-publication-authority.ts
@@ -44,7 +44,10 @@ export async function assertPersistedUserPublicationAct(input: {
   userMessageId: string;
   userStatement: string;
   clientTurnKey?: string | null;
-}): Promise<{ ok: true; conversationId: string; contentFingerprint: string } | { ok: false; reasonCode: string; reason: string }> {
+}): Promise<
+  | { ok: true; conversationId: string; contentFingerprint: string; officialStatement: string }
+  | { ok: false; reasonCode: string; reason: string }
+> {
   const msgId = input.userMessageId.trim();
   if (!msgId) {
     return { ok: false, reasonCode: "MISSING_USER_ACT", reason: "Acte USER durable requis" };
@@ -99,20 +102,10 @@ export async function assertPersistedUserPublicationAct(input: {
     };
   }

-  const statement = normalizeActText(input.userStatement).slice(0, 500);
   const persisted = normalizeActText(row.content);
   if (!persisted) {
     return { ok: false, reasonCode: "EMPTY_USER_CONTENT", reason: "Contenu USER vide" };
   }
-  // Admit truncates to 500 — statement must match that prefix of the persisted USER act.
-  const persistedPrefix = persisted.slice(0, 500);
-  if (statement !== persistedPrefix && !persisted.startsWith(statement)) {
-    return {
-      ok: false,
-      reasonCode: "STATEMENT_MISMATCH",
-      reason: "Énoncé du mandat non concordant avec le message USER persisté",
-    };
-  }

   const turnKey = input.clientTurnKey?.trim() || null;
   if (turnKey) {
@@ -145,6 +138,7 @@ export async function assertPersistedUserPublicationAct(input: {
     ok: true,
     conversationId: row.conversationId,
     contentFingerprint: actFingerprint(persisted),
+    officialStatement: persisted.slice(0, 500),
   };
 }

@@ -194,23 +188,35 @@ export async function admitConversationalPublicationMandate(input: {
   qualifiedPath?: string | null;
   qualifiedBranch?: string | null;
   wantsPublishFromQual: boolean;
+  /** Explicit structured status. Anything other than NONE blocks authorization. */
+  conditionStatus: "NONE" | "OPEN" | "SATISFIED" | "UNVERIFIABLE";
   autoResumeMission?: boolean;
 }): Promise<ConversationalPublicationMandateOutcome> {
-  const statement = input.userStatement.trim().slice(0, 500);
-  if (!input.userMessageId?.trim() || !statement) {
+  if (!input.userMessageId?.trim()) {
     return emptyOutcome({ reasonCode: "MISSING_USER_ACT", reason: "Acte USER durable requis" });
   }
+  if (input.wantsPublishFromQual && input.conditionStatus !== "NONE") {
+    return emptyOutcome({
+      attempted: true,
+      reasonCode: input.conditionStatus === "SATISFIED" ? "CONDITION_UNPROVEN" : "CONDITION_OPEN",
+      reason:
+        input.conditionStatus === "SATISFIED"
+          ? "Condition déclarée satisfaite sans preuve applicable — publication non autorisée"
+          : "Condition de publication ouverte, non vérifiable ou non qualifiée — aucun mandat",
+    });
+  }

   const provenance = await assertPersistedUserPublicationAct({
     pilotId: input.pilotId,
     projectId: input.projectId,
     userMessageId: input.userMessageId,
-    userStatement: statement,
+    userStatement: input.userStatement,
     clientTurnKey: input.clientTurnKey ?? null,
   });
   if (!provenance.ok) {
     return emptyOutcome({ reasonCode: provenance.reasonCode, reason: provenance.reason });
   }
+  const statement = provenance.officialStatement;

   const row = (
     await db
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 61ae3e27..246c16a7 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -2,10 +2,6 @@ import { createHash } from "node:crypto";
 import { mkdirSync, writeFileSync } from "node:fs";
 import { join } from "node:path";
 import { newId } from "@/lib/ids";
-import {
-  buildLevelAClarification,
-  type LevelASignal,
-} from "@/domains/decisions/divergence-assist";
 import {
   buildCognitivePolicy,
   COGNITIVE_POLICY_VERSION,
@@ -65,11 +61,6 @@ export type NoraGenerateInput = {
   knowledgeSnippets?: string[];
   /** D5/D6 + CKI guidance snippets — never authority. */
   pilotageSnippets?: string[];
-  /**
-   * Structured Level A signals (same contract as nora-context).
-   * Preferred over parsing formatted snippets. Never D6 authority.
-   */
-  levelASignals?: LevelASignal[];
   /** Observability: ASSOCIATED | RESOLVED | DELIVERED | UNAVAILABLE | NONE */
   ckiDelivery?: string;
   onProvisionalChunk?: (chunk: string) => void;
@@ -233,9 +224,9 @@ const SYSTEM_INSTRUCTIONS = [
   "- Pour investiguer: utilise les outils D4 de lecture fournis; un titre non lu n'est pas une source consultée.",
   "- Si un outil refuse/partiel/périmé: dis-le; ne fabrique pas le contenu.",
   "- Pour l'état des restrictions: fie-toi à `restrictions_actives=` de la projection courante. Un historique APPLY_RESTRICTION n'implique pas une restriction encore active. Si la projection dit `aucune`, tu peux l'affirmer; si la projection est absente/indisponible, dis-le sans inventer.",
-  "Contradictions assistées (B13 — Niveau A):",
-  "- Si le contexte signale une suspicion de divergence entre décisions applicables, explique les décisions, la différence, la portée et demande une clarification ciblée.",
-  "- Une suspicion n'est PAS une interdiction D6 ni un conflit matériel prouvé ; ne déclare jamais une décision révoquée ou remplacée de ta seule initiative.",
+  "Décisions applicables:",
+  "- Le contexte te donne les décisions, restrictions, statuts et relations durables. Tu qualifies toi-même confirmation, contradiction, complément ou révision.",
+  "- Studio ne te signale aucune suspicion lexicale. Tu ne déclares jamais une décision révoquée ou remplacée de ta seule initiative.",
   "- Tu ne produis jamais de HumanDecision ; tu ne transformes pas ton texte en autorité.",
   "- Si le Pilote exprime un remplacement clair avec cible certaine, ne pas ajouter une confirmation artificielle.",
   "Conduite:",
@@ -798,29 +789,12 @@ async function fixtureReply(
     /\b(document|note|synthèse|rapport|doc_)/i.test(input.userText);
   const wantsCompare = /compar(e|er|aison)|option/i.test(input.userText);
   const pilotageJoined = (input.pilotageSnippets ?? []).join("\n");
-  // C01: structured signals preferred (same entry contract as conversation path).
-  const primarySignal = (input.levelASignals ?? []).find(
-    (s) => s.authorityClaim === "NONE" && s.framing !== "COMPATIBLE_RESTATEMENT",
-  ) ?? (input.levelASignals ?? []).find((s) => s.authorityClaim === "NONE");

   let body =
     `Nora (fixture FAKE, not LIVE): intention notée — « ${input.userText.slice(0, 200)} ».\n\n` +
     `Politique: profile=${policy.profile} type=${policy.profileType} effort=${policy.effortRequested} model=${policy.modelRequested}.\n\n`;

-  // B13 Level A — cognitive clarification only; never a D6 mutation or authority claim.
-  if (primarySignal) {
-    body +=
-      "## Suspicion de divergence (Niveau A — cognitive, pas une interdiction D6)\n\n" +
-      buildLevelAClarification({
-        priorStatement: primarySignal.priorStatement,
-        newExpression: input.userText,
-        objectRef: primarySignal.objectRef,
-        framing: primarySignal.framing,
-      }) +
-      "\n\n**Recommandation conditionnelle** — pas une HumanDecision, pas un GO, pas un blocage D6.\n" +
-      `framing=${primarySignal.framing} signal=${primarySignal.kind} decisionId=${primarySignal.decisionId}\n` +
-      "Un conflit matériel déterministe n'est établi que par le contrôle d'autorité serveur au point d'effet.\n\n";
-  } else if (wantsCompare || policy.profile !== "simple") {
+  if (wantsCompare || policy.profile !== "simple") {
     body +=
       "## Analyse comparative (fixture)\n\n" +
       "| Critère | Option A | Option B |\n| --- | --- | --- |\n| Complexité | Plus simple | Plus distribuée |\n| Risque | À qualifier | Coordination |\n\n" +
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-restitution.ts b/projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-restitution.ts
index ea0774e4..5f5551ed 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-restitution.ts
@@ -150,9 +150,7 @@ function effectSplit(effect: NonNullable<PilotageEffectView>): {
       const lines = [
         effect.reasonCode === "ADMISSION_DEPENDENCY_BLOCKED"
           ? "Un effet qui dépend d'une intention non admise n'a pas été exécuté."
-          : effect.reasonCode === "HUMAN_ACT_UNANCHORED"
-            ? "Cet acte n'a pas été enregistré : il n'est pas étayé par ton message."
-            : effect.reasonCode === "HUMAN_ACT_EXPLICIT"
+          : effect.reasonCode === "HUMAN_ACT_EXPLICIT"
               ? "Cette levée ou ce retrait de protection n'a pas été exécuté. Le pilotage demande une confirmation sur la cible exacte."
               : "Cette intention de gouvernance n'a pas été exécutée.",
         reason
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
index 2812221c..c14ecd6e 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
@@ -1348,7 +1348,6 @@ export async function runNoraCognitiveTurn(
       ],
       knowledgeSnippets: input.knowledgeSnippets,
       pilotageSnippets: input.pilotageSnippets,
-      levelASignals: input.levelASignals,
       ckiDelivery: input.ckiDelivery,
       toolScope: input.toolScope,
       policyOverride: probePolicyUsed,
@@ -1997,7 +1996,6 @@ export async function runNoraCognitiveTurn(
           ],
           knowledgeSnippets: knowledgeForSegment,
           pilotageSnippets: input.pilotageSnippets,
-          levelASignals: input.levelASignals,
           ckiDelivery: input.ckiDelivery,
           onProvisionalChunk: input.onProvisionalChunk,
           toolScope: input.toolScope,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
index e80c9597..fb98eab4 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
@@ -267,8 +267,8 @@ export const QualifiedIntentItemSchema = z.object({
       /** C18 — specific acceptance criteria for prepare_cursor_contract (≠ remainingWork). */
       acceptanceCriteria: z.array(z.string().min(1).max(LIVE_PROSE_HARD_MAX)).max(40).optional(),
       /**
-       * Nora's proposal of a human act. Studio admits it only after checking
-       * the excerpts against the persisted pilot message.
+       * Nora's structured reading of a human act. Studio checks the posture
+       * and the designated referent. It does not read the pilot's wording.
        */
       humanAct: z
         .object({
@@ -281,10 +281,6 @@ export const QualifiedIntentItemSchema = z.object({
             "REJECTION",
             "AMBIGUOUS",
           ]),
-          fragments: z
-            .array(z.object({ text: z.string().max(500) }).strict())
-            .max(8)
-            .default([]),
           expressedChoice: z.string().max(500).optional(),
           scope: z.string().max(120).optional(),
           conditions: z.string().max(500).optional(),
@@ -672,6 +668,7 @@ export function prepareLiveStructuredOutput(raw: unknown): {
     };
   }
   const record = { ...(raw as Record<string, unknown>) };
+  const detachedEditorial = detachUnusableDecisionPresentations(record);
   let detachedTitle = false;
   let detachedAssessment = false;
   const title = record.suggestedPreparationTitle;
@@ -692,7 +689,8 @@ export function prepareLiveStructuredOutput(raw: unknown): {
   const beforeProposal = record.documentProposal;
   const isolated = isolateInvalidDocumentProposal(record);
   const proposalChanged = record.documentProposal !== beforeProposal;
-  const adjusted = detachedTitle || detachedAssessment || isolated.detached || proposalChanged;
+  const adjusted =
+    detachedTitle || detachedAssessment || isolated.detached || proposalChanged || detachedEditorial;
   if (!adjusted) {
     return {
       value: raw,
@@ -778,20 +776,34 @@ export function inspectLiveStructuredOutput(text: string): StructuredOutputInspe
 }

 /** A presentation that fails its own schema is dropped. It does not reject the turn. */
-function detachUnusableDecisionPresentations(value: unknown): void {
-  if (!value || typeof value !== "object" || Array.isArray(value)) return;
+function detachUnusableDecisionPresentations(value: unknown): boolean {
+  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
   const intents = (value as { intents?: unknown }).intents;
-  if (!Array.isArray(intents)) return;
+  if (!Array.isArray(intents)) return false;
+  let changed = false;
   for (const intent of intents) {
     if (!intent || typeof intent !== "object") continue;
     const parameters = (intent as { parameters?: unknown }).parameters;
     if (!parameters || typeof parameters !== "object") continue;
-    const presentation = (parameters as { decisionPresentation?: unknown }).decisionPresentation;
-    if (presentation == null) continue;
-    if (!DecisionPresentationSchema.safeParse(presentation).success) {
-      delete (parameters as { decisionPresentation?: unknown }).decisionPresentation;
+    if ("decisionPresentation" in parameters) {
+      const presentation = (parameters as { decisionPresentation?: unknown }).decisionPresentation;
+      if (presentation == null || !DecisionPresentationSchema.safeParse(presentation).success) {
+        delete (parameters as { decisionPresentation?: unknown }).decisionPresentation;
+        changed = true;
+      }
+    }
+    const humanAct = (parameters as { humanAct?: unknown }).humanAct;
+    if (
+      humanAct &&
+      typeof humanAct === "object" &&
+      !Array.isArray(humanAct) &&
+      "fragments" in humanAct
+    ) {
+      delete (humanAct as { fragments?: unknown }).fragments;
+      changed = true;
     }
   }
+  return changed;
 }

 function sourceForQualificationParse(raw: unknown): unknown {
@@ -1156,7 +1168,6 @@ export type DurablePilotageBinding = {
   statement?: string;
   humanAct?: {
     posture?: string;
-    fragments?: Array<{ text?: string }>;
     expressedChoice?: string;
     scope?: string;
     conditions?: string;
@@ -1340,6 +1351,12 @@ export type SemanticStudioProjection = {
       };
   publication: {
     wantsPublish: boolean;
+    /** Technical plan may be prepared. This is not an authorization to execute. */
+    mayPrepare: boolean;
+    /** Clear, unconditional REQUEST_EFFECT that the existing conversational path may authorize. */
+    mayAuthorize: boolean;
+    conditionStatus: "NONE" | "OPEN" | "SATISFIED" | "UNVERIFIABLE";
+    conditionText: string | null;
     needsExplicitPath: boolean;
     path: string | null;
     targetPath: string | null;
@@ -1363,6 +1380,28 @@ export type SemanticStudioProjection = {
   simpleDialogue: boolean;
 };

+export type StructuredConditionStatus = "NONE" | "OPEN" | "SATISFIED" | "UNVERIFIABLE";
+
+/** A declared condition is never treated as absent. SATISFIED is not a proof. */
+export function structuredEffectCondition(parameters: {
+  effectCondition?: string | null;
+  effectConditionStatus?: string | null;
+}): { status: StructuredConditionStatus; text: string | null; blocksImmediate: boolean } {
+  const text = parameters.effectCondition?.trim() || null;
+  const raw = parameters.effectConditionStatus?.trim() || null;
+  const known =
+    raw === "NONE" || raw === "OPEN" || raw === "SATISFIED" || raw === "UNVERIFIABLE";
+  let status: StructuredConditionStatus;
+  if (raw == null) status = text ? "OPEN" : "NONE";
+  else if (!known || (raw === "NONE" && text)) status = "OPEN";
+  else status = raw;
+  return {
+    status,
+    text: status === "NONE" ? null : text,
+    blocksImmediate: status !== "NONE",
+  };
+}
+
 export function projectStudioEffects(q: NoraTurnQualification): SemanticStudioProjection {
   const effects = effectIntents(q);
   // Documentary PREPARE|REQUEST_EFFECT — materialize path (not D6/D7/D9).
@@ -1445,8 +1484,23 @@ export function projectStudioEffects(q: NoraTurnQualification): SemanticStudioPr
     : null;

   const path = publish?.parameters.publicationPath?.trim() || publish?.parameters.pathHint?.trim() || null;
+  const publicationCondition = structuredEffectCondition(publish?.parameters ?? {});
+  const publicationMode = publish?.mode;
+  const publicationIsWrite =
+    publish?.capabilityId === "d7.prepare_publication" ||
+    publish?.capabilityId === "d7.dispatch_publication";
+  const mayPrepare = Boolean(
+    publicationIsWrite && (publicationMode === "PREPARE" || publicationMode === "REQUEST_EFFECT"),
+  );
+  const mayAuthorize = Boolean(
+    mayPrepare && publicationMode === "REQUEST_EFFECT" && !publicationCondition.blocksImmediate,
+  );
   const publication = {
-    wantsPublish: Boolean(publish),
+    wantsPublish: mayPrepare,
+    mayPrepare,
+    mayAuthorize,
+    conditionStatus: publicationCondition.status,
+    conditionText: publicationCondition.text,
     needsExplicitPath: Boolean(publish) && !path,
     path,
     targetPath: path,
@@ -1468,22 +1522,11 @@ export function projectStudioEffects(q: NoraTurnQualification): SemanticStudioPr
       ? Math.trunc(mergePrRaw)
       : null;
   const mergeRepo = mergePub?.parameters.repositoryFullName?.trim() || null;
-  const conditionText = mergePub?.parameters.effectCondition?.trim() || null;
-  const conditionStatusRaw = mergePub?.parameters.effectConditionStatus;
-  const conditionStatus: SemanticStudioProjection["merge"]["conditionStatus"] =
-    conditionStatusRaw === "OPEN" ||
-    conditionStatusRaw === "SATISFIED" ||
-    conditionStatusRaw === "UNVERIFIABLE"
-      ? conditionStatusRaw
-      : conditionText
-        ? "OPEN"
-        : "NONE";
+  const mergeCondition = structuredEffectCondition(mergePub?.parameters ?? {});
+  const conditionText = mergeCondition.text;
+  const conditionStatus = mergeCondition.status;
   // Open condition ⇒ no immediate merge effect from projection.
-  const mergeWantsImmediate =
-    Boolean(mergePub) &&
-    conditionStatus !== "OPEN" &&
-    conditionStatus !== "UNVERIFIABLE" &&
-    conditionStatus !== "SATISFIED";
+  const mergeWantsImmediate = Boolean(mergePub) && !mergeCondition.blocksImmediate;
   const mergeClarify =
     mergePub && !mergePr
       ? "Numéro de PR documentaire manquant pour le merge."
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index b69612ad..28b00119 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -214,6 +214,31 @@ import {
   type TurnProjection,
 } from "./turn-projection";

+function humanActRefusalText(code: string): string {
+  switch (code) {
+    case "HUMAN_ACT_REQUIRED":
+      return "La qualification de cet acte est absente. Aucune décision n'a été enregistrée.";
+    case "HUMAN_ACT_POSTURE":
+    case "HUMAN_ACT_NOT_ESTABLISHED":
+      return "Cet acte n'est pas établi. Aucune décision n'a été enregistrée.";
+    case "HUMAN_ACT_AMBIGUOUS":
+      return "Plusieurs lectures restent possibles. Aucune décision n'a été enregistrée.";
+    case "HUMAN_ACT_CONDITIONAL":
+      return "Le choix reste conditionnel. Aucune décision inconditionnelle n'a été enregistrée.";
+    case "HUMAN_ACT_REJECTION":
+      return "Ce refus n'a pas été converti en validation. Aucune décision inverse n'a été enregistrée.";
+    case "HUMAN_ACT_REFERENT_STALE":
+      return "La version désignée n'est plus en vigueur. Aucune décision n'a été enregistrée.";
+    case "HUMAN_ACT_OPERATION":
+      return "Cette opération n'est pas un acte humain admissible. Aucun effet n'a été enregistré.";
+    default:
+      if (code.startsWith("HUMAN_ACT_REFERENT")) {
+        return "La cible désignée n'est pas utilisable. Aucune décision n'a été enregistrée.";
+      }
+      return "La qualification structurée ne permet pas cet effet. Aucune décision n'a été enregistrée.";
+  }
+}
+
 /**
  * S05 R-01 — gather owner-side evidence for one unresolved sibling.
  * true = correlated owner row found; false = applicable owners probed empty;
@@ -1728,7 +1753,7 @@ export async function postUserMessageAndNora(

   // SEM/TV: Nora qualifies first; same-turn D5/D6 runs after structured qualification.
   // Prior-turn D5/D6 facts still arrive via buildNoraPilotageContext projection only.
-  const pilotageCtx = await buildNoraPilotageContext(pilotId, preparationId, content);
+  const pilotageCtx = await buildNoraPilotageContext(pilotId, preparationId);

   // E08 — owner publication facts for follow-up verification (branch/path/SHA/PR).
   // Read-only D8 projection; never invents merge. Bounded to avoid context bloat.
@@ -1879,7 +1904,6 @@ export async function postUserMessageAndNora(
             ...publicationOwnerSnippets,
           ],
           pilotageSnippets: pilotageCtx.snippets,
-          levelASignals: pilotageCtx.levelASignals,
           ckiDelivery: pilotageCtx.ckiDelivery,
           generateReply: opts?.generateReply,
           toolScope: {
@@ -2633,16 +2657,18 @@ export async function postUserMessageAndNora(
       continue;
     }
     if (refusal.reason.startsWith("HUMAN_ACT_")) {
+      const code = refusal.reason.split(":")[0] ?? "HUMAN_ACT_REQUIRED";
       pilotageEffectRecords.push({
         attempted: false,
-        intentClarity: "CLEAR",
+        intentClarity: code === "HUMAN_ACT_AMBIGUOUS" ? "AMBIGUOUS" : "CLEAR",
         status: "NOT_EXECUTED",
-        reasonCode: "HUMAN_ACT_UNANCHORED",
-        reason:
-          "Cet acte n'est pas étayé par ton message. Aucune décision n'a été enregistrée.",
+        reasonCode: code,
+        reason: humanActRefusalText(code),
         decisionId: null,
         source: "none",
         semanticIntentId: refusal.intentId,
+        operation: qualification.intents.find((row) => row.id === refusal.intentId)?.parameters
+          .pilotageOperation,
       });
       continue;
     }
@@ -4974,6 +5000,36 @@ export async function postUserMessageAndNora(
         let goalSummary = "Publication Git (attente autorisation Pilote)";
         let authorizeCalled = false;

+        if (!missionIntent.mayAuthorize) {
+          steps.push({
+            id: "d7_prepare",
+            capabilityId: "d7.prepare_publication",
+            status: "PENDING",
+            correlationKey: missionKeys.publication,
+            documentId: pubTarget.documentId,
+            revisionId: pubTarget.revisionId,
+            reason: missionIntent.conditionText ?? missionIntent.conditionStatus,
+          });
+          missionProjection = {
+            clientIntentKey,
+            status: "AWAITING_CLARIFICATION",
+            goalSummary:
+              missionIntent.conditionStatus === "NONE"
+                ? "Publication préparée — autorisation d'exécution non qualifiée"
+                : "Publication — condition non satisfaite ou non prouvée",
+            steps,
+            restitution: continueFailedAfterEffect ? "PENDING" : "DELIVERED",
+          };
+          publicationEffectView = {
+            attempted: true,
+            outcome: "AWAITING_CLARIFICATION",
+            reason:
+              missionIntent.conditionText ??
+              "La publication n'est pas autorisée tant que sa condition n'est pas prouvée.",
+            documentTitle: pubTarget.title,
+            revisionNumber: pubTarget.revisionNumber,
+          };
+        } else {
         const mandateAdmission = await admitConversationalPublicationMandate({
           pilotId,
           projectId: ctx.project.id,
@@ -4986,7 +5042,8 @@ export async function postUserMessageAndNora(
           qualifiedPath: effectiveTargetPath,
           // Bind the publication head the Pilote named (not the base branch).
           qualifiedBranch: explicitPublicationBranch,
-          wantsPublishFromQual: missionIntent.wantsPublish,
+          wantsPublishFromQual: missionIntent.mayAuthorize,
+          conditionStatus: missionIntent.conditionStatus,
         });

         if (mandateAdmission.authorized && mandateAdmission.decisionId) {
@@ -5124,6 +5181,7 @@ export async function postUserMessageAndNora(
             publish_source: pubTarget.source,
           },
         });
+        }
       } else {
         const refusedWrite =
           prepared.code === "WRITE_DISABLED" ||
diff --git a/projects/sfia-studio-next/web/src/domains/decisions/divergence-assist.ts b/projects/sfia-studio-next/web/src/domains/decisions/divergence-assist.ts
index e8832c43..45dc368b 100644
--- a/projects/sfia-studio-next/web/src/domains/decisions/divergence-assist.ts
+++ b/projects/sfia-studio-next/web/src/domains/decisions/divergence-assist.ts
@@ -1,11 +1,6 @@
 /**
- * B13 v0.1 — assisted contradictions (VALIDATED IN CONTENT BY MORRIS, 2026-11-06).
- *
- * Level A — POTENTIAL / cognitive signal for Nora. Never D6 authority.
- * Level B — MATERIAL conflict: typed deterministic checks at point of effect only.
- *
- * C01: a single APPLICABLE D6 decision can be confronted with a new USER message
- * without requiring a second persisted decision.
+ * Applicable decision facts for Nora, and owner outcome labels for the pilotage panel.
+ * Studio does not interpret the pilot's language.
  */

 export type DecisionBrief = {
@@ -18,365 +13,22 @@ export type DecisionBrief = {
   sourceKind: string;
 };

-/** Structured Level A signal passed to Nora (fixture and LIVE path). Never authority. */
-export type LevelASignal = {
-  kind: "MESSAGE_DECISION_CONFRONTATION" | "STORED_DECISION_DIVERGENCE";
-  objectRef: string;
-  scope: string;
-  decisionId: string;
-  decisionIds?: string[];
-  priorStatement: string;
-  currentExpression: string;
-  /** Context selection framing — not a D6 verdict. */
-  framing: "POSSIBLE_CHANGE" | "COMPATIBLE_RESTATEMENT" | "AMBIGUOUS";
-  authorityClaim: "NONE";
-};
-
-export type PotentialDivergence = {
-  level: "A_POTENTIAL";
-  kind: string;
-  objectRef: string;
-  scope: string;
-  decisionIds: string[];
-  statements: string[];
-  authorityClaim: "NONE";
-};
-
 const MAX_APPLICABLE_FOR_CONTEXT = 12;
-const MAX_SIGNALS = 3;
-
-const OPPOSITION_PAIRS: Array<[RegExp, RegExp]> = [
-  [/\b(obligatoire|requis|required|mandatory|must)\b/i, /\b(facultatif|optionnel|optional|volontaire)\b/i],
-  [/\b(interdit|prohibé|banned|forbidden)\b/i, /\b(autorisé|permis|allowed|autoriser)\b/i],
-  [/\b(actif|ouverte?|open)\b/i, /\b(fermé|clos|closed|inactif)\b/i],
-];
-
-/** Modality terms whose affirmed/negated polarity must not be collapsed by lexical overlap. */
-const MODALITY_TERMS = [
-  "obligatoire",
-  "requis",
-  "required",
-  "mandatory",
-  "interdit",
-  "prohibé",
-  "banned",
-  "forbidden",
-  "autorisé",
-  "permis",
-  "allowed",
-  "facultatif",
-  "optionnel",
-  "optional",
-  "volontaire",
-] as const;
-
-/** Affirmed synonym groups — shared group ⇒ possible COMPATIBLE_RESTATEMENT (still Level A). */
-const MODALITY_SYNONYM_GROUPS: string[][] = [
-  ["obligatoire", "requis", "required", "mandatory"],
-  ["facultatif", "optionnel", "optional", "volontaire"],
-  ["interdit", "prohibé", "banned", "forbidden"],
-  ["autorisé", "permis", "allowed"],
-];

-const GLOBAL_SCOPE_RE =
-  /\b(tout\s+le\s+projet|ensemble\s+du\s+projet|global(?:e|ement)?|pour\s+tout)\b/i;
-const LOCAL_SCOPE_RE =
-  /\b(seulement|uniquement|juste\s+pour|pour\s+(?:ce\s+)?(?:cycle|ux|cadrage|activité))\b/i;
-
-/** Keep recent applicable decisions for Nora context — project-scoped, bounded. */
+/** Recent applicable decisions for Nora's context. Bounded display, not a selection of intent. */
 export function selectApplicableBriefs(rows: DecisionBrief[]): DecisionBrief[] {
   return rows
     .filter((r) => r.state === "APPLICABLE" && (r.objectRef ?? "").trim().length > 0)
     .slice(-MAX_APPLICABLE_FOR_CONTEXT);
 }

-/**
- * CR-01 — all APPLICABLE briefs for D6 authority resolution.
- * Never apply the Nora cognitive window (MAX_APPLICABLE_FOR_CONTEXT).
- * Bounded context ≠ uniqueness of an opposable target.
- */
+/** Full applicable set for an owner lookup. Not a linguistic window. */
 export function selectAllApplicableBriefs(rows: DecisionBrief[]): DecisionBrief[] {
   return rows.filter(
     (r) => r.state === "APPLICABLE" && (r.objectRef ?? "").trim().length > 0,
   );
 }

-export type AuthorityReviseCandidate = DecisionBrief & {
-  framing: LevelASignal["framing"];
-};
-
-/**
- * CR-01 — D6 revise-target candidates across the full applicable set.
- * Level A framing filters relevance only — never authorizes mutation.
- * No chronological / newest-wins / truncation selection.
- * Caller must require exactly one candidate before REVISE.
- */
-/**
- * C05 — when objectRef is weak/noisy, an explicit « je révise… » may still
- * designate a prior RECORD via shared statement tokens (e.g. « remplace la
- * priorité sur le suivi des décisions »). Requires ≥2 significant overlaps.
- */
-function utteranceTouchesPriorStatement(userText: string, statement: string): boolean {
-  const hay = normalizeText(userText);
-  const tokens = significantTokens(statement).filter((t) => t.length >= 5);
-  if (tokens.length === 0) return false;
-  const hits = tokens.filter((t) => hay.includes(t));
-  return hits.length >= 2;
-}
-
-export function findAuthorityReviseCandidates(
-  userText: string,
-  rows: DecisionBrief[],
-): AuthorityReviseCandidate[] {
-  const text = userText.trim();
-  if (!text) return [];
-  const applicable = selectAllApplicableBriefs(rows);
-  const explicitRevise = /\bje\s+(?:révise|revise|corrige|remplace|modifie)\b/i.test(text);
-  const out: AuthorityReviseCandidate[] = [];
-  for (const row of applicable) {
-    const touchesObject = utteranceTouchesObject(text, row.objectRef);
-    const touchesStatement =
-      explicitRevise && utteranceTouchesPriorStatement(text, row.statement);
-    if (!touchesObject && !touchesStatement) continue;
-    if (normalizeText(text) === normalizeText(row.statement)) continue;
-    const framing = frameConfrontation(row.statement, text);
-    // Compatible restatement is not a revise target.
-    if (framing === "COMPATIBLE_RESTATEMENT") continue;
-    out.push({ ...row, framing });
-  }
-  return out;
-}
-
-function normalizeText(text: string): string {
-  // Normalize typographic apostrophes so « n’est » and « n'est » share one path.
-  return text
-    .trim()
-    .toLowerCase()
-    .replace(/[\u2019\u2018\u02bc`]/g, "'")
-    .replace(/\s+/g, " ");
-}
-
-function significantTokens(text: string): string[] {
-  return normalizeText(text)
-    .split(/[^a-z0-9àâäéèêëïîôùûüç]+/i)
-    .filter((t) => t.length >= 4);
-}
-
-/** True when user text appears to revisit a recorded object (heuristic, cognitive only). */
-export function utteranceTouchesObject(userText: string, objectRef: string): boolean {
-  const needle = objectRef.trim().toLowerCase();
-  if (!needle || needle.length < 3) return false;
-  const hay = normalizeText(userText);
-  if (hay.includes(needle)) return true;
-  const tokens = needle.split(/[^a-z0-9àâäéèêëïîôùûüç]+/i).filter((t) => t.length >= 4);
-  if (tokens.length === 0) return false;
-  return tokens.some((t) => hay.includes(t));
-}
-
-function tokenOverlapRatio(a: string, b: string): number {
-  const ta = new Set(significantTokens(a));
-  const tb = new Set(significantTokens(b));
-  if (ta.size === 0 || tb.size === 0) return 0;
-  let inter = 0;
-  for (const t of ta) if (tb.has(t)) inter += 1;
-  return inter / Math.max(ta.size, tb.size);
-}
-
-function looksOpposed(prior: string, current: string): boolean {
-  for (const [left, right] of OPPOSITION_PAIRS) {
-    if ((left.test(prior) && right.test(current)) || (right.test(prior) && left.test(current))) {
-      return true;
-    }
-  }
-  return false;
-}
-
-/**
- * R2 — detect affirmed vs negated polarity of a modality term in a short window.
- * Heuristic only (Niveau A). Prefer AMBIGUOUS/POSSIBLE_CHANGE over false COMPATIBLE.
- * Bounded FR family: n'est plus|pas|jamais|aucunement ; ne doit/peut pas (être) ; pas / never / not.
- */
-function modalityPolarity(text: string, term: string): "affirm" | "negate" | "absent" {
-  const n = normalizeText(text);
-  const idx = n.indexOf(term);
-  if (idx < 0) return "absent";
-  const before = n.slice(Math.max(0, idx - 56), idx);
-  // Apostrophe already normalized to ASCII in normalizeText.
-  if (
-    /(?:n'est\s+(?:plus|pas|jamais|aucunement)|ne\s+(?:doit|peut|saurait)\s+pas(?:\s+être)?|ne\s+\w{1,20}\s+pas|pas\s+(?:plus\s+|du\s+tout\s+|aucunement\s+)?|plus\s+(?:d[e']\s+)?|non\s+|is\s+no\s+longer\s+|is\s+not\s+|no\s+longer\s+|never\s+|not\s+)\s*$/i.test(
-      before,
-    )
-  ) {
-    return "negate";
-  }
-  const after = n.slice(idx + term.length, idx + term.length + 32);
-  if (
-    /^\s*(?:n'est\s+(?:plus|pas|jamais|aucunement)|is\s+no\s+longer|is\s+not|never)\b/i.test(after)
-  ) {
-    return "negate";
-  }
-  return "affirm";
-}
-
-function looksPolarityInverted(prior: string, current: string): boolean {
-  for (const term of MODALITY_TERMS) {
-    const p = modalityPolarity(prior, term);
-    const c = modalityPolarity(current, term);
-    if (p !== "absent" && c !== "absent" && p !== c) return true;
-  }
-  return false;
-}
-
-function sharesAffirmedModalitySynonym(prior: string, current: string): boolean {
-  for (const group of MODALITY_SYNONYM_GROUPS) {
-    const priorAffirm = group.some((t) => modalityPolarity(prior, t) === "affirm");
-    const currentAffirm = group.some((t) => modalityPolarity(current, t) === "affirm");
-    if (priorAffirm && currentAffirm) return true;
-  }
-  return false;
-}
-
-/** Distinct global vs local scope markers → clarify; never auto-equate. */
-function looksScopeShift(prior: string, current: string): boolean {
-  return (
-    (GLOBAL_SCOPE_RE.test(prior) && LOCAL_SCOPE_RE.test(current)) ||
-    (LOCAL_SCOPE_RE.test(prior) && GLOBAL_SCOPE_RE.test(current))
-  );
-}
-
-/**
- * R2 — Level A framing only. Never D6 authority.
- * Negation / polarity inversion must not become COMPATIBLE_RESTATEMENT via token overlap.
- */
-function frameConfrontation(prior: string, current: string): LevelASignal["framing"] {
-  if (looksOpposed(prior, current) || looksPolarityInverted(prior, current)) {
-    return "POSSIBLE_CHANGE";
-  }
-  if (looksScopeShift(prior, current)) {
-    return "AMBIGUOUS";
-  }
-  if (sharesAffirmedModalitySynonym(prior, current)) {
-    return "COMPATIBLE_RESTATEMENT";
-  }
-  const overlap = tokenOverlapRatio(prior, current);
-  // High lexical overlap alone is weak evidence — prefer AMBIGUOUS over false compatible
-  // when modality synonyms are absent (R2: shared words ≠ same sense).
-  if (overlap >= 0.65) return "COMPATIBLE_RESTATEMENT";
-  if (overlap >= 0.2) return "AMBIGUOUS";
-  return "AMBIGUOUS";
-}
-
-/**
- * C01 — confront a new USER message with existing APPLICABLE D6 decisions.
- * Does not require a second persisted decision. Never creates authority.
- */
-export function findMessageDecisionConfrontations(
-  userText: string,
-  rows: DecisionBrief[],
-): LevelASignal[] {
-  const text = userText.trim();
-  if (!text) return [];
-  const applicable = selectApplicableBriefs(rows);
-  const out: LevelASignal[] = [];
-  for (const row of applicable) {
-    if (!utteranceTouchesObject(text, row.objectRef)) continue;
-    // Exact same statement → no signal beyond the applicable list itself.
-    if (normalizeText(text) === normalizeText(row.statement)) continue;
-    out.push({
-      kind: "MESSAGE_DECISION_CONFRONTATION",
-      objectRef: row.objectRef,
-      scope: row.scope,
-      decisionId: row.id,
-      priorStatement: row.statement,
-      currentExpression: text.slice(0, 500),
-      framing: frameConfrontation(row.statement, text),
-      authorityClaim: "NONE",
-    });
-    if (out.length >= MAX_SIGNALS) break;
-  }
-  return out;
-}
-
-/**
- * Level A among already-stored APPLICABLE rows (same kind+objectRef+scope,
- * ≥2 distinct statements). Secondary to message confrontation. Cognitive only.
- */
-export function findPotentialDivergences(rows: DecisionBrief[]): PotentialDivergence[] {
-  const applicable = selectApplicableBriefs(rows);
-  const groups = new Map<string, DecisionBrief[]>();
-  for (const row of applicable) {
-    const key = `${row.kind}\u0000${row.objectRef.trim().toLowerCase()}\u0000${row.scope}`;
-    const bucket = groups.get(key) ?? [];
-    bucket.push(row);
-    groups.set(key, bucket);
-  }
-  const out: PotentialDivergence[] = [];
-  for (const bucket of groups.values()) {
-    const statements = [...new Set(bucket.map((b) => b.statement.trim()).filter(Boolean))];
-    if (statements.length < 2) continue;
-    out.push({
-      level: "A_POTENTIAL",
-      kind: bucket[0].kind,
-      objectRef: bucket[0].objectRef,
-      scope: bucket[0].scope,
-      decisionIds: bucket.map((b) => b.id),
-      statements,
-      authorityClaim: "NONE",
-    });
-    if (out.length >= MAX_SIGNALS) break;
-  }
-  return out;
-}
-
-export function storedDivergencesToSignals(divs: PotentialDivergence[]): LevelASignal[] {
-  return divs.map((d) => ({
-    kind: "STORED_DECISION_DIVERGENCE" as const,
-    objectRef: d.objectRef,
-    scope: d.scope,
-    decisionId: d.decisionIds[0],
-    decisionIds: d.decisionIds,
-    priorStatement: d.statements[0] ?? "",
-    currentExpression: d.statements[1] ?? d.statements[0] ?? "",
-    framing: looksOpposed(d.statements[0] ?? "", d.statements[1] ?? "")
-      ? ("POSSIBLE_CHANGE" as const)
-      : ("AMBIGUOUS" as const),
-    authorityClaim: "NONE" as const,
-  }));
-}
-
-export function formatLevelASignalSnippets(signals: LevelASignal[]): string[] {
-  if (signals.length === 0) {
-    return [
-      "### Niveau A — rapprochement message / décisions",
-      "Aucun signal de revisite pertinente pour l'énoncé courant.",
-    ];
-  }
-  const lines: string[] = [
-    "### Niveau A — rapprochement message / décisions (cognitive, PAS un blocage D6)",
-    "Nora peut expliquer et clarifier. Elle ne révoque, ne remplace, ni ne suspend.",
-    "Une suspicion n'est pas un conflit matériel déterministe.",
-  ];
-  for (const s of signals) {
-    lines.push(
-      `- signal=${s.kind} framing=${s.framing} objet=${s.objectRef} scope=${s.scope} décision=${s.decisionId} authorityClaim=${s.authorityClaim}`,
-      `  décision existante: « ${s.priorStatement.slice(0, 160)} »`,
-      `  expression courante: « ${s.currentExpression.slice(0, 160)} »`,
-    );
-  }
-  return lines;
-}
-
-/** @deprecated Prefer formatLevelASignalSnippets — kept for callers that still pass raw divergences. */
-export function formatDivergenceSnippets(
-  divergences: PotentialDivergence[],
-  userText?: string,
-): string[] {
-  const filtered = userText
-    ? divergences.filter((d) => utteranceTouchesObject(userText, d.objectRef))
-    : divergences;
-  return formatLevelASignalSnippets(storedDivergencesToSignals(filtered));
-}
-
 export function formatApplicableDecisionSnippets(rows: DecisionBrief[]): string[] {
   const briefs = selectApplicableBriefs(rows);
   if (briefs.length === 0) {
@@ -393,31 +45,6 @@ export function formatApplicableDecisionSnippets(rows: DecisionBrief[]): string[
   return lines;
 }

-export function buildLevelAClarification(input: {
-  priorStatement: string;
-  newExpression: string;
-  objectRef: string;
-  framing?: LevelASignal["framing"];
-}): string {
-  if (input.framing === "COMPATIBLE_RESTATEMENT") {
-    return (
-      `Tu as une décision applicable sur « ${input.objectRef} » : « ${input.priorStatement.slice(0, 200)} ».\n` +
-      `Ton message (« ${input.newExpression.slice(0, 200)} ») semble compatible — pas de conflit matériel établi.\n` +
-      `(Niveau A — pas une HumanDecision, pas une interdiction D6.)`
-    );
-  }
-  return (
-    `Tu avais retenu : « ${input.priorStatement.slice(0, 200)} » (objet ${input.objectRef}).\n` +
-    `Tu exprimes maintenant : « ${input.newExpression.slice(0, 200)} ».\n` +
-    `Souhaites-tu remplacer ce choix pour l'ensemble du projet ou seulement pour cette activité ?\n` +
-    `(Proposition cognitive Niveau A — pas une décision D6, pas une interdiction.)`
-  );
-}
-
-/**
- * C02 — qualify pilotage command outcomes for UX.
- * CONFLICT alone is never an authority block (STALE_REVISION / HUMAN_INTENT / FINGERPRINT / ACTIVE_CYCLE).
- */
 export type CommandOutcomeKind =
   | "authority_block"
   | "technical_conflict"
@@ -427,6 +54,7 @@ export type CommandOutcomeKind =
   | "applied"
   | "other";

+/** Map an owner command status to a panel label. Does not read the pilot's sentence. */
 export function qualifyCommandOutcome(input: {
   status: string;
   reasonCode?: string | null;
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/journal-cognition.ts b/projects/sfia-studio-next/web/src/domains/knowledge/journal-cognition.ts
index 74a01342..b4affebe 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/journal-cognition.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/journal-cognition.ts
@@ -124,7 +124,7 @@ export type ReactivationCandidate = {
  * J-C04 — select OPEN points still valuable for the current intent.
  * Never closes a point by silence; never reactivates every OPEN systematically.
  */
-export async function selectOpenPointsForReactivation(
+export async function selectOpenPointCandidates(
   pilotId: string,
   projectId: string,
   intentText: string,
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/service.ts b/projects/sfia-studio-next/web/src/domains/knowledge/service.ts
index 20961571..e53e46c5 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/service.ts
@@ -341,6 +341,9 @@ export async function capitalizeAcquis(
     if (retained === "OWNERSHIP_LOST") {
       return { status: "FAILED" as const, reason: "TURN_OWNERSHIP_LOST" };
     }
+    if (retained === "NOT_APPLICABLE") {
+      return { status: "FAILED" as const, reason: "EQUIVALENT_TARGET_UNUSABLE" };
+    }
     return {
       status: "AVAILABLE" as const,
       acquisId: existing.id,
@@ -379,6 +382,9 @@ export async function capitalizeAcquis(
     if (retained === "OWNERSHIP_LOST") {
       return { status: "FAILED" as const, reason: "TURN_OWNERSHIP_LOST" };
     }
+    if (retained === "NOT_APPLICABLE") {
+      return { status: "FAILED" as const, reason: "REVISION_NOT_PERFORMED" };
+    }
     return {
       status: "AVAILABLE" as const,
       acquisId: dup.id,
@@ -519,33 +525,46 @@ export async function capitalizeAcquis(
 }

 async function retainAdditionalProvenance(
-  existing: { id: string; provenanceJson: string },
+  existing: { id: string },
   provenance: Provenance | undefined,
   pilotId: string,
   preparationId: string,
   turnFence?: TurnOwnershipFence,
-): Promise<"KEPT" | "OWNERSHIP_LOST"> {
+): Promise<"KEPT" | "OWNERSHIP_LOST" | "NOT_APPLICABLE"> {
   const sourceId = provenance?.sourceId?.trim();
-  let parsed: Provenance = { sourceKind: "nora" };
-  if (sourceId) {
-    try {
-      parsed = JSON.parse(existing.provenanceJson) as Provenance;
-    } catch {
-      parsed = { sourceKind: "nora" };
-    }
-  }
-  const related = new Set((parsed.relatedMessageIds ?? []).filter(Boolean));
-  const addsSource = Boolean(
-    sourceId && parsed.sourceId !== sourceId && !related.has(sourceId),
-  );
-  if (addsSource && sourceId) related.add(sourceId);
-  if (!turnFence && !addsSource) return "KEPT";
-  const write = await db.transaction(async (tx) => {
+  return db.transaction(async (tx) => {
     if (turnFence) {
       const owned = await assertTurnFenceInTx(tx as Tx, turnFence);
       if (!owned) return "OWNERSHIP_LOST" as const;
     }
-    if (!addsSource) return "KEPT" as const;
+    await tx.execute(
+      sql`select id from knowledge_acquis where id = ${existing.id} and owner_pilot_id = ${pilotId} and preparation_id = ${preparationId} for update`,
+    );
+    const current = (
+      await tx
+        .select({ provenanceJson: knowledgeAcquis.provenanceJson, status: knowledgeAcquis.status })
+        .from(knowledgeAcquis)
+        .where(
+          and(
+            eq(knowledgeAcquis.id, existing.id),
+            eq(knowledgeAcquis.ownerPilotId, pilotId),
+            eq(knowledgeAcquis.preparationId, preparationId),
+            eq(knowledgeAcquis.status, "CURRENT"),
+          ),
+        )
+        .limit(1)
+    )[0];
+    if (!current) return "NOT_APPLICABLE" as const;
+    if (!sourceId) return "KEPT" as const;
+    let parsed: Provenance = { sourceKind: "nora" };
+    try {
+      parsed = JSON.parse(current.provenanceJson) as Provenance;
+    } catch {
+      parsed = { sourceKind: "nora" };
+    }
+    const related = new Set((parsed.relatedMessageIds ?? []).filter(Boolean));
+    if (parsed.sourceId === sourceId || related.has(sourceId)) return "KEPT" as const;
+    related.add(sourceId);
     await tx
       .update(knowledgeAcquis)
       .set({
@@ -562,7 +581,6 @@ async function retainAdditionalProvenance(
       );
     return "KEPT" as const;
   });
-  return write;
 }

 export async function openPoint(
@@ -1261,10 +1279,8 @@ export async function selectRelevantKnowledgeContext(
   const reactivatedOpenPointIds: string[] = [];

   if (opts?.projectId) {
-    const { selectOpenPointsForReactivation } = await import(
-      "@/domains/knowledge/journal-cognition"
-    );
-    const reactivation = await selectOpenPointsForReactivation(
+    const { selectOpenPointCandidates } = await import("@/domains/knowledge/journal-cognition");
+    const reactivation = await selectOpenPointCandidates(
       pilotId,
       opts.projectId,
       userText,
diff --git a/projects/sfia-studio-next/web/src/domains/pilotage/conversation-authority.ts b/projects/sfia-studio-next/web/src/domains/pilotage/conversation-authority.ts
index fe041095..7b3eb03c 100644
--- a/projects/sfia-studio-next/web/src/domains/pilotage/conversation-authority.ts
+++ b/projects/sfia-studio-next/web/src/domains/pilotage/conversation-authority.ts
@@ -13,10 +13,7 @@
 import { and, asc, eq } from "drizzle-orm";
 import { db } from "@/db/client";
 import { businessCommandEffects, businessCommands, humanDecisions } from "@/db/schema";
-import {
-  findAuthorityReviseCandidates,
-  type DecisionBrief,
-} from "@/domains/decisions/divergence-assist";
+import { type DecisionBrief } from "@/domains/decisions/divergence-assist";
 import { toCommandResult } from "@/domains/pilotage/command-runner";
 import {
   resolveReviseDecisionTarget,
@@ -31,20 +28,6 @@ import {
 import { conversationalClientCommandKey } from "@/domains/pilotage/thread-recovery";
 import type { CommandResult, PilotageRequestBody } from "@/domains/pilotage/types";

-const D5_FOUNDING_KINDS = new Set([
-  "OPEN_CYCLE",
-  "CLOSE_CYCLE",
-  "TRANSITION_CYCLE",
-  "CHOOSE_METHOD",
-  "REPLACE_METHOD",
-  "WITHDRAW_METHOD",
-  "RETAIN_TRAJECTORY",
-  "PROPOSE_TRAJECTORY",
-  "APPLY_RESTRICTION",
-  "LIFT_RESTRICTION",
-  "REVOKE_DECISION",
-]);
-
 export type ConversationalAuthorityOutcome = {
   /** Whether a D5/D6 command was attempted. */
   attempted: boolean;
@@ -104,107 +87,6 @@ export async function loadDecisionBriefs(projectId: string): Promise<DecisionBri
   }));
 }

-/**
- * C05 rework — pilot explicitly designates a founding D5 act as the revise target
- * (e.g. « je révise la décision d'ouverture du cycle »). Must not fall through
- * to an opportunistic RECORD_DECISION match.
- */
-/** @deprecated Lot D2 — lexical founding revise designation retired from authority path. */
-export function designatesFoundingReviseTarget(utterance: string): string | null {
-  const t = utterance.trim();
-  if (
-    /\b(?:d[eé]cision\s+d['’]ouverture|ouverture\s+du\s+cycle|d[eé]cision\s+d['’]ouvrir)\b/i.test(
-      t,
-    ) ||
-    /\br[eé]vise\s+la\s+d[eé]cision\s+d['’]ouverture\b/i.test(t)
-  ) {
-    return "OPEN_CYCLE";
-  }
-  if (
-    /\b(?:d[eé]cision\s+de\s+cl[oô]ture|cl[oô]ture\s+du\s+cycle|d[eé]cision\s+de\s+cl[oô]turer)\b/i.test(
-      t,
-    )
-  ) {
-    return "CLOSE_CYCLE";
-  }
-  if (/\b(?:d[eé]cision\s+de\s+(?:retenir|choisir)\s+la\s+m[eé]thode)\b/i.test(t)) {
-    return "CHOOSE_METHOD";
-  }
-  if (/\b(?:d[eé]cision\s+(?:d['’]appliquer|de\s+restriction)|restriction\s+appliqu[eé]e)\b/i.test(t)) {
-    return "APPLY_RESTRICTION";
-  }
-  return null;
-}
-
-/**
- * Resolve a documentary REVISE target (CR-01 / C05 LIVE / C05 rework).
- * Uses the full APPLICABLE set — never the Nora cognitive window of 12.
- * Level A framing filters relevance only — never authorizes by itself.
- * Qualify must already be CLEAR (caller).
- *
- * Eligibility before uniqueness: only RECORD_DECISION compete for generic
- * REVISE — unless the pilot explicitly designates a founding D5 target, in
- * which case refuse typed (never rewrite OPEN via documentary REVISE).
- * 0 / many admissible candidates ⇒ clarification; never chronological newest-wins.
- */
-/** @deprecated Lot D2 — lexical revise target selection retired from authority path. */
-export function resolveReviseTargetLexical(
-  utterance: string,
-  briefs: DecisionBrief[],
-):
-  | { ok: true; decisionId: string; statement: string }
-  | { ok: false; reason: string } {
-  const designatedFounding = designatesFoundingReviseTarget(utterance);
-  if (designatedFounding) {
-    return {
-      ok: false,
-      reason: `Révision générique refusée pour ${designatedFounding} — utiliser l'opération métier typée`,
-    };
-  }
-
-  const lexical = findAuthorityReviseCandidates(utterance, briefs);
-  const documentary = lexical.filter((c) => c.kind === "RECORD_DECISION");
-
-  if (documentary.length === 0) {
-    const founding = lexical.find((c) => D5_FOUNDING_KINDS.has(c.kind));
-    if (founding) {
-      return {
-        ok: false,
-        reason: `Révision générique refusée pour ${founding.kind} — utiliser l'opération métier typée`,
-      };
-    }
-    const other = lexical[0];
-    if (other) {
-      return {
-        ok: false,
-        reason: `Révision conversationnelle limitée aux décisions documentaires (kind=${other.kind})`,
-      };
-    }
-    return {
-      ok: false,
-      reason: "Aucune décision applicable clairement revisitée — précisez la cible",
-    };
-  }
-  if (documentary.length > 1) {
-    const scopes = new Set(documentary.map((c) => c.scope));
-    return {
-      ok: false,
-      reason:
-        scopes.size > 1
-          ? "Plusieurs décisions candidates à portées distinctes — précisez la portée et la cible"
-          : "Plusieurs décisions candidates — précisez laquelle réviser",
-    };
-  }
-  const target = documentary[0];
-  if (!target || target.state !== "APPLICABLE") {
-    return { ok: false, reason: "Cible de révision non applicable" };
-  }
-  const statement = utterance
-    .replace(/^(?:finalement|désormais|dorénavant)[,:]?\s+/i, "")
-    .trim();
-  return { ok: true, decisionId: target.id, statement: statement.slice(0, 500) };
-}
-
 function outcomeFromCommand(
   command: CommandResult,
   operation: string,
diff --git a/projects/sfia-studio-next/web/src/domains/pilotage/human-act-admission.ts b/projects/sfia-studio-next/web/src/domains/pilotage/human-act-admission.ts
index 95599466..b3c7df35 100644
--- a/projects/sfia-studio-next/web/src/domains/pilotage/human-act-admission.ts
+++ b/projects/sfia-studio-next/web/src/domains/pilotage/human-act-admission.ts
@@ -67,7 +67,6 @@ export function operationAlwaysNeedsExplicitGesture(operation: string): boolean

 export type HumanActProposal = {
   posture?: string;
-  fragments?: Array<{ text?: string } | string>;
   expressedChoice?: string;
   scope?: string;
   conditions?: string;
@@ -78,7 +77,6 @@ export type HumanActProposal = {
 export type HumanExpressionAnchor = {
   version: typeof HUMAN_EXPRESSION_ANCHOR_VERSION;
   messageId: string;
-  fragments: string[];
   intentId: string;
   referentId: string | null;
   referentVersion: string | null;
@@ -198,7 +196,6 @@ export function assessHumanAct(input: {
   const anchor: HumanExpressionAnchor = {
     version: HUMAN_EXPRESSION_ANCHOR_VERSION,
     messageId: input.messageId,
-    fragments: [],
     intentId: input.intentId,
     referentId: verified?.id ?? null,
     referentVersion: verified?.version ?? (current || null),
diff --git a/projects/sfia-studio-next/web/src/domains/pilotage/nora-context.ts b/projects/sfia-studio-next/web/src/domains/pilotage/nora-context.ts
index 19a3a8f0..ea8d60fe 100644
--- a/projects/sfia-studio-next/web/src/domains/pilotage/nora-context.ts
+++ b/projects/sfia-studio-next/web/src/domains/pilotage/nora-context.ts
@@ -4,8 +4,8 @@ import { humanDecisions, preparationProjectLinks, trajectoryRevisions } from "@/
 import {
   formatApplicableDecisionSnippets,
   type DecisionBrief,
-  type LevelASignal,
 } from "@/domains/decisions/divergence-assist";
+import { parseForecastJson } from "@/domains/pilotage/forecast-builder";
 import {
   deliveryState,
   loadVerifiedCkiText,
@@ -20,10 +20,6 @@ export type NoraPilotageContext = {
   ckiContentAttached: boolean;
   ckiDelivery: CkiDelivery | "NONE";
   projectId: string | null;
-  /** Structured Level A signals — same contract for fixture and LIVE. Never authority. */
-  levelASignals: LevelASignal[];
-  /** @deprecated use levelASignals.length */
-  potentialDivergenceCount: number;
 };

 /**
@@ -34,7 +30,6 @@ export type NoraPilotageContext = {
 export async function buildNoraPilotageContext(
   pilotId: string,
   preparationId: string,
-  _userText?: string,
 ): Promise<NoraPilotageContext> {
   const link = (
     await db
@@ -55,8 +50,6 @@ export async function buildNoraPilotageContext(
       ckiContentAttached: false,
       ckiDelivery: "NONE",
       projectId: null,
-      levelASignals: [],
-      potentialDivergenceCount: 0,
     };
   }

@@ -71,7 +64,7 @@ export async function buildNoraPilotageContext(
   } else {
     const c = projection.cycle;
     snippets.push(
-      `cycle=${c.id} type=${c.cycleType} status=${c.status} objective=${c.objective.slice(0, 200)}`,
+      `cycle=${c.id} type=${c.cycleType} status=${c.status} objective=${boundedText(c.objective, 800)}`,
       `cki specialty=${c.cki.ckiId} availability=${c.cki.availability} pin=${c.cki.pinnedVersion ?? "∅"} digest=${c.cki.contentDigest?.slice(0, 12) ?? "∅"}`,
     );
   }
@@ -135,6 +128,7 @@ export async function buildNoraPilotageContext(
       revisionNumber: trajectoryRevisions.revisionNumber,
       status: trajectoryRevisions.status,
       orientation: trajectoryRevisions.orientation,
+      forecastJson: trajectoryRevisions.forecastJson,
     })
     .from(trajectoryRevisions)
     .where(
@@ -144,25 +138,39 @@ export async function buildNoraPilotageContext(
       ),
     )
     .orderBy(asc(trajectoryRevisions.revisionNumber))
-    .limit(12);
+    .limit(13);
+  const proposedBounded = proposedRows.length > 12;
+  const proposedShown = proposedBounded ? proposedRows.slice(0, 12) : proposedRows;
   if (retained) {
     snippets.push(
-      `trajectoire_retenue id=${retained.id} version=RETAINED@${retained.revisionNumber} orientation=${retained.orientation.slice(0, 240)}`,
+      `trajectoire_retenue id=${retained.id} version=RETAINED@${retained.revisionNumber} orientation=${boundedText(retained.orientation, 800)}`,
     );
   } else {
     snippets.push("trajectoire_retenue=aucune");
   }
-  if (proposedRows.length === 0) {
+  if (proposedShown.length === 0) {
     snippets.push("trajectoires_proposees=aucune");
   } else {
-    snippets.push("trajectoires_proposees (Nora désigne l'identifiant ; Studio ne choisit pas) :");
-    for (const row of proposedRows) {
+    snippets.push(
+      proposedBounded
+        ? "trajectoires_proposees — 12 premières par numéro de révision, liste incomplète :"
+        : "trajectoires_proposees (liste complète ; Nora désigne l'identifiant ; Studio ne choisit pas) :",
+    );
+    for (const row of proposedShown) {
       snippets.push(
-        `- id=${row.id} version=${row.status}@${row.revisionNumber} orientation=${row.orientation.slice(0, 240)}`,
+        `- id=${row.id} version=${row.status}@${row.revisionNumber} orientation=${boundedText(row.orientation, 800)}`,
+      );
+      appendForecastSteps(snippets, row.forecastJson);
+    }
+  }
+  if (retained?.forecastSteps?.length) {
+    snippets.push(`étapes de la trajectoire retenue ${retained.id} :`);
+    for (const step of retained.forecastSteps) {
+      snippets.push(
+        `  ${step.order}. ${step.cycleType}${step.rationale ? ` — ${boundedText(step.rationale, 800)}` : ""}`,
       );
     }
   }
-  const levelASignals: LevelASignal[] = [];

   let ckiContentAttached = false;
   let ckiDelivery: CkiDelivery | "NONE" = "NONE";
@@ -210,7 +218,25 @@ export async function buildNoraPilotageContext(
     ckiContentAttached,
     ckiDelivery,
     projectId: link.projectId,
-    levelASignals,
-    potentialDivergenceCount: levelASignals.length,
   };
 }
+
+function boundedText(value: string, max: number): string {
+  const text = value.trim();
+  if (text.length <= max) return text;
+  return `${text.slice(0, max)} …(suite non incluse dans ce tour)`;
+}
+
+function appendForecastSteps(snippets: string[], raw: unknown): void {
+  const steps = parseForecastJson(raw);
+  if (!steps?.length) {
+    snippets.push("  étapes prévisionnelles=aucune enregistrée");
+    return;
+  }
+  snippets.push("  étapes prévisionnelles, dans l'ordre :");
+  for (const step of steps) {
+    snippets.push(
+      `  ${step.order}. ${step.cycleType}${step.rationale ? ` — ${boundedText(step.rationale, 800)}` : ""}`,
+    );
+  }
+}
diff --git a/projects/sfia-studio-next/web/tests/integration/conversation-merge-security.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/conversation-merge-security.pg.test.ts
index 4dc3b0d5..9fc1ba60 100644
--- a/projects/sfia-studio-next/web/tests/integration/conversation-merge-security.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/conversation-merge-security.pg.test.ts
@@ -379,6 +379,7 @@ describe("conversational merge security (PG)", () => {
       requestedPrNumber: pub.prNumber,
       publicationAttemptId: pub.attemptId,
       wantsMergeFromQual: true,
+      conditionStatus: "NONE",
       autoDispatch: false,
     });
     expect(out.authorized).toBe(true);
diff --git a/projects/sfia-studio-next/web/tests/integration/journal-d4-revisions.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/journal-d4-revisions.pg.test.ts
index 933300e6..9c353af8 100644
--- a/projects/sfia-studio-next/web/tests/integration/journal-d4-revisions.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/journal-d4-revisions.pg.test.ts
@@ -36,7 +36,7 @@ import {
 } from "@/domains/knowledge/journal";
 import {
   markOpenPointReactivated,
-  selectOpenPointsForReactivation,
+  selectOpenPointCandidates,
 } from "@/domains/knowledge/journal-cognition";
 import {
   insertHumanDecision,
@@ -285,7 +285,7 @@ describe("Journal D4 revisions (PG)", () => {
       provenance: { sourceKind: "message", sourceId: "m-react-1" },
     });
     expect(pt.status).toBe("AVAILABLE");
-    const first = await selectOpenPointsForReactivation(
+    const first = await selectOpenPointCandidates(
       pilotId,
       projectId,
       "On reparle de la preuve GitHub pour avancer",
@@ -299,7 +299,7 @@ describe("Journal D4 revisions (PG)", () => {
     });
     expect(marked.status).toBe("AVAILABLE");

-    const cooled = await selectOpenPointsForReactivation(
+    const cooled = await selectOpenPointCandidates(
       pilotId,
       projectId,
       "preuve GitHub encore pertinente",
@@ -664,13 +664,13 @@ describe("Journal D4 revisions (PG)", () => {
       subjectId: subj.subjectId,
       provenance: { sourceKind: "message", sourceId: "m-mem" },
     });
-    const hit = await selectOpenPointsForReactivation(
+    const hit = await selectOpenPointCandidates(
       pilotId,
       projectId,
       "On reparle de la latence du pipeline",
     );
     expect(hit.candidates.length).toBeGreaterThan(0);
-    const miss = await selectOpenPointsForReactivation(
+    const miss = await selectOpenPointCandidates(
       pilotId,
       projectId,
       "Sujet totalement orthogonal cuisine italienne",
diff --git a/projects/sfia-studio-next/web/tests/integration/knowledge-semantic-consistency.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/knowledge-semantic-consistency.pg.test.ts
index fc0ae799..87287e68 100644
--- a/projects/sfia-studio-next/web/tests/integration/knowledge-semantic-consistency.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/knowledge-semantic-consistency.pg.test.ts
@@ -6,7 +6,7 @@ import { eq } from "drizzle-orm";
 import { db } from "@/db/client";
 import { conversations, humanDecisions, knowledgeAcquis, knowledgeSubjectEvents, messages, pilots, preparations } from "@/db/schema";
 import { newId } from "@/lib/ids";
-import { maybeCapitalizeFromExchange, mergeSubjects } from "@/domains/knowledge/service";
+import { capitalizeAcquis, maybeCapitalizeFromExchange, mergeSubjects } from "@/domains/knowledge/service";
 import { getCurrentSubjectSummary, getJournalProjection } from "@/domains/knowledge/journal";
 import { createProjectCommand } from "@/domains/preparation/create-project";
 import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
@@ -575,4 +575,41 @@ describe("knowledge semantic consistency (PG)", () => {
       .where(eq(knowledgeAcquis.id, otherAcquis));
     expect(stored[0]?.projectId).toBe(second.projectId);
   });
+
+  it("keeps both provenance contributions when two equivalences land together", async () => {
+    const pilotId = await seedPilot("QA-concurrent");
+    const { prep } = await seedLinkedProject(pilotId, "Provenance concurrente");
+    const first = await capitalizeAcquis(pilotId, prep.id, {
+      statement: "La règle de validation reste unique pour les deux sites.",
+      kind: "HYPOTHESIS",
+      provenance: { sourceKind: "pilot", sourceId: "msg_origin", epistemic: "hypothesized" },
+    });
+    expect(first.status).toBe("AVAILABLE");
+    const acquisId = "acquisId" in first ? first.acquisId : "";
+    const [left, right] = await Promise.all([
+      capitalizeAcquis(pilotId, prep.id, {
+        statement: "Autre formulation de la même règle de validation.",
+        kind: "HYPOTHESIS",
+        equivalentAcquisId: acquisId,
+        provenance: { sourceKind: "message", sourceId: "msg_left", epistemic: "hypothesized" },
+      }),
+      capitalizeAcquis(pilotId, prep.id, {
+        statement: "Encore une formulation équivalente de la règle.",
+        kind: "HYPOTHESIS",
+        equivalentAcquisId: acquisId,
+        provenance: { sourceKind: "message", sourceId: "msg_right", epistemic: "hypothesized" },
+      }),
+    ]);
+    expect(left.status).toBe("AVAILABLE");
+    expect(right.status).toBe("AVAILABLE");
+    const row = (
+      await db.select().from(knowledgeAcquis).where(eq(knowledgeAcquis.id, acquisId))
+    )[0]!;
+    const provenance = JSON.parse(row.provenanceJson) as { sourceId?: string; relatedMessageIds?: string[] };
+    const ids = new Set([provenance.sourceId, ...(provenance.relatedMessageIds ?? [])]);
+    expect(ids.has("msg_origin")).toBe(true);
+    expect(ids.has("msg_left")).toBe(true);
+    expect(ids.has("msg_right")).toBe(true);
+    expect(row.status).toBe("CURRENT");
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/integration/ml3-pilotage.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml3-pilotage.pg.test.ts
index 97a45d1b..22f2671e 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml3-pilotage.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml3-pilotage.pg.test.ts
@@ -1386,13 +1386,9 @@ describe("PostgreSQL ML3 pilotage and decisions", () => {
     expect(journal.filter((d) => d.state === "APPLICABLE")).toHaveLength(1);

     const userText = "Finalement, je préfère GitHub facultatif.";
-    const ctx = await buildNoraPilotageContext(pilotId, preparationId, userText);
+    const ctx = await buildNoraPilotageContext(pilotId, preparationId);
     expect(ctx.projectId).toBe(projectId);
-    expect(ctx.levelASignals.length).toBeGreaterThanOrEqual(1);
-    expect(ctx.levelASignals[0].kind).toBe("MESSAGE_DECISION_CONFRONTATION");
-    expect(ctx.levelASignals[0].decisionId).toBe(recorded.decisionId);
-    expect(ctx.levelASignals[0].authorityClaim).toBe("NONE");
-    expect(ctx.levelASignals[0].framing).toBe("POSSIBLE_CHANGE");
+    expect(ctx.snippets.join("\n")).toContain(recorded.decisionId!);
     expect(ctx.snippets.join("\n")).toContain("Décisions D6 applicables");

     process.env.STUDIO_LANE = "DEV";
@@ -1401,11 +1397,9 @@ describe("PostgreSQL ML3 pilotage and decisions", () => {
       userText,
       contextSnippets: [],
       pilotageSnippets: ctx.snippets,
-      levelASignals: ctx.levelASignals,
     });
     expect(reply.mode).toBe("deterministic-fixture");
-    expect(reply.content).toMatch(/Niveau A/i);
-    expect(reply.content).toContain(recorded.decisionId!);
+    expect(reply.content).not.toMatch(/Niveau A/i);
     // Still a single APPLICABLE decision — Nora did not create a second one.
     expect((await listDecisionJournal(pilotId, projectId)).filter((d) => d.state === "APPLICABLE")).toHaveLength(
       1,
@@ -1417,7 +1411,6 @@ describe("PostgreSQL ML3 pilotage and decisions", () => {
       "@/domains/conversation/service"
     );
     const { buildNoraPilotageContext } = await import("@/domains/pilotage/nora-context");
-    const { utteranceTouchesObject } = await import("@/domains/decisions/divergence-assist");
     const prevLane = process.env.STUDIO_LANE;
     const prevE2e = process.env.STUDIO_E2E;
     process.env.STUDIO_LANE = "DEV";
@@ -1460,16 +1453,9 @@ describe("PostgreSQL ML3 pilotage and decisions", () => {
       expect(journalBBefore.some((d) => d.statement.includes(foreignMarker))).toBe(true);
       expect(journalBBefore.some((d) => d.id === recordedB.decisionId)).toBe(true);

-      // Soft reflection — Level A confrontation without F02 revise performative.
       const userText = "À propos de GitHub, ce serait intéressant de le rendre facultatif.";
-      // USER text is relevant to B's objectRef — without project filter B would be confrontable.
-      expect(utteranceTouchesObject(userText, "github-connexion")).toBe(true);

-      const ctxB = await buildNoraPilotageContext(
-        projectB.pilotId,
-        projectB.preparationId,
-        userText,
-      );
+      const ctxB = await buildNoraPilotageContext(projectB.pilotId, projectB.preparationId);
       expect(ctxB.projectId).toBe(projectB.projectId);
       expect(ctxB.snippets.join("\n")).toContain(foreignMarker);
       expect(ctxB.snippets.join("\n")).toContain(recordedB.decisionId!);
@@ -1477,15 +1463,11 @@ describe("PostgreSQL ML3 pilotage and decisions", () => {
       const ctxABefore = await buildNoraPilotageContext(
         projectA.pilotId,
         projectA.preparationId,
-        userText,
       );
       expect(ctxABefore.projectId).toBe(projectA.projectId);
       expect(ctxABefore.snippets.join("\n")).toContain(recordedA.decisionId!);
       expect(ctxABefore.snippets.join("\n")).not.toContain(foreignMarker);
       expect(ctxABefore.snippets.join("\n")).not.toContain(recordedB.decisionId!);
-      expect(ctxABefore.levelASignals.every((s) => s.decisionId !== recordedB.decisionId)).toBe(
-        true,
-      );

       const r3Qualification = dialogueEnvelope(
         userText,
@@ -1950,7 +1932,7 @@ describe("PostgreSQL ML3 pilotage and decisions", () => {
     const { applyConversationalAuthority } = await import(
       "@/domains/pilotage/conversation-authority"
     );
-    const { selectApplicableBriefs, findAuthorityReviseCandidates } = await import(
+    const { selectApplicableBriefs, selectAllApplicableBriefs } = await import(
       "@/domains/decisions/divergence-assist"
     );
     const { pilotId, projectId, preparationId } = await seedProject("cr01-multi");
@@ -1996,11 +1978,9 @@ describe("PostgreSQL ML3 pilotage and decisions", () => {
     }));
     const cognitiveGithub = selectApplicableBriefs(briefs).filter((b) => b.objectRef === "github");
     expect(cognitiveGithub).toHaveLength(1);
-    const authority = findAuthorityReviseCandidates(
-      "Finalement, GitHub devient facultatif.",
-      briefs,
-    );
-    expect(authority.length).toBeGreaterThanOrEqual(2);
+    expect(
+      selectAllApplicableBriefs(briefs).filter((b) => b.objectRef === "github").length,
+    ).toBeGreaterThanOrEqual(2);

     const msgId = await insertUserMessage(
       preparationId,
diff --git a/projects/sfia-studio-next/web/tests/integration/structured-output-isolation.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/structured-output-isolation.pg.test.ts
index 99b596b0..d2bcc4de 100644
--- a/projects/sfia-studio-next/web/tests/integration/structured-output-isolation.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/structured-output-isolation.pg.test.ts
@@ -326,7 +326,12 @@ describe("structured output isolation (PG)", () => {
     expect(decision.state).toBe("APPLICABLE");
     expect(decision.scope).toBe("PROJECT");
     expect(decision.kind).toBe("RECORD_DECISION");
-    expect(decision.humanExpressionAnchor ?? "").toContain(statement);
+    const anchor = JSON.parse(decision.humanExpressionAnchor ?? "{}") as {
+      messageId?: string;
+      fragments?: unknown;
+    };
+    expect(anchor.messageId).toBe(turn.userMessageId);
+    expect(anchor.fragments).toBeUndefined();
     const attempts = await db
       .select({ id: effectAttempts.id })
       .from(effectAttempts)
diff --git a/projects/sfia-studio-next/web/tests/unit/conversation-publication-authority.test.ts b/projects/sfia-studio-next/web/tests/unit/conversation-publication-authority.test.ts
index 2094b310..b938b3bd 100644
--- a/projects/sfia-studio-next/web/tests/unit/conversation-publication-authority.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/conversation-publication-authority.test.ts
@@ -1,5 +1,10 @@
 import { describe, expect, it } from "vitest";
 import { assertPublicationMandateCoversPlan } from "@/domains/conversation/conversation-publication-mandate-guards";
+import {
+  SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
+  projectStudioEffects,
+  validateNoraTurnQualification,
+} from "@/domains/conversation/semantic-qualification";
 import type { PublicationPlan } from "@/domains/execution/types";

 function plan(overrides: Partial<PublicationPlan> = {}): PublicationPlan {
@@ -66,6 +71,97 @@ describe("publication mandate covers the prepared plan", () => {
     if (!drift.ok) expect(drift.reasonCode).toBe("PLAN_DRIFT");
   });

+  it("does not authorize a conditional publication", () => {
+    const validated = validateNoraTurnQualification({
+      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
+      status: "QUALIFIED",
+      goal: "Publier",
+      replyDraft: "Publication conditionnelle.",
+      cognitiveWorkRelation: "MATERIAL_CHANGE",
+      workDisposition: "COMPLETE",
+      investigationSufficiency: "SUFFICIENT",
+      intents: [
+        {
+          id: "pub",
+          capabilityId: "d7.prepare_publication",
+          mode: "REQUEST_EFFECT",
+          summary: "Publier après revue",
+          parameters: {
+            publicationPath: "docs/a.md",
+            effectCondition: "après revue",
+            effectConditionStatus: "OPEN",
+          },
+          constraints: [],
+          dependsOn: [],
+          sourceEvidence: [],
+        },
+      ],
+    });
+    expect(validated.ok).toBe(true);
+    if (!validated.ok) return;
+    const publication = projectStudioEffects(validated.value).publication;
+    expect(publication.mayPrepare).toBe(true);
+    expect(publication.mayAuthorize).toBe(false);
+    expect(publication.conditionStatus).toBe("OPEN");
+    const satisfied = validateNoraTurnQualification({
+      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
+      status: "QUALIFIED",
+      goal: "Publier",
+      replyDraft: "Condition déclarée satisfaite.",
+      cognitiveWorkRelation: "MATERIAL_CHANGE",
+      workDisposition: "COMPLETE",
+      investigationSufficiency: "SUFFICIENT",
+      intents: [
+        {
+          id: "pub",
+          capabilityId: "d7.dispatch_publication",
+          mode: "REQUEST_EFFECT",
+          summary: "Publier",
+          parameters: {
+            publicationPath: "docs/a.md",
+            effectCondition: "revue faite",
+            effectConditionStatus: "SATISFIED",
+          },
+          constraints: [],
+          dependsOn: [],
+          sourceEvidence: [],
+        },
+      ],
+    });
+    expect(satisfied.ok).toBe(true);
+    if (satisfied.ok) {
+      expect(projectStudioEffects(satisfied.value).publication.mayAuthorize).toBe(false);
+    }
+    const prepareOnly = validateNoraTurnQualification({
+      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
+      status: "QUALIFIED",
+      goal: "Préparer",
+      replyDraft: "Préparation seule.",
+      cognitiveWorkRelation: "MATERIAL_CHANGE",
+      workDisposition: "COMPLETE",
+      investigationSufficiency: "SUFFICIENT",
+      intents: [
+        {
+          id: "pub",
+          capabilityId: "d7.prepare_publication",
+          mode: "PREPARE",
+          summary: "Préparer la publication",
+          parameters: { publicationPath: "docs/a.md", effectConditionStatus: "NONE" },
+          constraints: [],
+          dependsOn: [],
+          sourceEvidence: [],
+        },
+      ],
+    });
+    expect(prepareOnly.ok).toBe(true);
+    if (prepareOnly.ok) {
+      const projected = projectStudioEffects(prepareOnly.value).publication;
+      expect(projected.mayPrepare).toBe(false);
+      expect(projected.mayAuthorize).toBe(false);
+      expect(projected.wantsPublish).toBe(false);
+    }
+  });
+
   it("does not invent a branch constraint when Nora named none", () => {
     const covered = assertPublicationMandateCoversPlan({
       qualifiedPath: "docs/studio-next/accept01.md",
diff --git a/projects/sfia-studio-next/web/tests/unit/human-act-admission.test.ts b/projects/sfia-studio-next/web/tests/unit/human-act-admission.test.ts
index 4244c52b..3b51e573 100644
--- a/projects/sfia-studio-next/web/tests/unit/human-act-admission.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/human-act-admission.test.ts
@@ -27,8 +27,8 @@ describe("human act admission", () => {
     const result = admit("RECORD_DECISION", "ESTABLISHED");
     expect(result.ok).toBe(true);
     if (result.ok) {
-      expect(result.anchor.fragments).toEqual([]);
       expect(result.anchor.messageId).toBe("msg_1");
+      expect("fragments" in result.anchor).toBe(false);
     }
   });

diff --git a/projects/sfia-studio-next/web/tests/unit/journal-decision-editorial.test.ts b/projects/sfia-studio-next/web/tests/unit/journal-decision-editorial.test.ts
index b4a93653..a7104d63 100644
--- a/projects/sfia-studio-next/web/tests/unit/journal-decision-editorial.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/journal-decision-editorial.test.ts
@@ -125,6 +125,35 @@ describe("Journal decision editorial (D6 display-only)", () => {
     if (!validated.ok) return;
     expect(validated.value.intents[0]?.parameters.decisionPresentation).toBeUndefined();
     expect(validated.value.intents[0]?.parameters.statement).toMatch(/transferts intersites/);
+    const explicitNull = validateNoraTurnQualification({
+      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
+      status: "QUALIFIED",
+      goal: "Trajectoire jusqu'au MVP",
+      replyDraft: "La décision tient.",
+      cognitiveWorkRelation: "MATERIAL_CHANGE",
+      workDisposition: "COMPLETE",
+      investigationSufficiency: "SUFFICIENT",
+      intents: [
+        {
+          id: "dec",
+          capabilityId: "d6.human_decision",
+          mode: "REQUEST_EFFECT",
+          summary: "Enregistrer le périmètre",
+          parameters: {
+            pilotageOperation: "RECORD_DECISION",
+            statement: "Les transferts intersites sont inclus dès le premier MVP.",
+            decisionPresentation: null,
+          },
+          constraints: [],
+          dependsOn: [],
+          sourceEvidence: [],
+        },
+      ],
+    });
+    expect(explicitNull.ok).toBe(true);
+    if (explicitNull.ok) {
+      expect(explicitNull.value.intents[0]?.parameters.decisionPresentation).toBeUndefined();
+    }
   });

   it("maps technical D6 codes to métier labels", () => {
diff --git a/projects/sfia-studio-next/web/tests/unit/ml3-b13-divergence.test.ts b/projects/sfia-studio-next/web/tests/unit/ml3-b13-divergence.test.ts
index 891410b9..73aa96c3 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml3-b13-divergence.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml3-b13-divergence.test.ts
@@ -1,402 +1,32 @@
-import { describe, expect, it, afterEach } from "vitest";
-import {
-  buildLevelAClarification,
-  findAuthorityReviseCandidates,
-  findMessageDecisionConfrontations,
-  findPotentialDivergences,
-  qualifyCommandOutcome,
-  selectApplicableBriefs,
-  selectAllApplicableBriefs,
-} from "@/domains/decisions/divergence-assist";
-import { generateNoraReply } from "@/domains/conversation/nora-adapter";
-import {
-  mayStartNewThreadAct,
-  shouldClearThreadPending,
-} from "@/domains/pilotage/thread-recovery";
-
-const prior = {
-  id: "dec_gh",
-  kind: "RECORD_DECISION",
-  objectRef: "github-connexion",
-  scope: "PROJECT",
-  statement: "La connexion GitHub est obligatoire pour ce projet.",
-  state: "APPLICABLE",
-  sourceKind: "EXPLICIT_INTERACTION",
-};
-
-describe("B13 C01 message↔decision confrontation", () => {
-  const prevLane = process.env.STUDIO_LANE;
-  const prevE2e = process.env.STUDIO_E2E;
-
-  afterEach(() => {
-    if (prevLane === undefined) delete process.env.STUDIO_LANE;
-    else process.env.STUDIO_LANE = prevLane;
-    if (prevE2e === undefined) delete process.env.STUDIO_E2E;
-    else process.env.STUDIO_E2E = prevE2e;
-  });
-
-  it("C01: single APPLICABLE decision + new USER message yields Level A without second decision", () => {
-    const signals = findMessageDecisionConfrontations(
-      "Finalement, je préfère GitHub facultatif.",
-      [prior],
-    );
-    expect(signals).toHaveLength(1);
-    expect(signals[0].kind).toBe("MESSAGE_DECISION_CONFRONTATION");
-    expect(signals[0].decisionId).toBe("dec_gh");
-    expect(signals[0].framing).toBe("POSSIBLE_CHANGE");
-    expect(signals[0].authorityClaim).toBe("NONE");
-    expect(findPotentialDivergences([prior])).toHaveLength(0);
-  });
-
-  it("C01/R2: compatible different formulations are not treated as possible change", () => {
-    const signals = findMessageDecisionConfrontations(
-      "GitHub reste requis pour ce projet.",
-      [prior],
-    );
-    expect(signals.length).toBeGreaterThanOrEqual(1);
-    expect(signals[0].framing).toBe("COMPATIBLE_RESTATEMENT");
-    expect(signals[0].authorityClaim).toBe("NONE");
-  });
-
-  it("R2: negation of same modality is never COMPATIBLE_RESTATEMENT", () => {
-    const base = { ...prior, statement: "GitHub est obligatoire." };
-    const cases: Array<{ user: string; statement?: string }> = [
-      { user: "GitHub n'est plus obligatoire." },
-      { user: "GitHub n'est pas obligatoire." },
-      { user: "GitHub n'est jamais obligatoire." },
-      { user: "GitHub n'est aucunement obligatoire." },
-      // Typographic apostrophe (U+2019)
-      { user: "GitHub n\u2019est jamais obligatoire." },
-      { user: "GitHub n\u2019est aucunement obligatoire." },
-      { user: "GitHub ne doit pas être obligatoire." },
-      {
-        user: "GitHub n'est pas interdit.",
-        statement: "GitHub est interdit pour ce projet.",
-      },
+import { readFileSync } from "node:fs";
+import { join } from "node:path";
+import { describe, expect, it } from "vitest";
+import { formatApplicableDecisionSnippets } from "@/domains/decisions/divergence-assist";
+
+describe("decision facts without linguistic confrontation", () => {
+  it("lists applicable decisions without reading a message", () => {
+    const lines = formatApplicableDecisionSnippets([
       {
-        user: "GitHub n'est pas requis.",
-        statement: "GitHub est requis pour ce projet.",
+        id: "dec_1",
+        kind: "RECORD_DECISION",
+        objectRef: "github",
+        scope: "PROJECT",
+        statement: "GitHub est obligatoire.",
+        state: "APPLICABLE",
+        sourceKind: "USER_MESSAGE",
       },
-    ];
-    for (const c of cases) {
-      const row = { ...base, statement: c.statement ?? base.statement };
-      const signals = findMessageDecisionConfrontations(c.user, [row]);
-      expect(signals.length, c.user).toBeGreaterThanOrEqual(1);
-      expect(signals[0].framing, c.user).not.toBe("COMPATIBLE_RESTATEMENT");
-      expect(["POSSIBLE_CHANGE", "AMBIGUOUS"], c.user).toContain(signals[0].framing);
-      expect(signals[0].authorityClaim).toBe("NONE");
-    }
-  });
-
-  it("R2: positive restatements remain compatible when polarity agrees", () => {
-    const base = { ...prior, statement: "GitHub est obligatoire." };
-    for (const user of ["GitHub reste obligatoire.", "GitHub reste requis."]) {
-      const signals = findMessageDecisionConfrontations(user, [base]);
-      expect(signals.length).toBeGreaterThanOrEqual(1);
-      expect(signals[0].framing).toBe("COMPATIBLE_RESTATEMENT");
-      expect(signals[0].authorityClaim).toBe("NONE");
-    }
-  });
-
-  it("R2: scope shift stays AMBIGUOUS (no automatic global equivalence)", () => {
-    const signals = findMessageDecisionConfrontations(
-      "GitHub obligatoire seulement pour UX",
-      [
-        {
-          ...prior,
-          statement: "GitHub obligatoire pour tout le projet.",
-        },
-      ],
-    );
-    expect(signals.length).toBeGreaterThanOrEqual(1);
-    expect(signals[0].framing).toBe("AMBIGUOUS");
-    expect(signals[0].authorityClaim).toBe("NONE");
-  });
-
-  it("R1: UNKNOWN presentation is never authority-block; cleared outcome shows nothing", () => {
-    const restriction = qualifyCommandOutcome({
-      status: "REJECTED",
-      reasonCode: "RESTRICTION",
-    });
-    expect(restriction.testId).toBe("authority-block-established");
-    // After runCommand start, lastOutcome is null → UI hides qualified motif.
-    const afterStart: null = null;
-    expect(afterStart).toBeNull();
-    const unknown = qualifyCommandOutcome({ status: "UNKNOWN" });
-    expect(unknown.kind).toBe("unknown");
-    expect(unknown.testId).toBe("outcome-unknown");
-    expect(unknown.testId).not.toBe("authority-block-established");
-    const applied = qualifyCommandOutcome({ status: "APPLIED" });
-    expect(applied.testId).toBe("outcome-applied");
-    expect(applied.testId).not.toBe("authority-block-established");
-  });
-
-  it("C01: unrelated object is not confronted", () => {
-    expect(
-      findMessageDecisionConfrontations("Je veux changer la couleur du logo.", [prior]),
-    ).toHaveLength(0);
-  });
-
-  it("C01: REVOKED decision is not a current authority source", () => {
-    expect(
-      findMessageDecisionConfrontations("GitHub facultatif", [
-        { ...prior, state: "REVOKED" },
-      ]),
-    ).toHaveLength(0);
-    expect(selectApplicableBriefs([{ ...prior, state: "REVOKED" }])).toHaveLength(0);
-  });
-
-  it("C01 fixture uses structured levelASignals (same entry as conversation path)", async () => {
-    process.env.STUDIO_LANE = "DEV";
-    process.env.STUDIO_E2E = "1";
-    const signals = findMessageDecisionConfrontations(
-      "Finalement, je préfère GitHub facultatif.",
-      [prior],
-    );
-    const result = await generateNoraReply({
-      userText: "Finalement, je préfère GitHub facultatif.",
-      contextSnippets: [],
-      pilotageSnippets: ["### Décisions D6 applicables"],
-      levelASignals: signals,
-    });
-    expect(result.mode).toBe("deterministic-fixture");
-    expect(result.status).toBe("COMPLETE");
-    expect(result.content).toMatch(/Niveau A/i);
-    expect(result.content).toMatch(/pas une (HumanDecision|interdiction D6)/i);
-    expect(result.content).toContain("dec_gh");
-    expect(result.content).not.toMatch(/HumanDecision créée|je révoque/i);
-  });
-
-  it("buildLevelAClarification distinguishes compatible restatement", () => {
-    expect(
-      buildLevelAClarification({
-        priorStatement: prior.statement,
-        newExpression: "GitHub reste requis",
-        objectRef: prior.objectRef,
-        framing: "COMPATIBLE_RESTATEMENT",
-      }),
-    ).toMatch(/semble compatible/);
-  });
-});
-
-describe("B13 C02 qualifyCommandOutcome", () => {
-  it("does not treat CONFLICT+STALE_REVISION as authority block", () => {
-    const q = qualifyCommandOutcome({ status: "CONFLICT", reasonCode: "STALE_REVISION" });
-    expect(q.kind).toBe("technical_conflict");
-    expect(q.testId).not.toBe("authority-block-established");
-  });
-
-  it("does not treat CONFLICT+HUMAN_INTENT as authority block", () => {
-    const q = qualifyCommandOutcome({ status: "CONFLICT", reasonCode: "HUMAN_INTENT" });
-    expect(q.kind).toBe("technical_conflict");
-    expect(q.testId).toBe("outcome-technical-human_intent");
-  });
-
-  it("does not treat CONFLICT+FINGERPRINT as authority block", () => {
-    const q = qualifyCommandOutcome({ status: "CONFLICT", reasonCode: "FINGERPRINT" });
-    expect(q.kind).toBe("technical_conflict");
-  });
-
-  it("REJECTED+RESTRICTION is authority block", () => {
-    const q = qualifyCommandOutcome({ status: "REJECTED", reasonCode: "RESTRICTION" });
-    expect(q.kind).toBe("authority_block");
-    expect(q.testId).toBe("authority-block-established");
-  });
-
-  it("CONFLICT+ACTIVE_CYCLE is D5 state, not D6 contradiction", () => {
-    const q = qualifyCommandOutcome({ status: "CONFLICT", reasonCode: "ACTIVE_CYCLE" });
-    expect(q.kind).toBe("d5_state");
-  });
-
-  it("UNKNOWN asks for reconciliation", () => {
-    const q = qualifyCommandOutcome({ status: "UNKNOWN" });
-    expect(q.kind).toBe("unknown");
-    expect(q.testId).toBe("outcome-unknown");
-  });
-});
-
-describe("CR-01 authority revise candidates vs cognitive window", () => {
-  function brief(
-    id: string,
-    objectRef: string,
-    statement: string,
-    scope = "PROJECT",
-  ) {
-    return {
-      id,
-      kind: "RECORD_DECISION",
-      objectRef,
-      scope,
-      statement,
-      state: "APPLICABLE",
-      sourceKind: "EXPLICIT_INTERACTION",
-    };
-  }
-
-  it("cognitive window of 12 hides an older GitHub while authority sees both", () => {
-    const rows = [
-      brief("gh-old", "github", "GitHub est obligatoire pour ce projet."),
-      ...Array.from({ length: 13 }, (_, i) =>
-        brief(`fill-${i}`, `filler-${i}`, `Décision filler ${i} obligatoire.`),
-      ),
-      brief("gh-new", "github", "GitHub reste requis pour les déploiements."),
-    ];
-    expect(rows).toHaveLength(15);
-    const cognitive = selectApplicableBriefs(rows);
-    expect(cognitive).toHaveLength(12);
-    expect(cognitive.filter((r) => r.objectRef === "github").map((r) => r.id)).toEqual(["gh-new"]);
-    expect(selectAllApplicableBriefs(rows)).toHaveLength(15);
-
-    const utterance = "Finalement, GitHub devient facultatif.";
-    // Cognitive confrontation path would only see gh-new → false uniqueness.
-    const cognitiveSignals = findMessageDecisionConfrontations(utterance, rows).filter(
-      (s) => s.framing === "POSSIBLE_CHANGE",
-    );
-    expect(cognitiveSignals.map((s) => s.decisionId)).toEqual(["gh-new"]);
-
-    const authority = findAuthorityReviseCandidates(utterance, rows);
-    expect(authority.map((c) => c.id).sort()).toEqual(["gh-new", "gh-old"]);
-  });
-
-  it("single relevant applicable remains a unique authority candidate", () => {
-    const rows = [
-      brief("gh-only", "github", "GitHub est obligatoire pour ce projet."),
-      ...Array.from({ length: 14 }, (_, i) =>
-        brief(`fill-${i}`, `filler-${i}`, `Décision filler ${i} obligatoire.`),
-      ),
-    ];
-    const authority = findAuthorityReviseCandidates(
-      "Finalement, GitHub devient facultatif.",
-      rows,
-    );
-    expect(authority).toHaveLength(1);
-    expect(authority[0]?.id).toBe("gh-only");
-  });
-
-  it("same theme with distinct scopes stay separate candidates", () => {
-    const rows = [
-      brief("gh-proj", "github", "GitHub est obligatoire pour tout le projet.", "PROJECT"),
-      brief("gh-cycle", "github", "GitHub est obligatoire seulement pour ce cycle.", "CYCLE"),
-    ];
-    const authority = findAuthorityReviseCandidates(
-      "Finalement, GitHub devient facultatif.",
-      rows,
-    );
-    expect(authority).toHaveLength(2);
-    expect(new Set(authority.map((c) => c.scope))).toEqual(new Set(["PROJECT", "CYCLE"]));
-  });
-
-  it("REVOKED / REVISED are not authority candidates", () => {
-    const rows = [
-      { ...brief("gh-rev", "github", "GitHub est obligatoire."), state: "REVOKED" },
-      { ...brief("gh-revised", "github", "GitHub est requis."), state: "REVISED" },
-    ];
-    expect(findAuthorityReviseCandidates("Finalement, GitHub devient facultatif.", rows)).toEqual(
-      [],
-    );
-  });
-});
-
-describe("CR-02 thread pending lifecycle", () => {
-  it("does not clear pending when Nora COMPLETE but métier UNKNOWN", () => {
-    expect(
-      shouldClearThreadPending({
-        noraStatus: "COMPLETE",
-        effectAttempted: true,
-        effectStatus: "UNKNOWN",
-      }),
-    ).toBe(false);
-  });
-
-  it("clears pending when métier is terminal APPLIED", () => {
-    expect(
-      shouldClearThreadPending({
-        noraStatus: "UNKNOWN",
-        effectAttempted: true,
-        effectStatus: "APPLIED",
-      }),
-    ).toBe(true);
-  });
-
-  it("clears pending when no business attempt and Nora COMPLETE", () => {
-    expect(
-      shouldClearThreadPending({
-        noraStatus: "COMPLETE",
-        effectAttempted: false,
-        effectStatus: null,
-      }),
-    ).toBe(true);
-  });
-
-  it("R05: clears cognitive UNKNOWN when no métier effect was attempted", () => {
-    expect(
-      shouldClearThreadPending({
-        noraStatus: "UNKNOWN",
-        effectAttempted: false,
-        effectStatus: null,
-      }),
-    ).toBe(true);
-    expect(
-      shouldClearThreadPending({
-        noraStatus: "INTERRUPTED",
-        effectAttempted: undefined,
-        effectStatus: null,
-      }),
-    ).toBe(true);
-  });
-
-  it("R05: does not clear when Nora UNKNOWN but métier effectAttempted UNKNOWN", () => {
-    expect(
-      shouldClearThreadPending({
-        noraStatus: "UNKNOWN",
-        effectAttempted: true,
-        effectStatus: "UNKNOWN",
-      }),
-    ).toBe(false);
-  });
-
-  it("R05: does not clear non-terminal Nora status without métier", () => {
-    expect(
-      shouldClearThreadPending({
-        noraStatus: "RUNNING",
-        effectAttempted: false,
-        effectStatus: null,
-      }),
-    ).toBe(false);
-    expect(
-      shouldClearThreadPending({
-        noraStatus: null,
-        effectAttempted: false,
-        effectStatus: null,
-      }),
-    ).toBe(false);
-  });
-
-  it("does not clear pending A when independent COMPLETE has preserveUnresolvedMetierPending", () => {
-    expect(
-      shouldClearThreadPending({
-        noraStatus: "COMPLETE",
-        effectAttempted: false,
-        effectStatus: null,
-        preserveUnresolvedMetierPending: true,
-      }),
-    ).toBe(false);
+    ]);
+    expect(lines.join("\n")).toContain("dec_1");
+    expect(lines.join("\n")).toContain("GitHub est obligatoire.");
   });

-  it("exclusive guard blocks a distinct new act over unresolved pending", () => {
-    const pending = {
-      content: "Ouvre le cycle cadrage.",
-      clientTurnKey: "turn-1",
-      clientCommandKey: "conv-auth:turn-1",
-    };
-    expect(mayStartNewThreadAct({ unresolved: pending, nextContent: pending.content }).ok).toBe(
-      true,
+  it("no longer exposes a message confrontation", () => {
+    const src = readFileSync(
+      join(__dirname, "../../src/domains/decisions/divergence-assist.ts"),
+      "utf8",
     );
-    const blocked = mayStartNewThreadAct({
-      unresolved: pending,
-      nextContent: "Je décide que GitHub est obligatoire.",
-    });
-    expect(blocked.ok).toBe(false);
-    if (!blocked.ok) expect(blocked.pending.clientTurnKey).toBe("turn-1");
+    expect(src).not.toMatch(/findMessageDecisionConfrontations/);
+    expect(src).not.toMatch(/buildLevelAClarification/);
+    expect(src).not.toMatch(/OPPOSITION_PAIRS/);
   });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-c14-semantic-routing.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-c14-semantic-routing.test.ts
index 94526719..ccc33fa3 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-c14-semantic-routing.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-c14-semantic-routing.test.ts
@@ -94,8 +94,8 @@ describe("ML5 C14 semantic routing (no lexical decision)", () => {
   });

   it("length does not select investigation profile", () => {
-    const short = qualifyCognitiveProfile("ok?");
-    const long = qualifyCognitiveProfile("x".repeat(2000));
+    const short = qualifyCognitiveProfile();
+    const long = qualifyCognitiveProfile();
     expect(short.profile).toBe("analyse");
     expect(long.profile).toBe("analyse");
     expect(short.reasonCodes).toContain("BUDGET_DEFAULT_ANALYSE_NO_LENGTH_ROUTING");
```
